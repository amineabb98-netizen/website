"""
Database setup and models for Video Prompt Factory.
Uses SQLite for simplicity — no extra server needed.
"""

import aiosqlite
import os
from pathlib import Path

# Database file lives in backend/data/
DB_DIR = Path(__file__).parent.parent / "data"
DB_DIR.mkdir(exist_ok=True)
DB_PATH = DB_DIR / "vpf.db"


async def get_db():
    """Get a database connection. Used as a FastAPI dependency."""
    db = await aiosqlite.connect(str(DB_PATH))
    db.row_factory = aiosqlite.Row
    try:
        yield db
    finally:
        await db.close()


async def init_db():
    """Create all tables if they don't exist."""
    async with aiosqlite.connect(str(DB_PATH)) as db:
        await db.executescript("""
            -- Users (simple auth for now)
            CREATE TABLE IF NOT EXISTS users (
                id          TEXT PRIMARY KEY,
                email       TEXT UNIQUE NOT NULL,
                name        TEXT,
                password_hash TEXT,
                created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            -- Projects (like the user's projects/ folder)
            CREATE TABLE IF NOT EXISTS projects (
                id          TEXT PRIMARY KEY,
                user_id     TEXT REFERENCES users(id) ON DELETE CASCADE,
                name        TEXT NOT NULL,
                description TEXT,
                style_preset TEXT DEFAULT 'pixar_3d',
                custom_style_lock TEXT,
                custom_negatives TEXT,
                created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            -- Characters (saved character sheets per project)
            CREATE TABLE IF NOT EXISTS characters (
                id          TEXT PRIMARY KEY,
                project_id  TEXT REFERENCES projects(id) ON DELETE CASCADE,
                name        TEXT NOT NULL,
                description TEXT NOT NULL,
                ref_image_url TEXT,
                sort_order  INTEGER DEFAULT 0,
                created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            -- Scenes (each scene in a project)
            CREATE TABLE IF NOT EXISTS scenes (
                id          TEXT PRIMARY KEY,
                project_id  TEXT REFERENCES projects(id) ON DELETE CASCADE,
                scene_number INTEGER NOT NULL,
                title       TEXT,
                camera      TEXT,
                action      TEXT,
                dialogue    TEXT,
                emotion     TEXT,
                environment TEXT,
                sound       TEXT,
                duration    INTEGER DEFAULT 5,
                full_prompt TEXT,
                prompt_type TEXT DEFAULT 'video',
                created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            -- Templates (system + user custom)
            CREATE TABLE IF NOT EXISTS templates (
                id          TEXT PRIMARY KEY,
                user_id     TEXT,
                name        TEXT NOT NULL,
                type        TEXT NOT NULL DEFAULT 'video',
                style_lock  TEXT,
                negatives   TEXT,
                render_tag  TEXT,
                is_system   BOOLEAN DEFAULT FALSE,
                created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            -- Analyses (from the analyze video tool)
            CREATE TABLE IF NOT EXISTS analyses (
                id          TEXT PRIMARY KEY,
                user_id     TEXT,
                source_url  TEXT,
                platform    TEXT,
                title       TEXT,
                scene_count INTEGER,
                result_json TEXT,
                created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            -- Indexes for performance
            CREATE INDEX IF NOT EXISTS idx_projects_user ON projects(user_id);
            CREATE INDEX IF NOT EXISTS idx_characters_project ON characters(project_id);
            CREATE INDEX IF NOT EXISTS idx_scenes_project ON scenes(project_id);
            CREATE INDEX IF NOT EXISTS idx_analyses_user ON analyses(user_id);
        """)
        await db.commit()
        print("[OK] Database initialized successfully")
