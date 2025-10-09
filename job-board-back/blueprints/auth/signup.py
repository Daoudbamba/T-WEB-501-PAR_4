from flask import Blueprint, request
from werkzeug.security import generate_password_hash

from common.common_utils import CommonUtils
from common.config import Config as cfg
from common.regex_utils import RegexUtils
from database import db, User
from response.exceptions import validation as ValidationException
from response.exceptions import conflict as ConflictException
from response.success.apiSuccess import ApiSuccessResponseMessages

signup_bp = Blueprint('signup_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/auth')

@signup_bp.route('/signup', methods=['POST'])
def signup():
    data = request.json
    required_fields = ['email', 'password', 'phone', 'first_name', 'last_name']

    if not all(key in data for key in required_fields):
        raise ValidationException.MissingFields()

    email = data['email']
    password = data['password']
    phone = data['phone']
    first_name = data['first_name']
    last_name = data['last_name']

    if not RegexUtils.is_email_valid(email):
        raise ValidationException.EmailFormatError()

    if not RegexUtils.is_password_valid(password):
        raise ValidationException.PasswordFormatError()

    if not RegexUtils.is_phone_valid(phone):
        raise ValidationException.PhoneFormatError()

    if not RegexUtils.is_name_valid(first_name) or not RegexUtils.is_name_valid(last_name):
        raise ValidationException.NameFormatError()

    if CommonUtils.find_user(email):
        raise ConflictException.EmailAlreadyExists()

    if CommonUtils.find_user(phone):
        raise ConflictException.PhoneAlreadyExists()

    new_user = User(
        email=email,
        password=generate_password_hash(password),
        phone=phone,
        first_name=first_name,
        last_name=last_name
    )
    db.session.add(new_user)
    db.session.commit()

    return ApiSuccessResponseMessages.SIGNUP_COMPLETE.to_response()
