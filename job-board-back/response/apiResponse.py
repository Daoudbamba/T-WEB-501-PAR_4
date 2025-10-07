from extensions import make_response


class ApiResponse:
    status_code = 999
    message ="Some message"
    data = {}

    def to_response(self):
        return make_response(
            {
                'message': self.message,
                **self.data,
            },
            self.status_code,
        )