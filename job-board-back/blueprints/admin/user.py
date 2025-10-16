from uuid import UUID

from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from blueprints.auth.signup import signup_logic
from blueprints.user.profile import update_profile_logic, user_profile_fields, user_profile_fields_not_to_check
from common.common_utils import CommonUtils
from common.config import Config as cfg
from common.regex_utils import RegexUtils
from database import User, db
from decorators import require_admin_perms
from extensions import make_response, make_pagination_response
from response.exceptions import not_found as NotFoundException
from response.exceptions import validation as ValidationException
from response.exceptions import permission as PermissionException
from response.success.api_success import ApiSuccessResponseMessages

user_admin_bp = Blueprint('user_admin_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/admin/user')

@user_admin_bp.route('', methods=['POST'])
@jwt_required()
@require_admin_perms()
def create_user():
    data = request.json
    signup_logic(data, is_admin_request=True)
    return ApiSuccessResponseMessages.USER_CREATE_SUCCESSFUL.to_response()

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
        per_page=limit,
        error_out=False
    )
    results = [item.to_dict() for item in pagination.items]

    for item in results:
        if item['company_id'] is not None:
            item['company'] = CommonUtils.find_company(item['company_id']).to_dict()
            
            del item['company']['address']
            del item['company']['description']
        else:
            item['company'] = None

        del item['company_id']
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
    if not RegexUtils.is_uuid_valid(user_id):
        raise ValidationException.InvalidUserID()

    selected_user = CommonUtils.find_user_by_uuid(UUID(user_id))

    if not selected_user:
        raise NotFoundException.UserNotFound()

    selected_user = selected_user.to_dict()

    if selected_user['company_id'] is not None:
        selected_user['company'] = CommonUtils.find_company(selected_user['company_id']).to_dict()

        
        del selected_user['company']['address']
        del selected_user['company']['description']
    else:
        selected_user['company'] = None
    
    del selected_user['company_id']
    del selected_user['password']


    return make_response(selected_user)


@user_admin_bp.route('/<user_id>', methods=['PUT'])
@jwt_required()
@require_admin_perms()
def update_user(user_id):
    data = request.json

    if not RegexUtils.is_uuid_valid(user_id):
        raise ValidationException.InvalidUserID()

    update_profile_logic(
        {
            'all': [*user_profile_fields, 'password', 'is_admin', 'company_id'],
            'not_to_check': [*user_profile_fields_not_to_check, 'password'],
        },
        data,
        user_id,
        is_admin_request=True,
    )

    return ApiSuccessResponseMessages.USER_UPDATE_SUCCESSFUL.to_response()

@user_admin_bp.route('/<user_id>', methods=['DELETE'])
@jwt_required()
@require_admin_perms()
def delete_user(user_id):
    if not RegexUtils.is_uuid_valid(user_id):
        raise ValidationException.InvalidUserID()

    admin_user = request.current_user

    if user_id == admin_user:
        raise PermissionException.CannotDeleteOwnAccount()

    selected_user = CommonUtils.find_user_by_uuid(UUID(user_id))

    if not selected_user:
        raise NotFoundException.UserNotFound()

    db.session.delete(selected_user)
    db.session.commit()

    return ApiSuccessResponseMessages.USER_DELETE_SUCCESSFUL.to_response()