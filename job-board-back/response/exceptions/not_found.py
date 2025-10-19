from response.exceptions.api_exception import ApiBaseException


class NotFoundException(ApiBaseException):
    status_code = 404
    default_message = "Not Found"


class UserNotFound(NotFoundException):
    default_message = "User not found"

class JobOfferNotFound(NotFoundException):
    default_message = "Job offer not found"

class CompanyNotFound(NotFoundException):
    default_message = "Company not found"

class ApplicationNotFound(NotFoundException):
    default_message = "Application not found"

class CategoryNotFound(NotFoundException):
    default_message = "Category not found"