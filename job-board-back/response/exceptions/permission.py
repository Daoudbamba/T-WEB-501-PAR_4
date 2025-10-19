from response.exceptions.api_exception import ApiBaseException


class PermissionException(ApiBaseException):
    status_code = 403
    default_message = "Permission denied"

class CannotDeleteOwnAccount(PermissionException):
    default_message = "You cannot delete your own account"