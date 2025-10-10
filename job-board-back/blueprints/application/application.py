from uuid import UUID

from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from blueprints.job_offer.job_offer import get_job_offer_detail_logic
from common.common_utils import CommonUtils
from common.config import Config as cfg
from common.regex_utils import RegexUtils
from database import Application, db, User, ApplicationStatus, JobOfferStatus, JobOffer
from decorators import require_recruiter_perms
from extensions import make_pagination_response, make_response
from mail_manager.mail_manager import send_application_sent_mail
from response.exceptions import validation as ValidationException
from response.exceptions import notFound as NotFoundException
from response.exceptions import conflict as ConflictException
from response.success.apiSuccess import ApiSuccessResponseMessages


application_bp = Blueprint('application_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}')

@application_bp.route('/application', methods=['POST'])
def apply_to_job():
    data = request.json
    required_fields = ['job_offer_id']
    user_uuid = request.current_user
    personal_info = None
    resume = None
    current_user = None

    if not user_uuid:
        required_fields.append('personal_info')
        required_fields.append('resume')
    else:
        current_user = CommonUtils.find_user_by_uuid(UUID(user_uuid))
        if not current_user:
            raise NotFoundException.UserNotFound()
        else:
            personal_info = {
                'first_name': current_user.first_name,
                'last_name': current_user.last_name,
                'address': current_user.address if current_user.address is not None else '',
                'phone': current_user.phone,
                'email': current_user.email,
            }
            resume = current_user.resume

    # Check if all required fields exists
    if not all(key in data for key in required_fields):
        raise ValidationException.MissingFields()

    cover_letter = data.get('cover_letter')
    job_offer_id = data['job_offer_id']

    job_offer = CommonUtils.find_job_offer(job_offer_id)

    if not job_offer:
        raise NotFoundException.JobOfferNotFound()

    company = CommonUtils.find_company(job_offer.company_id)

    if not company:
        raise NotFoundException.CompanyNotFound()

    if not personal_info:
        personal_info = data['personal_info']
        personal_info['address'] = personal_info['address'] if personal_info.get('address') is not None else ''
        resume = data['resume']

    if not RegexUtils.is_personal_info_valid(personal_info):
        raise ValidationException.InvalidPersonalInfo()

    if not RegexUtils.is_phone_valid(personal_info['phone']):
        raise ValidationException.PhoneFormatError()

    if not RegexUtils.is_email_valid(personal_info['email']):
        raise ValidationException.EmailFormatError()

    if cover_letter and not RegexUtils.is_url_valid(cover_letter):
        raise ValidationException.InvalidCoverLetter()

    if not RegexUtils.is_url_valid(resume):
        raise ValidationException.InvalidResume()

    # Check if user already applied to this job
    if current_user and CommonUtils.check_if_user_already_applied(job_offer_id=job_offer.id, user_id=current_user.id):
        raise ConflictException.UserAlreadyApplied()

    new_application = Application(
        candidate_id=UUID(user_uuid) if user_uuid is not None else None,
        cover_letter=cover_letter,
        job_offer_id=job_offer_id,
        resume=resume,
        personal_info=personal_info
    )
    db.session.add(new_application)
    db.session.commit()

    send_application_sent_mail([personal_info['email']], job_offer.title, company.name)

    return ApiSuccessResponseMessages.APPLICATION_SENT_SUCCESSFUL.to_response()


@application_bp.route('/user/application', methods=['GET'])
@jwt_required()
def get_user_application():
    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=10, type=int)
    status = request.args.get('status', type=int)

    try:
        status = ApplicationStatus(status)
    except ValueError:
        raise ValidationException.InvalidApplicationStatus()

    user_uuid = request.current_user

    query = db.select(
        Application
    ).order_by(Application.applied_at.desc()).where(Application.candidate_id == UUID(user_uuid))

    if status:
        query = query.filter(Application.status == status)

    pagination = db.paginate(
        query,
        page=page,
        per_page=limit
    )
    results = [item.to_dict() for item in pagination.items]

    for item in results:
        item['status'] = ApplicationStatus(item['status']).name.title()
        item['job_offer'] = get_job_offer_detail_logic(item['job_offer_id'])

        del item['candidate_id']
        del item['job_offer_id']
        del item['job_offer']['description']
        del item['job_offer']['status']
        del item['cover_letter']
        del item['resume']
        del item['personal_info']

    return make_pagination_response(
        pagination.page,
        pagination.per_page,
        pagination.total,
        results,
    )

@application_bp.route('/user/application/<int:id>', methods=['GET'])
@jwt_required()
def get_user_application_detail(id):
    user_uuid = request.current_user
    user_application = Application.query.filter(Application.id == id, Application.candidate_id == UUID(user_uuid)).first()

    if not user_application:
        raise NotFoundException.ApplicationNotFound()

    user_application = user_application.to_dict()

    user_application['status'] = ApplicationStatus(user_application['status']).name.title()
    user_application['job_offer'] = get_job_offer_detail_logic(user_application['job_offer_id'])

    del user_application['candidate_id']
    del user_application['job_offer_id']
    del user_application['job_offer']['description']
    del user_application['job_offer']['status']

    return make_response(user_application)

@application_bp.route('/recruiter/application', methods=['GET'])
@jwt_required()
@require_recruiter_perms()
def get_recruiter_application():
    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=10, type=int)
    status = request.args.get('status', type=int)
    job_offer_id = request.args.get('job_offer_id', type=int)

    recruiter_applications = []

    try:
        if status is not None:
            status = ApplicationStatus(status)
    except ValueError:
        raise ValidationException.InvalidApplicationStatus()

    user_uuid = request.current_user
    current_user = CommonUtils.find_user_by_uuid(UUID(user_uuid))

    job_offers = CommonUtils.get_company_job_offers(company_id=current_user.company_id, job_offer_id=job_offer_id)

    query = Application.query.filter(Application.job_offer_id.in_([offer.id for offer in job_offers]))

    if status is not None:
        query = query.filter(Application.status == status)

    pagination = db.paginate(
        query.order_by(Application.applied_at.desc()),
        page=page,
        per_page=limit
    )
    recruiter_applications.extend([application.to_dict() for application in pagination.items])

    for item in recruiter_applications:
        item['status'] = ApplicationStatus(item['status']).name.title()
        item['job_offer'] = get_job_offer_detail_logic(item['job_offer_id'])

        del item['candidate_id']
        del item['job_offer_id']
        del item['cover_letter']
        del item['personal_info']['address']
        del item['personal_info']['phone']
        del item['resume']
        del item['job_offer']['description']
        del item['job_offer']['status']
        del item['job_offer']['location']
        del item['job_offer']['published_at']
        del item['job_offer']['salary']
        del item['job_offer']['company']

    if len(job_offers) == 0:
        return make_pagination_response(
            page,
            limit,
            0,
            [],
        )

    return make_pagination_response(
        pagination.page,
        pagination.per_page,
        pagination.total,
        recruiter_applications,
    )

@application_bp.route('/recruiter/application/<int:id>', methods=['GET'])
@jwt_required()
@require_recruiter_perms()
def get_recruiter_application_detail(id):
    user_uuid = request.current_user
    current_user = CommonUtils.find_user_by_uuid(UUID(user_uuid))

    job_offers = CommonUtils.get_company_job_offers(company_id=current_user.company_id)

    candidate_application = Application.query.filter(
        Application.job_offer_id.in_([offer.id for offer in job_offers]), Application.id == id
    ).first()

    if not candidate_application:
        raise NotFoundException.ApplicationNotFound()

    candidate_application = candidate_application.to_dict()

    candidate_application['status'] = ApplicationStatus(candidate_application['status']).name.title()
    candidate_application['job_offer'] = get_job_offer_detail_logic(candidate_application['job_offer_id'])

    del candidate_application['candidate_id']
    del candidate_application['job_offer_id']

    del candidate_application['job_offer']['description']
    del candidate_application['job_offer']['location']
    del candidate_application['job_offer']['published_at']
    del candidate_application['job_offer']['company']

    return make_response(candidate_application)