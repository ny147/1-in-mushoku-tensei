"""Slice legacy ambient scenery only. Character art uses prepare-pixel-wardrobe.py."""
import argparse
import json
from pathlib import Path
from PIL import Image

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('source',type=Path)
args=parser.parse_args()
app=Path(__file__).resolve().parent.parent
root=app/'public/assets/pixel-life'
manifest_path=app/'src/components/life-scene/assets.json'
manifest=json.loads(manifest_path.read_text(encoding='utf-8'))

def save(key,image):
    target=root/f'{key}.png';target.parent.mkdir(parents=True,exist_ok=True)
    image.save(target,optimize=True)
    manifest['assets'][key]=dict(url=f'/assets/pixel-life/{key}.png',width=image.width,height=image.height,alpha=True,bytes=target.stat().st_size)

def slices(path,cols,rows):
    source=Image.open(path).convert('RGBA')
    return [[source.crop((round(c*source.width/cols),round(r*source.height/rows),round((c+1)*source.width/cols),round((r+1)*source.height/rows))) for c in range(cols)] for r in range(rows)]

ambient=slices(args.source/'ambient.png',8,2)
sheet=Image.new('RGBA',(512,128))
for row,frames in enumerate(ambient):
    # Use one scale for the complete action to retain frame-to-frame size.
    boxes=[f.getchannel('A').getbbox() for f in frames]
    scale=(30 if row==0 else 42)/max(b[3]-b[1] for b in boxes)
    for col,(frame,box) in enumerate(zip(frames,boxes)):
        image=frame.crop(box)
        image=image.resize((round(image.width*scale),round(image.height*scale)),Image.Resampling.NEAREST)
        sheet.alpha_composite(image,(col*64+32-image.width//2,row*64+56-image.height))
for region in ('asura','ranoa','millis','forest','demon','begaritt'):save(f'ambient/{region}',sheet)

manifest_path.write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf-8')
