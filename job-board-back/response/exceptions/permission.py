from response.exceptions.api_exception import ApiBaseException


class PermissionException(ApiBaseException):
    status_code = 403
    default_message = "Permission denied"
