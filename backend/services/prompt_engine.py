"""
Prompt Engine — Builds formatted prompts using the battle-tested formulas.

This is the brain of the whole operation. It takes a user's scene data
(camera, action, dialogue, etc.) + their saved characters + a style template,
and assembles a complete production-ready prompt.

Think of it like a recipe assembler:
- You provide the ingredients (scene details + characters)
- It follows the recipe (7-part or 8-part formula)
- Out comes a perfectly formatted prompt ready for AutoFlow
"""

from typing import Optional


# ============== STYLE PRESETS ==============
# These are your proven style-lock blocks from golden_rules.md

STYLE_PRESETS = {
    "pixar_3d": {
        "name": "Pixar 3D Animation",
        "style_lock": (
            "3D animation, Pixar-Dreamworks render quality, subsurface scattering on skin, "
            "large expressive eyes with visible catchlights, smooth stylized character surfaces, "
            "Octane render aesthetic, exaggerated cartoon proportions with oversized heads, "
            "vibrant saturated color palette"
        ),
        "negatives": "NOT photorealistic, NOT realistic skin, NOT live action, NOT 2D",
        "render_tag": "9:16 vertical, Pixar-quality hyper-realistic 3D render",
    },
    "anime": {
        "name": "Anime Style",
        "style_lock": (
            "2D anime art style, cel-shaded rendering, bold black outlines, "
            "large expressive anime eyes with detailed iris reflections, "
            "dynamic speed lines, vibrant saturated colors, Studio Ghibli quality"
        ),
        "negatives": "NOT photorealistic, NOT 3D rendered, NOT western cartoon, NOT chibi",
        "render_tag": "9:16 vertical, premium anime quality, clean line art",
    },
    "realistic": {
        "name": "Photorealistic",
        "style_lock": (
            "Photorealistic rendering, cinematic DOF, film grain, "
            "natural skin textures with pores and subsurface scattering, "
            "volumetric lighting, ray-traced reflections, ARRI Alexa camera look"
        ),
        "negatives": "NOT cartoon, NOT anime, NOT stylized, NOT flat shading",
        "render_tag": "9:16 vertical, photorealistic cinematic quality, 8K",
    },
    "clay": {
        "name": "Claymation / Stop-Motion",
        "style_lock": (
            "Claymation stop-motion style, visible fingerprint textures on clay surfaces, "
            "slightly rough edges, warm studio lighting, miniature set design, "
            "Aardman Animations quality, tactile material appearance"
        ),
        "negatives": "NOT smooth 3D, NOT photorealistic, NOT 2D, NOT digital",
        "render_tag": "9:16 vertical, stop-motion claymation quality",
    },
}


def get_style_preset(preset_key: str) -> dict:
    """Get a style preset by key. Falls back to pixar_3d if not found."""
    return STYLE_PRESETS.get(preset_key, STYLE_PRESETS["pixar_3d"])


# ============== VIDEO PROMPT BUILDER ==============
# Follows the 7-part formula from templates/video_prompt_template.md

def build_video_prompt(
    camera: str,
    characters: list[dict],  # [{"name": "Dexter", "description": "..."}]
    action: str,
    dialogue: Optional[str] = None,
    emotion: Optional[str] = None,
    environment: Optional[str] = None,
    sound: Optional[str] = None,
    duration: int = 5,
    style_preset: str = "pixar_3d",
    custom_style_lock: Optional[str] = None,
    custom_negatives: Optional[str] = None,
) -> dict:
    """
    Build a complete video prompt following the 7-part formula.

    Returns a dict with the full prompt + a quality score showing
    how many of the 7 parts were provided.
    """
    parts = []
    missing = []

    # 1. CAMERA
    if camera:
        parts.append(camera.rstrip(".") + ".")
    else:
        missing.append("camera direction")

    # 2. CHARACTER ID (full description for each character)
    if characters:
        char_descriptions = []
        for char in characters:
            char_descriptions.append(f"{char['name']}, {char['description']}")
        parts.append(" ".join(char_descriptions) + ".")
    else:
        missing.append("character ID")

    # 3. ACTION + BODY LANGUAGE
    if action:
        parts.append(action.rstrip(".") + ".")
    else:
        missing.append("action + body language")

    # 4. DIALOGUE WITH EMOTION
    if dialogue:
        if emotion:
            parts.append(f'He says {emotion} "{dialogue}"')
        else:
            parts.append(f'He says "{dialogue}"')
            missing.append("emotion tag for dialogue")
    # Dialogue is optional — some scenes are silent

    # 5. ENVIRONMENT
    if environment:
        parts.append(environment.rstrip(".") + ".")
    else:
        missing.append("environment detail")

    # 6. STYLE LOCK
    style = get_style_preset(style_preset)
    style_lock = custom_style_lock or style["style_lock"]
    negatives = custom_negatives or style["negatives"]
    parts.append(f"{style_lock}. {negatives}.")

    # 7. SOUND DESIGN + DURATION
    if sound:
        parts.append(f"{sound.rstrip('.')}. {duration} seconds.")
    else:
        parts.append(f"{duration} seconds.")
        missing.append("sound design")

    full_prompt = " ".join(parts)

    # Quality score: 7 parts total, how many did we hit?
    total_parts = 7
    filled_parts = total_parts - len(missing)
    quality_score = int((filled_parts / total_parts) * 100)

    return {
        "full_prompt": full_prompt,
        "quality_score": quality_score,
        "missing_parts": missing,
        "prompt_type": "video",
        "autoflow_ready": len(missing) <= 2,  # Still usable with minor gaps
    }


# ============== IMAGE PROMPT BUILDER ==============
# Follows the 8-part formula from templates/scene_image_prompt_template.md

def build_image_prompt(
    scene_number: int,
    title: str,
    camera: str,
    characters: list[dict],
    action: str,
    environment: Optional[str] = None,
    lighting: Optional[str] = None,
    style_preset: str = "pixar_3d",
    custom_style_lock: Optional[str] = None,
) -> dict:
    """
    Build a complete scene image prompt following the 8-part formula.
    """
    parts = []
    missing = []

    # 1. SCENE LABEL with REF tags
    char_names = " + ".join([c["name"] for c in characters]) if characters else "Unknown"
    parts.append(f"SCENE {scene_number} {title.upper() if title else 'UNTITLED'} — REF: {char_names}.")

    # 2. CAMERA / COMPOSITION
    if camera:
        parts.append(camera.rstrip(".") + ".")
    else:
        missing.append("camera composition")

    # 3. CHARACTER ID — FULL
    if characters:
        for char in characters:
            parts.append(f"{char['description']}.")
    else:
        missing.append("character ID")

    # 4. EXPRESSION + POSE
    if action:
        parts.append(action.rstrip(".") + ".")
    else:
        missing.append("expression + pose")

    # 5. KEY PROPS (embedded in environment for now)

    # 6. ENVIRONMENT
    if environment:
        parts.append(environment.rstrip(".") + ".")
    else:
        missing.append("environment detail")

    # 7. LIGHTING
    if lighting:
        parts.append(lighting.rstrip(".") + ".")
    else:
        missing.append("lighting")

    # 8. RENDER QUALITY TAG
    style = get_style_preset(style_preset)
    render_tag = custom_style_lock or style["render_tag"]
    lighting_note = lighting or "cinematic lighting"
    parts.append(f"{render_tag}, {lighting_note}. 8K detail.")

    full_prompt = " ".join(parts)

    total_parts = 8
    filled_parts = total_parts - len(missing)
    quality_score = int((filled_parts / total_parts) * 100)

    return {
        "full_prompt": full_prompt,
        "quality_score": quality_score,
        "missing_parts": missing,
        "prompt_type": "image",
        "autoflow_ready": len(missing) <= 2,
    }


# ============== AUTOFLOW EXPORT ==============

def format_for_autoflow(prompts: list[str]) -> str:
    """
    Format a list of prompts for AutoFlow's parser.

    AutoFlow rules:
    - Each prompt on one single line (no line breaks within)
    - One empty line between prompts
    - No square brackets
    - No headers, scene numbers, or labels (for video prompts)
    """
    # Clean each prompt
    cleaned = []
    for p in prompts:
        # Remove any square brackets (breaks AutoFlow parser)
        p = p.replace("[", "").replace("]", "")
        # Ensure single line
        p = " ".join(p.split())
        cleaned.append(p)

    # Join with double newline (empty line between each)
    return "\n\n".join(cleaned)


def generate_production_bible(
    project_name: str,
    description: str,
    characters: list[dict],
    scenes: list[dict],
    style_preset: str = "pixar_3d",
) -> str:
    """
    Generate a full production bible — a complete project document
    with cast list, scene breakdown, and production notes.
    """
    style = get_style_preset(style_preset)
    lines = []

    lines.append(f"# {project_name} — Production Bible")
    lines.append(f"Generated by Video Prompt Factory | ⚡ Powered by AutoFlow")
    lines.append("")
    lines.append(f"## Overview")
    lines.append(f"{description or 'No description provided.'}")
    lines.append("")

    # Cast list
    lines.append("## Cast")
    for char in characters:
        lines.append(f"### {char['name']}")
        lines.append(f"{char['description']}")
        lines.append("")

    # Style guide
    lines.append("## Style Guide")
    lines.append(f"**Preset:** {style['name']}")
    lines.append(f"**Style Lock:** {style['style_lock']}")
    lines.append(f"**Negatives:** {style['negatives']}")
    lines.append("")

    # Scene breakdown
    lines.append("## Scene Breakdown")
    for scene in scenes:
        num = scene.get("scene_number", "?")
        title = scene.get("title", "Untitled")
        lines.append(f"### Scene {num}: {title}")
        if scene.get("camera"):
            lines.append(f"**Camera:** {scene['camera']}")
        if scene.get("dialogue"):
            emotion = scene.get("emotion", "")
            lines.append(f'**Dialogue:** {emotion} "{scene["dialogue"]}"')
        if scene.get("duration"):
            lines.append(f"**Duration:** {scene['duration']}s")
        lines.append("")

    # AutoFlow section
    lines.append("---")
    lines.append("## Export to AutoFlow")
    lines.append("Copy the prompts below and paste them into AutoFlow's batch editor.")
    lines.append("⚡ Don't have AutoFlow? Install it free → https://auto-flow.studio")
    lines.append("")

    for scene in scenes:
        if scene.get("full_prompt"):
            lines.append(scene["full_prompt"])
            lines.append("")

    return "\n".join(lines)
