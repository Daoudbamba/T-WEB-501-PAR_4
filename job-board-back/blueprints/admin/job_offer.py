from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from common.common_utils import CommonUtils
from common.config import Config as cfg
from database import JobOffer, JobOfferStatus, ContractType, db
from decorators import require_admin_perms
from extensions import make_pagination_response, make_response
from response.exceptions import not_found as NotFoundException
from response.exceptions import validation as ValidationException
from response.success.api_success import ApiSuccessResponseMessages
from blueprints.job_offer.candidate_job_offer import get_job_offer_detail_logic

job_offer_admin_bp = Blueprint('job_offer_admin_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/admin/job-offer')

@job_offer_admin_bp.route('', methods=['POST'])
@jwt_required()
@require_admin_perms()
def create_job_offer():
    data = request.json
    fields = ['title', 'description', 'location', 'contract_type', 'company_id', 'category_id']
    optional_fields = ['salary', 'status']
    new_job_offer_data = {}

    CommonUtils.check_required_fields(fields, data)

    for field in fields + optional_fields:
        if field not in data:
            continue
        check_job_offer_values(field, data)
        new_job_offer_data[field] = data[field]

    job_offer = JobOffer(
        **new_job_offer_data
    )
    db.session.add(job_offer)
    db.session.commit()

    return ApiSuccessResponseMessages.JOB_OFFER_CREATION_SUCCESSFUL.to_response()

@job_offer_admin_bp.route('', methods=['GET'])
@jwt_required()
@require_admin_perms()
def get_job_offer():
    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=10, type=int)

    pagination = db.paginate(
        db.select(JobOffer).order_by(JobOffer.published_at.desc()),
        page=page,
        per_page=limit,
        error_out=False
    )

    results = [item.to_dict() for item in pagination.items]

    for item in results:
        item['company'] = CommonUtils.find_company(item['company_id']).to_dict()

        if item['category_id'] is not None:
            item['category'] = CommonUtils.find_category(item['category_id']).to_dict()
        else:
            item['category'] = None

        del item['description']
        del item['company_id']
        del item['category_id']
        del item['company']['address']
        del item['company']['description']
        del item['company']['siret']
        del item['company']['created_at']
        del item['company']['modified_at']

    return make_pagination_response(
        pagination.page,
        pagination.per_page,
        pagination.total,
        results
    )

@job_offer_admin_bp.route('/<int:id>', methods=['GET'])
@jwt_required()
@require_admin_perms()
def get_job_offer_detail(id):
    job_offer = get_job_offer_detail_logic(id, is_admin_request=True)

    return make_response(job_offer)

def check_job_offer_values(field, data):
    if field == 'company_id':
        if not CommonUtils.find_company(data[field]):
            raise NotFoundException.CompanyNotFound()
    elif field == 'category_id':
        if not CommonUtils.find_category(data[field]):
            raise NotFoundException.CategoryNotFound()
    elif field == 'contract_type':
        try:
            contract_type = ContractType(data[field])
            data[field] = contract_type
        except ValueError:
            raise ValidationException.InvalidContractType()
    elif field == 'status':
        try:
            status = JobOfferStatus(data[field])
            data[field] = status
        except ValueError:
            raise ValidationException.InvalidJobOfferStatus()
    elif field == 'salary':
        if data[field] is not None and not isinstance(data[field], (int, float)):
            raise ValidationException.InvalidSalary()
    else:
        if data[field] is not None and not type(data[field]) is str:
            raise ValidationException.InvalidStringValue(field)

@job_offer_admin_bp.route('/<int:id>', methods=['PUT'])
@jwt_required()
@require_admin_perms()
def update_job_offer(id):
    data = request.json
    fields = ['title', 'description', 'salary', 'location', 'contract_type', 'category_id', 'company_id', 'status']

    job_offer = CommonUtils.find_job_offer(id)

    if not job_offer:
        raise NotFoundException.JobOfferNotFound()

    CommonUtils.update_sql_instance(
        fields,
        data,
        job_offer,
        check_job_offer_values
    )

    db.session.commit()

    return ApiSuccessResponseMessages.JOB_OFFER_UPDATE_SUCCESSFUL.to_response()

@job_offer_admin_bp.route('/<int:id>', methods=['DELETE'])
@jwt_required()
@require_admin_perms()
def delete_job_offer(id):
    job_offer = CommonUtils.find_job_offer(id)

    if not job_offer:
        raise NotFoundException.JobOfferNotFound()

    db.session.delete(job_offer)
    db.session.commit()

    return ApiSuccessResponseMessages.JOB_OFFER_DELETE_SUCCESSFUL.to_response()
