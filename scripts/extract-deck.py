"""Pull the deck's pictures into public/img (WebP) and its reference reels into public/video (MP4, faststart).
Usage: python scripts/extract-deck.py "<deck.pptx>"   (needs ffmpeg on PATH or FFMPEG=<path>)
Numbering of "LS Raheja Creative.pptx" (15 Dec 2026, 31 slides).
Not pulled on purpose: image1-4 (the category-audit charts) and image5 (the white-space Venn) are rebuilt in HTML.
"""
import io, os, subprocess, sys, zipfile
from PIL import Image

IMG = {  # deck media -> (site asset, max edge px)
    'image6.jpeg': ('vlog-1', 1000), 'image7.jpeg': ('vlog-2', 1000), 'image8.jpeg': ('vlog-3', 1000),
    'image9.png': ('quiz-ref', 900), 'image10.png': ('quiz-faceoff', 1400),
    'image11.png': ('admission-ref', 900), 'image12.png': ('bts-ref', 900), 'image13.png': ('trend-ref', 900),
    'image14.png': ('podcast', 1800), 'image15.png': ('only-at', 1300), 'image16.png': ('spotlight', 1300),
}
VID = {'media1.mp4': 'quiz-ref', 'media2.mp4': 'admission-ref', 'media3.mp4': 'bts-ref', 'media4.mp4': 'trend-ref'}


def main(deck):
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    img_dir, vid_dir = os.path.join(root, 'public', 'img'), os.path.join(root, 'public', 'video')
    os.makedirs(img_dir, exist_ok=True)
    os.makedirs(vid_dir, exist_ok=True)
    z = zipfile.ZipFile(deck)
    for media, (name, edge) in IMG.items():
        im = Image.open(io.BytesIO(z.read(f'ppt/media/{media}'))).convert('RGB')
        im.thumbnail((edge, edge), Image.LANCZOS)
        im.save(os.path.join(img_dir, f'{name}.webp'), 'WEBP', quality=84, method=6)
        print(f'{name}.webp {im.size[0]}x{im.size[1]}')
    ff = os.environ.get('FFMPEG', 'ffmpeg')
    for media, name in VID.items():
        src = os.path.join(vid_dir, f'_{name}.mp4')
        open(src, 'wb').write(z.read(f'ppt/media/{media}'))
        subprocess.run([ff, '-y', '-loglevel', 'error', '-i', src, '-c', 'copy', '-movflags', '+faststart',
                        os.path.join(vid_dir, f'{name}.mp4')], check=True)
        os.remove(src)
        print(f'{name}.mp4')


if __name__ == '__main__':
    main(sys.argv[1])
