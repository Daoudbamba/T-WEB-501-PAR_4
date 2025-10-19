from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from common.common_utils import CommonUtils
from common.config import Config as cfg
from database import Category, db
from decorators import require_admin_perms
from extensions import make_pagination_response, make_response
from response.exceptions import not_found as NotFoundException
from response.exceptions import validation as ValidationException
from response.success.api_success import ApiSuccessResponseMessages

category_admin_bp = Blueprint('category_admin_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/admin/category')

@category_admin_bp.route('', methods=['POST'])
@jwt_required()
@require_admin_perms()
def create_category():
    data = request.json
    required_fields = ['name']

    CommonUtils.check_required_fields(required_fields, data)

    name = data.get('name')

    if not type(name) is str:
        raise ValidationException.InvalidCategoryName()

    category = Category(name=name)
    db.session.add(category)
    db.session.commit()

    return ApiSuccessResponseMessages.CATEGORY_CREATION_SUCCESSFUL.to_response()

@category_admin_bp.route('', methods=['GET'])
@jwt_required()
@require_admin_perms()
def get_category():
    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=10, type=int)

    pagination = db.paginate(
        db.select(Category),
        page=page,
        per_page=limit,
        error_out=False
    )

    results = [item.to_dict() for item in pagination.items]

    return make_pagination_response(
        pagination.page,
        pagination.per_page,
        pagination.total,
        results
    )

@category_admin_bp.route('/<int:id>', methods=['GET'])
@jwt_required()
@require_admin_perms()
def get_category_detail(id):
    category = CommonUtils.find_category(id)

    if not category:
        raise NotFoundException.CategoryNotFound()

    category = category.to_dict()

    return make_response(category)

def check_category_values(field, data):
    if field == 'name' and not type(data[field]) is str:
        raise ValidationException.InvalidCategoryName()

@category_admin_bp.route('/<int:id>', methods=['PUT'])
@jwt_required()
@require_admin_perms()
def update_category(id):
    data = request.json
    fields = ['name']

    category = CommonUtils.find_category(id)

    if not category:
        raise NotFoundException.CategoryNotFound()

    CommonUtils.update_sql_instance(
        fields,
        data,
        category,
        check_category_values
    )

    db.session.commit()

    return ApiSuccessResponseMessages.CATEGORY_UPDATE_SUCCESSFUL.to_response()

@category_admin_bp.route('/<int:id>', methods=['DELETE'])
@jwt_required()
@require_admin_perms()
def delete_category(id):
    category = CommonUtils.find_category(id)

    if not category:
        raise NotFoundException.CategoryNotFound()

    db.session.delete(category)
    db.session.commit()

    return ApiSuccessResponseMessages.CATEGORY_DELETE_SUCCESSFUL.to_response()
