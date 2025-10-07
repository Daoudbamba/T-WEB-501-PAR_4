from flask import Blueprint
from flask_jwt_extended import jwt_required, unset_jwt_cookies

from common.config import Config as cfg
from response.success.apiSuccess import ApiSuccessResponseMessages

logout_bp = Blueprint('logout_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/auth')

@logout_bp.route('/logout', methods=['POST'])
@jwt_required()
def logout():
    response = ApiSuccessResponseMessages.LOGOUT_COMPLETE.to_response()
    unset_jwt_cookies(response=response)
    print(response)
    return response