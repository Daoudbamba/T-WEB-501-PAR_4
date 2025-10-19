from flask import Blueprint, request

from common.common_utils import CommonUtils
from common.config import Config as cfg
from database import db, JobOffer, JobOfferStatus, ContractType
from extensions import make_pagination_response, make_response
from response.exceptions import not_found as NotFoundException
from response.exceptions import validation as ValidationException

candidate_job_offer_bp = Blueprint('candidate_job_offer_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/job-offer')

@candidate_job_offer_bp.route('', methods=['GET'])
def get_job_offer():
    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=10, type=int)
    contract_type = request.args.get('contract_type', type=int)
    category_id = request.args.get('category_id', type=int)
    title = request.args.get('title', type=str)

    try:
        if contract_type is not None:
            contract_type = ContractType(contract_type)
    except ValueError:
        raise ValidationException.InvalidContractType()

    query = db.select(
        JobOffer
    ).filter(JobOffer.status == JobOfferStatus.ACTIVE)

    if contract_type is not None:
        query = query.filter(JobOffer.contract_type == contract_type)

    if category_id is not None:
        query = query.filter(JobOffer.category_id == category_id)

    if title is not None and title.strip():
        query = query.filter(JobOffer.title.ilike(f'%{title}%'))

    query = query.order_by(JobOffer.published_at.desc())

    pagination = db.paginate(
        query,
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

        #item['status'] = JobOfferStatus(item['status']).to_str()
        #item['contract_type'] = ContractType(item['contract_type']).to_str()

        del item['company_id']
        del item['category_id']
        del item['company']['address']
        del item['company']['description']
        del item['company']['siret']
        del item['company']['created_at']
        del item['company']['modified_at']
        del item['status']
        del item['salary']

    return make_pagination_response(
        pagination.page,
        pagination.per_page,
        pagination.total,
        results,
    )


def get_job_offer_detail_logic(id: int, simple_version : bool = False, is_admin_request : bool = False):
    query = JobOffer.query.filter(JobOffer.id == id)

    if not is_admin_request:
        query = query.filter(JobOffer.status == JobOfferStatus.ACTIVE)
    
    job_offer = query.first()

    if not job_offer:
        raise NotFoundException.JobOfferNotFound()

    job_offer = job_offer.to_dict()

    job_offer['company'] = CommonUtils.find_company(job_offer['company_id']).to_dict()

    if job_offer['category_id'] is not None:
        job_offer['category'] = CommonUtils.find_category(job_offer['category_id']).to_dict()
    else:
        job_offer['category'] = None

    #job_offer['contract_type'] = ContractType(job_offer['contract_type']).to_str()

    del job_offer['company_id']
    del job_offer['category_id']
    del job_offer['company']['address']
    del job_offer['company']['description']
    del job_offer['company']['created_at']
    del job_offer['company']['modified_at']
    del job_offer['company']['siret']

    if not is_admin_request:
        del job_offer['status']

    if simple_version:
        job_offer = {
            "category": job_offer['category'],
            "id": job_offer['id'],
            "contract_type": job_offer['contract_type'],
            "title": job_offer['title'],
        }

    return job_offer

@candidate_job_offer_bp.route('/<int:id>')
def get_job_offer_detail(id):
    job_offer = get_job_offer_detail_logic(id)

    return make_response(job_offer)