from uuid import UUID

from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from common.common_utils import CommonUtils
from common.config import Config as cfg
from database import User, db
from decorators import require_admin_perms
from extensions import make_response, make_pagination_response
from response.exceptions import not_found as NotFoundException

user_admin_bp = Blueprint('user_admin_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/admin/user')

@user_admin_bp.route('', methods=['GET'])
@jwt_required()
@require_admin_perms()
def get_user():
    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=10, type=int)

    pagination = db.paginate(
        db.select(
            User
        ).order_by(User.created_at.desc()),
        page=page,
        per_page=limit
    )
    results = [item.to_dict() for item in pagination.items]

    for item in results:
        if item['company_id'] is not None:
            item['company'] = CommonUtils.find_company(item['company_id']).to_dict()

            del item['company_id']
            del item['company']['address']
            del item['company']['description']

        del item['password']

    return make_pagination_response(
        pagination.page,
        pagination.per_page,
        pagination.total,
        results,
    )

@user_admin_bp.route('/<user_id>', methods=['GET'])
@jwt_required()
@require_admin_perms()
def get_user_detail(user_id):
    selected_user = CommonUtils.find_user_by_uuid(UUID(user_id))

    if not selected_user:
        raise NotFoundException.UserNotFound()

    selected_user = selected_user.to_dict()

    if selected_user['company_id'] is not None:
        selected_user['company'] = CommonUtils.find_company(selected_user['company_id']).to_dict()

        del selected_user['company_id']
        del selected_user['company']['address']
        del selected_user['company']['description']

    del selected_user['password']


    return make_response(selected_user)
