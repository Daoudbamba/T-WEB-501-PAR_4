import uuid
from email.policy import default
from enum import Enum, auto


from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.orm import DeclarativeBase
from sqlalchemy.sql import func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy_serializer import SerializerMixin
from common.config import Config as cfg


class DataEnum(Enum):
    def to_str(self):
        return self.name.title().replace("_", " ")

class ContractType(DataEnum):
    PERMANENT = 0
    FIXED_TERM = 1
    INTERNSHIP = 2
    FREELANCE = 3
    ALTERNANCE = 4

class JobOfferStatus(DataEnum):
    ACTIVE = 0
    EXPIRED = 1
    SUSPENDED = 2

class ApplicationStatus(DataEnum):
    PENDING = 0
    ACCEPTED = 1
    REJECTED = 2

class TokenType(DataEnum):
    PASSWORD_RESET = 0


class Base(DeclarativeBase):
    pass


db : SQLAlchemy = SQLAlchemy(model_class=Base)


class User(db.Model, SerializerMixin):
    __tablename__ = 'users'

    id = db.Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, unique=True, nullable=False)
    first_name = db.Column(db.String(cfg.MAX_NAME_LENGTH), nullable=False)
    last_name = db.Column(db.String(cfg.MAX_NAME_LENGTH), nullable=False)
    email = db.Column(db.String(cfg.MAIL_LENGTH), unique=True, nullable=False)
    password = db.Column(db.String(256), nullable=False)
    phone = db.Column(db.String(20), unique=True, nullable=False)
    created_at = db.Column(db.DateTime(timezone=True), server_default=func.now())
    modified_at = db.Column(db.DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    is_admin = db.Column(db.Boolean, nullable=False, default=False)
    bio = db.Column(db.Text)
    address = db.Column(db.String(cfg.ADDRESS_LENGTH), nullable=True)
    resume = db.Column(db.String(cfg.LINK_LENGTH), nullable=False)
    company_id = db.Column(
        db.Integer,
        db.ForeignKey('companies.id', onupdate="SET NULL", ondelete="SET NULL"),
        nullable=True
    )

    def __repr__(self):
        return f'<User {self.first_name}>'


class Company(db.Model, SerializerMixin):
    __tablename__ = 'companies'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(cfg.COMPANY_NAME_LENGTH), nullable=False)
    address = db.Column(db.String(cfg.LINK_LENGTH), nullable=False)
    siret = db.Column(db.String(cfg.SIRET_LENGTH), unique=True, nullable=False)
    website = db.Column(db.String(cfg.LINK_LENGTH), nullable=True)
    logo = db.Column(db.String(cfg.LINK_LENGTH), nullable=True)
    description = db.Column(db.Text)
    created_at = db.Column(db.DateTime(timezone=True), server_default=func.now())
    modified_at = db.Column(db.DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    def __repr__(self):
        return f'<Company {self.name}>'

class Category(db.Model, SerializerMixin):
    __tablename__ = 'categories'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(cfg.CATEGORY_NAME_LENGTH), nullable=False)


class JobOffer(db.Model, SerializerMixin):
    __tablename__ = 'job_offers'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    title = db.Column(db.String(cfg.JOB_OFFER_TITLE_LENGTH), nullable=False)
    description = db.Column(db.Text, nullable=False)
    salary = db.Column(db.Float, nullable=True)
    location = db.Column(db.String(cfg.LOCATION_LENGTH), nullable=False)
    contract_type = db.Column(db.Enum(ContractType), nullable=False)
    published_at = db.Column(db.DateTime(timezone=True), server_default=func.now())
    modified_at = db.Column(db.DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    status = db.Column(db.Enum(JobOfferStatus), default=JobOfferStatus.ACTIVE, nullable=False)
    category_id = db.Column(
        db.Integer,
        db.ForeignKey('categories.id', onupdate="SET NULL", ondelete="SET NULL"),
        nullable=True
    )
    company_id = db.Column(
        db.Integer,
        db.ForeignKey('companies.id', onupdate="CASCADE", ondelete="CASCADE"),
        nullable=False
    )

class Application(db.Model, SerializerMixin):
    __tablename__ = 'applications'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    candidate_id = db.Column(
        UUID(as_uuid=True),
        db.ForeignKey("users.id", onupdate="SET NULL", ondelete="SET NULL"),
        nullable=True
    )
    cover_letter = db.Column(db.Text, nullable=True)
    job_offer_id = db.Column(
        db.Integer,
        db.ForeignKey("job_offers.id", onupdate="CASCADE", ondelete="CASCADE"),
        nullable=False
    )
    resume = db.Column(db.String(cfg.LINK_LENGTH), nullable=False)
    status = db.Column(db.Enum(ApplicationStatus), default=ApplicationStatus.PENDING,nullable=False)
    applied_at = db.Column(db.DateTime(timezone=True), server_default=func.now())
    personal_info = db.Column(db.JSON, nullable=False)

class ExpiredToken(db.Model, SerializerMixin):
    __tablename__ = 'expired_tokens'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    token = db.Column(db.String(256), nullable=False)
    created_at = db.Column(db.DateTime(timezone=True), server_default=func.now())
    type = db.Column(db.Enum(TokenType), nullable=False)
    user_id = db.Column(
        UUID(as_uuid=True),
        db.ForeignKey("users.id", onupdate="SET NULL", ondelete="SET NULL"),
        nullable=True
    )