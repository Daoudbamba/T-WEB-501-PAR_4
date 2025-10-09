from datetime import datetime
from dateutil.tz import tzlocal

from flask import render_template
from flask_mail import Mail, Message

from common.common_utils import CommonUtils
from common.config import Config as cfg

mail = Mail()

def send_mail(recipients, subject, body) -> bool:
    try:
        msg = Message(
            sender=cfg.MAIL_USERNAME,
            subject=subject,
            html=body,
            recipients=recipients
        )
        mail.send(msg)
    except Exception as error:
        print(error)
        return False

    return True

def get_template_body(template_path, template_vars):
    template_path = 'email/{}.html'.format(template_path)
    template_vars['base_template_path'] = cfg.BASE_EMAIL_TEMPLATE_PATH
    template_vars |= get_global_variables()
    return render_template(template_path, **template_vars)

def send_password_change_mail(recipients):
    if cfg.NOTIF_TEST_MODE:
        return CommonUtils.send_discord_webhook_message(
            f"Password change for {' '.join(recipients)} with success",
        )
    else:
        body = get_template_body("password_change", {})
        subject = "Password successfully changed"
        return send_mail(recipients=recipients, subject=subject, body=body)

def send_password_reset_mail(recipients, link):
    if cfg.NOTIF_TEST_MODE:
        return CommonUtils.send_discord_webhook_message(
            f"Password reset for {' '.join(recipients)} with link : {link}",
        )
    else:
        body = get_template_body("password_reset", {
            "reset_link": link,
            "user_email": recipients[0],
            "expiration_time": CommonUtils.format_time(cfg.TIME_LIMIT_PASSWORD_RESET_TOKEN)
        })
        subject = "Password Reset Request"
        return send_mail(recipients=recipients, subject=subject, body=body)

def send_application_sent_mail(recipients, job_title, job_company_name):
    if cfg.NOTIF_TEST_MODE:
        return CommonUtils.send_discord_webhook_message(
            f"Application of {' '.join(recipients)} sent to {job_company_name} for {job_title} Job",
        )
    else:
        body = get_template_body("application_sent", {
            "job_company_name": job_company_name,
            "job_title": job_title,
        })
        subject = "Your Application Has Been Sent"
        return send_mail(recipients=recipients, subject=subject, body=body)

def get_global_variables() -> dict:
    date_now = datetime.now(tzlocal())

    date_format = "%d-%m-%Y UTC%z"
    hour_format = "%H:%M"

    return {
        'company_name': cfg.COMPANY_NAME,
        'company_address': cfg.COMPANY_ADDRESS,
        'support_email': cfg.SUPPORT_EMAIL,
        'date': date_now.strftime(date_format)[:-2], # Remove two last zero of UTC to look like UTC+XX
        'time': date_now.strftime(hour_format),
    }