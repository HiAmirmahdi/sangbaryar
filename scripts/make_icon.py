#!/usr/bin/env python3
# ساخت آیکون برنامه (لایه‌های سنگ روی مربع گرد آبی)
from PIL import Image, ImageDraw

S = 512
img = Image.new('RGBA', (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(img)

# پس‌زمینه گرد با گرادیان آبی
grad = Image.new('RGBA', (S, S), (0, 0, 0, 0))
gd = ImageDraw.Draw(grad)
c1, c2 = (34, 87, 201), (46, 107, 240)  # بالا تیره‌تر، پایین روشن‌تر
for y in range(S):
    t = y / S
    col = tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3)) + (255,)
    gd.line([(0, y), (S, y)], fill=col)

mask = Image.new('L', (S, S), 0)
md = ImageDraw.Draw(mask)
md.rounded_rectangle([16, 16, S - 16, S - 16], radius=104, fill=255)
img.paste(grad, (0, 0), mask)

d = ImageDraw.Draw(img)

# سه لایه سنگ (مثل آیکون برند)
def slab(cx, cy, w, h, fill, outline=(255, 255, 255), ow=0):
    d.polygon([(cx, cy - h), (cx + w, cy), (cx, cy + h), (cx - w, cy)], fill=fill, outline=outline, width=ow)

slab(256, 190, 150, 62, (255, 255, 255, 255))
slab(256, 300, 150, 62, (235, 243, 255, 255))
slab(256, 410, 150, 62, (185, 214, 250, 255))

img.save('/home/z/my-project/app/icons/icon.png')
img.resize((256, 256), Image.LANCZOS).save('/home/z/my-project/app/icons/icon-256.png')
img.resize((192, 192), Image.LANCZOS).save('/home/z/my-project/app/icons/icon-192.png')
img.resize((144, 144), Image.LANCZOS).save('/home/z/my-project/app/icons/icon-144.png')
img.resize((96, 96), Image.LANCZOS).save('/home/z/my-project/app/icons/icon-96.png')
img.resize((72, 72), Image.LANCZOS).save('/home/z/my-project/app/icons/icon-72.png')
img.resize((48, 48), Image.LANCZOS).save('/home/z/my-project/app/icons/icon-48.png')
img.save('/home/z/my-project/app/icons/icon.ico', format='ICO', sizes=[(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (16, 16)])
print('icons saved')
EOF_MARKER_NOT_USED = True
