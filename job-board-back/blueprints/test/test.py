from uuid import UUID

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from common.common_utils import CommonUtils
from common.config import Config as cfg
from mail_manager.mail_manager import get_template_body, send_password_change_mail

test_route_bp = Blueprint('test_route_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}')

@test_route_bp.route('/public')
def public():
    print(request.method)
    print(request.url)
    print(request.headers)
    print(request.data)
    # Implement cookie-based authentication here
    # Check if the user has a valid cookie and log them in if it's valid
    # Might not be needed as long the JWT is valid
    # Might keep the Bearer Token in a HttpOnly cookie
    response = jsonify({'message': 'Public resource'})
    response.headers.add('Access-Control-Allow-Origin', '*')
    return response

@test_route_bp.route('/protected')
@jwt_required()
def protected():
    print(request.method)
    print(request.url)
    print(request.headers)
    print(request.data)
    current_user = request.current_user
    print(CommonUtils.find_user("chris@snowsky-dev.com", UUID(current_user)))
    send_password_change_mail(["chris@snowsky-dev.com"])

    return jsonify({'message': 'Protected route accessed by ' + current_user})