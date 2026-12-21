// ads-studio character kit: flat bust-up people with thick black outlines.
// person(id, opts) returns an SVG <g> string. Origin = bottom centre (put it on the counter line).
// Face control: TL.face(id, t, { mood, talk, blinkPhase }).
(function () {
  const S = 'stroke="#111114" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';

  function person(id, o = {}) {
    const skin = o.skin || 'var(--skin)';
    const shirt = o.shirt || '#ffffff';
    const vest = o.vest || null;
    const hair = o.hair || '#111114';
    const hijab = o.hijab || null;
    const w = o.width || 300;
    const hw = w / 2;

    const torso = `
      <path d="M${-hw},0 C${-hw},-150 ${-hw + 40},-230 0,-235 C${hw - 40},-230 ${hw},-150 ${hw},0 Z" fill="${shirt}" ${S}/>
      ${vest ? `<path d="M${-hw + 18},0 C${-hw + 18},-140 ${-hw + 60},-210 -38,-222 L-10,0 Z" fill="${vest}" ${S}/>
                <path d="M${hw - 18},0 C${hw - 18},-140 ${hw - 60},-210 38,-222 L10,0 Z" fill="${vest}" ${S}/>
                <circle cx="-30" cy="-120" r="7" fill="var(--gold)" ${S} stroke-width="4"/>
                <circle cx="-30" cy="-70" r="7" fill="var(--gold)" ${S} stroke-width="4"/>` : ''}
      <path d="M-34,-232 L0,-200 L34,-232" fill="none" ${S}/>`;

    const neck = `<rect x="-26" y="-262" width="52" height="40" rx="10" fill="${skin}" ${S}/>`;

    const headY = -345;
    const head = hijab
      ? `<path d="M-118,-250 C-140,-330 -120,-445 0,-450 C120,-445 140,-330 118,-250 C80,-225 -80,-225 -118,-250 Z" fill="${hijab}" ${S}/>
         <ellipse cx="0" cy="${headY + 5}" rx="74" ry="84" fill="${skin}" ${S}/>`
      : `<ellipse cx="0" cy="${headY}" rx="86" ry="92" fill="${skin}" ${S}/>
         <ellipse cx="-86" cy="${headY + 8}" rx="14" ry="22" fill="${skin}" ${S}/>
         <ellipse cx="86" cy="${headY + 8}" rx="14" ry="22" fill="${skin}" ${S}/>
         <path d="M-88,${headY - 10} C-96,${headY - 100} 96,${headY - 100} 88,${headY - 10} C70,${headY - 55} -40,${headY - 70} -88,${headY - 10} Z" fill="${hair}" ${S}/>`;

    const brows = `<g id="${id}-brows">
        <path d="M-50,${headY - 32} L-18,${headY - 36}" ${S} stroke-width="7"/>
        <path d="M18,${headY - 36} L50,${headY - 32}" ${S} stroke-width="7"/></g>`;
    const eyesOpen = `<g id="${id}-eyes"><ellipse cx="-33" cy="${headY - 8}" rx="9" ry="13" fill="#111114"/>
        <ellipse cx="33" cy="${headY - 8}" rx="9" ry="13" fill="#111114"/></g>`;
    const eyesShut = `<g id="${id}-eyes-shut" style="opacity:0"><path d="M-44,${headY - 6} Q-33,${headY + 2} -22,${headY - 6}" fill="none" ${S}/>
        <path d="M22,${headY - 6} Q33,${headY + 2} 44,${headY - 6}" fill="none" ${S}/></g>`;
    const nose = `<path d="M0,${headY + 2} Q10,${headY + 24} -4,${headY + 28}" fill="none" ${S} stroke-width="5"/>`;
    const my = headY + 50;
    const mouths = `
      <path id="${id}-m-smile" d="M-28,${my} Q0,${my + 26} 28,${my}" fill="none" ${S}/>
      <path id="${id}-m-big" d="M-34,${my - 4} Q0,${my + 44} 34,${my - 4} Z" fill="#7A2B2B" ${S} style="opacity:0"/>
      <path id="${id}-m-worry" d="M-24,${my + 12} Q0,${my - 6} 24,${my + 12}" fill="none" ${S} style="opacity:0"/>
      <ellipse id="${id}-m-talk" cx="0" cy="${my + 6}" rx="18" ry="14" fill="#7A2B2B" ${S} style="opacity:0"/>`;
    const moustache = o.moustache ? `<path d="M-40,${my - 10} C-20,${my - 26} 20,${my - 26} 40,${my - 10} C20,${my - 16} -20,${my - 16} -40,${my - 10} Z" fill="${hair}" ${S} stroke-width="4"/>` : '';
    const cheeks = `<ellipse cx="-52" cy="${headY + 26}" rx="14" ry="8" fill="#E98C7A" opacity=".55"/>
                    <ellipse cx="52" cy="${headY + 26}" rx="14" ry="8" fill="#E98C7A" opacity=".55"/>`;
    const sweat = `<path id="${id}-sweat" d="M92,${headY - 40} C82,${headY - 20} 84,${headY - 6} 96,${headY - 6} C108,${headY - 6} 108,${headY - 22} 92,${headY - 40} Z" fill="#8FD3F4" ${S} stroke-width="4" style="opacity:0"/>`;

    return `<g id="${id}"><g id="${id}-body">${torso}${neck}</g>
      <g id="${id}-head">${head}${cheeks}${brows}${eyesOpen}${eyesShut}${nose}${moustache}${mouths}${sweat}</g></g>`;
  }

  // mood: 'smile' | 'big' | 'worry'; talk: boolean
  function face(id, t, { mood = 'smile', talk = false, blinkPhase = 0, sweat = false, look = [0, 0], breathe = true } = {}) {
    // eyes follow what matters on screen (look = [dx, dy] in px)
    ['eyes', 'eyes-shut'].forEach(k => TL.setAttr(`#${id}-${k}`, 'transform', `translate(${look[0]},${look[1]})`));
    // breathing: the chest rises a little, never perfectly still
    if (breathe) TL.setAttr(`#${id}-body`, 'transform', `translate(0,${-Math.sin(t * 2.2 + blinkPhase) * 2}) scale(1,${1 + Math.sin(t * 2.2 + blinkPhase) * .008})`);
    const shut = TL.blinking(t, blinkPhase);
    TL.show(`#${id}-eyes`, !shut);
    TL.show(`#${id}-eyes-shut`, shut);
    const open = TL.talking(t, talk);
    TL.show(`#${id}-m-talk`, open);
    TL.show(`#${id}-m-smile`, !open && mood === 'smile');
    TL.show(`#${id}-m-big`, !open && mood === 'big');
    TL.show(`#${id}-m-worry`, !open && mood === 'worry');
    TL.show(`#${id}-sweat`, sweat);
    const b = document.querySelector(`#${id}-brows`);
    if (b) b.setAttribute('transform', mood === 'worry' ? 'translate(0,-8)' : mood === 'big' ? 'translate(0,-12)' : '');
  }

  window.Chars = { person, face };
})();
