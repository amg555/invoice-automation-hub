from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.config import settings
from .core.database import engine, Base
from .api import auth, invoices, export

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix=f"{settings.API_V1_STR}")
app.include_router(invoices.router, prefix=f"{settings.API_V1_STR}")
app.include_router(export.router, prefix=f"{settings.API_V1_STR}")

@app.get("/")
def root():
    return {"message": "Invoice Automation Hub API", "version": settings.VERSION}

@app.get("/health")
def health_check():
    return {"status": "healthy"}