"""Original character tiles. Rows use one character per logical pixel."""
from PIL import Image, ImageDraw

INK = "#302932"
SKIN = "#ffdfba"
HAIR = {
    "human": ("924f38", "613735", "ca7950", "166066", "42bdb2"),
    "elf": ("f2cf86", "ae7045", "fff1bd", "376837", "79c455"),
    "beastfolk": ("be7138", "794038", "ffbc65", "365490", "72bbee"),
    "migurd": ("4677ba", "364581", "85c7ec", "563784", "c483df"),
    "dwarf": ("a34032", "612f31", "ec7842", "924521", "ffae39"),
    "superd": ("269476", "20515a", "68d69b", "23647b", "68c7dd"),
}
# The last row sits at the chin. The transparent corners leave space for ears.
CROP = (
    ".........####...",
    "......####h#....",
    "....##hhhhs##...",
    "...#hhhlhsshh#..",
    "..#hllhshhhhlh#.",
    ".#hhhhhshhhshhh#",
    "..#hhshhh#fhsh#.",
    ".#hhshhh#fffhsh#",
    "#hhshfhsfffffhh#",
    "##shfffhfffffhs#",
    ".#shfffffffffh#.",
    "..#hfffffffffs#.",
    "..##ffffffff##..",
    "....###ff###....",
)
LONG = (
    "......####......",
    ".....#hh#.......",
    "...###lh#####...",
    "..#hhlhhhhhlh#..",
    ".#hlhshhhhhsll#.",
    ".#hhshhhhhhhshh#",
    "#hhshhhfhhhhshh#",
    "#hshhhfffhfhhsh#",
    "#hshhfffffffhsh#",
    "#shhffffffffhhs#",
    ".#shffffffffhs#.",
    ".#shffffffffhs#.",
    ".#sh#ffffff#hs#.",
    "#hsh###ff###hsh#",
    "##shh#....#hhs##",
    "..###......###..",
)

# Mantle, shadow, tunic and fastening. The silhouette and trim vary by trade.
CLOTH = {
    "farmer": ("849147", "515933", "e2b479", "ffd660"),
    "neutral": ("428576", "2b5051", "f8e0ad", "f4b942"),
    "child": ("efad47", "a75a30", "fff0c6", "fff4be"),
    "adventurer": ("a54d36", "682f32", "dda464", "ffe299"),
    "cleric": ("f9eaca", "bd9c74", "92537b", "ffce50"),
    "guard": ("57728c", "35405b", "aabdc1", "d2e2ea"),
    "healer": ("5fb189", "316957", "fff5de", "ff9087"),
    "knight": ("adc5d4", "536582", "475b83", "ffe17c"),
    "laborer": ("9f693e", "69423a", "dcb67e", "e5c8a5"),
    "mage": ("674795", "402f59", "cec0f3", "67f6df"),
    "magic-training": ("43559a", "2d315f", "e6d9ff", "67ecff"),
    "merchant": ("983a57", "582a4a", "f0bc5e", "ffed95"),
    "professor": ("4c456e", "34293e", "ebd3a7", "ffd175"),
    "retired": ("947598", "523d66", "e8d3be", "d2ece7"),
    "student": ("324d75", "212b4c", "fff1ca", "e36348"),
    "swordsman": ("604038", "422d39", "b25339", "f7d393"),
    "sword-training": ("944435", "562e39", "e2b78b", "ffc65f"),
    "teacher": ("397474", "244150", "ffdfa4", "f9ae5c"),
    "partner": ("21835f", "1c514c", "fff0cb", "ffbf46"),
}


def tile():
    return Image.new("RGBA", (32, 32))


def stamp(draw, x, y, rows, colors):
    for dy, row in enumerate(rows):
        for dx, token in enumerate(row):
            if token != ".":
                draw.point((x+dx, y+dy), colors[token])


def head(draw, p, race, stage, partner):
    y = p.chin
    hair, shade, light, iris, glint = HAIR[race]
    if partner:
        if race == "human":
            hair, shade, light = "c6bcd5", "837592", "fff7f9"
        iris, glint = "922043", "e65570"
    if stage == "elder":
        hair, shade, light = "d4c9bb", shade, "fff5df"
    colors = {"#": INK, "f": SKIN, "h": "#"+hair, "s": "#"+shade, "l": "#"+light}
    locks = LONG if partner else CROP
    if stage == "infant":
        locks = (".....######.....", "...##llhhhh##...", "..#hlhhhhhhhs#..") + CROP[5:]
    elif stage == "child":
        locks = ("....###.........", ".....#h####.....") + CROP[2:]
    elif stage == "elder":
        locks = ("................", "......####......") + locks[2:]
    elif stage == "teen":
        locks = ("......#####.....", "....##lhhhh##...") + CROP[2:]
    stamp(draw, 8, y-13+(2 if stage == "infant" else 0), locks, colors)
    for side in (0, 1):
        def mirror(x):
            return 31-x if side else x
        if race in ("elf", "migurd", "superd"):
            for j, length in enumerate((5, 4, 3, 2)):
                draw.line((mirror(5+j), y-5+j, mirror(5+j+length), y-5+j), INK)
            draw.line((mirror(6), y-4, mirror(9), y-4), SKIN)
            draw.line((mirror(8), y-3, mirror(9), y-3), "#edaa87")
        if race == "beastfolk":
            for j in range(5):
                draw.line((mirror(8), y-13+j, mirror(9+j), y-13+j), INK)
                if j:
                    draw.line((mirror(9), y-13+j, mirror(8+j), y-13+j), colors["h"])
                if j >= 3:
                    draw.point((mirror(9), y-13+j), "#ffb497")
        x = 11+6*side
        if p.expression == "happy":
            draw.line((x, y-3, x+1, y-4, x+2, y-4, x+3, y-3), INK)
        elif p.expression == "closed":
            draw.line((x, y-3, x+3, y-3), INK)
        else:
            draw.line((x, y-4, x+3, y-4), INK)
            draw.rectangle((x+1, y-3, x+2, y-2), "#"+iris)
            draw.line((x+1, y-2, x+2, y-2), "#"+glint)
        draw.point((mirror(11), y-2), "#f7a78b")
    if race == "superd":
        draw.rectangle((15, y-7, 16, y-6), "#db3844")
        draw.point((15, y-7), "#ffaf80")
    if race == "dwarf":
        draw.line((10, y-1, 13, y, 15, y+1, 20, y-1), INK, 2)
        draw.line((11, y-1, 15, y, 20, y-1), colors["s"])
    if stage == "elder":
        draw.line((14, y-3, 17, y-3), "#9b755a")
        for x in (11, 17):
            draw.line((x, y-3, x, y-1, x+3, y-1, x+3, y-3), "#9b755a")


def body(p, race, stage, partner=False):
    image = tile()
    d = ImageDraw.Draw(image)
    hip = p.pelvis[1]
    for side, (x, y) in enumerate(p.hands):
        d.line((12+7*side, p.chin+2, x, y), INK, 4)
        d.rectangle((x-1, y-1, x+1, y+1), INK)
        d.point((x, y), SKIN)
    d.rectangle((0, hip, 31, 31), (0, 0, 0, 0))
    for side, (x, ground) in enumerate(p.boots):
        u = x-3*side
        d.rectangle((u, hip-1, u+3, ground-1), INK)
        d.rectangle((u+1, hip-1, u+2, ground-2), "#795047")
        d.line((u+1, ground-2, u+2, ground-2), "#e9a448" if partner else "#bf7440")
        d.point((x, ground-2), "#77432f")
        if not p.contacts[side]:
            d.line((u+1, ground-2, u+2, ground-2), "#eba45e")
            if ground-hip == 3:
                d.line((u+1, hip, u+2, hip), "#a15e3b")
        if ground-hip >= 3:
            d.point((u+1, ground-3), "#f3b46b")
        if p.seated:
            d.line((u+1, hip, u+2, hip), "#ca8755")
    d.rectangle((12, p.chin, 19, hip-1), INK)
    d.rectangle((13, p.chin, 18, hip-2), SKIN)
    head(d, p, race, stage, partner)
    return image


def garment(p, name, clip, i):
    image = tile()
    d = ImageDraw.Draw(image)
    cape, shade, shirt, jewel = ["#"+v for v in CLOTH[name]]
    top, hem = p.chin+1, p.pelvis[1]-1
    for side, (x, y) in enumerate(p.hands):
        start = 12+7*side
        d.line((start, top+1, x, y), INK, 4)
        d.line((start, top+1, x, y), cape, 2)
        d.rectangle((x-1, y-1, x+1, y+1), INK)
        d.point((x, y), SKIN)
    d.rectangle((0, hem+1, 31, 31), (0, 0, 0, 0))
    # Raised sleeves pass behind the head and ears.
    d.rectangle((7, 0, 24, p.chin), (0, 0, 0, 0))
    d.rectangle((11, top, 20, hem), INK)
    d.rectangle((12, top, 19, hem-1), shirt)
    for j in range(min(4, hem-top)):
        d.line((11, top+j, 14-j, top+j), cape)
        d.line((17+j, top+j, 20, top+j), cape)
        d.point((20, top+j), shade)
    if hem-top >= 3:
        d.line((12, hem-1, 19, hem-1), shade)
    if name in ("cleric", "healer", "professor", "mage", "partner"):
        d.line((12, hem, 19, hem), shirt)
        d.line((15, top, 15, hem-1), jewel)
    elif name in ("guard", "knight", "swordsman", "adventurer"):
        d.line((18, top, 13, hem-1), shade)
        d.line((11, top, 13, top), jewel)
    elif name in ("farmer", "laborer"):
        d.line((13, top+1, 13, hem-1), shade)
        d.line((18, top+1, 18, hem-1), shade)
    d.line((15, top, 16, top), jewel)
    if p.seated and hem-top <= 2:
        d.line((12, top, 17, hem), "#fff0cf")
        d.line((18, top, 14, hem), jewel)
    elif clip in ("read", "birth"):
        d.rectangle((12, top+1, 19, hem), INK)
        d.rectangle((13, top+1, 18, hem-1), "#fff0cd")
        if clip == "read":
            d.line((16, top+1, 16, hem-1), "#99714d")
            d.point((17, top+1+i//4), "#b43b41")
        else:
            d.line((14, hem-1, 17, top+1), "#f59d97")
    return image


def trim(p, family, rank):
    image = tile()
    d = ImageDraw.Draw(image)
    metal = ("#cf9678", "#ebc8a1", "#d4edf1", "#ffdb65",
             "#53edcd", "#f796ff", "#fff6b2")[rank]
    y = p.chin+1
    d.line((15, y, 16, y), metal)
    d.point((15, y+1), "#4bb5ff" if family == "magic" else "#d44a38")
    for n in range(rank):
        x = 11+n//2 if n % 2 == 0 else 20-n//2
        d.point((x, y+1 if family == "magic" else y), metal)
    return image


def effect(name, i):
    """Spark trails stay in the margin beside the raised hand."""
    colors = {"fire": "#ff713b", "water": "#3aaeff", "healing": "#47e991",
              "earth": "#da904b", "wind": "#7bf5dd", "sword-god": "#ffca42",
              "north-god": "#ed97fb", "water-god": "#84dcff"}
    image = tile()
    d = ImageDraw.Draw(image)
    color = colors[name]
    for j in range(3):
        t = (i+3*j) % 8
        x = (28, 29, 29, 28, 27, 26, 26, 27)[t]
        y = 20-t*2
        if name.endswith("-god"):
            d.line((x-1, y+1, x+1, y-1), color)
        elif name == "fire":
            d.polygon(((x, y-2), (x+1, y), (x, y+1), (x-1, y)), color)
        elif name == "wind":
            d.line((x-1, y+1, x, y, x+1, y), color)
        elif name == "water":
            d.ellipse((x-1, y-1, x+1, y+1), color)
            d.point((x, y-2), color)
        elif name == "earth":
            d.rectangle((x-1, y-1, x+1, y+1), color)
        else:
            d.line((x-1, y, x+1, y), color)
            d.line((x, y-1, x, y+1), color)
        d.point((x, y), "#fffbd1")
    return image
