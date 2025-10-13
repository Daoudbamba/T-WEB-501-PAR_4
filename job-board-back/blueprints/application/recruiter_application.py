from uuid import UUID

from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from blueprints.job_offer.candidate_job_offer import get_job_offer_detail_logic
from common.common_utils import CommonUtils
from common.config import Config as cfg
from database import Application, db, ApplicationStatus
from decorators import require_recruiter_perms
from extensions import make_pagination_response, make_response
from response.exceptions import validation as ValidationException
from response.exceptions import not_found as NotFoundException
from response.success.api_success import ApiSuccessResponseMessages

recruiter_application_bp = Blueprint('recruiter_application_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/recruiter/application')

@recruiter_application_bp.route('', methods=['GET'])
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
        #item['status'] = ApplicationStatus(item['status']).to_str()
        item['job_offer'] = get_job_offer_detail_logic(item['job_offer_id'])
        item['job_offer'] = {
            "category": item['job_offer']['category'],
            "id": item['job_offer']['id'],
            "contract_type": item['job_offer']['contract_type'],
            "title": item['job_offer']['title'],
        }

        del item['candidate_id']
        del item['job_offer_id']
        del item['cover_letter']
        del item['personal_info']['address']
        del item['personal_info']['phone']
        del item['resume']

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

@recruiter_application_bp.route('/<int:id>', methods=['GET'])
@jwt_required()
@require_recruiter_perms()
def get_recruiter_application_detail(id):
    user_uuid = request.current_user
    current_user = CommonUtils.find_user_by_uuid(UUID(user_uuid))

    job_offers = CommonUtils.get_company_job_offers(company_id=current_user.company_id)

    candidate_application = CommonUtils.find_candidate_application(
        [offer.id for offer in job_offers],
        id
    )

    if not candidate_application:
        raise NotFoundException.ApplicationNotFound()

    candidate_application = candidate_application.to_dict()

    #candidate_application['status'] = ApplicationStatus(candidate_application['status']).name.title()
    candidate_application['job_offer'] = get_job_offer_detail_logic(candidate_application['job_offer_id'])
    candidate_application['job_offer'] = {
        "category": candidate_application['job_offer']['category'],
        "id": candidate_application['job_offer']['id'],
        "contract_type": candidate_application['job_offer']['contract_type'],
        "title": candidate_application['job_offer']['title'],
        "salary": candidate_application['job_offer']['salary'],
    }

    del candidate_application['candidate_id']
    del candidate_application['job_offer_id']

    return make_response(candidate_application)

@recruiter_application_bp.route('/<int:id>', methods=['PUT'])
@jwt_required()
@require_recruiter_perms()
def update_recruiter_application(id):
    data  = request.json
    required_fields = ['status']

    # Check if all required fields exists
    if not all(key in data for key in required_fields):
        raise ValidationException.MissingFields()

    status = data['status']

    try:
        if status is not None:
            status = ApplicationStatus(status)
    except ValueError:
        raise ValidationException.InvalidApplicationStatus()

    user_uuid = request.current_user
    current_user = CommonUtils.find_user_by_uuid(UUID(user_uuid))

    job_offers = CommonUtils.get_company_job_offers(company_id=current_user.company_id)

    candidate_application = CommonUtils.find_candidate_application(
        [offer.id for offer in job_offers],
        id
    )

    if not candidate_application:
        raise NotFoundException.ApplicationNotFound()

    if candidate_application.status == status:
        raise ValidationException.NoChangeMade()

    candidate_application.status = status

    db.session.commit()

    return ApiSuccessResponseMessages.APPLICATION_STATUS_UPDATE_SUCCESSFUL.to_response()