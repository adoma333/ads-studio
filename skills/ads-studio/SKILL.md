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
ads/<name>/scene.html  one ad (copy ads/qirat-main as the template)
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

## The script (every ad, in this order)
1. **Hook 0–3 s:** a question that hurts or surprises. No logo yet.
2. **Problem 3–8 s:** the viewer sees himself (his notebook, his calculator, his customer waiting).
3. **Reveal 8–10 s:** logo + name, short.
4. **Big proof 10–17 s:** the one feature nobody else has, shown working (Qirat: one Darja sentence → sale + credit recorded).
5. **Strong promise 17–23 s:** a number they feel (Qirat: market falls, your piece stays at 27 000).
6. **Everything else 23–27 s:** 4–6 feature chips, one line each.
7. **Offer + CTA 27–32 s:** no price and no free trial (owner rule), «اضغط على البوطون، وابعثلنا فـ الواتساب», slogan.
Read the app's README / landing page first: **only real features**, honest wording (Qirat: the scale is plugged into the PC and its weight shows live on the phone; phone printing comes out of the PC printer). Check the app's latest commits too: the landing page can lag behind.
All text in correct Algerian Darja: load the `darja` skill and check every line.

## Small details (التفاصيل الصغيرة) — what makes it look alive
Every ad must have all of these; review the stills against this list before rendering.
- **Eyes:** characters blink (`blinkPhase` different for each) and **look at what matters** (`look: [dx, dy]`): the board, the notebook, the phone.
- **Breathing:** bodies rise and fall a little (built into `Chars.face`). Nobody is ever perfectly still; idle `bob` on positions.
- **Mouths:** lips move **only** for the character who speaks in the voice-over; the narrator has no mouth.
- **Emotion beats:** worry + sweat drop at the problem, head shake at the mistake, nod + big smile at the solution, the customer smiles a moment later than the seller.
- **Living set:** the clock ticks, lamps sway, jewellery glints twinkle, price tags hang from the bracelets, wood grain on the counter.
- **Props tell the story:** the notebook with names and «؟؟», the calculator showing `Err`, papers flying away from the counter (never across a face).
- **Numbers count**, never jump: prices, totals, market drops (`TL.count`). Colours: gain green, loss red, credit amber.
- **Voice UI:** mic button with pulsing rings and moving sound bars while someone speaks; the spoken sentence appears word by word.
- **Pops overshoot** (`ease.pop` / `ease.back`); things leave faster than they arrive.
- **Logo moment:** drop with bounce + one light sweep across the ingot.
- **CTA:** the button pulses and a pointing hand bounces toward the bottom (where the real button is).
- **Safe zones:** nothing important in the top 180 px or the bottom 330 px, and keep the right 150 px of the caption area free (TikTok/Reels buttons).
- **Nothing overlaps a face**, and no caption text wraps a number onto two lines (`white-space: nowrap`).
- **One idea per caption**, ≤ 2 lines + `<small>`, and the caption matches what the voice says.

## Workflow
1. Write `voice-script.md` first: table of time ranges / scene / Darija line / caption. ~2 words per second.
2. Copy `ads/qirat-main/scene.html` (the reference ad), change the set, cast, `T` timings and captions to match the script.
3. Preview stills: `node engine/render.mjs ads/<name>/scene.html out/preview/<name>.png --still 1,5,9,15,20,23`
   and look at them (hstack them into one sheet). Fix overlaps before rendering the whole thing.
4. Render: `node engine/render.mjs ads/<name>/scene.html out/<name>_silent.mp4` (~1–3 min for 25 s on CPU).
5. Voice (later step): record the owner, or Edge TTS `ar-DZ-IsmaelNeural` / `ar-DZ-AminaNeural`
   (`edge-tts --proxy "$HTTPS_PROXY" --voice ar-DZ-IsmaelNeural -f line.txt --write-media line.mp3`),
   then `--audio voice.mp3`. Adjust `T` in the scene to the real voice timing, not the other way round.
6. Music: royalty-free only (Pixabay Music, Facebook Sound Collection). Duck it to about −18 dB under the voice.

## Approved template (23/12/2026)
`ads/qirat-a/scene.html`: shop hook → logo → big phone, one screen per sentence → WhatsApp button. Copy it for the other apps: change the
palette, set, screens, `C` (captions), `S` (screen times) and the numbers. `sfx.py` makes the small sounds. Voice steps: `tools/cut-voice.md`.
Render faster in parallel parts: `--from FRAME --to FRAME`, then ffmpeg concat (50 s in about a minute on 4 CPUs).

## One spec per video (23/12/2026)
`ads/kit/specs.mjs` describes each ad (colour, logo, captions, screens, times); `node ads/kit/specs.mjs` writes `ads/<id>/scene.html`.
`node tools/sfx.mjs ID && python tools/sfx.py ID` makes the small sounds from the same times; `tools/make.sh ID voice.mp3 out.mp4` renders in 4 parts and mixes.
A new voice or a new first line reuses the rendered picture: only the sound is mixed again. Voice cutting by word: `voice-engine/edl.py` in the hub repo.

## Rules
- Prices and weights shown on screen are examples unless the owner gives real ones. Say so in the script.
- Never use another company's logo or a real person's face/name.
- Open `scene.html` directly in a browser for a live looping preview (the timeline plays itself when not under webdriver).
