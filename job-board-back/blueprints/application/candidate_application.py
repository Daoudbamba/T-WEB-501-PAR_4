from uuid import UUID

from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from blueprints.job_offer.candidate_job_offer import get_job_offer_detail_logic
from common.common_utils import CommonUtils
from common.config import Config as cfg
from common.regex_utils import RegexUtils
from database import Application, db, ApplicationStatus
from extensions import make_pagination_response, make_response
from mail_manager.mail_manager import send_application_sent_mail
from response.exceptions import validation as ValidationException
from response.exceptions import not_found as NotFoundException
from response.exceptions import conflict as ConflictException
from response.success.api_success import ApiSuccessResponseMessages

candidate_application_bp = Blueprint('candidate_application_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}')


def apply_to_job_logic(data, is_admin_request=False, send_notification=True):
    required_fields = ['job_offer_id']
    personal_info = None
    resume = None
    current_user = None
    user_uuid = data.get('user_id') if is_admin_request else request.current_user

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

    CommonUtils.check_required_fields(required_fields, data)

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

    if cover_letter and type(cover_letter) != str:
        raise ValidationException.InvalidCoverLetter()

    if not RegexUtils.is_url_valid(resume):
        raise ValidationException.InvalidResume()

    # Check if user already applied to this job
    if current_user and CommonUtils.check_if_user_already_applied(job_offer_id=job_offer.id, user_id=current_user.id):
        raise ConflictException.UserAlreadyApplied()

    status = ApplicationStatus.PENDING
    if is_admin_request and 'status' in data:
        try:
            status = ApplicationStatus(data['status'])
        except ValueError:
            raise ValidationException.InvalidApplicationStatus()

    new_application = Application(
        candidate_id=UUID(user_uuid) if user_uuid is not None else None,
        cover_letter=cover_letter,
        job_offer_id=job_offer_id,
        resume=resume,
        personal_info=personal_info,
        status=status
    )
    db.session.add(new_application)
    db.session.commit()

    if send_notification:
        send_application_sent_mail([personal_info['email']], job_offer.title, company.name)

@candidate_application_bp.route('/application', methods=['POST'])
def apply_to_job():
    data = request.json

    apply_to_job_logic(data)

    return ApiSuccessResponseMessages.APPLICATION_SENT_SUCCESSFUL.to_response()


@candidate_application_bp.route('/user/application', methods=['GET'])
@jwt_required()
def get_user_application():
    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=10, type=int)
    status = request.args.get('status', type=int)

    try:
        if status is not None:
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
        per_page=limit,
        error_out=False
    )
    results = [item.to_dict() for item in pagination.items]

    for item in results:
        item['status'] = ApplicationStatus(item['status']).to_str()
        item['job_offer'] = get_job_offer_detail_logic(item['job_offer_id'])

        del item['candidate_id']
        del item['job_offer_id']
        del item['job_offer']['description']
        del item['cover_letter']
        del item['resume']
        del item['personal_info']

    return make_pagination_response(
        pagination.page,
        pagination.per_page,
        pagination.total,
        results,
    )

@candidate_application_bp.route('/user/application/<int:id>', methods=['GET'])
@jwt_required()
def get_user_application_detail(id):
    user_uuid = request.current_user
    user_application = Application.query.filter(Application.id == id, Application.candidate_id == UUID(user_uuid)).first()

    if not user_application:
        raise NotFoundException.ApplicationNotFound()

    user_application = user_application.to_dict()

    user_application['status'] = ApplicationStatus(user_application['status']).to_str()
    user_application['job_offer'] = get_job_offer_detail_logic(user_application['job_offer_id'])

    del user_application['candidate_id']
    del user_application['job_offer_id']
    del user_application['job_offer']['description']

    return make_response(user_application)
