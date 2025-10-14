import json
import os
from dotenv import load_dotenv, dotenv_values

load_dotenv()

class Config:
    @staticmethod
    def get_env_variable(name, default=None, required=False):
        value = os.getenv(name, default)
        if value is None:
            print(f"⚠️ Attention⚠️ : La variable d'environnement '{name}' n'a pas été trouvée.")
        return value

    # Flask
    APP_PORT = get_env_variable('APP_PORT')
    SERVER_NAME = get_env_variable('SERVER_NAME')
    FLASK_URL_PREFIX = get_env_variable('FLASK_URL_PREFIX', default='/api/v1')
    FLASK_DEBUG = bool(int(get_env_variable('FLASK_DEBUG', default='0')))
    CORS_ORIGINS = get_env_variable('CORS_ORIGINS', default='http://localhost:*')
    JWT_SECRET_KEY = get_env_variable("JWT_SECRET_KEY")
    TOKEN_SECRET_KEY = get_env_variable("TOKEN_SECRET_KEY")
    COMPANY_NAME_LENGTH = int(get_env_variable("COMPANY_NAME_LENGTH", default='150'))
    CATEGORY_NAME_LENGTH = int(get_env_variable("CATEGORY_NAME_LENGTH", default='150'))
    JOB_OFFER_TITLE_LENGTH = int(get_env_variable("JOB_OFFER_TITLE_LENGTH", default='150'))
    LOCATION_LENGTH = int(get_env_variable("LOCATION_LENGTH", default='150'))
    ADDRESS_LENGTH = int(get_env_variable("ADDRESS_LENGTH", default='256'))
    MAIL_LENGTH = int(get_env_variable("MAIL_LENGTH", default='80'))
    PHONE_LENGTH = int(get_env_variable("PHONE_LENGTH", default='20'))
    LINK_LENGTH= int(get_env_variable("LINK_LENGTH", default='256'))
    MIN_PASSWORD_LENGTH = int(get_env_variable('MIN_PASSWORD_LENGTH', default='8'))
    MAX_PASSWORD_LENGTH = int(get_env_variable('MAX_PASSWORD_LENGTH', default='32'))
    MIN_NAME_LENGTH = int(get_env_variable('MIN_NAME_LENGTH', default='1'))
    MAX_NAME_LENGTH = int(get_env_variable('MAX_NAME_LENGTH', default='100'))
    SIRET_LENGTH = int(get_env_variable('SIRET_LENGTH', default='14'))
    TIME_LIMIT_EXPIRATION_ACCESS_TOKEN = int(get_env_variable('TIME_LIMIT_EXPIRATION_ACCESS_TOKEN', default='3600'))
    TIME_LIMIT_REFRESH_ACCESS_TOKEN = int(get_env_variable('TIME_LIMIT_REFRESH_ACCESS_TOKEN', default='900'))
    COMPANY_NAME = get_env_variable('COMPANY_NAME', default='Some company')
    COMPANY_ADDRESS = get_env_variable('COMPANY_ADDRESS', default='Some address')
    SUPPORT_EMAIL = get_env_variable('SUPPORT_EMAIL', default='email@email.com')
    NOTIF_TEST_MODE = bool(int(get_env_variable('NOTIF_TEST_MODE', default='0')))

    # Frontend
    FRONTEND_URL = get_env_variable('FRONTEND_URL', default='http://frontend.com')
    PASSWORD_RESET_ROUTE = get_env_variable('PASSWORD_RESET_ROUTE', default='/')
    TIME_LIMIT_PASSWORD_RESET_TOKEN = int(get_env_variable('TIME_LIMIT_PASSWORD_RESET_TOKEN', default='3600'))

    # MySQL
    MYSQL_ROOT_PASSWORD = get_env_variable('MYSQL_ROOT_PASSWORD')
    MYSQL_DATABASE = get_env_variable('MYSQL_DATABASE')
    MYSQL_USER = get_env_variable('MYSQL_USER')
    MYSQL_PASSWORD = get_env_variable('MYSQL_PASSWORD')
    MYSQL_HOST = get_env_variable('MYSQL_HOST', default='localhost')
    MYSQL_PORT = get_env_variable('MYSQL_PORT', default='3306')

    # Mail
    BASE_EMAIL_TEMPLATE_PATH = get_env_variable('BASE_EMAIL_TEMPLATE_PATH', 'email/base.html')
    MAIL_SERVER = get_env_variable('MAIL_SERVER')
    MAIL_USERNAME = get_env_variable('MAIL_USERNAME')
    MAIL_PORT = int(get_env_variable('MAIL_PORT'))
    MAIL_PASSWORD =get_env_variable('MAIL_PASSWORD')
    MAIL_USE_TLS = bool(int(get_env_variable('MAIL_USE_TLS', default='1')))
    MAIL_USE_SSL = bool(int(get_env_variable('MAIL_USE_SSL', default='0')))
    MAIL_DEBUG = bool(int(get_env_variable('MAIL_DEBUG', default='0')))

    # Discord
    DISCORD_WEBHOOK_URL = get_env_variable('DISCORD_WEBHOOK_URL')