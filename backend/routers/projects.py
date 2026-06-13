"""
Projects Router — CRUD for user projects.
A project is like a folder for a video production (e.g., "Dexter RoboCop Referee").
"""

import uuid
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
import aiosqlite

from models.database import get_db
from models.schemas import ProjectCreate, ProjectResponse, ProjectUpdate

router = APIRouter()


@router.post("", response_model=ProjectResponse)
async def create_project(data: ProjectCreate, db: aiosqlite.Connection = Depends(get_db)):
    """Create a new project."""
    project_id = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()

    await db.execute(
        """INSERT INTO projects (id, name, description, style_preset,
           custom_style_lock, custom_negatives, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
        (project_id, data.name, data.description, data.style_preset,
         data.custom_style_lock, data.custom_negatives, now, now),
    )
    await db.commit()

    return ProjectResponse(
        id=project_id, name=data.name, description=data.description,
        style_preset=data.style_preset, custom_style_lock=data.custom_style_lock,
        custom_negatives=data.custom_negatives,
        character_count=0, scene_count=0, created_at=now, updated_at=now,
    )


@router.get("", response_model=list[ProjectResponse])
async def list_projects(db: aiosqlite.Connection = Depends(get_db)):
    """List all projects."""
    cursor = await db.execute(
        """SELECT p.*,
           (SELECT COUNT(*) FROM characters WHERE project_id = p.id) as character_count,
           (SELECT COUNT(*) FROM scenes WHERE project_id = p.id) as scene_count
           FROM projects p ORDER BY p.updated_at DESC"""
    )
    rows = await cursor.fetchall()
    return [
        ProjectResponse(
            id=r["id"], name=r["name"], description=r["description"],
            style_preset=r["style_preset"], custom_style_lock=r["custom_style_lock"],
            custom_negatives=r["custom_negatives"],
            character_count=r["character_count"], scene_count=r["scene_count"],
            created_at=r["created_at"], updated_at=r["updated_at"],
        )
        for r in rows
    ]


@router.get("/{project_id}", response_model=ProjectResponse)
async def get_project(project_id: str, db: aiosqlite.Connection = Depends(get_db)):
    """Get a single project by ID."""
    cursor = await db.execute(
        """SELECT p.*,
           (SELECT COUNT(*) FROM characters WHERE project_id = p.id) as character_count,
           (SELECT COUNT(*) FROM scenes WHERE project_id = p.id) as scene_count
           FROM projects p WHERE p.id = ?""",
        (project_id,),
    )
    r = await cursor.fetchone()
    if not r:
        raise HTTPException(status_code=404, detail="Project not found")

    return ProjectResponse(
        id=r["id"], name=r["name"], description=r["description"],
        style_preset=r["style_preset"], custom_style_lock=r["custom_style_lock"],
        custom_negatives=r["custom_negatives"],
        character_count=r["character_count"], scene_count=r["scene_count"],
        created_at=r["created_at"], updated_at=r["updated_at"],
    )


@router.patch("/{project_id}", response_model=ProjectResponse)
async def update_project(project_id: str, data: ProjectUpdate, db: aiosqlite.Connection = Depends(get_db)):
    """Update a project."""
    updates = {k: v for k, v in data.model_dump().items() if v is not None}
    if not updates:
        raise HTTPException(status_code=400, detail="No fields to update")

    updates["updated_at"] = datetime.utcnow().isoformat()
    set_clause = ", ".join(f"{k} = ?" for k in updates)
    values = list(updates.values()) + [project_id]

    await db.execute(f"UPDATE projects SET {set_clause} WHERE id = ?", values)
    await db.commit()

    return await get_project(project_id, db)


@router.delete("/{project_id}")
async def delete_project(project_id: str, db: aiosqlite.Connection = Depends(get_db)):
    """Delete a project and all its characters/scenes."""
    await db.execute("DELETE FROM scenes WHERE project_id = ?", (project_id,))
    await db.execute("DELETE FROM characters WHERE project_id = ?", (project_id,))
    await db.execute("DELETE FROM projects WHERE id = ?", (project_id,))
    await db.commit()
    return {"status": "deleted", "id": project_id}


# ============== CHARACTER ENDPOINTS (nested under projects) ==============

from models.schemas import CharacterCreate, CharacterResponse, CharacterUpdate


@router.post("/{project_id}/characters", response_model=CharacterResponse)
async def create_character(project_id: str, data: CharacterCreate, db: aiosqlite.Connection = Depends(get_db)):
    """Add a character to a project."""
    char_id = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()

    await db.execute(
        """INSERT INTO characters (id, project_id, name, description, ref_image_url, created_at)
           VALUES (?, ?, ?, ?, ?, ?)""",
        (char_id, project_id, data.name, data.description, data.ref_image_url, now),
    )
    await db.commit()

    return CharacterResponse(
        id=char_id, project_id=project_id, name=data.name,
        description=data.description, ref_image_url=data.ref_image_url, created_at=now,
    )


@router.get("/{project_id}/characters", response_model=list[CharacterResponse])
async def list_characters(project_id: str, db: aiosqlite.Connection = Depends(get_db)):
    """List all characters in a project."""
    cursor = await db.execute(
        "SELECT * FROM characters WHERE project_id = ? ORDER BY sort_order, created_at",
        (project_id,),
    )
    rows = await cursor.fetchall()
    return [
        CharacterResponse(
            id=r["id"], project_id=r["project_id"], name=r["name"],
            description=r["description"], ref_image_url=r["ref_image_url"],
            created_at=r["created_at"],
        )
        for r in rows
    ]


@router.delete("/{project_id}/characters/{char_id}")
async def delete_character(project_id: str, char_id: str, db: aiosqlite.Connection = Depends(get_db)):
    """Delete a character."""
    await db.execute("DELETE FROM characters WHERE id = ? AND project_id = ?", (char_id, project_id))
    await db.commit()
    return {"status": "deleted", "id": char_id}


# ============== SCENE ENDPOINTS (nested under projects) ==============

from models.schemas import SceneCreate, SceneResponse


@router.post("/{project_id}/scenes", response_model=SceneResponse)
async def create_scene(project_id: str, data: SceneCreate, db: aiosqlite.Connection = Depends(get_db)):
    """Add a scene to a project."""
    scene_id = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()

    await db.execute(
        """INSERT INTO scenes (id, project_id, scene_number, title, camera, action,
           dialogue, emotion, environment, sound, duration, prompt_type, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
        (scene_id, project_id, data.scene_number, data.title, data.camera,
         data.action, data.dialogue, data.emotion, data.environment,
         data.sound, data.duration, data.prompt_type, now, now),
    )
    await db.commit()

    return SceneResponse(
        id=scene_id, project_id=project_id, scene_number=data.scene_number,
        title=data.title, camera=data.camera, action=data.action,
        dialogue=data.dialogue, emotion=data.emotion, environment=data.environment,
        sound=data.sound, duration=data.duration, full_prompt=None,
        prompt_type=data.prompt_type, created_at=now,
    )


@router.get("/{project_id}/scenes", response_model=list[SceneResponse])
async def list_scenes(project_id: str, db: aiosqlite.Connection = Depends(get_db)):
    """List all scenes in a project, ordered by scene number."""
    cursor = await db.execute(
        "SELECT * FROM scenes WHERE project_id = ? ORDER BY scene_number",
        (project_id,),
    )
    rows = await cursor.fetchall()
    return [
        SceneResponse(
            id=r["id"], project_id=r["project_id"], scene_number=r["scene_number"],
            title=r["title"], camera=r["camera"], action=r["action"],
            dialogue=r["dialogue"], emotion=r["emotion"], environment=r["environment"],
            sound=r["sound"], duration=r["duration"], full_prompt=r["full_prompt"],
            prompt_type=r["prompt_type"], created_at=r["created_at"],
        )
        for r in rows
    ]
