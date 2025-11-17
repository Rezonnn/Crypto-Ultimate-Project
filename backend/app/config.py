
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    app_name: str = "Ultimate Crypto Analytics Platform"
    api_v1_prefix: str = "/api"
    backend_cors_origins: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]
    jwt_secret_key: str = "super-secret-key-change-me"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 60
    database_url: str = "sqlite+aiosqlite:///./crypto.db"

    class Config:
        env_file = ".env"

settings = Settings()
