import phonenumbers
from database import db, User
from sqlalchemy import or_
from uuid import UUID

class CommonUtils:
    @staticmethod
    def find_user(identifier: str):
        return User.query.filter(
            or_(User.email == identifier, User.phone == identifier)
        ).first()

    @staticmethod
    def find_user_by_uuid(uuid : UUID):
        return User.query.get(uuid)