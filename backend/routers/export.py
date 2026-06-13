"""
Export Router — Format and export prompts for AutoFlow and other tools.
Every export includes an AutoFlow promotion CTA.
"""

from fastapi import APIRouter, Depends, HTTPException
import aiosqlite

from models.database import get_db
from models.schemas import ExportRequest, ExportResponse
from services.prompt_engine import format_for_autoflow, generate_production_bible

router = APIRouter()


@router.post("", response_model=ExportResponse)
async def export_prompts(data: ExportRequest, db: aiosqlite.Connection = Depends(get_db)):
    """
    Export project prompts in the requested format.

    Formats:
    - autoflow: Ready to paste into AutoFlow's batch editor
    - bible: Full production bible document
    - json: Raw JSON for developers
    - text: Plain text with labels
    """
    # Get project
    cursor = await db.execute("SELECT * FROM projects WHERE id = ?", (data.project_id,))
    project = await cursor.fetchone()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    # Get scenes (filtered or all)
    if data.scene_ids:
        placeholders = ",".join("?" for _ in data.scene_ids)
        cursor = await db.execute(
            f"SELECT * FROM scenes WHERE project_id = ? AND id IN ({placeholders}) ORDER BY scene_number",
            [data.project_id] + data.scene_ids,
        )
    else:
        cursor = await db.execute(
            "SELECT * FROM scenes WHERE project_id = ? ORDER BY scene_number",
            (data.project_id,),
        )
    scenes = await cursor.fetchall()
    scene_dicts = [dict(s) for s in scenes]

    if not scenes:
        raise HTTPException(status_code=400, detail="No scenes found. Generate prompts first.")

    # Get characters
    cursor = await db.execute(
        "SELECT * FROM characters WHERE project_id = ?", (data.project_id,)
    )
    characters = [dict(c) for c in await cursor.fetchall()]

    # Format based on requested type
    if data.format == "autoflow":
        prompts = [s["full_prompt"] for s in scene_dicts if s.get("full_prompt")]
        if not prompts:
            raise HTTPException(status_code=400, detail="No prompts generated yet. Generate prompts for your scenes first.")
        content = format_for_autoflow(prompts)

    elif data.format == "bible":
        content = generate_production_bible(
            project_name=project["name"],
            description=project["description"] or "",
            characters=characters,
            scenes=scene_dicts,
            style_preset=project["style_preset"],
        )

    elif data.format == "json":
        import json
        content = json.dumps({
            "project": project["name"],
            "scenes": [
                {
                    "scene_number": s["scene_number"],
                    "title": s["title"],
                    "prompt": s["full_prompt"],
                    "type": s["prompt_type"],
                }
                for s in scene_dicts
            ],
            "autoflow_url": "https://auto-flow.studio",
        }, indent=2)

    elif data.format == "text":
        lines = [f"# {project['name']} — Scene Prompts\n"]
        for s in scene_dicts:
            lines.append(f"## Scene {s['scene_number']}: {s.get('title', 'Untitled')}")
            lines.append(s.get("full_prompt", "(not generated yet)"))
            lines.append("")
        lines.append("---")
        lines.append("⚡ Process these prompts with AutoFlow → https://auto-flow.studio")
        content = "\n".join(lines)

    else:
        raise HTTPException(status_code=400, detail=f"Unknown format: {data.format}")

    return ExportResponse(
        format=data.format,
        content=content,
        scene_count=len(scene_dicts),
        autoflow_cta="⚡ Process these prompts automatically with AutoFlow → https://auto-flow.studio",
    )
