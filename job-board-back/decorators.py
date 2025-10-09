from functools import wraps
from uuid import UUID

from flask import request
from flask_jwt_extended import get_jwt

from common.common_utils import CommonUtils
from extensions import make_response


def require_admin_perms():
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            user = CommonUtils.find_user_by_uuid(UUID(request.current_user))

            # assez particulier ici parce que si l'utilisateur est authentifié
            # Et qu'on arrive pas à retrouver l'utilisateur, c'est pas tant une erreur côté client
            # Plus côté serveur
            if not user:
                return make_response({'message': "User not found"}, 404)

            if not user.is_admin:
                return make_response({'message': "Unauthorized access"}, 403)

            return f(*args, **kwargs)

        return decorated_function

    return decorator
