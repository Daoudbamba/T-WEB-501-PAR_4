from uuid import UUID

from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from blueprints.job_offer.candidate_job_offer import get_job_offer_detail_logic
from common.common_utils import CommonUtils
from common.config import Config as cfg
from database import Application, db
from decorators import require_admin_perms
from extensions import make_pagination_response, make_response
from response.exceptions import not_found as NotFoundException

application_admin_bp = Blueprint('application_admin_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/admin/application')

@application_admin_bp.route('', methods=['GET'])
@jwt_required()
@require_admin_perms()
def get_application():
    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=10, type=int)

    pagination = db.paginate(
        db.select(
            Application
        ).order_by(Application.applied_at.desc()),
        page=page,
        per_page=limit
    )
    results = [item.to_dict() for item in pagination.items]

    for item in results:
        item['job_offer'] = get_job_offer_detail_logic(item['job_offer_id'], simple_version=True)
        if item['candidate_id'] is not None:
            item['candidate'] = CommonUtils.find_user_by_uuid(UUID(item['candidate_id'])).to_dict()
            item['candidate'] = {
                'id': item['candidate_id'],
                'first_name': item['candidate']['first_name'],
                'last_name': item['candidate']['last_name'],
            }
        else:
            item['candidate'] = None

        del item['candidate_id']
        del item['job_offer_id']
        del item['cover_letter']
        del item['personal_info']['address']
        del item['personal_info']['phone']
        del item['resume']

    return make_pagination_response(
        pagination.page,
        pagination.per_page,
        pagination.total,
        results
    )

@application_admin_bp.route('<int:id>', methods=['GET'])
@jwt_required()
@require_admin_perms()
def get_application_detail(id):
    application = CommonUtils.find_application(id)

    if not application:
        raise NotFoundException.ApplicationNotFound()

    application = application.to_dict()

    application['job_offer'] = get_job_offer_detail_logic(application['job_offer_id'], simple_version=True)

    if application['candidate_id'] is not None:
        application['candidate'] = CommonUtils.find_user_by_uuid(UUID(application['candidate_id'])).to_dict()
        application['candidate'] = {
            'id': application['candidate_id'],
            'first_name': application['candidate']['first_name'],
            'last_name': application['candidate']['last_name'],
        }
    else:
        application['candidate'] = None

    del application['candidate_id']
    del application['job_offer_id']

    return make_response(application)