from itsdangerous import URLSafeTimedSerializer, SignatureExpired, BadSignature
from common.config import Config as cfg

s = URLSafeTimedSerializer(cfg.TOKEN_SECRET_KEY)
salt = 'password-reset-salt'

def generate_password_reset_token(email):
    return s.dumps(email, salt=salt)

def generate_password_reset_link(email):
    token = generate_password_reset_token(email)
    return f"{cfg.FRONTEND_URL}/{cfg.PASSWORD_RESET_ROUTE}/{token}"

def get_email_by_token(token, expiration=cfg.TIME_LIMIT_PASSWORD_RESET_TOKEN):
    try:
        email = s.loads(token, salt=salt, max_age=expiration)
    except SignatureExpired:
        return ""  # Jeton expiré
    except BadSignature:
        return ""  # Jeton invalide
    return email