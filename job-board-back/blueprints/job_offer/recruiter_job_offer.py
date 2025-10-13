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
from response.success.api_success import ApiSuccessResponseMessages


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
        item['category'] = CommonUtils.find_category(item['category_id'])

        if item['category'] is not None:
            item['category'] = item['category'].to_dict()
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

def get_recruiter_job_offer_detail_logic(company_id, job_offer_id):
    query = CommonUtils.get_company_job_offers(company_id, just_query=True)
    job_offer = query.filter(JobOffer.id == job_offer_id).first()

    if not job_offer:
        raise NotFoundException.JobOfferNotFound()

    return job_offer

@recruiter_job_offer_bp.route('/<int:id>', methods=['GET'])
@jwt_required()
@require_recruiter_perms()
def get_recruiter_job_offer_detail(id):
    current_user = CommonUtils.find_user_by_uuid(UUID(request.current_user))

    job_offer = get_recruiter_job_offer_detail_logic(current_user.company_id, id)

    job_offer['category'] = CommonUtils.find_category(job_offer['category_id'])

    if job_offer['category'] is not None:
        job_offer['category'] = job_offer['category'].to_dict()

    del job_offer['company_id']
    del job_offer['category_id']

    return make_response(job_offer)

# Raise an error if there are any problem with the value
def check_job_offer_values(field, data):
    if field == 'salary':
        if data[field] is not None and type(data[field]) not in [int, float]:
            raise ValidationException.InvalidSalary()
    elif field == 'status':
        try:
            status = JobOfferStatus(data[field])
            data[field] = status
        except ValueError:
            raise ValidationException.InvalidJobOfferStatus()
    elif field == 'contract_type':
        try:
            contract_type = ContractType(data[field])
            data[field] = contract_type
        except ValueError:
            raise ValidationException.InvalidContractType()
    elif field == 'category_id':
        if not CommonUtils.find_category(data[field]):
            raise ValidationException.InvalidCategory()
    else:
        if not type(data[field]) is str:
            raise ValidationException.InvalidStringValue(field)

@recruiter_job_offer_bp.route('/<int:id>', methods=['PUT'])
@jwt_required()
@require_recruiter_perms()
def update_recruiter_job_offer(id):
    data = request.json
    fields = ['title', 'description', 'salary', 'location', 'contract_type', 'status', 'category_id']
    nb_changes = 0

    current_user = CommonUtils.find_user_by_uuid(UUID(request.current_user))

    job_offer = get_recruiter_job_offer_detail_logic(current_user.company_id, id)
    job_offer_dict = job_offer.to_dict()

    same_fields = CommonUtils.check_if_no_change_made(fields, data, job_offer_dict)

    if same_fields:
        raise ValidationException.SomeFieldDidNotChange(same_fields)

    for field in fields:
        if field not in data:
            continue
        check_job_offer_values(field, data[field])
        setattr(job_offer, field, data[field])
        nb_changes += 1

    if nb_changes == 0:
        raise ValidationException.NoChangeMade()

    db.session.commit()

    return ApiSuccessResponseMessages.JOB_OFFER_UPDATE_SUCCESSFUL.to_response()

@recruiter_job_offer_bp.route('', methods=['POST'])
@jwt_required()
@require_recruiter_perms()
def create_recruiter_job_offer():
    data = request.json
    required_fields = ['title', 'description', 'salary', 'location', 'contract_type', 'category_id']

    CommonUtils.check_required_fields(required_fields, data)

    current_user = CommonUtils.find_user_by_uuid(UUID(request.current_user))

    for field in required_fields:
        check_job_offer_values(field, data)

    new_job_offer = JobOffer(
        **data,
        company_id=current_user.company_id
    )

    db.session.add(new_job_offer)
    db.session.commit()

    return ApiSuccessResponseMessages.JOB_OFFER_CREATION_SUCCESSFUL.to_response()

