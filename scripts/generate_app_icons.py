from PIL import Image
from pathlib import Path
p = Path('public') / 'logo.png'
if not p.exists():
    print('MISSING')
    raise SystemExit(1)
img = Image.open(p).convert('RGBA')
img.resize((192,192), Image.LANCZOS).save('public/logo-192.png')
img.resize((512,512), Image.LANCZOS).save('public/logo-512.png')
print('OK')
