"""Logical cell landmarks shared by body, costume and trim compilers."""
from dataclasses import dataclass

CLIPS = ("idle", "observe", "magic", "sword-god", "water-god", "north-god",
         "read", "work", "social", "walk", "rest", "celebrate", "greet",
         "arrive", "birth", "ending", "prepare")
RACES = ("human", "elf", "beastfolk", "migurd", "dwarf", "superd")


@dataclass(frozen=True)
class Pose:
    pelvis: tuple
    chin: int
    hands: tuple
    boots: tuple  # outer sole x, exclusive ground y, in left/right order
    seated: bool
    expression: str

    @property
    def contacts(self):
        return tuple(y == 28 for x, y in self.boots)

    @property
    def face(self):
        return (10, self.chin - 6, 22, self.chin + 1)

    @property
    def legs(self):
        return (10, self.pelvis[1], 22, 28)


def pose(stage, clip, i):
    seated = clip == "rest" or stage == "infant"
    cheering = clip == "celebrate"
    walking = clip in ("walk", "arrive") and not seated
    lift = (0, 0, 0, 2, 3, 2, 0, 0)[i] if cheering and not seated else 0
    dip = int(cheering and not seated and i in (1, 6))
    if walking:
        dip = (0, 1, 0, -1)[i % 4]
    hip = (26 if seated else 24) - lift + (0 if walking else max(0, dip))
    height = dict(infant=4, child=5, teen=6, adult=7, elder=6)[stage]
    chin = hip - height + (dip if walking else 0)
    if (clip == "idle" and i == 1) or (clip == "rest" and i in (3, 4)):
        chin -= 1
    boots = ((11, 28-lift), (20, 28-lift))
    if seated:
        boots = ((10, 28), (21, 28))
    if walking:
        # The passing boot swings inward and rises while its mate bears weight.
        step = (0, 1, 2, 1, 0, 0, 0, 0)
        a, b = step[i], step[(i+4) % 8]
        boots = ((11+a, 28-min(a, 1)), (20-b, 28-min(b, 1)))

    low = hip - 2
    left, right = (10, low), (21, low)
    beat = (0, 0, 1, 2, 2, 1, 0, 0)[i]
    if cheering and 2 <= i <= 5:
        left, right = (4, chin+3-beat*2), (27, chin+3-beat*2)
    elif walking:
        swing = (0, 1, 2, 1, 0, -1, -2, -1)[i]
        left, right = (10, low+min(swing, 0)), (21, low-min(swing, 0))
    elif clip == "observe":
        right = (22+beat, low-beat)
    elif clip in ("greet", "social", "magic"):
        right = (27, chin + (1 if clip == "magic" else 0) - (i % 2))
    elif clip == "birth":
        left, right = (10, low-beat//2), (21, low-beat//2)
    elif clip == "read":
        left, right = (12, low-1), (19, low-1)
    elif clip == "water-god":
        left, right = (9-beat, low-beat), (22+beat, low-beat)
    elif clip == "north-god":
        left, right = (9-beat, low-2*beat), (22, low)
    elif clip == "work":
        left, right = (10, low-beat), (21+beat, low-beat)
    elif clip == "prepare":
        left, right = (10-beat, low), (21+beat, low)
    elif clip == "sword-god":
        left, right = (9-beat, low-beat), (22+beat, low-2*beat)
    elif seated:
        left, right = (11, low), (20, low)
    expression = "happy" if cheering and 2 <= i <= 5 else "open"
    if clip in ("rest", "ending") or (clip == "idle" and i == 3):
        expression = "closed"
    return Pose((16, hip), chin, (left, right), boots, seated, expression)
