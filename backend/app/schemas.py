
from datetime import datetime
from pydantic import BaseModel, EmailStr, Field

# Auth / User

class UserBase(BaseModel):
    email: EmailStr

class UserCreate(UserBase):
    password: str = Field(min_length=6)

class UserRead(UserBase):
    id: int
    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

# Crypto & analytics

class PriceSnapshotBase(BaseModel):
    asset: str
    currency: str = "USD"

class PriceSnapshotRead(PriceSnapshotBase):
    id: int
    price: float
    fetched_at: datetime
    class Config:
        orm_mode = True

class LivePriceResponse(BaseModel):
    asset: str
    currency: str
    price: float
    source: str
    fetched_at: datetime

class MovingAverageResponse(BaseModel):
    asset: str
    currency: str
    window: int
    moving_average: float | None

# Alerts

class AlertBase(BaseModel):
    asset: str
    currency: str = "USD"
    threshold_price: float
    direction: str

class AlertCreate(AlertBase):
    pass

class AlertRead(AlertBase):
    id: int
    is_triggered: bool
    class Config:
        orm_mode = True
