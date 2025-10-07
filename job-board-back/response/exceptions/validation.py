from response.exceptions.apiException import ApiBaseException
from common.config import Config as cfg

class ValidationException(ApiBaseException):
    status_code = 400
    default_message = "Invalid input"

class MissingFields(ValidationException):
    default_message = "Missing required fields"

class EmailFormatError(ValidationException):
    default_message = "Invalid email format"

class PasswordFormatError(ValidationException):
    default_message = f"Password must be at least {cfg.MIN_PASSWORD_LENGTH} characters long and contain at least " \
              "one uppercase letter, one lowercase letter, one digit, one special character " \
              f"and max {cfg.MAX_PASSWORD_LENGTH} characters"

class PhoneFormatError(ValidationException):
    default_message = "Invalid phone number"

class NameFormatError(ValidationException):
    default_message = "Invalid name"