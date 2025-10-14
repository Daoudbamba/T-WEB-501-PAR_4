from flask import Blueprint, request
from werkzeug.security import generate_password_hash

from common.common_utils import CommonUtils
from common.config import Config as cfg
from common.regex_utils import RegexUtils
from database import db, User
from response.exceptions import validation as ValidationException
from response.exceptions import conflict as ConflictException
from response.success.api_success import ApiSuccessResponseMessages

signup_bp = Blueprint('signup_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/auth/signup')

@signup_bp.route('', methods=['POST'])
def signup():
    data = request.json
    required_fields = ['email', 'password', 'phone', 'first_name', 'last_name', 'resume', 'bio', 'address']

    CommonUtils.check_required_fields(required_fields, data)

    email = data['email']
    password = data['password']
    phone = data['phone']
    first_name = data['first_name']
    last_name = data['last_name']
    resume = data['resume']
    bio = data.get('bio')
    address = data.get('address')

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

    if CommonUtils.find_user(email):
        raise ConflictException.EmailAlreadyExists()

    if CommonUtils.find_user(phone):
        raise ConflictException.PhoneAlreadyExists()

    new_user = User(
        email=email,
        password=generate_password_hash(password),
        phone=phone,
        first_name=first_name,
        last_name=last_name,
        resume=resume
    )
    db.session.add(new_user)
    db.session.commit()

    return ApiSuccessResponseMessages.SIGNUP_COMPLETE.to_response()
