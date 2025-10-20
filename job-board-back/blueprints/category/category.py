from flask import Blueprint, request

from common.config import Config as cfg
from database import Category, db
from extensions import make_response

category_bp = Blueprint('category_bp', __name__, url_prefix=f'{cfg.FLASK_URL_PREFIX}/category')

@category_bp.route('', methods=['GET'])
def get_category():
    results = [item.to_dict() for item in Category.query.all()]

    return make_response(
        results
    )
