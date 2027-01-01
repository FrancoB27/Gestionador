from fastapi import FastAPI

from app.api.routes.health import router as health_router

app = FastAPI(
    title="Volunteer Coordination API",
    version="0.1.0",
    description="Initial API foundation. Business features are not implemented yet.",
)

app.include_router(health_router)
