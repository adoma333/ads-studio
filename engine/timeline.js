// ads-studio timeline helpers. Everything is a pure function of time t (seconds),
// so the renderer can jump to any frame and get the same picture every time.
(function () {
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, p) => a + (b - a) * p;
  // progress of t inside [a, b] → 0..1
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const ease = {
    linear: p => p,
    inOut: p => (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2),
    out: p => 1 - Math.pow(1 - p, 3),
    in: p => p * p * p,
    back: p => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); },
    pop: p => { // overshoot then settle
      if (p <= 0) return 0; if (p >= 1) return 1;
      return 1 - Math.cos(p * Math.PI * 2.5) * Math.exp(-5 * p);
    },
  };

  const $ = sel => document.querySelector(sel);

  // Pop an element in at tin and out at tout. Works for HTML and SVG (via style.transform).
  function popInOut(el, t, tin, tout, { dur = .35, from = 'scale', base = '' } = {}) {
    if (typeof el === 'string') el = $(el);
    if (!el) return;
    const pin = seg(t, tin, tin + dur);
    const pout = tout == null ? 0 : seg(t, tout, tout + dur * .7);
    const vis = pin > 0 && pout < 1;
    el.style.opacity = vis ? String(clamp(pin * 3) * (1 - pout)) : '0';
    let tf = '';
    if (from === 'scale') tf = `scale(${lerp(.6, 1, ease.pop(pin)) * lerp(1, .85, pout)})`;
    if (from === 'up') tf = `translateY(${lerp(120, 0, ease.back(pin)) + lerp(0, 60, pout)}px)`;
    if (from === 'down') tf = `translateY(${lerp(-120, 0, ease.back(pin))}px)`;
    el.style.transform = `${base} ${tf}`.trim();
  }

  // Count a number from a to b between t0 and t1, formatted like "229 400".
  const fmt = (n, dec = 0) => {
    const s = n.toFixed(dec);
    const [i, d] = s.split('.');
    return i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (d ? '.' + d : '');
  };
  function count(el, t, t0, t1, a, b, { dec = 0, prefix = '', suffix = '' } = {}) {
    if (typeof el === 'string') el = $(el);
    const v = lerp(a, b, ease.out(seg(t, t0, t1)));
    el.textContent = prefix + fmt(v, dec) + suffix;
  }

  // idle helpers
  const bob = (t, amp = 6, speed = 1.6, phase = 0) => Math.sin((t + phase) * speed * Math.PI) * amp;
  // blink: eyes closed for ~0.12 s every ~3 s (deterministic)
  const blinking = (t, phase = 0) => ((t + phase) % 3.1) < 0.12;
  // talking mouth open/close
  const talking = (t, on) => on && Math.sin(t * 22) > -0.1;

  function setAttr(sel, name, val) { const el = typeof sel === 'string' ? $(sel) : sel; if (el) el.setAttribute(name, val); }
  function show(sel, on) { const el = typeof sel === 'string' ? $(sel) : sel; if (el) el.style.opacity = on ? '1' : '0'; }

  window.TL = { clamp, lerp, seg, ease, $, popInOut, count, fmt, bob, blinking, talking, setAttr, show };

  // Renderer contract: a scene calls TL.scene({ duration, update }) once.
  TL.scene = function ({ duration, update }) {
    window.__duration = duration;
    window.__setTime = t => update(t);
    window.__ready = document.fonts.ready.then(() => { update(0); return true; });
    // live preview when the page is opened in a normal browser
    if (!navigator.webdriver) {
      const start = performance.now();
      const loop = now => { update(((now - start) / 1000) % duration); requestAnimationFrame(loop); };
      document.fonts.ready.then(() => requestAnimationFrame(loop));
    }
  };
})();
