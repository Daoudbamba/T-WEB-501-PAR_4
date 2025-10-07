import phonenumbers

from common.config import Config as cfg
import re

email_regex = r'^[\w\.-]+@[\w\.-]+\.\w+$'
password_regex = (
r'^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z\d]).{{{min_password_length},{max_password_length}}}$'
.format(
    min_password_length=cfg.MIN_PASSWORD_LENGTH,
    max_password_length=cfg.MAX_PASSWORD_LENGTH
))
phone_number_regex = r'^\+(\d{1,3})[-. ]?((\(\d{1,4}\))|\d{1,4})[-. ]?\d{1,4}[-. ]?\d{1,4}[-. ]?\d{1,9}$'
name_regex = (
r"^(?=.{{{min_name_length},{max_name_length}}}$)[a-zA-ZÀ-ÖØ-öø-ÿ-]+(?:[ '][a-zA-ZÀ-ÖØ-öø-ÿ-]+)*$"
.format(
    min_name_length=cfg.MIN_NAME_LENGTH,
    max_name_length=cfg.MAX_NAME_LENGTH
))

class RegexUtils:
    @staticmethod
    def is_password_valid(password):
        return re.match(password_regex, password) and len(password) >= 8

    @staticmethod
    def is_email_valid(email):
        return re.match(email_regex, email)

    @staticmethod
    def is_phone_valid(phone):
        result = False
        try:
            parsed_number = phonenumbers.parse(phone)
            result = phonenumbers.is_valid_number(parsed_number)
        except phonenumbers.phonenumberutil.NumberParseException:
            print(f'Phone number parsing failed for {phone}, maybe this number is not valid')
        finally:
            return result

    @staticmethod
    def is_name_valid(name):
        return re.match(name_regex, name)

    @staticmethod
    def is_int(value):
        try:
            int(value)
            return True
        except ValueError:
            return False

    @staticmethod
    def is_float(value):
        try:
            float(value)
            return True
        except ValueError:
            return False