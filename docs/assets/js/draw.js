/* Drawings: planets (avatars), alien portraits, Yankı, the observatory at night, the kitchen and the red pen. */
(function (root) {
  'use strict';
  const S = root.HP.S;
  const D = {};
  let uid = 0;
  function svg(inner, vb, cls, label) {
    const t = document.createElement('div');
    t.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '"' + (cls ? ' class="' + cls + '"' : '') +
      (label ? ' role="img" aria-label="' + label.replace(/"/g, '&quot;') + '"' : ' aria-hidden="true"') + '>' + inner + '</svg>';
    return t.firstChild;
  }
  D.svg = svg;

  /* ---------- planets ---------- */
  const PL = [['#E4643F', '#F7B79A'], ['#EFA52B', '#FBE0A0'], ['#3E8ED0', '#B9DDF7'], ['#7A55B0', '#D3BFEF'], ['#3FA97A', '#BFE8D2'],
    ['#D9577B', '#F6BDCC'], ['#4FB0B5', '#C9EDEE'], ['#B98548', '#ECD3AE'], ['#6470D6', '#C5CBF7'], ['#8FA83C', '#DCE7AE'], ['#C4574E', '#F0B7AE'], ['#5D86A6', '#C6DAE8']];
  D.planet = function (seed, cls) {
    const r = S.rng('gezegen:' + seed), c = PL[r.int(PL.length)], id = 'pl' + (++uid), kind = r.int(4);
    const R = 23 + r.int(6), ring = r() < 0.42, moon = r() < 0.4, tilt = -28 + r.int(56);
    let m = '';
    if (kind === 0) for (let i = 0; i < 4; i++) { const y = 50 - R + (2 * R) * (i + 0.5 + r() * 0.3) / 4; m += '<rect x="0" y="' + y.toFixed(1) + '" width="100" height="' + (2.5 + r() * 5).toFixed(1) + '" fill="' + c[1] + '" opacity="' + (0.45 + r() * 0.4).toFixed(2) + '"/>'; }
    if (kind === 1) for (let i = 0; i < 6; i++) m += '<circle cx="' + (50 - R + r() * 2 * R).toFixed(1) + '" cy="' + (50 - R + r() * 2 * R).toFixed(1) + '" r="' + (2 + r() * 5).toFixed(1) + '" fill="' + c[1] + '" opacity=".6"/>';
    if (kind === 2) m += '<path d="M' + (50 - R) + ' ' + (44 + r() * 8) + 'q' + R * 0.5 + ' -14 ' + R + ' 0t' + R + ' 0v9q' + -R * 0.5 + ' 14 ' + -R + ' 0t' + -R + ' 0z" fill="' + c[1] + '" opacity=".7"/>';
    if (kind === 3) m += '<circle cx="' + (44 + r() * 14).toFixed(1) + '" cy="' + (42 + r() * 14).toFixed(1) + '" r="' + (R * 0.36).toFixed(1) + '" fill="' + c[1] + '" opacity=".75"/><rect x="0" y="' + (54 + r() * 8).toFixed(1) + '" width="100" height="4" fill="' + c[1] + '" opacity=".55"/>';
    const rx = R * 1.62, ry = R * 0.42;
    const ringP = function (half) {
      return ring ? '<g transform="rotate(' + tilt + ' 50 50)"><path d="M' + (50 - rx) + ' 50a' + rx + ' ' + ry + ' 0 0 ' + (half ? 0 : 1) + ' ' + 2 * rx + ' 0" fill="none" stroke="' + c[1] + '" stroke-width="4.2" stroke-linecap="round"/></g>' : '';
    };
    let st = '';
    for (let i = 0; i < 5; i++) st += '<circle cx="' + (8 + r() * 84).toFixed(1) + '" cy="' + (8 + r() * 84).toFixed(1) + '" r="' + (0.7 + r()).toFixed(1) + '" fill="#fff" opacity=".7"/>';
    return svg('<defs><clipPath id="' + id + '"><circle cx="50" cy="50" r="' + R + '"/></clipPath></defs><circle cx="50" cy="50" r="50" fill="#142250"/>' + st + ringP(false) +
      '<g clip-path="url(#' + id + ')"><rect width="100" height="100" fill="' + c[0] + '"/><g transform="rotate(' + tilt + ' 50 50)">' + m + '</g><circle cx="' + (50 + R * 0.5) + '" cy="' + (50 + R * 0.35) + '" r="' + R * 1.25 + '" fill="none" stroke="#0b1437" stroke-width="' + R * 0.62 + '" opacity=".22"/></g>' +
      ringP(true) + (moon ? '<circle cx="' + (r() < 0.5 ? 20 : 80) + '" cy="' + (22 + r.int(14)) + '" r="4.2" fill="#e9ecf6"/>' : ''), '0 0 100 100', cls || 'planet');
  };

  /* ---------- aliens: colour and shape, both from 0 to 100 ---------- */
  const RAMP = [[0, 226, 62, 87], [17, 240, 138, 44], [33, 240, 192, 52], [50, 98, 180, 80], [67, 36, 160, 166], [83, 62, 110, 220], [100, 138, 80, 206]];
  D.hue = function (h, k) {
    h = Math.max(0, Math.min(100, h));
    let i = 0;
    while (i < RAMP.length - 2 && h > RAMP[i + 1][0]) i++;
    const a = RAMP[i], b = RAMP[i + 1], t = (h - a[0]) / (b[0] - a[0]);
    const f = k == null ? 1 : k;
    return 'rgb(' + [1, 2, 3].map(function (j) { const v = a[j] + (b[j] - a[j]) * t; return Math.round(f <= 1 ? v * f : 255 - (255 - v) * (2 - f)); }).join(',') + ')';
  };
  D.alien = function (h, s, cls) {
    const t = Math.max(0, Math.min(100, s)) / 100;
    const w = 25 + 27 * t, hh = 50 - 21 * t, cy = 62;
    const base = D.hue(h), dark = D.hue(h, 0.72), lite = D.hue(h, 1.45);
    const ex = w * 0.42, er = 6.5 + 5.5 * (1 - Math.abs(t - 0.4)), ey = cy + hh * 0.08;
    const al = 13 + 13 * (1 - t), ax = w * 0.36, top = cy - hh * 0.9;
    return svg(
      '<path d="M' + (60 - 13) + ' 132q2 -22 -2 -' + (132 - cy - hh + 8).toFixed(0) + 'h30q-4 ' + ((132 - cy - hh + 8) / 2).toFixed(0) + ' -2 ' + (132 - cy - hh + 8).toFixed(0) + 'z" fill="' + dark + '"/>' +
      '<path d="M' + (60 - 30) + ' 140q4 -22 30 -22t30 22z" fill="' + dark + '"/>' +
      '<path d="M' + (60 - ax) + ' ' + top + 'q-4 -' + al * 0.6 + ' -8 -' + al + 'M' + (60 + ax) + ' ' + top + 'q4 -' + al * 0.6 + ' 8 -' + al + '" stroke="' + dark + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<circle cx="' + (60 - ax - 8) + '" cy="' + (top - al) + '" r="4" fill="' + lite + '"/><circle cx="' + (60 + ax + 8) + '" cy="' + (top - al) + '" r="4" fill="' + lite + '"/>' +
      '<ellipse cx="60" cy="' + cy + '" rx="' + w + '" ry="' + hh + '" fill="' + base + '"/>' +
      '<ellipse cx="' + (60 - w * 0.35) + '" cy="' + (cy - hh * 0.5) + '" rx="' + w * 0.3 + '" ry="' + hh * 0.18 + '" fill="' + lite + '" opacity=".55" transform="rotate(-18 ' + (60 - w * 0.35) + ' ' + (cy - hh * 0.5) + ')"/>' +
      [-1, 1].map(function (k) {
        return '<ellipse cx="' + (60 + k * ex) + '" cy="' + ey + '" rx="' + er * 0.86 + '" ry="' + er * 1.12 + '" fill="#101733" transform="rotate(' + k * 14 + ' ' + (60 + k * ex) + ' ' + ey + ')"/>' +
          '<circle cx="' + (60 + k * ex - er * 0.25) + '" cy="' + (ey - er * 0.4) + '" r="' + er * 0.28 + '" fill="#fff"/>';
      }).join('') +
      '<path d="M' + (60 - w * 0.17) + ' ' + (cy + hh * 0.62) + 'q' + w * 0.17 + ' ' + hh * 0.17 + ' ' + w * 0.34 + ' 0" stroke="#101733" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
      '0 -12 120 152', cls || 'alien');
  };

  /* ---------- Yankı, the observatory's AI tool ---------- */
  D.yanki = function (cls, mood) {
    const wave = mood === 'flat' ? 'M30 72h40' : 'M28 72q3 -10 6 0t6 0t6 0t6 0t6 0t6 0t6 0';
    return svg('<path d="M50 14V6" stroke="#8a94b8" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="5" r="4" fill="#D22B2B"/>' +
      '<rect x="8" y="14" width="84" height="78" rx="17" fill="#DDE3EE"/><rect x="8" y="80" width="84" height="12" rx="6" fill="#B9C2D6"/>' +
      '<rect x="16" y="22" width="68" height="62" rx="11" fill="#0F1A3D"/>' +
      '<g class="yk-eyes"><rect x="31" y="38" width="8" height="14" rx="4" fill="#9FE7D3"/><rect x="61" y="38" width="8" height="14" rx="4" fill="#9FE7D3"/></g>' +
      '<path class="yk-wave" d="' + wave + '" fill="none" stroke="#9FE7D3" stroke-width="3" stroke-linecap="round"/>', '0 0 100 100', cls || 'yanki');
  };

  /* ---------- the observatory at night: 1600 x 900 ---------- */
  function micro(open) {
    /* 200 x 130 drawing */
    const door = open ?
      '<path d="M18 22L-34 34V112L18 104Z" fill="#cfd6e4"/><path d="M8 32L-24 40V104L8 98Z" fill="#5a6785"/><path d="M-27 60v26" stroke="#8792ad" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="18" y="22" width="118" height="82" fill="#FFE3A1"/><rect x="18" y="22" width="118" height="82" fill="none" stroke="#b98a32" stroke-width="2"/>' +
      '<ellipse cx="78" cy="96" rx="40" ry="6" fill="#e7c06a"/><path d="M60 66h34v24q0 6 -6 6h-22q-6 0 -6 -6z" fill="#D9574A"/><path d="M94 72q12 0 12 9t-12 9" fill="none" stroke="#D9574A" stroke-width="5"/>' +
      '<path d="M68 58q-4 -6 0 -11t0 -11M80 58q-4 -6 0 -11t0 -11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>' :
      '<rect x="18" y="22" width="118" height="82" rx="4" fill="#2a3557"/><rect x="28" y="32" width="98" height="62" rx="3" fill="#f3c667" opacity=".75"/><rect x="128" y="44" width="5" height="38" rx="2.5" fill="#dfe5f0"/>';
    return '<rect x="6" y="10" width="190" height="108" rx="9" fill="#EEF1F7"/><rect x="6" y="104" width="190" height="14" rx="7" fill="#C6CDDC"/>' + door +
      '<rect x="146" y="24" width="40" height="18" rx="3" fill="#15204a"/><text x="166" y="37.5" font-family="IBM Plex Mono,monospace" font-size="12" font-weight="600" text-anchor="middle" fill="#9FE7D3">' + (open ? '0:07' : '1:42') + '</text>' +
      [0, 1, 2].map(function (i) { return [0, 1, 2].map(function (j) { return '<rect x="' + (147 + j * 13.5) + '" y="' + (50 + i * 11) + '" width="10.5" height="8" rx="2" fill="#c8d0df"/>'; }).join(''); }).join('') +
      '<rect x="147" y="86" width="37.5" height="11" rx="3" fill="#D9574A"/>';
  }
  D.micro = function (open, cls) { return svg(micro(open), '-44 0 250 128', cls || 'micro'); };

  /* On a wide window the picture fills the screen, on a 4:3 projector it stays whole and the page colour continues it. */
  D.night = function (opts) {
    opts = opts || {};
    const wide = opts.fit || (root.innerWidth / root.innerHeight > 1.7778 ? 'xMidYMid slice' : 'xMidYMid meet');
    const r = S.rng('gece'), id = 'n' + (++uid);
    let st = '';
    for (let i = 0; i < 210; i++) {
      const y = Math.pow(r(), 1.25) * 640, b = r();
      st += '<circle cx="' + (r() * 1600).toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (b > 0.95 ? 2.6 : b > 0.8 ? 1.7 : 1).toFixed(1) + '" fill="' + (b > 0.9 ? '#ffe6b8' : '#fff') + '" opacity="' + (0.3 + r() * 0.65).toFixed(2) + '"' + (b > 0.93 ? ' class="tw" style="animation-delay:' + (r() * 4).toFixed(1) + 's"' : '') + '/>';
    }
    const dish = '<g transform="translate(1060 560)">' +
      '<path d="M-46 210L-16 30h32L46 210z" fill="#8FA0C4"/><path d="M0 210V30h16L46 210z" fill="#7386B0"/>' +
      '<path d="M-38 160H38M-30 112H30M-23 70H23M-38 160L30 112M38 160L-30 112M-30 112L23 70M30 112L-23 70" stroke="#5B6E9B" stroke-width="4" fill="none"/>' +
      '<g transform="rotate(-34)"><path d="M-190 -26Q0 150 190 -26Q0 34 -190 -26Z" fill="#DCE4F3"/><path d="M-190 -26Q0 150 190 -26Q120 90 0 92Q-120 90 -190 -26Z" fill="#A9B8D8"/>' +
      '<ellipse cx="0" cy="-26" rx="190" ry="30" fill="#EEF3FC"/><ellipse cx="0" cy="-22" rx="150" ry="20" fill="#C9D5EA"/>' +
      '<path d="M-120 -28L0 -168L120 -28M0 -10V-160" stroke="#7E8FB8" stroke-width="5" fill="none" stroke-linejoin="round"/><rect x="-15" y="-190" width="30" height="34" rx="6" fill="#F2B233"/></g>' +
      '<rect x="-66" y="196" width="132" height="22" rx="5" fill="#6478A6"/></g>';
    const house = '<g transform="translate(1235 622)"><rect x="0" y="18" width="330" height="130" fill="#33447F"/><path d="M-16 20L30 -26H300L346 20Z" fill="#1D2A5C"/>' +
      '<rect x="28" y="52" width="46" height="52" fill="#1A2756"/><rect x="92" y="52" width="46" height="52" fill="#1A2756"/><rect x="268" y="50" width="42" height="98" fill="#1A2756"/>' +
      '<g class="kitchen"><rect x="160" y="46" width="88" height="62" fill="#FFD98A"/><rect x="160" y="94" width="88" height="14" fill="#C99A4B"/>' +
      '<rect x="164" y="50" width="22" height="16" fill="#E9BE6B"/><rect x="222" y="50" width="22" height="16" fill="#E9BE6B"/>' +
      '<circle cx="237" cy="79" r="5.4" fill="#fff" stroke="#7A5A22" stroke-width="1"/><path d="M237 79L240.7 78.6M237 79L238.6 76.9" stroke="#17233A" stroke-width=".9" stroke-linecap="round"/>' +
      '<g transform="translate(183 68) scale(.215)">' + micro(!!opts.open) + '</g></g>' +
      '<path d="M204 46V60M160 46h88" stroke="#1A2756" stroke-width="0"/></g>';
    return svg('<defs><linearGradient id="' + id + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1233"/><stop offset=".62" stop-color="#1B2A63"/><stop offset="1" stop-color="#46508C"/></linearGradient>' +
      '<radialGradient id="' + id + 'b" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8FA5E8" stop-opacity=".34"/><stop offset="1" stop-color="#8FA5E8" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="1600" height="900" fill="url(#' + id + 'a)"/><ellipse cx="620" cy="190" rx="760" ry="170" fill="url(#' + id + 'b)" transform="rotate(-16 620 190)"/>' + st +
      '<path d="M0 742Q180 640 420 706T860 690T1240 716T1600 640V900H0Z" fill="#22316A"/>' + house + dish +
      '<path d="M0 800Q260 752 560 788T1120 772T1600 758V900H0Z" fill="#141F4B"/><path d="M0 850Q400 812 800 842T1600 826V900H0Z" fill="#0D1636"/>' +
      '<g class="waves"></g>', (opts.vb || '0 0 1600 900') + '" preserveAspectRatio="' + wide, opts.cls || 'night');
  };

  /* ---------- the red pen ---------- */
  D.circle = function (cls) {
    return svg('<path d="M58 12C28 8 6 22 5 41c-1 21 24 36 58 35c37 -1 62 -15 61 -37C123 19 92 5 50 9" fill="none" stroke="#D22B2B" stroke-width="3.4" stroke-linecap="round" pathLength="1"/>', '0 0 130 84', 'pen ' + (cls || ''));
  };
  D.under = function (cls) {
    return svg('<path d="M3 9Q60 3 120 7T236 5M22 15Q100 10 214 13" fill="none" stroke="#D22B2B" stroke-width="3.2" stroke-linecap="round" pathLength="1"/>', '0 0 240 19', 'pen ' + (cls || ''));
  };
  root.HP.D = D;
})(window);
