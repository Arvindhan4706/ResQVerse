from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "ResQVerse AI"
    SUPABASE_URL: str = ""
    SUPABASE_KEY: str = ""
    DATABASE_URL: str = "sqlite:///./resqverse.db"
    FIREBASE_CREDENTIALS: str = ""

    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()
