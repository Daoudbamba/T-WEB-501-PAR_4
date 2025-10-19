from functools import wraps
from uuid import UUID

from flask import request
from flask_jwt_extended import get_jwt

from common.common_utils import CommonUtils
from extensions import make_response
from response.exceptions import not_found as NotFoundException
from response.exceptions.permission import PermissionException


def require_admin_perms():
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            user = CommonUtils.find_user_by_uuid(UUID(request.current_user))

            # assez particulier ici parce que si l'utilisateur est authentifié
            # Et qu'on arrive pas à retrouver l'utilisateur, c'est pas tant une erreur côté client
            # Plus côté serveur
            if not user:
                raise NotFoundException.UserNotFound()

            if not user.is_admin:
                raise PermissionException()

            return f(*args, **kwargs)

        return decorated_function

    return decorator

def require_recruiter_perms():
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            current_user = CommonUtils.find_user_by_uuid(UUID(request.current_user))

            if not current_user:
                raise NotFoundException.UserNotFound()

            if not current_user.company_id:
                raise PermissionException()

            return f(*args, **kwargs)
        return decorated_function

    return decorator
