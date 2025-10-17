from uuid import UUID

import requests
from sqlalchemy import or_

from database import User, ExpiredToken, Company, Category, JobOffer, Application, db
from common.config import Config as cfg
from response.exceptions import not_found as NotFoundException
from response.exceptions import validation as ValidationException

class CommonUtils:

    @staticmethod
    def check_required_fields(fields, data):
        if not all(key in data for key in fields):
            raise ValidationException.MissingFields()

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
    def find_expired_token(token: str):
        return ExpiredToken.query.filter(ExpiredToken.token == token).first()

    @staticmethod
    def find_company(id : int):
        return Company.query.get(id)
    
    @staticmethod
    def find_company_by_siret(siret : str, company_id : int = None):
        query = Company.query.filter(Company.siret == siret)

        if company_id is not None:
            query = query.filter(Company.id != company_id)
        
        return query.first()

    @staticmethod
    def find_category(id: int):
        return Category.query.get(id)

    @staticmethod
    def find_job_offer(id: int):
        return JobOffer.query.get(id)

    @staticmethod
    def find_application(id: int):
        return Application.query.get(id)

    @staticmethod
    def check_if_user_already_applied(job_offer_id: int, user_id: UUID):
        return (Application.query.filter(Application.job_offer_id == job_offer_id)
                .where(Application.candidate_id == user_id).first())

    @staticmethod
    def get_company_job_offers(company_id: int, job_offer_id: int = None, just_query : bool = False):
        company = CommonUtils.find_company(company_id)

        if not company:
            raise NotFoundException.CompanyNotFound()

        query = JobOffer.query.filter(JobOffer.company_id == company.id)

        if job_offer_id is not None:
            query = query.filter(JobOffer.id == job_offer_id)

        job_offers = query.order_by(JobOffer.published_at.desc())

        if not just_query:
            job_offers = job_offers.all()

        return job_offers

    @staticmethod
    def find_candidate_application(job_offer_id: list[int], id : int):
        return Application.query.filter(
            Application.job_offer_id.in_(job_offer_id), Application.id == id
        ).first()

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

    @staticmethod
    def send_discord_webhook_message(content, embeds=None, attachments=None):
        if attachments is None:
            attachments = []
        if not cfg.DISCORD_WEBHOOK_URL:
            print("Error cannot send discord webhook message: Link not provided")
            return
        try:
            requests.post(
                cfg.DISCORD_WEBHOOK_URL,
                json={
                    'content': content,
                    'embeds': embeds,
                    'attachments': attachments
                }
            )
            return True
        except Exception as e:
            print(e)
            return False

    @staticmethod
    def format_time(seconds: int) -> str:
        intervals = (
            ('day', 86400),  # 60 * 60 * 24
            ('hour', 3600),  # 60 * 60
            ('minute`', 60),
            ('second', 1),
        )

        result = []
        for name, count in intervals:
            value = seconds // count
            if value:
                result.append(f"{value} {name}{'s' if value > 1 else ''}")
                seconds %= count

        return ', '.join(result) if result else '0 s'

    @staticmethod
    def update_sql_instance(fields, new_data, sql_instance, check_func):
        nb_changes = 0
        same_fields = CommonUtils.check_if_no_change_made(fields, new_data, sql_instance.to_dict())

        sent_fields = [field for field in fields if field in new_data]

        if same_fields and len(same_fields) == len(sent_fields):
            return

        for field in fields:
            if field not in new_data:
                continue
            check_func(field, new_data)
            setattr(sql_instance, field, new_data[field])
            nb_changes += 1

        if nb_changes == 0:
            raise ValidationException.NoChangeMade()

        db.session.commit()