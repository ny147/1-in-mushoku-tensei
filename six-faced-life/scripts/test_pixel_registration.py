"""Check shipped atlas pixels independently of the drawing routines."""
import unittest
from pathlib import Path
from PIL import Image, ImageDraw

from pixel_registration import CLIPS, RACES, pose

ROOT = Path(__file__).resolve().parent.parent / "public/assets/pixel-life"


def load(key, size=64):
    with Image.open(ROOT / (key+".png")) as image:
        small = image.resize((image.width*32//size, image.height*32//size),
                             Image.Resampling.NEAREST)
        if small.resize(image.size, Image.Resampling.NEAREST).tobytes() != image.tobytes():
            raise AssertionError(f"{key} is off the logical grid")
        return small


def cell(sheet, row, col):
    frame = sheet.crop((32*col, 32*row, 32*col+32, 32*row+32))
    box = frame.getbbox()
    if not box or min(box[:2]) < 1 or max(box[2:]) > 31:
        raise AssertionError((row, col, box))
    return frame


def check_feet(image, stage, clip, i):
    # Independent contact table. The two front-facing boot soles are four
    # pixels wide. On a pass one swings inward, remaining visibly separate.
    rise = (0, 0, 0, 2, 3, 2, 0, 0)[i] if clip == "celebrate" else 0
    soles = [(11, 28-rise), (17, 28-rise)]
    if stage == "infant" or clip == "rest":
        soles = [(10, 28), (18, 28)]
    elif clip in ("walk", "arrive") and i % 4:
        side = i//4
        soles[side] = ((13 if side == 0 else 15) if i % 4 == 2
                       else (12 if side == 0 else 16), 27)
    alpha = image.getchannel("A")
    for x, ground in soles:
        for u in range(x, x+4):
            if alpha.getpixel((u, ground-1)) != 255 or alpha.getpixel((u, ground)):
                raise AssertionError(f"sole at {u}, {ground}")
        for y in range(25 if stage == "infant" or clip == "rest" else 23-rise, ground-1):
            if not all(alpha.getpixel((u, y)) for u in (x+1, x+2)):
                raise AssertionError(f"broken leg at {x}, {y}")
        if image.getpixel((x+1, ground-2)) == image.getpixel((x+1, ground-1)):
            raise AssertionError("boot merged with outline")
    if clip == "idle" and alpha.getpixel((15, 27)):
        raise AssertionError("no gap between feet")


def check_clothes(image, p):
    if image.crop(p.face).getbbox() or image.crop(p.legs).getbbox():
        raise AssertionError("clothing crosses face or leg boundary")
    torso = image.crop((12, p.chin+1, 20, p.pelvis[1]))
    if torso.getchannel("A").getextrema() != (255, 255):
        raise AssertionError("exposed torso")


class RegistrationTest(unittest.TestCase):
    def test_idle_footprint(self):
        with Image.open(ROOT / "bodies/human-adult.png") as body:
            left = [body.getchannel("A").crop((64*i, 49, 64*i+64, 56))
                    .point(lambda a: 255 if a >= 128 else 0).getbbox()[0]
                    for i in range(4)]
            self.assertEqual(left, [22]*4)

    def test_corrupt_layers_are_detected(self):
        actor = cell(load("bodies/human-adult"), 0, 0)
        actor.paste((0, 0, 0, 0), (11, 24, 15, 28))
        with self.assertRaisesRegex(AssertionError, "sole"):
            check_feet(actor, "adult", "idle", 0)
        outfit = cell(load("outfits/adult-farmer"), 0, 0)
        shifted = Image.new("RGBA", outfit.size)
        shifted.paste(outfit, (0, -1))
        with self.assertRaisesRegex(AssertionError, "boundary"):
            check_clothes(shifted, pose("adult", "idle", 0))

    def test_all_used_cells(self):
        for stage in ("adult", "elder", "teen", "child", "infant"):
            bodies = {race: load(f"bodies/{race}-{stage}") for race in RACES}
            outfits = {path.stem: load("outfits/"+path.stem)
                       for path in (ROOT/"outfits").glob(stage+"-*.png")}
            ranks = [load("ranks/"+path.stem)
                     for path in (ROOT/"ranks").glob(stage+"-*.png")]
            self.assertEqual(len(outfits), 1 if stage == "infant" else 18)
            self.assertEqual(len(ranks), 0 if stage == "infant" else 14)
            for row, clip in enumerate(CLIPS):
                count = 4 if clip == "idle" else 1 if clip == "ending" else 8
                for i in range(count):
                    p = pose(stage, clip, i)
                    clothes = []
                    for name, sheet in outfits.items():
                        with self.subTest(outfit=name, clip=clip, frame=i):
                            item = cell(sheet, row, i)
                            check_clothes(item, p)
                            clothes.append(item)
                    # All rank trims must be contained entirely in the opaque
                    # torso. Thus none can change face or foot coverage.
                    for sheet in ranks:
                        box = cell(sheet, row, i).getbbox()
                        self.assertTrue(11 <= box[0] and box[2] <= 21
                                        and p.chin < box[1] and box[3] <= p.pelvis[1])
                    for race, sheet in bodies.items():
                        with self.subTest(stage=stage, race=race, clip=clip, frame=i):
                            base = cell(sheet, row, i)
                            check_feet(base, stage, clip, i)
                            for item in clothes:
                                actor = Image.alpha_composite(base, item)
                                self.assertEqual(actor.crop(p.face).tobytes(),
                                                 base.crop(p.face).tobytes())
                                self.assertEqual(actor.crop(p.legs).tobytes(),
                                                 base.crop(p.legs).tobytes())

    def test_arrival_keeps_one_connected_actor(self):
        for race in RACES:
            sheet = load(f"bodies/{race}-adult")
            for i in range(8):
                mask = cell(sheet, CLIPS.index("arrive"), i).getchannel("A")
                ImageDraw.floodfill(mask, (16, 20), 0)
                self.assertIsNone(mask.getbbox(), (race, i))

    def test_loop_contacts_and_landing(self):
        for stage in ("infant", "child", "teen", "adult", "elder"):
            for clip in CLIPS:
                count = 4 if clip == "idle" else 1 if clip == "ending" else 8
                poses = [pose(stage, clip, i) for i in range(count)]
                for a, b in zip(poses, poses[1:] + poses[:1]):
                    self.assertLessEqual(abs(a.chin-b.chin), 3)
                    for (x, y), (u, v) in zip(a.boots, b.boots):
                        self.assertLessEqual(abs(x-u), 1)
                        self.assertLessEqual(abs(y-v), 2)
                if clip == "celebrate":
                    self.assertEqual(poses[0], poses[-1])
                    self.assertEqual(poses[4].contacts, (stage == "infant",)*2)
                if clip == "idle":
                    self.assertEqual(len({p.boots for p in poses}), 1)

    def test_partners_and_effects(self):
        partners = load("companions/partners")
        for row in range(12):
            for i in range(4):
                check_feet(cell(partners, row, i), "adult" if row < 6 else "elder", "idle", i)
        for path in (ROOT/"effects").glob("*.png"):
            sheet = load("effects/"+path.stem, 128)
            for i in range(8):
                self.assertGreaterEqual(cell(sheet, 0, i).getbbox()[0], 25)


if __name__ == "__main__":
    unittest.main()
