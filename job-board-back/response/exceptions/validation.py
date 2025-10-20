from response.exceptions.api_exception import ApiBaseException
from common.config import Config as cfg

class ValidationException(ApiBaseException):
    status_code = 400
    default_message = "Invalid input"

class MissingFields(ValidationException):
    default_message = "Missing required fields"

class SomeFieldsNotSupported(ValidationException):
    default_message = "Some fields are not supported"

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


class SomeFieldDidNotChange(ValidationException):
    def __init__(self, fields):
        self.fields = fields

    def to_response(self):

        # Format the fields, replacing underscores with spaces
        formatted_fields = [field.replace("_", " ") for field in self.fields]

        self.message = "No change made for some fields: " + ", ".join(formatted_fields)

        return super().to_response()


class InvalidBoolean(ValidationException):
    def __init__(self, field):
        self.field = field

    def to_response(self):
        self.message = "This field should be a Boolean : " + self.field

        return super().to_response()

class PasswordChangeSameError(ValidationException):
    default_message = "New and old password cannot be the same"

class InvalidPersonalInfo(ValidationException):
    default_message = "Invalid values on personal info"

class InvalidCoverLetter(ValidationException):
    default_message = "Invalid cover letter link"

class InvalidResume(ValidationException):
    default_message = "Invalid resume link"

class InvalidApplicationStatus(ValidationException):
    default_message = "Invalid application status"

class NoChangeMade(ValidationException):
    default_message = "No change made"

class InvalidJobOfferStatus(ValidationException):
    default_message = "Invalid job offer status"

class InvalidContractType(ValidationException):
    default_message = "Invalid contract type"

class InvalidSalary(ValidationException):
    default_message = "Invalid salary"

class InvalidCategory(ValidationException):
    default_message = "Invalid category"

class InvalidStringValue(ValidationException):
    def __init__(self, field):
        self.field = field

    def to_response(self):
        self.message = f"This field '{self.field}' have to be a string"
        return super().to_response()

class InvalidUserID(ValidationException):
    default_message = "Invalid user ID"

class InvalidCategoryName(ValidationException):
    default_message = "Invalid category name"

class InvalidCompanyName(ValidationException):
    default_message = "Invalid company name"

class InvalidBio(ValidationException):
    default_message = "Invalid bio"

class InvalidAddress(ValidationException):
    default_message = "Invalid address"

class InvalidWebsiteLink(ValidationException):
    default_message = "Invalid website link"

class InvalidLogoLink(ValidationException):
    default_message = "Invalid logo link"

class InvalidDescription(ValidationException):
    default_message = "Invalid description"

class InvalidSiretNumber(ValidationException):
    default_message = "Invalid siret number"
