from response.exceptions.api_exception import ApiBaseException


class ConflictException(ApiBaseException):
    status_code = 409
    default_message = "Cannot proceed because conflict occurred"

class EmailAlreadyExists(ConflictException):
    default_message = "Email already used"
    
class PhoneAlreadyExists(ConflictException):
    default_message = "Phone already used"

class UserAlreadyApplied(ConflictException):
    default_message = "You have already applied for this job"

class CompanyAlreadyRegistered(ConflictException):
    default_message = "Company already registered with this siret"