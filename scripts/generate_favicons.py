import sys
from pathlib import Path

try:
    from PIL import Image
except Exception:
    print('PIL_MISSING')
    sys.exit(2)

p = Path('public') / 'favicon.png'
if not p.exists():
    print('MISSING_SOURCE')
    sys.exit(3)

img = Image.open(p).convert('RGBA')
img32 = img.resize((32,32), Image.LANCZOS)
img16 = img.resize((16,16), Image.LANCZOS)
img32.save('public/favicon-32x32.png')
img16.save('public/favicon-16x16.png')
img.save('public/favicon.ico', sizes=[(32,32),(16,16)])
print('OK')
