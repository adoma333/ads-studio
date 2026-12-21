#!/usr/bin/env python3
"""Lay overlay PNGs (from overlay-cut.mjs) on a frame sequence.
usage: overlay-comp.py <overlay_dir> <frames_in_dir> <frames_out_dir>
timeline.json in overlay_dir: {"items": [[id, first_frame, last_frame, "pulse"?], ...]}"""
import json, math, os, sys
from PIL import Image
ov, src, dst = sys.argv[1:4]
tl = json.load(open(os.path.join(ov, 'timeline.json')))['items']
pos = json.load(open(os.path.join(ov, 'pos.json')))
img = {i[0]: Image.open(os.path.join(ov, i[0] + '.png')).convert('RGBA') for i in tl}
os.makedirs(dst, exist_ok=True)
IN, OUT = 8, 5
def back(x):  # ease-out-back 0..1
    c = 1.7; x -= 1; return 1 + (c + 1) * x ** 3 + c * x ** 2
for name in sorted(os.listdir(src)):
    if not name.endswith('.jpg'): continue
    f = int(name[1:5]); fr = Image.open(os.path.join(src, name)).convert('RGBA')
    for it in tl:
        k, a, b = it[0], it[1], it[2]
        if not (a <= f <= b): continue
        if f - a < IN: u = (f - a + 1) / IN; s, al = 0.6 + 0.4 * back(u), min(1, u * 1.6)
        elif b - f < OUT: u = (b - f) / OUT; s, al = 0.9 + 0.1 * u, u
        else: s, al = 1.0, 1.0
        if len(it) > 3 and it[3] == 'pulse' and f - a >= IN: s *= 1 + 0.045 * math.sin((f - a) / 30 * 2 * math.pi * 1.4)
        im = img[k]; x, y = pos[k]['x'], pos[k]['y']
        if abs(s - 1) > 1e-3:
            w, h = im.size; nw, nh = max(1, round(w * s)), max(1, round(h * s))
            x += (w - nw) // 2; y += (h - nh) // 2; im = im.resize((nw, nh), Image.LANCZOS)
        if al < 1: im = im.copy(); im.putalpha(im.getchannel('A').point(lambda v: int(v * al)))
        fr.alpha_composite(im, (x, y))
    fr.convert('RGB').save(os.path.join(dst, name), quality=95)
print('composited', dst)
