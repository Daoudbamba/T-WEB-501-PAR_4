import re
import traceback
from datetime import timedelta, datetime

from dateutil.tz import tzlocal
from flask import Flask, request
from flask_cors import CORS
from flask_jwt_extended import JWTManager, get_jwt, create_access_token, get_jwt_identity, set_access_cookies
from flask_migrate import Migrate
from werkzeug.exceptions import UnsupportedMediaType, MethodNotAllowed, NotFound, Unauthorized

from database import db

from common.config import Config as cfg
from mail_manager.mail_manager import mail
from extensions import get_app_current_user, make_response
from response.exceptions.api_exception import ApiBaseException
from response.exceptions import authentication as AuthenticationException


def create_app():
    app = Flask(__name__)

    origins = [url.strip() for url in re.split(r'[,\s]+', cfg.CORS_ORIGINS) if url.strip()]

    CORS(app, resources={r"/api/*": {
        "origins": origins,
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization", "Access-Control-Allow-Origin",
                          "Access-Control-Expose-Headers", "Access-Control-Allow-Credentials"],
        "expose_headers": ["Access-Control-Allow-Origin", "Set-Cookie"],
        "supports_credentials": True
    }})

    # Register blueprints
    from extensions import auto_register_blueprints
    auto_register_blueprints(
        app,
        blueprint_dir='blueprints',
        verbose=True
    )
    # Localhost in Docker enviromment reference to flask container himself no db container
    #app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///jobboard.db"
    app.config['SQLALCHEMY_DATABASE_URI'] = (f"mysql+pymysql://{cfg.MYSQL_USER}:{cfg.MYSQL_PASSWORD}"
                                             f"@{cfg.MYSQL_HOST}:{cfg.MYSQL_PORT}/{cfg.MYSQL_DATABASE}")
    app.config['SERVER_NAME'] = cfg.SERVER_NAME

    db.init_app(app)
    migrate = Migrate(app, db) # Gérer les migrations et modification de models

    app.config['JWT_TOKEN_LOCATION'] = ['cookies']
    app.config['JWT_COOKIE_CSRF_PROTECT'] = False
    app.config['JWT_COOKIE_SECURE'] = True
    app.config['JWT_COOKIE_SAMESITE'] = 'None'
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(seconds=cfg.TIME_LIMIT_EXPIRATION_ACCESS_TOKEN)
    app.config['JWT_SECRET_KEY'] = cfg.JWT_SECRET_KEY

    app.config['MAIL_SERVER'] = cfg.MAIL_SERVER
    app.config['MAIL_PORT'] = cfg.MAIL_PORT
    app.config['MAIL_USERNAME'] = cfg.MAIL_USERNAME
    app.config['MAIL_PASSWORD'] = cfg.MAIL_PASSWORD
    app.config['MAIL_USE_TLS'] = cfg.MAIL_USE_TLS
    app.config['MAIL_USE_SSL'] = cfg.MAIL_USE_SSL
    app.config['MAIL_DEBUG'] = cfg.MAIL_DEBUG

    jwt = JWTManager(app)
    mail.init_app(app)

    with app.app_context():
        db.create_all()

    @app.route(f'{cfg.FLASK_URL_PREFIX}/')
    def index():
        return "Hello World!"

    # JWT refresh middleware
    @app.after_request
    def refresh_expiring_jwts(response):
        try:
            exp_timestamp = get_jwt()["exp"]
            now = datetime.now(tzlocal())
            target_timestamp = datetime.timestamp(now + timedelta(seconds=cfg.TIME_LIMIT_REFRESH_ACCESS_TOKEN))
            if target_timestamp > exp_timestamp:
                access_token = create_access_token(identity=get_jwt_identity())
                set_access_cookies(response, access_token)
            return response
        except (RuntimeError, KeyError):
            return response

    # CORS middleware
    @app.after_request
    def add_cors_headers(response):
        origin = request.headers.get('Origin')
        if (app.testing or
                cfg.FLASK_DEBUG or
                (origin in origins)):
            response.headers['Access-Control-Allow-Origin'] = origin
            response.headers['Access-Control-Allow-Credentials'] = 'true'
            response.headers[
                'Access-Control-Allow-Headers'] = 'Content-Type, Authorization, Access-Control-Allow-Origin, Access-Control-Allow-Headers, Access-Control-Allow-Methods, Access-Control-Expose-Headers'
            response.headers['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE, OPTIONS'
        return response

    # Getting User UUID middleware
    @app.before_request
    def get_current_user():
        if request.method == 'OPTIONS':
            return
        request.current_user = get_app_current_user()

    # Exception middleware
    @app.errorhandler(ApiBaseException)
    def handle_api_exception(e):
        return e.to_response()

    @jwt.unauthorized_loader
    def handle_jwt_unauthorized(e):
        return AuthenticationException.UnAuthorized().to_response()

    @jwt.expired_token_loader
    def hande_jwt_expired(header, data):
        return AuthenticationException.UnAuthorized().to_response()

    @app.errorhandler(Unauthorized)
    def handle_app_unauthorized(e):
        return AuthenticationException.UnAuthorized().to_response()

    @app.errorhandler(UnsupportedMediaType)
    def handle_unsupported_media_type(e):
        return make_response(
            {'message': 'Invalid JSON provided'},
            415
        )

    @app.errorhandler(MethodNotAllowed)
    def handle_method_not_allowed(e):
        return make_response(
            {'message': 'Method not allowed'},
            405
        )

    @app.errorhandler(NotFound)
    def handle_not_found(e):
        return make_response(
            {'message': 'Resource not found'},
            404
        )

    @app.errorhandler(Exception)
    def handle_unexpected_error(e):
        print(f"Unexpected error: {type(e)}, {e}")
        print(traceback.format_exc())
        return make_response(
            {'message': 'Internal server error'},
            500
        )

    return app



if __name__ == '__main__':
    app = create_app()s
    app.run(host="0.0.0.0", debug=cfg.FLASK_DEBUG, port=cfg.APP_PORT)