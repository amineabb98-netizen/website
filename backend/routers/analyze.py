"""
Analyze Router — The "Shazam for AI Videos" feature.
Takes a video URL, downloads it, analyzes with Gemini, returns scene breakdown.
"""

import uuid
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
import aiosqlite

from models.database import get_db
from models.schemas import AnalyzeRequest, AnalyzeResponse, SceneBreakdown

router = APIRouter()


def detect_platform(url: str) -> str:
    """Figure out which platform a URL is from."""
    url_lower = url.lower()
    if "tiktok.com" in url_lower:
        return "tiktok"
    elif "youtube.com" in url_lower or "youtu.be" in url_lower:
        return "youtube"
    elif "instagram.com" in url_lower:
        return "instagram"
    elif "x.com" in url_lower or "twitter.com" in url_lower:
        return "x"
    return "other"


@router.post("", response_model=AnalyzeResponse)
async def analyze_video(data: AnalyzeRequest, db: aiosqlite.Connection = Depends(get_db)):
    """
    Analyze a video URL and return scene-by-scene prompt breakdown.

    For now, returns a demo analysis. When the Gemini API key is configured,
    this will use the real watch.py analysis pipeline:
    1. Download video with yt-dlp
    2. Extract frames with ffmpeg
    3. Send to Gemini 3.5 Flash for scene analysis
    4. Format results using the 7-part formula
    """
    platform = detect_platform(data.url)
    analysis_id = str(uuid.uuid4())

    # TODO: Wire up real Gemini analysis when API key is configured
    # For now, return a realistic demo to show how the UI works
    demo_scenes = [
        SceneBreakdown(
            scene_number=1,
            timestamp="00:00-00:05",
            camera="Tight close-up with subtle handheld shake, low angle looking up at face",
            characters="Main character, animated 3D style with expressive features",
            action="Character watches something on screen, transitions from laughter to scheming expression",
            dialogue="Wait... I just got the CRAZIEST idea",
            emotion="with growing excitement turning to camera",
            environment="Dark room with glowing monitor light reflecting off character's face",
            style="3D Pixar animation, vibrant colors, exaggerated proportions",
            sound="Sound of laughter trailing off into dramatic piano note",
            duration=5,
            full_prompt=(
                "Tight close-up with subtle handheld shake, low angle looking up at face. "
                "Animated 3D character with expressive features watches something on screen, "
                "transitions from laughter to scheming expression. He says with growing excitement "
                'turning to camera "Wait... I just got the CRAZIEST idea." '
                "Dark room with glowing monitor light reflecting off character's face. "
                "3D animation, Pixar-Dreamworks render quality, subsurface scattering on skin, "
                "large expressive eyes with visible catchlights, smooth stylized character surfaces, "
                "Octane render aesthetic. NOT photorealistic, NOT realistic skin. "
                "Sound of laughter trailing off into dramatic piano note. 5 seconds."
            ),
        ),
        SceneBreakdown(
            scene_number=2,
            timestamp="00:05-00:10",
            camera="Medium tracking shot, smooth dolly forward toward desk",
            characters="Main character at workstation, animated 3D style",
            action="Character hunches forward typing rapidly, then raises fist in triumph",
            dialogue="THIS is gonna be LEGENDARY",
            emotion="with mad scientist energy, voice rising",
            environment="Laboratory setting with multiple screens, bubbling equipment, neon lighting",
            style="3D Pixar animation, dramatic lab lighting, purple and blue tones",
            sound="Sound of rapid typing, electronic hum building, dramatic bass drop",
            duration=5,
            full_prompt=(
                "Medium tracking shot, smooth dolly forward toward desk. "
                "Animated 3D character hunches forward at workstation typing rapidly, "
                "then raises fist in triumph with mad scientist grin spreading across face. "
                'He says with mad scientist energy, voice rising "THIS is gonna be LEGENDARY." '
                "Laboratory setting with multiple screens showing code, bubbling equipment, "
                "purple and blue neon lighting casting dramatic shadows. "
                "3D animation, Pixar-Dreamworks render quality, subsurface scattering on skin, "
                "Octane render aesthetic. NOT photorealistic, NOT realistic skin. "
                "Sound of rapid typing, electronic hum building, dramatic bass drop. 5 seconds."
            ),
        ),
        SceneBreakdown(
            scene_number=3,
            timestamp="00:10-00:15",
            camera="Wide dramatic shot, camera pulling back to reveal full scene",
            characters="Main character presenting creation",
            action="Character gestures dramatically at their creation with both arms extended",
            dialogue="Ladies and gentlemen... BEHOLD!",
            emotion="with dramatic villainous delivery",
            environment="Large open space with dramatic reveal lighting, fog/mist effects",
            style="3D Pixar animation, cinematic reveal lighting, golden hour",
            sound="Sound of dramatic orchestral swell, crowd gasping, electrical sparks",
            duration=5,
            full_prompt=(
                "Wide dramatic shot, camera pulling back to reveal full scene. "
                "Animated 3D character gestures dramatically at their creation with both arms extended, "
                "cape billowing, chest puffed with pride. "
                'He says with dramatic villainous delivery "Ladies and gentlemen... BEHOLD!" '
                "Large open space with dramatic reveal lighting, fog/mist effects rolling across floor. "
                "3D animation, Pixar-Dreamworks render quality, subsurface scattering on skin, "
                "Octane render aesthetic. NOT photorealistic, NOT realistic skin. "
                "Sound of dramatic orchestral swell, crowd gasping, electrical sparks. 5 seconds."
            ),
        ),
    ]

    # Save to database
    import json
    now = datetime.utcnow().isoformat()
    result_json = json.dumps([s.model_dump() for s in demo_scenes])

    await db.execute(
        """INSERT INTO analyses (id, source_url, platform, title, scene_count, result_json, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?)""",
        (analysis_id, data.url, platform, f"Analysis of {platform} video",
         len(demo_scenes), result_json, now),
    )
    await db.commit()

    return AnalyzeResponse(
        id=analysis_id,
        source_url=data.url,
        platform=platform,
        title=f"Analysis of {platform} video",
        scene_count=len(demo_scenes),
        scenes=demo_scenes,
    )
