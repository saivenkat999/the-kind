"""Batch-generate Kind Roastery photography via OpenRouter (Gemini 3.1 Flash Image)."""

import base64
import json
import os
import subprocess
import sys
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "media"
OUT.mkdir(parents=True, exist_ok=True)

PROMPTS = [
    ("hero-bg.png", "16:9",
     "Sunlit specialty coffee brew room interior, reclaimed wood counters, brass espresso machine, "
     "trailing plants in terracotta pots, soft morning light through large windows, warm film photography, "
     "editorial, shallow depth of field, film grain, no people, unhurried mood."),
    ("gallery-01.png", "3:4",
     "Overhead editorial shot of a flat white in a matte cream ceramic cup beside a buttery golden croissant "
     "on a linen napkin, natural window light, warm tones, film photography, shallow depth of field."),
    ("gallery-02.png", "3:4",
     "Close up of a barista pulling a double espresso into a small cream cup on a vintage brass La Marzocco "
     "machine, amber crema forming, warm low light, shallow depth of field, film grain, editorial coffee photography."),
    ("gallery-03.png", "3:4",
     "Macro of a V60 pour-over with gooseneck kettle pouring a thin stream of hot water in a slow spiral, "
     "paper filter texture visible, amber coffee dripping, warm tones, soft window light, editorial."),
    ("gallery-04.png", "1:1",
     "Flatlay editorial food photography: buttery pastries, a single-origin coffee bag with hand-drawn label, "
     "scattered coffee beans, a small cream ceramic bowl, linen napkin, warm natural light, cream and brown palette."),
    ("gallery-05.png", "3:4",
     "Candid editorial shot of two friends sharing coffee at a warm wooden table in a sunlit cafe, "
     "soft window light, reclaimed wood, plants in background, out of focus, film grain, natural tones, no faces visible, cropped."),
    ("gallery-06.png", "1:1",
     "Stack of three artisanal coffee bean bags with hand-drawn botanical labels in cream, ink, and moss green, "
     "arranged on a linen-draped surface against a warm paper background, editorial product photography, soft natural light."),
    ("ornament.png", "1:1",
     "Minimalist single-line ink drawing of a symmetric botanical ornament, abstract floral with two leaves "
     "and a small bud, fine stroke on a plain cream background, editorial line art, high contrast."),
]

API_KEY = os.environ.get("OPENROUTER_API_KEY")
if not API_KEY:
    print("ERROR: OPENROUTER_API_KEY not set", file=sys.stderr)
    sys.exit(1)

for filename, aspect, prompt in PROMPTS:
    dest = OUT / filename
    if dest.exists() and dest.stat().st_size > 0:
        print(f"skip {filename} (exists)")
        continue

    payload = json.dumps({
        "model": "google/gemini-3.1-flash-image-preview",
        "messages": [{"role": "user", "content": prompt}],
        "modalities": ["image", "text"],
        "image_config": {"aspect_ratio": aspect},
    })

    print(f"gen  {filename}  ({aspect})  ...", flush=True)
    result = subprocess.run(
        [
            "curl", "-sS",
            "https://openrouter.ai/api/v1/chat/completions",
            "-H", f"Authorization: Bearer {API_KEY}",
            "-H", "Content-Type: application/json",
            "-X", "POST",
            "-d", payload,
        ],
        capture_output=True, text=True,
    )

    try:
        data = json.loads(result.stdout)
    except json.JSONDecodeError:
        print(f"  !! non-JSON response for {filename}: {result.stdout[:200]}")
        continue

    if "error" in data:
        print(f"  !! api error for {filename}: {data['error']}")
        continue

    choice = data.get("choices", [{}])[0]
    msg = choice.get("message", {})
    images = msg.get("images") or []
    if not images:
        print(f"  !! no image returned for {filename}")
        print(f"     response preview: {result.stdout[:400]}")
        continue

    url = images[0].get("image_url", {}).get("url", "")
    if "," not in url:
        print(f"  !! unexpected image url for {filename}: {url[:80]}")
        continue

    b64 = url.split(",", 1)[1]
    dest.write_bytes(base64.b64decode(b64))
    print(f"  ok {dest} ({dest.stat().st_size} bytes)")

print("done.")
