# Scratch: contact sheet of a shots folder. python scripts/_sheet.py shots/campus-1920 out.jpg [start] [count]
import sys, glob
from PIL import Image
d, out = sys.argv[1], sys.argv[2]
start = int(sys.argv[3]) if len(sys.argv) > 3 else 0
n = int(sys.argv[4]) if len(sys.argv) > 4 else 15
files = sorted(glob.glob(d + '/*.png'))[start:start + n]
W = 760
ims = [Image.open(f).convert('RGB') for f in files]
h = round(ims[0].height * W / ims[0].width)
cols = 3
rows = (len(ims) + cols - 1) // cols
sheet = Image.new('RGB', (cols * W + (cols - 1) * 6, rows * h + (rows - 1) * 6), 'white')
for i, im in enumerate(ims):
    sheet.paste(im.resize((W, h), Image.LANCZOS), ((i % cols) * (W + 6), (i // cols) * (h + 6)))
sheet.save(out, quality=82)
