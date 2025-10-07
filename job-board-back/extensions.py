import importlib
import os
from typing import List, Optional

from flask import Flask, Blueprint, jsonify, request
from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity


class DirectoryNotFoundError(Exception):
    pass


def auto_register_blueprints(
        app: Flask,
        blueprint_dir: str = "blueprints",
        recursive: bool = True,
        verbose: bool = False
) -> List[str]:
    """
    Automatically registers all Flask blueprints found in the specified directory.

    Args:
        app: The Flask application
        blueprint_dir: Directory containing the blueprints (default: "blueprints")
        recursive: If True, looks for blueprints in subdirectories
        verbose: If True, prints loading details

    Returns:
        List of loaded blueprint names
    """
    loaded_blueprints = []
    base_path = blueprint_dir

    def log(message: str) -> None:
        if verbose:
            print(f"[Blueprint Loader] {message}")

    def find_blueprint_files(directory: str) -> List[str]:
        blueprint_files = []
        for root, _, files in os.walk(directory):
            for file in files:
                if file.endswith('.py') and not file.startswith('__'):
                    full_path = os.path.join(root, file)
                    blueprint_files.append(os.path.relpath(full_path, base_path))
        return blueprint_files

    def import_blueprint(file_path: str) -> Optional[Blueprint]:
        try:
            # Convert file path to module path
            module_path = os.path.splitext(file_path)[0].replace(os.path.sep, '.')
            module_name = f"{blueprint_dir}.{module_path}"

            # Import the module
            module = importlib.import_module(module_name)

            # Look for Blueprint objects in the module
            for attr_name in dir(module):
                attr = getattr(module, attr_name)
                if isinstance(attr, Blueprint):
                    return attr

            log(f"No blueprint found in {file_path}")
            return None

        except Exception as e:
            log(f"Error loading {file_path}: {str(e)}")
            return None

    # Check if blueprint directory exists
    if not os.path.exists(base_path):
        raise DirectoryNotFoundError(
            f"Blueprint directory '{blueprint_dir}' does not exist"
        )

    # Find all Python files
    blueprint_files = find_blueprint_files(base_path) if recursive else [
        f for f in os.listdir(base_path)
        if f.endswith('.py') and not f.startswith('__')
    ]

    # Load and register each blueprint
    for file_path in blueprint_files:
        blueprint = import_blueprint(file_path)
        if blueprint:
            app.register_blueprint(blueprint)
            loaded_blueprints.append(blueprint.name)
            log(f"Loaded blueprint '{blueprint.name}' from {file_path}")

    if loaded_blueprints:
        log(f"Total blueprints loaded: {len(loaded_blueprints)}")
    else:
        log("No blueprints were loaded")

    return loaded_blueprints


def make_response(message, http_code = 200):
    response = jsonify(message)
    response.status = http_code
    response.headers.add('Access-Control-Allow-Origin', '*')
    return response


def is_authenticated_by_jwt():
    current_user = None
    try:
        if verify_jwt_in_request(optional=True) is not None:
            current_user = get_jwt_identity()
    except Exception as e:
        current_user = None

    if not current_user and request.headers and 'Authorization' in request.headers:
        try:
            auth_header = request.headers.get('Authorization')
            if auth_header and auth_header.startswith('Bearer '):
                from flask_jwt_extended import decode_token
                token = auth_header.split(' ')[1]
                decoded_token = decode_token(token)

                if decoded_token and 'sub' in decoded_token:
                    current_user = decoded_token['sub']
        except Exception as e:
            current_user = None

    return current_user


def get_app_current_user():
    current_user = None

    result = is_authenticated_by_jwt()

    if result:
        current_user = result

    return current_user

def make_pagination_response(page, limit, count, result):
    return make_response({
        'page': page,
        'limit': limit,
        'count': count,
        'result': result
    })