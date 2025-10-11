from uuid import UUID

from flask import Blueprint, request
from flask_jwt_extended import jwt_required
from werkzeug.security import check_password_hash, generate_password_hash

from blueprints.auth.logout import logout_logic
from database import db, ExpiredToken, TokenType
from common.common_utils import CommonUtils
from common.config import Config as cfg
from common.regex_utils import RegexUtils
from mail_manager.mail_manager import send_password_change_mail, send_password_reset_mail
from response.exceptions import validation as ValidationException
from response.exceptions import not_found as NotFoundException
from response.exceptions import authentication as AuthenticationException

from response.success.api_success import ApiSuccessResponseMessages
from api_token.passwordReset import get_email_by_token, generate_password_reset_link

password_bp = Blueprint('password_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/user')

@password_bp.route("/update-password", methods=['PUT'])
@jwt_required()
def update_password():
    user_uuid = request.current_user
    data = request.json

    # Check if all required fields exists
    if not all(key in data for key in ['old_password', 'new_password']):
        raise ValidationException.MissingFields()

    old_password = data['old_password']
    new_password = data['new_password']

    current_user = CommonUtils.find_user_by_uuid(UUID(user_uuid))

    # Check if user exists
    if not current_user:
        raise NotFoundException.UserNotFound()

    # Check if old password is correct
    if not check_password_hash(current_user.password, old_password):
        raise AuthenticationException.InvalidOldPassword()

    # Check if old and new password are not the same
    if old_password == new_password:
        raise ValidationException.PasswordChangeSameError()

    # Check if new password is valid
    if not RegexUtils.is_password_valid(new_password):
        raise ValidationException.PasswordFormatError()

    current_user.password = generate_password_hash(new_password)

    db.session.commit()

    send_password_change_mail([current_user.email])

    response = logout_logic(ApiSuccessResponseMessages.PASSWORD_CHANGE_SUCCESSFUL.to_response())

    return response


@password_bp.route("/reset-password", methods=['POST'])
def init_password_reset():
    data = request.json

    # Check if all required fiels exists
    if not all(key in data for key in ['user_email']):
        raise ValidationException.MissingFields()

    user_email = data['user_email']
    current_user = CommonUtils.find_user(user_email)

    if not current_user:
        raise NotFoundException.UserNotFound()

    reset_link = generate_password_reset_link(user_email)

    send_password_reset_mail([user_email], reset_link)

    return ApiSuccessResponseMessages.PASSWORD_RESET_INIT_SUCCESSFUL.to_response()


@password_bp.route("/reset-password/<string:token>", methods=['PUT'])
def apply_password_reset(token):
    data = request.json

    # Check if all required fiels exists
    if not all(key in data for key in ['new_password']):
        raise ValidationException.MissingFields()

    if CommonUtils.find_expired_token(token):
        raise AuthenticationException.InvalidPasswordForgotToken()

    new_password = data['new_password']

    user_email = get_email_by_token(token)
    current_user = CommonUtils.find_user(user_email)

    if not current_user:
        raise AuthenticationException.InvalidPasswordForgotToken()

    if check_password_hash(current_user.password, new_password):
        raise ValidationException.PasswordChangeSameError()

    if not RegexUtils.is_password_valid(new_password):
        raise ValidationException.PasswordFormatError()

    current_user.password = generate_password_hash(new_password)

    expired_token = ExpiredToken(
        token=token,
        type=TokenType.PASSWORD_RESET,
        user_id=current_user.id,
    )

    db.session.add(expired_token)

    db.session.commit()

    send_password_change_mail([current_user.email])

    return ApiSuccessResponseMessages.PASSWORD_RESET_SUCCESSFUL.to_response()
