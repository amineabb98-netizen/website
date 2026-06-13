"""
Pydantic schemas for request/response validation.
Think of these as contracts — they define exactly what data goes in and out.
"""

from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime


# ============== PROJECTS ==============

class ProjectCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100, examples=["Dexter RoboCop Referee"])
    description: Optional[str] = Field(None, examples=["Dexter builds a robot referee for the World Cup"])
    style_preset: str = Field("pixar_3d", examples=["pixar_3d", "anime", "realistic", "custom"])
    custom_style_lock: Optional[str] = None
    custom_negatives: Optional[str] = None


class ProjectResponse(BaseModel):
    id: str
    name: str
    description: Optional[str]
    style_preset: str
    custom_style_lock: Optional[str]
    custom_negatives: Optional[str]
    character_count: int = 0
    scene_count: int = 0
    created_at: str
    updated_at: str


class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    style_preset: Optional[str] = None
    custom_style_lock: Optional[str] = None
    custom_negatives: Optional[str] = None


# ============== CHARACTERS ==============

class CharacterCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100, examples=["Dexter"])
    description: str = Field(..., min_length=10, examples=[
        "a small 8-year-old boy genius, Pixar 3D animated style with oversized round head, "
        "bright orange-red bowl cut hair, large purple round glasses with thick lenses, "
        "big bright blue eyes, pale peach skin, white lab coat over purple turtleneck, black rubber gloves"
    ])
    ref_image_url: Optional[str] = None


class CharacterResponse(BaseModel):
    id: str
    project_id: str
    name: str
    description: str
    ref_image_url: Optional[str]
    created_at: str


class CharacterUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    ref_image_url: Optional[str] = None


# ============== SCENES ==============

class SceneCreate(BaseModel):
    scene_number: int = Field(..., ge=1, le=50)
    title: Optional[str] = Field(None, examples=["THE MEME"])
    camera: Optional[str] = Field(None, examples=["Tight close-up with subtle handheld shake"])
    action: Optional[str] = Field(None, examples=["Dexter laughs then freezes mid-laugh"])
    dialogue: Optional[str] = Field(None, examples=["HAHAHA look at this goofy ass referee!"])
    emotion: Optional[str] = Field(None, examples=["with growing excitement"])
    environment: Optional[str] = Field(None, examples=["Secret underground lab with glowing monitors"])
    sound: Optional[str] = Field(None, examples=["Sound of laughter trailing off into a scheming hum"])
    duration: int = Field(5, ge=1, le=15)
    prompt_type: str = Field("video", pattern="^(video|image)$")


class SceneResponse(BaseModel):
    id: str
    project_id: str
    scene_number: int
    title: Optional[str]
    camera: Optional[str]
    action: Optional[str]
    dialogue: Optional[str]
    emotion: Optional[str]
    environment: Optional[str]
    sound: Optional[str]
    duration: int
    full_prompt: Optional[str]
    prompt_type: str
    created_at: str


class SceneUpdate(BaseModel):
    scene_number: Optional[int] = None
    title: Optional[str] = None
    camera: Optional[str] = None
    action: Optional[str] = None
    dialogue: Optional[str] = None
    emotion: Optional[str] = None
    environment: Optional[str] = None
    sound: Optional[str] = None
    duration: Optional[int] = None
    prompt_type: Optional[str] = None


# ============== ANALYZE ==============

class AnalyzeRequest(BaseModel):
    url: str = Field(..., examples=["https://www.tiktok.com/@user/video/123456"])


class SceneBreakdown(BaseModel):
    scene_number: int
    timestamp: str
    camera: str
    characters: str
    action: str
    dialogue: Optional[str]
    emotion: Optional[str]
    environment: str
    style: str
    sound: Optional[str]
    duration: int
    full_prompt: str


class AnalyzeResponse(BaseModel):
    id: str
    source_url: str
    platform: str
    title: str
    scene_count: int
    scenes: List[SceneBreakdown]


# ============== TEMPLATES ==============

class TemplateResponse(BaseModel):
    id: str
    name: str
    type: str
    style_lock: Optional[str]
    negatives: Optional[str]
    render_tag: Optional[str]
    is_system: bool


# ============== EXPORT ==============

class ExportRequest(BaseModel):
    project_id: str
    format: str = Field("autoflow", pattern="^(autoflow|bible|json|text)$")
    scene_ids: Optional[List[str]] = None  # None = all scenes


class ExportResponse(BaseModel):
    format: str
    content: str
    scene_count: int
    autoflow_cta: str = "Process these prompts automatically with AutoFlow -> https://auto-flow.studio"


# ============== PROMPT GENERATION ==============

class GeneratePromptRequest(BaseModel):
    scene_id: str
    character_ids: List[str] = []  # Which characters appear in this scene
    template_id: Optional[str] = None  # Which template to use


class GeneratePromptResponse(BaseModel):
    scene_id: str
    full_prompt: str
    prompt_type: str
    quality_score: int = Field(..., ge=0, le=100, description="How well the prompt follows the formula")
    missing_parts: List[str] = []  # e.g., ["sound design", "body language"]
    autoflow_ready: bool = True
