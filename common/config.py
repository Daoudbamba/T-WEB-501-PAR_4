import json
import os
from dotenv import load_dotenv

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
    MIN_PASSWORD_LENGTH = int(get_env_variable('MIN_PASSWORD_LENGTH', default='8'))
    MAX_PASSWORD_LENGTH = int(get_env_variable('MAX_PASSWORD_LENGTH', default='32'))
    MIN_NAME_LENGTH = int(get_env_variable('MIN_NAME_LENGTH', default='1'))
    MAX_NAME_LENGTH = int(get_env_variable('MAX_NAME_LENGTH', default='100'))
    TIME_LIMIT_EXPIRATION_ACCESS_TOKEN = int(get_env_variable('TIME_LIMIT_EXPIRATION_ACCESS_TOKEN', default='3600'))