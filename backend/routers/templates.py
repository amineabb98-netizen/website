"""
Templates Router — Manage prompt templates (system + user custom).
System templates are your battle-tested 7-part and 8-part formulas.
Users can create their own custom templates too.
"""

import uuid
from datetime import datetime
from fastapi import APIRouter, Depends
import aiosqlite

from models.database import get_db
from models.schemas import TemplateResponse
from services.prompt_engine import STYLE_PRESETS

router = APIRouter()


@router.get("", response_model=list[TemplateResponse])
async def list_templates(db: aiosqlite.Connection = Depends(get_db)):
    """
    List all available templates.
    Returns system templates (from STYLE_PRESETS) + any user-created custom ones.
    """
    templates = []

    # System templates (built from your golden rules)
    for key, preset in STYLE_PRESETS.items():
        templates.append(TemplateResponse(
            id=f"system_{key}",
            name=preset["name"],
            type="video",
            style_lock=preset["style_lock"],
            negatives=preset["negatives"],
            render_tag=preset["render_tag"],
            is_system=True,
        ))

    # Also add image variants
    for key, preset in STYLE_PRESETS.items():
        templates.append(TemplateResponse(
            id=f"system_{key}_image",
            name=f"{preset['name']} (Image)",
            type="image",
            style_lock=preset["style_lock"],
            negatives=preset["negatives"],
            render_tag=preset["render_tag"],
            is_system=True,
        ))

    # User-created templates from database
    cursor = await db.execute("SELECT * FROM templates ORDER BY created_at DESC")
    rows = await cursor.fetchall()
    for r in rows:
        templates.append(TemplateResponse(
            id=r["id"],
            name=r["name"],
            type=r["type"],
            style_lock=r["style_lock"],
            negatives=r["negatives"],
            render_tag=r["render_tag"],
            is_system=bool(r["is_system"]),
        ))

    return templates


@router.get("/{template_id}", response_model=TemplateResponse)
async def get_template(template_id: str, db: aiosqlite.Connection = Depends(get_db)):
    """Get a single template by ID."""
    # Check system templates first
    if template_id.startswith("system_"):
        key = template_id.replace("system_", "").replace("_image", "")
        is_image = template_id.endswith("_image")
        if key in STYLE_PRESETS:
            preset = STYLE_PRESETS[key]
            return TemplateResponse(
                id=template_id,
                name=f"{preset['name']}{' (Image)' if is_image else ''}",
                type="image" if is_image else "video",
                style_lock=preset["style_lock"],
                negatives=preset["negatives"],
                render_tag=preset["render_tag"],
                is_system=True,
            )

    # Check database
    cursor = await db.execute("SELECT * FROM templates WHERE id = ?", (template_id,))
    r = await cursor.fetchone()
    if r:
        return TemplateResponse(
            id=r["id"], name=r["name"], type=r["type"],
            style_lock=r["style_lock"], negatives=r["negatives"],
            render_tag=r["render_tag"], is_system=bool(r["is_system"]),
        )

    from fastapi import HTTPException
    raise HTTPException(status_code=404, detail="Template not found")
