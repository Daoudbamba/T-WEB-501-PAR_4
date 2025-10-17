from uuid import UUID

from flask import Blueprint, request
from flask_jwt_extended import jwt_required
from werkzeug.security import generate_password_hash

from common.common_utils import CommonUtils
from common.config import Config as cfg
from common.regex_utils import RegexUtils
from extensions import make_response
from response.exceptions import not_found as NotFoundException
from response.exceptions import validation as ValidationException
from response.exceptions import conflict as ConflictException
from database import db
from response.success.api_success import ApiSuccessResponseMessages

profile_bp = Blueprint('profile_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/profile')

user_profile_fields = ['email', 'phone', 'first_name', 'last_name', 'bio', 'address', 'resume']
user_profile_fields_not_to_check = []


def get_user_detail_logic(user_id):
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
        del selected_user['company']['siret']
        del selected_user['company']['created_at']
        del selected_user['company']['modified_at']
    else:
        selected_user['company'] = None
    
    del selected_user['company_id']
    del selected_user['password']

    return selected_user

@profile_bp.route('')
@jwt_required()
def get_profile():
    user = get_user_detail_logic(user_id=request.current_user)

    return make_response(user)


def update_profile_logic(fields_data, data, selected_user_uuid, is_admin_request=False):
    all_fields = fields_data['all']
    fields_not_to_check = fields_data.get('not_to_check', [])

    if not any(field in data for field in all_fields):
        raise ValidationException.MissingFields()

    current_user = CommonUtils.find_user_by_uuid(UUID(selected_user_uuid))

    if not current_user:
        raise NotFoundException.UserNotFound()

    phone = data.get('phone')
    email = data.get('email')
    first_name = data.get('first_name')
    last_name = data.get('last_name')
    password = data.get('password') if is_admin_request else None
    is_admin = data.get('is_admin') if is_admin_request else None
    resume = data.get('resume')
    current_user_uuid = current_user.id
    bio = data.get('bio')
    address = data.get('address')
    company_id = data.get('company_id') if is_admin_request else None

    print(is_admin)

    same_fields = CommonUtils.check_if_no_change_made(all_fields, data, current_user.to_dict(), fields_not_to_check)

    sent_fields = [field for field in all_fields if field in data and field not in fields_not_to_check]

    if same_fields and len(same_fields) == len(sent_fields):
        return

    if email:
        if CommonUtils.find_user(email, current_user_uuid):
            raise ConflictException.EmailAlreadyExists()

    if phone:
        if CommonUtils.find_user(phone, current_user_uuid):
            raise ConflictException.PhoneAlreadyExists()

    if first_name:
        if not RegexUtils.is_name_valid(first_name):
            raise ValidationException.NameFormatError()
        current_user.first_name = first_name

    if last_name:
        if not RegexUtils.is_name_valid(last_name):
            raise ValidationException.NameFormatError()
        current_user.last_name = last_name

    if password:
        if not RegexUtils.is_password_valid(password):
            raise ValidationException.PasswordFormatError()
        current_user.password = generate_password_hash(password)

    if email:
        if not RegexUtils.is_email_valid(email):
            raise ValidationException.EmailFormatError()
        current_user.email = email

    if phone:
        if not RegexUtils.is_phone_valid(phone):
            raise ValidationException.PhoneFormatError()
        current_user.phone = phone

    if resume:
        if not RegexUtils.is_url_valid(resume):
            raise ValidationException.InvalidResume()
        current_user.resume = resume

    if is_admin is not None:
        if type(is_admin) is not bool:
            raise ValidationException.InvalidBoolean('is_admin')
        current_user.is_admin = is_admin

    if company_id is not None:
        if not CommonUtils.find_company(company_id):
            raise NotFoundException.CompanyNotFound()
        current_user.company_id = company_id

    if bio:
        current_user.bio = bio

    if address:
        current_user.address = address

    db.session.commit()


@profile_bp.route('', methods=['PUT'])
@jwt_required()
def update_profile():
    current_user = request.current_user
    data = request.json

    update_profile_logic(
        {
            'all': user_profile_fields,
            'not_to_check': user_profile_fields_not_to_check,
        },
        data,
        current_user
    )
    return ApiSuccessResponseMessages.PROFILE_UPDATED_SUCCESSFUL.to_response()


