---
name: ads-studio
description: Make short vertical (9:16) flat-cartoon ad videos for our Algerian apps (Qirat, Wasselni, Midad, Atrouna…) in one fixed brand style — black-outlined flat characters, Algerian set dressing (zellige, arches, shops, streets), Darija captions in white rounded cards, DA amounts in green/red, a series badge on top. Use when asked for an ad, reel, short, TikTok or animated promo for one of these apps.
---

# ads-studio — بلاتو الإعلانات

Every ad is **one HTML file** whose look is a pure function of time `t`. `engine/render.mjs` opens it in headless
Chromium, steps `t` frame by frame, screenshots, and pipes the frames into ffmpeg. No Remotion and no AI video
model, so there is no licence fee and the same file always renders the same video.

```
engine/brand.css       colours, Tajawal font, .badge, .card, .pill, .money.plus/.minus
engine/timeline.js     TL.seg / ease / popInOut / count / bob / blinking + TL.scene({duration, update})
engine/characters.js   Chars.person(id, opts) + Chars.face(id, t, {mood, talk, sweat})
engine/render.mjs      node engine/render.mjs <scene.html> <out.mp4> [--audio a.mp3] [--still 2,9,15]
ads/<name>/scene.html  one ad (copy ads/qirat-mizan as the template)
ads/<name>/voice-script.md  Darija voice-over with per-scene timings
```

## The house style (do not drift)
- 1080×1920, 30 fps, 20–30 s. 4–5 scenes: **problem → app appears → the number → proof → end card**.
- Palette: ink `#111114`, ivory `#F6F4EF`, gold `#C9A24B`. Money: `.money.plus` green, `.money.minus` red, always `DA`.
- Font: Tajawal only (bundled in `fonts/`, OFL). Captions are Darija in Arabic letters, ≤ 2 short lines + optional `<small>`.
- Outlines: 6px black everywhere (`--line`). Flat fills, no gradients, hard offset shadows (`box-shadow: 0 14px 0 var(--ink)`).
- Top badge = the series name (e.g. «حكايات الصاغة» for Qirat, «حكايات الطريق» for Wasselni).
- Set: wall + one Algerian element (moorish arch, zellige band, shop counter, street). Characters bust-up behind a counter
  or a car door so no legs/walking are needed.
- End card: black, gold logo text, one tagline, gold CTA pill «حمّلو اليوم».
- Phone UI is HTML (`#phone`) so Arabic shapes correctly; numbers inside use `direction:ltr; unicode-bidi:isolate`.

## Workflow
1. Write `voice-script.md` first: table of time ranges / scene / Darija line / caption. ~2 words per second.
2. Copy `ads/qirat-mizan/scene.html`, change the set, cast, `T` timings and captions to match the script.
3. Preview stills: `node engine/render.mjs ads/<name>/scene.html out/preview/<name>.png --still 1,5,9,15,20,23`
   and look at them (hstack them into one sheet). Fix overlaps before rendering the whole thing.
4. Render: `node engine/render.mjs ads/<name>/scene.html out/<name>_silent.mp4` (~1–3 min for 25 s on CPU).
5. Voice (later step): record the owner, or Edge TTS `ar-DZ-IsmaelNeural` / `ar-DZ-AminaNeural`
   (`edge-tts --proxy "$HTTPS_PROXY" --voice ar-DZ-IsmaelNeural -f line.txt --write-media line.mp3`),
   then `--audio voice.mp3`. Adjust `T` in the scene to the real voice timing, not the other way round.
6. Music: royalty-free only (Pixabay Music, Facebook Sound Collection). Duck it to about −18 dB under the voice.

## Rules
- Prices and weights shown on screen are examples unless the owner gives real ones. Say so in the script.
- Never use another company's logo or a real person's face/name.
- Open `scene.html` directly in a browser for a live looping preview (the timeline plays itself when not under webdriver).
