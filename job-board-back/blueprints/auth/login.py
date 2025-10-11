from flask import Blueprint, request
from flask_jwt_extended import create_access_token, set_access_cookies
from werkzeug.security import check_password_hash

from common.common_utils import CommonUtils
from common.config import Config as cfg
from response.exceptions import validation as ValidationException
from response.exceptions import authentication as AuthenticationException
from response.success.api_success import ApiSuccessResponseMessages

login_bp = Blueprint('login_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/auth')

@login_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    required_fields = ['email', 'password']

    if not all(key in data for key in required_fields):
        raise ValidationException.MissingFields()

    email = data['email']
    password = data['password']

    user = CommonUtils.find_user(email)

    if not user:
        raise AuthenticationException.InvalidEmail()

    if not check_password_hash(user.password, password):
        raise AuthenticationException.InvalidPassword()

    access_token_params = {
        'identity': user.id,
        'additional_claims': {
            'is_admin': user.is_admin,
        }
    }

    access_token = create_access_token(
        **access_token_params
    )

    response = ApiSuccessResponseMessages.LOGIN_COMPLETE.to_response()

    set_access_cookies(response, access_token)

    return response
