from uuid import UUID

from flask import Blueprint, request

from common.common_utils import CommonUtils
from common.config import Config as cfg
from common.regex_utils import RegexUtils
from database import Application, db, User
from extensions import is_authenticated_by_jwt
from mail_manager.mail_manager import send_application_sent_mail
from response.exceptions import validation as ValidationException
from response.exceptions import notFound as NotFoundException
from response.exceptions import conflict as ConflictException
from response.success.apiSuccess import ApiSuccessResponseMessages


application_bp = Blueprint('application_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/application')

@application_bp.route('', methods=['POST'])
def apply_to_job():
    data = request.json
    required_fields = ['job_offer_id']
    user_uuid = is_authenticated_by_jwt()
    personal_info = None
    resume = None
    current_user = None

    if not user_uuid:
        required_fields.append('personal_info')
        required_fields.append('resume')
    else:
        current_user = CommonUtils.find_user_by_uuid(UUID(user_uuid))
        if not current_user:
            raise NotFoundException.UserNotFound()
        else:
            personal_info = {
                'first_name': current_user.first_name,
                'last_name': current_user.last_name,
                'address': current_user.address if current_user.address is not None else '',
                'phone': current_user.phone,
                'email': current_user.email,
            }
            resume = current_user.resume

    # Check if all required fields exists
    if not all(key in data for key in required_fields):
        raise ValidationException.MissingFields()

    cover_letter = data.get('cover_letter')
    job_offer_id = data['job_offer_id']

    job_offer = CommonUtils.find_job_offer(job_offer_id)

    if not job_offer:
        raise NotFoundException.JobOfferNotFound()

    company = CommonUtils.find_company(job_offer.company_id)

    if not company:
        raise NotFoundException.CompanyNotFound()

    if not personal_info:
        personal_info = data['personal_info']
        personal_info['address'] = personal_info['address'] if personal_info.get('address') is not None else ''
        resume = data['resume']

    if not RegexUtils.is_personal_info_valid(personal_info):
        raise ValidationException.InvalidPersonalInfo()

    if not RegexUtils.is_phone_valid(personal_info['phone']):
        raise ValidationException.PhoneFormatError()

    if not RegexUtils.is_email_valid(personal_info['email']):
        raise ValidationException.EmailFormatError()

    if cover_letter and not RegexUtils.is_url_valid(cover_letter):
        raise ValidationException.InvalidCoverLetter()

    if not RegexUtils.is_url_valid(resume):
        raise ValidationException.InvalidResume()

    # Check if user already applied to this job
    if current_user and CommonUtils.check_if_user_already_applied(job_offer_id=job_offer.id, user_id=current_user.id):
        raise ConflictException.UserAlreadyApplied()

    new_application = Application(
        candidate_id=UUID(user_uuid) if user_uuid is not None else None,
        cover_letter=cover_letter,
        job_offer_id=job_offer_id,
        resume=resume,
        personal_info=personal_info
    )
    db.session.add(new_application)
    db.session.commit()

    send_application_sent_mail([personal_info['email']], job_offer.title, company.name)

    return ApiSuccessResponseMessages.APPLICATION_SENT_SUCCESSFUL.to_response()