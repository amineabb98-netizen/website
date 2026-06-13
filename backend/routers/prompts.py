"""
Prompts Router — Generate formatted prompts from scene data + characters.
This is where the magic happens — the 7-part and 8-part formulas come to life.
"""

from fastapi import APIRouter, Depends, HTTPException
import aiosqlite

from models.database import get_db
from models.schemas import GeneratePromptRequest, GeneratePromptResponse
from services.prompt_engine import build_video_prompt, build_image_prompt

router = APIRouter()


@router.post("/generate", response_model=GeneratePromptResponse)
async def generate_prompt(data: GeneratePromptRequest, db: aiosqlite.Connection = Depends(get_db)):
    """
    Generate a complete formatted prompt for a scene.

    Takes the scene's partial data (camera, action, dialogue, etc.),
    combines it with the project's characters and style preset,
    and builds a full prompt following the 7-part (video) or 8-part (image) formula.
    """
    # Get the scene
    cursor = await db.execute("SELECT * FROM scenes WHERE id = ?", (data.scene_id,))
    scene = await cursor.fetchone()
    if not scene:
        raise HTTPException(status_code=404, detail="Scene not found")

    # Get the project (for style preset)
    cursor = await db.execute("SELECT * FROM projects WHERE id = ?", (scene["project_id"],))
    project = await cursor.fetchone()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    # Get the characters for this scene
    if data.character_ids:
        placeholders = ",".join("?" for _ in data.character_ids)
        cursor = await db.execute(
            f"SELECT * FROM characters WHERE id IN ({placeholders})",
            data.character_ids,
        )
    else:
        # Default: use all characters in the project
        cursor = await db.execute(
            "SELECT * FROM characters WHERE project_id = ?",
            (scene["project_id"],),
        )
    char_rows = await cursor.fetchall()
    characters = [{"name": c["name"], "description": c["description"]} for c in char_rows]

    # Build the prompt based on type
    if scene["prompt_type"] == "image":
        result = build_image_prompt(
            scene_number=scene["scene_number"],
            title=scene["title"] or "UNTITLED",
            camera=scene["camera"] or "",
            characters=characters,
            action=scene["action"] or "",
            environment=scene["environment"],
            style_preset=project["style_preset"],
            custom_style_lock=project["custom_style_lock"],
        )
    else:
        result = build_video_prompt(
            camera=scene["camera"] or "",
            characters=characters,
            action=scene["action"] or "",
            dialogue=scene["dialogue"],
            emotion=scene["emotion"],
            environment=scene["environment"],
            sound=scene["sound"],
            duration=scene["duration"] or 5,
            style_preset=project["style_preset"],
            custom_style_lock=project["custom_style_lock"],
            custom_negatives=project["custom_negatives"],
        )

    # Save the generated prompt back to the scene
    await db.execute(
        "UPDATE scenes SET full_prompt = ?, updated_at = datetime('now') WHERE id = ?",
        (result["full_prompt"], data.scene_id),
    )
    await db.commit()

    return GeneratePromptResponse(
        scene_id=data.scene_id,
        full_prompt=result["full_prompt"],
        prompt_type=result["prompt_type"],
        quality_score=result["quality_score"],
        missing_parts=result["missing_parts"],
        autoflow_ready=result["autoflow_ready"],
    )
