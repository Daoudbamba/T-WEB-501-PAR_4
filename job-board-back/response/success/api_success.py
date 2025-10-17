from response.apiResponse import ApiResponse
from flask import make_response, request


class SuccessResponse(ApiResponse):
    default_status_code = 200
    default_message = "Success"

    def __init__(self, message=None, status_code=None):
        self.status_code = status_code or self.default_status_code

        if message:
            self.message = message
        else:
            self.message = self.__class__.default_message


class ApiSuccessResponseMessages:
    SIGNUP_COMPLETE = SuccessResponse(
        message="User registered successfully",
        status_code=201
    )
    LOGIN_COMPLETE = SuccessResponse(
        message="Login Successful",
    )
    LOGOUT_COMPLETE = SuccessResponse(
        message="Successfully logged out.",
    )
    PROFILE_UPDATED_SUCCESSFUL = SuccessResponse(
        message="Profile updated successfully"
    )
    PASSWORD_CHANGE_SUCCESSFUL = SuccessResponse(
        message="Password change completed, you have to sign in again"
    )
    PASSWORD_RESET_INIT_SUCCESSFUL = SuccessResponse(
        message="Password reset initiated, please check the link to your mail"
    )
    PASSWORD_RESET_SUCCESSFUL = SuccessResponse(
        message="Your password reset request has been processed. Please log in again."
    )
    APPLICATION_SENT_SUCCESSFUL = SuccessResponse(
        message="Job Application sent successfully"
    )
    APPLICATION_STATUS_UPDATE_SUCCESSFUL = SuccessResponse(
        message="Application status update completed."
    )
    JOB_OFFER_UPDATE_SUCCESSFUL = SuccessResponse(
        message="Job Offer update completed."
    )
    JOB_OFFER_CREATION_SUCCESSFUL = SuccessResponse(
        message="Job Offer creation completed."
    )
    JOB_OFFER_DELETE_SUCCESSFUL = SuccessResponse(
        message="Job Offer deletion completed."
    )
    USER_CREATE_SUCCESSFUL = SuccessResponse(
        message="User creation completed."
    )
    USER_UPDATE_SUCCESSFUL = SuccessResponse(
        message="User update completed."
    )
    USER_DELETE_SUCCESSFUL = SuccessResponse(
        message="User deletion completed."
    )
    APPLICATION_UPDATE_SUCCESSFUL = SuccessResponse(
        message="Application update completed."
    )
    APPLICATION_DELETE_SUCCESSFUL = SuccessResponse(
        message="Application deletion completed."
    )
    CATEGORY_CREATION_SUCCESSFUL = SuccessResponse(
        message="Category creation completed."
    )
    CATEGORY_UPDATE_SUCCESSFUL = SuccessResponse(
        message="Category update completed."
    )
    CATEGORY_DELETE_SUCCESSFUL = SuccessResponse(
        message="Category deletion completed."
    )
    COMPANY_CREATION_SUCCESSFUL = SuccessResponse(
        message="Company creation completed."
    )
    COMPANY_UPDATE_SUCCESSFUL = SuccessResponse(
        message="Company update completed."
    )
    COMPANY_DELETE_SUCCESSFUL = SuccessResponse(
        message="Company deletion completed."
    )