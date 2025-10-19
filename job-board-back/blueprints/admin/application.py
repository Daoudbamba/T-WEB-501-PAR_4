from uuid import UUID

from flask import Blueprint, request
from flask_jwt_extended import jwt_required

from blueprints.application.candidate_application import apply_to_job_logic
from blueprints.job_offer.candidate_job_offer import get_job_offer_detail_logic
from common.common_utils import CommonUtils
from common.config import Config as cfg
from common.regex_utils import RegexUtils
from database import Application, db, ApplicationStatus
from decorators import require_admin_perms
from extensions import make_pagination_response, make_response
from response.exceptions import not_found as NotFoundException
from response.exceptions import validation as ValidationException
from response.success.api_success import ApiSuccessResponseMessages

application_admin_bp = Blueprint('application_admin_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/admin/application')

@application_admin_bp.route('', methods=['POST'])
@jwt_required()
@require_admin_perms()
def create_application():
    data = request.json

    apply_to_job_logic(
        data,
        is_admin_request=True,
        send_notification=data.get('send_notification', False)
    )

    return ApiSuccessResponseMessages.APPLICATION_SENT_SUCCESSFUL.to_response()

@application_admin_bp.route('', methods=['GET'])
@jwt_required()
@require_admin_perms()
def get_application():
    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=10, type=int)

    pagination = db.paginate(
        db.select(
            Application
        ).order_by(Application.applied_at.desc()),
        page=page,
        per_page=limit,
        error_out=False
    )
    results = [item.to_dict() for item in pagination.items]

    for item in results:
        item['job_offer'] = get_job_offer_detail_logic(item['job_offer_id'], simple_version=True)
        if item['candidate_id'] is not None:
            item['candidate'] = CommonUtils.find_user_by_uuid(UUID(item['candidate_id'])).to_dict()
            item['candidate'] = {
                'id': item['candidate_id'],
                'first_name': item['candidate']['first_name'],
                'last_name': item['candidate']['last_name'],
            }
        else:
            item['candidate'] = None

        del item['candidate_id']
        del item['job_offer_id']
        del item['cover_letter']

    return make_pagination_response(
        pagination.page,
        pagination.per_page,
        pagination.total,
        results
    )

@application_admin_bp.route('/<int:id>', methods=['GET'])
@jwt_required()
@require_admin_perms()
def get_application_detail(id):
    application = CommonUtils.find_application(id)

    if not application:
        raise NotFoundException.ApplicationNotFound()

    application = application.to_dict()

    application['job_offer'] = get_job_offer_detail_logic(application['job_offer_id'], simple_version=True)

    if application['candidate_id'] is not None:
        application['candidate'] = CommonUtils.find_user_by_uuid(UUID(application['candidate_id'])).to_dict()
        application['candidate'] = {
            'id': application['candidate_id'],
            'first_name': application['candidate']['first_name'],
            'last_name': application['candidate']['last_name'],
        }
    else:
        application['candidate'] = None

    del application['candidate_id']
    del application['job_offer_id']

    return make_response(application)

def check_application_values(field, data):
    if field == 'job_offer_id':
        if not CommonUtils.find_job_offer(data[field]):
            raise NotFoundException.JobOfferNotFound()
    elif field == 'resume':
        if not RegexUtils.is_url_valid(data[field]):
            raise ValidationException.InvalidResume()
    elif field == 'candidate_id':
        if data[field] is not None:
            if not RegexUtils.is_uuid_valid(data[field]):
                raise ValidationException.InvalidUserID()
            current_user = CommonUtils.find_user_by_uuid(UUID(data[field]))
            if not current_user:
                raise NotFoundException.UserNotFound()
            data[field] = UUID(data[field])
            data['personal_info'] = {
                'first_name': current_user.first_name,
                'last_name': current_user.last_name,
                'address': current_user.address if current_user.address is not None else '',
                'phone': current_user.phone,
                'email': current_user.email,
            }
    elif field == 'status':
        try:
            status = ApplicationStatus(data[field])
            data[field] = status
        except ValueError:
            raise ValidationException.InvalidApplicationStatus()
    elif field == 'personal_info':
        if not RegexUtils.is_personal_info_valid(data[field]):
            raise ValidationException.InvalidPersonalInfo()
    else:
        if not type(data[field]) is str:
            raise ValidationException.InvalidStringValue(field)


@application_admin_bp.route('/<int:id>', methods=['PUT'])
@jwt_required()
@require_admin_perms()
def update_application(id):
    data = request.json
    fields = ['candidate_id', 'cover_letter', 'resume', 'job_offer_id', 'status', 'personal_info']

    application = CommonUtils.find_application(id)

    if not application:
        raise NotFoundException.ApplicationNotFound()

    CommonUtils.update_sql_instance(
        fields,
        data,
        application,
        check_application_values
    )

    return ApiSuccessResponseMessages.APPLICATION_UPDATE_SUCCESSFUL.to_response()

@application_admin_bp.route('/<int:id>', methods=['DELETE'])
@jwt_required()
@require_admin_perms()
def delete_application(id):
    application = CommonUtils.find_application(id)

    if not application:
        raise NotFoundException.ApplicationNotFound()

    db.session.delete(application)
    db.session.commit()

    return ApiSuccessResponseMessages.APPLICATION_DELETE_SUCCESSFUL.to_response()