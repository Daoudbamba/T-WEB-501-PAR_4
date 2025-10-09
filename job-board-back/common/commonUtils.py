import phonenumbers
from database import db, User
from sqlalchemy import or_
from uuid import UUID

class CommonUtils:
    # We can use the UUID parameter to search if a user exists with a identifier
    # Beside a existing one
    @staticmethod
    def find_user(identifier: str, user_uuid: UUID = None):
        query = User.query.filter(
            or_(User.email == identifier, User.phone == identifier)
        )

        if user_uuid:
            query = query.where(User.id != user_uuid)

        return query.first()

    @staticmethod
    def find_user_by_uuid(uuid : UUID):
        return User.query.get(uuid)

    @staticmethod
    def check_if_no_change_made(all_fields, new_data, old_data, fields_not_to_check=None):
        same_fields = []
        fields_not_to_check = fields_not_to_check if fields_not_to_check is not None else []

        for field in all_fields:
            if field in fields_not_to_check and field in new_data:
                pass
            elif field in new_data and old_data[field] == new_data.get(field):
                same_fields.append(field)

        return same_fields