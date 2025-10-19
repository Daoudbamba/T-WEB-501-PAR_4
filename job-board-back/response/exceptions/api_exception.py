from response.apiResponse import ApiResponse


class ApiBaseException(Exception, ApiResponse):
    status_code = 500
    default_message = "Error happened"

    def __init__(self, message=None):
        self.status_code = self.__class__.status_code

        if message:
            self.message = message
        else:
            self.message = self.__class__.default_message

        super().__init__(self.message)