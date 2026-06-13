"""Quick test script to verify the full API workflow."""
import urllib.request
import json


def api(method, path, body=None):
    data = json.dumps(body).encode() if body else None
    req = urllib.request.Request(
        f"http://localhost:8000{path}",
        data=data,
        headers={"Content-Type": "application/json"} if data else {},
        method=method,
    )
    resp = urllib.request.urlopen(req)
    return json.loads(resp.read())


print("=" * 60)
print("VIDEO PROMPT FACTORY — API Test")
print("=" * 60)

# 1. Create project
project = api("POST", "/api/projects", {
    "name": "Dexter RoboCop Referee",
    "description": "Dexter builds a robot referee for the World Cup",
    "style_preset": "pixar_3d",
})
pid = project["id"]
print(f"\n1. PROJECT CREATED: {project['name']} ({pid[:8]}...)")

# 2. Add character
char = api("POST", f"/api/projects/{pid}/characters", {
    "name": "Dexter",
    "description": (
        "a small 8-year-old boy genius, Pixar 3D animated style with "
        "oversized round head, bright orange-red bowl cut hair, large "
        "oversized purple round glasses with thick lenses, big blue eyes, "
        "white lab coat over purple turtleneck, black rubber gloves"
    ),
})
cid = char["id"]
print(f"2. CHARACTER ADDED: {char['name']} ({cid[:8]}...)")

# 3. Add scene
scene = api("POST", f"/api/projects/{pid}/scenes", {
    "scene_number": 1,
    "title": "THE MEME",
    "camera": "Tight close-up with subtle handheld shake, low angle looking up at face",
    "action": (
        "Dexter watches a holographic meme screen showing a football referee, "
        "laughing hysterically then freezing mid-laugh into an evil scheming grin"
    ),
    "dialogue": "HAHAHA look at this goofy ass referee! Hold on. A robot referee? I just got the most DIABOLICAL idea.",
    "emotion": "with growing excitement turning to camera",
    "environment": (
        "Secret underground laboratory with glowing purple and blue monitors, "
        "bubbling test tubes on desk, purple ambient lighting"
    ),
    "sound": "Sound of laughter trailing off into a low scheming hum and a single dramatic piano note",
    "duration": 5,
    "prompt_type": "video",
})
sid = scene["id"]
print(f"3. SCENE ADDED: Scene {scene['scene_number']} — {scene['title']}")

# 4. Generate prompt
prompt = api("POST", "/api/prompts/generate", {
    "scene_id": sid,
    "character_ids": [cid],
})
print(f"\n4. PROMPT GENERATED:")
print(f"   Quality: {prompt['quality_score']}/100")
print(f"   Missing: {prompt['missing_parts'] or 'Nothing! Perfect score.'}")
print(f"   AutoFlow Ready: {prompt['autoflow_ready']}")
print(f"\n   FULL PROMPT:")
print(f"   {prompt['full_prompt'][:300]}...")

# 5. Export for AutoFlow
export = api("POST", "/api/export", {
    "project_id": pid,
    "format": "autoflow",
})
print(f"\n5. EXPORT (AutoFlow format):")
print(f"   Scenes: {export['scene_count']}")
print(f"   CTA: {export['autoflow_cta']}")

# 6. List templates
templates = api("GET", "/api/templates")
print(f"\n6. TEMPLATES AVAILABLE: {len(templates)}")
for t in templates[:4]:
    print(f"   - {t['name']} ({t['type']})")

print("\n" + "=" * 60)
print("ALL TESTS PASSED!")
print("=" * 60)
