"""Pull the deck's pictures into public/img (WebP) and its reference reels into public/video (MP4, faststart).
Usage: python scripts/extract-deck.py "<deck.pptx>"   (needs ffmpeg on PATH or FFMPEG=<path>)
Numbering of "LS Raheja Creative (1).pptx" (16 Dec 2026, 41 slides; the 15 Dec deck numbers image1-16 and media1-4 the same).
Not pulled on purpose: image1-4 (the category-audit charts) and image5 (the white-space Venn) are rebuilt in HTML;
image10/14/15/16 and media2 were replaced by the team's revised creatives (16 Dec, see docs/progress.md), so a re-run
must not overwrite quiz-faceoff, podcast, only-at, spotlight or admission-film.
"""
import io, os, subprocess, sys, zipfile
from PIL import Image

IMG = {  # deck media -> (site asset, max edge px)
    'image6.jpeg': ('vlog-1', 1000), 'image7.jpeg': ('vlog-2', 1000), 'image8.jpeg': ('vlog-3', 1000),
    'image9.png': ('quiz-ref', 900), 'image12.png': ('bts-ref', 900), 'image13.png': ('trend-ref', 900),
    'image17.png': ('news-ref', 900), 'image18.png': ('report-kv', 1800), 'image19.png': ('lesson-1', 1000),
    'image20.png': ('lesson-2', 800), 'image21.png': ('bell', 1800), 'image22.png': ('promise', 1800),
    'image23.png': ('dear-mjds', 1254), 'image24.png': ('teachers-take', 1254),
}
VID = {'media1.mp4': 'quiz-ref', 'media3.mp4': 'bts-ref', 'media4.mp4': 'trend-ref', 'media5.mp4': 'news-ref'}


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
