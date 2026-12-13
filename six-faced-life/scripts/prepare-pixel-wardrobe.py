"""Compile the shared logical poses into the existing runtime atlas layout."""
import json
from pathlib import Path
from PIL import Image

from chibi import body, garment, trim, effect
from pixel_registration import CLIPS, RACES, pose

APP = Path(__file__).resolve().parent.parent
MANIFEST = APP / "src/components/life-scene/assets.json"


def frame(kind, name, row, col):
    if kind == "effects":
        return effect(name, col)
    if kind == "companions":
        stage = "adult" if row < len(RACES) else "elder"
        p = pose(stage, "idle", col)
        actor = body(p, RACES[row % len(RACES)], stage, partner=True)
        actor.alpha_composite(garment(p, "partner", "idle", col))
        return actor
    clip = CLIPS[row]
    if kind == "bodies":
        race, stage = name.split("-")
        return body(pose(stage, clip, col), race, stage)
    stage, item = name.split("-", 1)
    p = pose(stage, clip, col)
    if kind == "outfits":
        return garment(p, item, clip, col)
    family, rank = item.split("-")
    return trim(p, family, int(rank))


def compile_atlas(key):
    kind, name = key.split("/")
    columns, rows, size = {
        "companions": (4, 12, 64),
        "effects": (8, 1, 128),
    }.get(kind, (8, len(CLIPS), 64))
    sheet = Image.new("RGBA", (columns*size, rows*size))
    for row in range(rows):
        for col in range(columns):
            if rows == len(CLIPS) and ((row == 0 and col >= 4) or
                                       (CLIPS[row] == "ending" and col)):
                continue
            cell = frame(kind, name, row, col)
            bounds = cell.getbbox()
            if not bounds or min(bounds[:2]) < 1 or max(bounds[2:]) > 31:
                raise ValueError((key, row, col, bounds))
            sheet.paste(cell.resize((size, size), Image.Resampling.NEAREST),
                        (col*size, row*size))
    return sheet


if __name__ == "__main__":
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    for key, asset in manifest["assets"].items():
        if key.split("/")[0] in ("bodies", "outfits", "ranks", "effects", "companions"):
            atlas = compile_atlas(key)
            path = APP / "public" / asset["url"].lstrip("/")
            atlas.save(path, optimize=True)
            asset.update(width=atlas.width, height=atlas.height, bytes=path.stat().st_size)
    MANIFEST.write_text(json.dumps(manifest, indent=2)+"\n", encoding="utf-8")
