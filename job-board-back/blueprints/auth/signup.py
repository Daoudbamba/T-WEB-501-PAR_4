from flask import Blueprint, request
from werkzeug.security import generate_password_hash

from common.common_utils import CommonUtils
from common.config import Config as cfg
from common.regex_utils import RegexUtils
from database import db, User
from response.exceptions import validation as ValidationException
from response.exceptions import conflict as ConflictException
from response.exceptions import not_found as NotFoundException
from response.success.api_success import ApiSuccessResponseMessages

signup_bp = Blueprint('signup_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/auth/signup')


def signup_logic(data, is_admin_request=False):
    """
    Logique de création d'utilisateur réutilisable
    Si is_admin_request=True, permet de définir is_admin et company_id
    """
    required_fields = ['email', 'password', 'phone', 'first_name', 'last_name', 'resume']

    CommonUtils.check_required_fields(required_fields, data)

    email = data['email']
    password = data['password']
    phone = data['phone']
    first_name = data['first_name']
    last_name = data['last_name']
    resume = data['resume']
    bio = data.get('bio')
    address = data.get('address')
    is_admin = data.get('is_admin', False) if is_admin_request else False
    company_id = data.get('company_id') if is_admin_request else None

    print(is_admin)

    # Validations
    if not RegexUtils.is_email_valid(email):
        raise ValidationException.EmailFormatError()

    if not RegexUtils.is_password_valid(password):
        raise ValidationException.PasswordFormatError()

    if not RegexUtils.is_phone_valid(phone):
        raise ValidationException.PhoneFormatError()

    if not RegexUtils.is_name_valid(first_name) or not RegexUtils.is_name_valid(last_name):
        raise ValidationException.NameFormatError()

    if not RegexUtils.is_url_valid(resume):
        raise ValidationException.InvalidResume()

    if bio is not None and not type(bio) is str:
        raise ValidationException.InvalidBio()

    if address is not None and not type(address) is str:
        raise ValidationException.InvalidAddress()

    if is_admin_request:
        if type(is_admin) is not bool:
            raise ValidationException.InvalidBoolean('is_admin')

        if company_id is not None:
            if not CommonUtils.find_company(company_id):
                raise NotFoundException.CompanyNotFound()

    # Check for existing user
    if CommonUtils.find_user(email):
        raise ConflictException.EmailAlreadyExists()

    if CommonUtils.find_user(phone):
        raise ConflictException.PhoneAlreadyExists()

    # Create user
    new_user = User(
        email=email,
        password=generate_password_hash(password),
        phone=phone,
        first_name=first_name,
        last_name=last_name,
        resume=resume,
        bio=bio,
        address=address,
        is_admin=is_admin,
        company_id=company_id
    )
    db.session.add(new_user)
    db.session.commit()


@signup_bp.route('', methods=['POST'])
def signup():
    data = request.json
    signup_logic(data, is_admin_request=False)
    return ApiSuccessResponseMessages.SIGNUP_COMPLETE.to_response()
