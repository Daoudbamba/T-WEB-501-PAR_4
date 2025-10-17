from functools import partial

from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from common.common_utils import CommonUtils
from common.config import Config as cfg
from common.regex_utils import RegexUtils
from database import Company, db
from decorators import require_admin_perms
from extensions import make_pagination_response, make_response
from response.exceptions import not_found as NotFoundException
from response.exceptions import validation as ValidationException
from response.exceptions import conflict as ConflictException
from response.success.api_success import ApiSuccessResponseMessages

company_admin_bp = Blueprint('company_admin_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/admin/company')

@company_admin_bp.route('', methods=['POST'])
@jwt_required()
@require_admin_perms()
def create_company():
    data = request.json
    fields = ['name', 'address', 'website', 'logo', 'description', 'siret']
    new_company_data = {}

    CommonUtils.check_required_fields(fields, data)

    for field in fields:
        if field not in data:
            continue
        check_company_values(field, data)
        new_company_data[field] = data[field]

    company = Company(
        **new_company_data
    )
    db.session.add(company)
    db.session.commit()

    return ApiSuccessResponseMessages.COMPANY_CREATION_SUCCESSFUL.to_response()

@company_admin_bp.route('', methods=['GET'])
@jwt_required()
@require_admin_perms()
def get_company():
    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=10, type=int)

    pagination = db.paginate(
        db.select(Company),
        page=page,
        per_page=limit,
        error_out=False
    )

    results = [item.to_dict() for item in pagination.items]

    for item in results:
        del item['address']
        del item['description']
        del item['siret']

    return make_pagination_response(
        pagination.page,
        pagination.per_page,
        pagination.total,
        results
    )

@company_admin_bp.route('/<int:id>', methods=['GET'])
@jwt_required()
@require_admin_perms()
def get_company_detail(id):
    company = CommonUtils.find_company(id)

    if not company:
        raise NotFoundException.CompanyNotFound()

    company = company.to_dict()

    return make_response(company)

def check_company_values(field, data, company_id : int = None):
    if data[field] == "":
            data[field] = None
    if field == 'website' and data[field] is not None:
        if not RegexUtils.is_url_valid(data[field]):
            raise ValidationException.InvalidWebsiteLink()
    elif field == 'logo' and data[field] is not None:
        if not RegexUtils.is_url_valid(data[field]):
            raise ValidationException.InvalidLogoLink()
    elif field == 'siret' and data[field] is not None:
        if not RegexUtils.is_siret_valid(data[field]) or len(data[field]) != 14:
            raise ValidationException.InvalidSiretNumber()
        if CommonUtils.find_company_by_siret(data[field], company_id):
            raise ConflictException.CompanyAlreadyRegistered()
    else:
        if data[field] is not None and not type(data[field]) is str:
            raise ValidationException.InvalidStringValue(field)

@company_admin_bp.route('/<int:id>', methods=['PUT'])
@jwt_required()
@require_admin_perms()
def update_company(id):
    data = request.json
    fields = ['name', 'address', 'website', 'logo', 'description', 'siret']

    company = CommonUtils.find_company(id)

    if not company:
        raise NotFoundException.CompanyNotFound()
    
    check_func = partial(check_company_values, company_id=id)

    CommonUtils.update_sql_instance(
        fields,
        data,
        company,
        check_func
    )

    db.session.commit()

    return ApiSuccessResponseMessages.COMPANY_UPDATE_SUCCESSFUL.to_response()

@company_admin_bp.route('/<int:id>', methods=['DELETE'])
@jwt_required()
@require_admin_perms()
def delete_company(id):
    company = CommonUtils.find_company(id)

    if not company:
        raise NotFoundException.CompanyNotFound()

    db.session.delete(company)
    db.session.commit()

    return ApiSuccessResponseMessages.COMPANY_DELETE_SUCCESSFUL.to_response()
