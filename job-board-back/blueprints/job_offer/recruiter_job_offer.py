from uuid import UUID
from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from common.common_utils import CommonUtils
from common.config import Config as cfg
from database import db, JobOfferStatus, JobOffer, ContractType
from decorators import require_recruiter_perms
from extensions import make_pagination_response, make_response
from response.exceptions import validation as ValidationException
from response.exceptions import not_found as NotFoundException
from response.success.apiSuccess import ApiSuccessResponseMessages


recruiter_job_offer_bp = Blueprint('recruiter_job_offer_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/recruiter/job-offer')

@recruiter_job_offer_bp.route('', methods=['GET'])
@jwt_required()
@require_recruiter_perms()
def get_recruiter_job_offer():
    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=10, type=int)
    status = request.args.get('status', type=int)
    contract_type = request.args.get('contract_type', type=int)
    category_id = request.args.get('category_id', type=int)

    try:
        if status is not None:
            status = JobOfferStatus(status)
    except ValueError:
        raise ValidationException.InvalidJobOfferStatus()

    try:
        if contract_type is not None:
            contract_type = ContractType(contract_type)
    except ValueError:
        raise ValidationException.InvalidContractType()

    current_user = CommonUtils.find_user_by_uuid(UUID(request.current_user))

    if not current_user:
        raise NotFoundException.UserNotFound()

    query = CommonUtils.get_company_job_offers(current_user.company_id, just_query=True)

    if status is not None:
        query = query.filter(JobOffer.status == status)

    if contract_type is not None:
        query = query.filter(JobOffer.contract_type == contract_type)

    if category_id is not None:
        query = query.filter(JobOffer.category_id == category_id)

    pagination = db.paginate(
        query,
        page=page,
        per_page=limit
    )
    results = [item.to_dict() for item in pagination.items]

    for item in results:
        item['category'] = CommonUtils.find_category(item['category_id']).to_dict()
        # item['contract_type'] = ContractType(item['contract_type']).to_str()

        del item['category_id']
        del item['company_id']
        del item['description']
        del item['salary']

    return make_pagination_response(
        pagination.page,
        pagination.per_page,
        pagination.total,
        results
    )


@recruiter_job_offer_bp.route('/<int:id>', methods=['GET'])
@jwt_required()
@require_recruiter_perms()
def get_recruiter_job_offer_detail(id):
    current_user = CommonUtils.find_user_by_uuid(UUID(request.current_user))

    if not current_user:
        raise NotFoundException.UserNotFound()

    query = CommonUtils.get_company_job_offers(current_user.company_id, just_query=True)
    job_offer = query.filter(JobOffer.id == id).first()

    if not job_offer:
        raise NotFoundException.JobOfferNotFound()

    job_offer = job_offer.to_dict()

    job_offer['category'] = CommonUtils.find_category(job_offer['category_id']).to_dict()

    del job_offer['company_id']
    del job_offer['category_id']

    return make_response(job_offer)


@recruiter_job_offer_bp.route('/<int:id>', methods=['PUT'])
@jwt_required()
@require_recruiter_perms()
def update_recruiter_job_offer(id):
    pass

@recruiter_job_offer_bp.route('', methods=['POST'])
@jwt_required()
@require_recruiter_perms()
def create_recruiter_job_offer():
    pass