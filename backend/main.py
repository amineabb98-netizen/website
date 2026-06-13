"""
Video Prompt Factory — Backend API
FastAPI server that powers the prompt generation engine.
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from models.database import init_db
from routers import analyze, projects, prompts, templates, export

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Run startup/shutdown tasks."""
    # Startup: create database tables
    await init_db()
    print("[READY] Video Prompt Factory API is ready")
    yield
    # Shutdown: cleanup if needed
    print("[STOP] Shutting down...")


app = FastAPI(
    title="Video Prompt Factory API",
    description="Reverse-engineer AI videos into copy-paste prompts. Built for AutoFlow.",
    version="1.0.0",
    lifespan=lifespan,
)

# Allow the Next.js frontend to talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",       # Local development
        "https://videopromptfactory.com",  # Production (update with real domain)
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register all API route groups
app.include_router(analyze.router, prefix="/api/analyze", tags=["Analyze"])
app.include_router(projects.router, prefix="/api/projects", tags=["Projects"])
app.include_router(prompts.router, prefix="/api/prompts", tags=["Prompts"])
app.include_router(templates.router, prefix="/api/templates", tags=["Templates"])
app.include_router(export.router, prefix="/api/export", tags=["Export"])


@app.get("/")
async def root():
    return {
        "name": "Video Prompt Factory API",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs",
        "powered_by": "AutoFlow -- https://auto-flow.studio",
    }


@app.get("/health")
async def health():
    return {"status": "ok"}
