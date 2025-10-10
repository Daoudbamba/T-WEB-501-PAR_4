from flask import Blueprint, request

from common.common_utils import CommonUtils
from common.config import Config as cfg
from database import db, JobOffer, JobOfferStatus, ContractType
from extensions import make_pagination_response, make_response
from response.exceptions import notFound as NotFoundException

job_offer_bp = Blueprint('job_offer_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/job-offer')

@job_offer_bp.route('')
def get_job_offer():
    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=10, type=int)

    pagination = db.paginate(
        db.select(
            JobOffer
        ).filter(JobOffer.status == JobOfferStatus.ACTIVE)
        .order_by(JobOffer.published_at.desc()),
        page=page,
        per_page=limit
    )
    results = [item.to_dict() for item in pagination.items]

    for item in results:
        item['company'] = CommonUtils.find_company(item['company_id']).to_dict()
        item['category'] = CommonUtils.find_category(item['category_id']).to_dict()
        item['status'] = JobOfferStatus(item['status']).name.title()
        item['contract_type'] = ContractType(item['contract_type']).name.title().replace('_', ' ')

        del item['company_id']
        del item['category_id']
        del item['company']['address']
        del item['company']['description']
        del item['description']
        del item['status']

    return make_pagination_response(
        pagination.page,
        pagination.per_page,
        pagination.total,
        results,
    )


def get_job_offer_detail_logic(id: int):
    job_offer = JobOffer.query.filter(JobOffer.status == JobOfferStatus.ACTIVE, JobOffer.id == id).first()

    if not job_offer:
        raise NotFoundException.JobOfferNotFound()

    job_offer = job_offer.to_dict()

    job_offer['company'] = CommonUtils.find_company(job_offer['company_id']).to_dict()
    job_offer['category'] = CommonUtils.find_category(job_offer['category_id']).to_dict()
    job_offer['status'] = JobOfferStatus(job_offer['status']).name.title()
    job_offer['contract_type'] = ContractType(job_offer['contract_type']).name.title()
    job_offer['contract_type'] = job_offer['contract_type'].replace('_', ' ')

    del job_offer['company_id']
    del job_offer['category_id']
    del job_offer['company']['address']
    del job_offer['company']['description']

    return job_offer

@job_offer_bp.route('/<int:id>')
def get_job_offer_detail(id):
    job_offer = get_job_offer_detail_logic(id)

    return make_response(job_offer)