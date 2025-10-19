from response.exceptions.api_exception import ApiBaseException


class AuthenticationException(ApiBaseException):
    status_code = 401
    default_message = "Not authenticated"


class InvalidPassword(AuthenticationException):
    default_message = "Invalid email or password"

class InvalidEmail(AuthenticationException):
    default_message = "Invalid email or password"

class UnAuthorized(AuthenticationException):
    default_message = "Unauthorized access, please log in"

class InvalidOldPassword(AuthenticationException):
    default_message = "Old password is invalid"

class InvalidPasswordForgotToken(AuthenticationException):
    default_message = "Invalid Token"