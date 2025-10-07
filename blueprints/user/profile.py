from uuid import UUID

from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from common.commonUtils import CommonUtils
from common.config import Config as cfg
from extensions import make_response
from response.exceptions import notFound as NotFoundException
from response.exceptions import validation as ValidationException

profile_bp = Blueprint('profile_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}')

@profile_bp.route('/profile')
@jwt_required()
def get_profile():
    user = CommonUtils.find_user_by_uuid(UUID(request.current_user))

    if not user:
        raise NotFoundException.UserNotFound()

    user = user.to_dict()
    del user['is_admin']
    del user['password']

    return make_response(user)

@profile_bp.route('/profile')
@jwt_required()
def update_profile():
    data = request.json
    required_fields = ['email', 'phone', 'first_name', 'last_name', 'bio']

    if not all(key in data for key in required_fields):
        raise ValidationException.MissingFields()

