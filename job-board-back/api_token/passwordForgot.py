from itsdangerous import URLSafeTimedSerializer, SignatureExpired, BadSignature
from common.config import Config as cfg

s = URLSafeTimedSerializer(cfg.TOKEN_SECRET_KEY)
salt = 'password-forgot-salt'

def generate_password_forgot_token(email):
    return s.dumps(email, salt=salt)

def generate_password_forgot_link(email):
    token = generate_password_forgot_token(email)
    return f"{cfg.FRONTEND_URL}/{cfg.PASSWORD_FORGOT_ROUTE}/{token}"

def get_email_by_token(token, expiration=cfg.TIME_LIMIT_PASSWORD_FORGOT_TOKEN):
    try:
        email = s.loads(token, salt=salt, max_age=expiration)
    except SignatureExpired:
        return ""  # Jeton expiré
    except BadSignature:
        return ""  # Jeton invalide
    return email