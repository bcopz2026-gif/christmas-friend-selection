/**
 * Generates crisp, unique festive SVG sample avatars for participants
 * who don't have an uploaded photo yet.
 */
window.AvatarGenerator = (function () {
  const BG_PALETTES = [
    ["#1b3b6f", "#0d1f3c"],
    ["#7f1d1d", "#450a0a"],
    ["#14532d", "#052e16"],
    ["#4c1d95", "#2e1065"],
    ["#831843", "#500724"],
    ["#78350f", "#451a03"],
    ["#134e4a", "#042f2e"]
  ];

  const SKIN_TONES = [
    "#f5cba7", "#e8b48a", "#d49a6a", "#b87a4b", "#8d5524", "#f8d8c0"
  ];

  const HAIR_COLORS = [
    "#1a1412", "#2c1e16", "#3d2618", "#0f0f12", "#4a2c1d", "#241812"
  ];

  const SWEATER_COLORS = [
    "#c92a2a", "#1971c2", "#2b8a3e", "#9c36b5", "#d9480f", "#0b7285", "#a61e4d"
  ];

  function hash(n, salt) {
    let x = Math.sin(n * 9301 + salt * 49297) * 233280;
    return Math.abs(x - Math.floor(x));
  }

  function getInitials(name) {
    const parts = (name || "S").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function createSampleAvatar(id, name) {
    const n = Number(id) || 1;
    const bg = BG_PALETTES[n % BG_PALETTES.length];
    const skin = SKIN_TONES[Math.floor(hash(n, 1) * SKIN_TONES.length)];
    const hair = HAIR_COLORS[Math.floor(hash(n, 2) * HAIR_COLORS.length)];
    const sweater = SWEATER_COLORS[Math.floor(hash(n, 3) * SWEATER_COLORS.length)];
    const hasGlasses = hash(n, 4) > 0.65;
    const hairStyle = Math.floor(hash(n, 5) * 4);
    const hasSantaHat = hash(n, 6) > 0.28;
    const initials = getInitials(name);

    let hairBack = "";
    let hairFront = "";

    if (hairStyle === 0) {
      // Short parted
      hairFront = `<path d="M58 64 C58 40, 102 40, 102 64 C96 52, 66 52, 58 64 Z" fill="${hair}" />`;
    } else if (hairStyle === 1) {
      // Medium wavy / bob
      hairBack = `<ellipse cx="80" cy="76" rx="28" ry="30" fill="${hair}" />`;
      hairFront = `<path d="M54 66 C56 42, 104 42, 106 66 C98 52, 62 52, 54 66 Z" fill="${hair}" />`;
    } else if (hairStyle === 2) {
      // Long flowing
      hairBack = `<path d="M52 68 C48 92, 48 118, 56 126 L104 126 C112 118, 112 92, 108 68 C104 42, 56 42, 52 68 Z" fill="${hair}" />`;
      hairFront = `<path d="M55 64 C60 44, 100 44, 105 64 C94 53, 66 53, 55 64 Z" fill="${hair}" />`;
    } else {
      // Curly / voluminous
      hairBack = `<circle cx="60" cy="64" r="14" fill="${hair}" /><circle cx="100" cy="64" r="14" fill="${hair}" />`;
      hairFront = `<path d="M56 62 C58 38, 102 38, 104 62 C95 50, 65 50, 56 62 Z" fill="${hair}" />`;
    }

    const glassesSvg = hasGlasses
      ? `<g stroke="#f5d061" stroke-width="2" fill="rgba(255,255,255,0.12)">
           <circle cx="70" cy="74" r="7" />
           <circle cx="90" cy="74" r="7" />
           <line x1="77" y1="74" x2="83" y2="74" />
         </g>`
      : "";

    const santaHatSvg = hasSantaHat
      ? `<g>
           <path d="M55 56 C62 24, 98 20, 112 44 C104 48, 96 46, 98 56 Z" fill="#d92626" />
           <circle cx="114" cy="45" r="7" fill="#fffaf0" />
           <rect x="52" y="51" width="56" height="11" rx="5.5" fill="#fffaf0" />
         </g>`
      : "";

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
      <defs>
        <radialGradient id="g${n}" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stop-color="${bg[0]}" />
          <stop offset="100%" stop-color="${bg[1]}" />
        </radialGradient>
      </defs>
      <rect width="160" height="160" fill="url(#g${n})" />
      <circle cx="26" cy="28" r="2" fill="#ffe082" opacity="0.7" />
      <circle cx="132" cy="32" r="2.5" fill="#fff" opacity="0.6" />
      <circle cx="138" cy="96" r="1.8" fill="#ffe082" opacity="0.5" />
      <circle cx="22" cy="108" r="1.5" fill="#fff" opacity="0.5" />
      ${hairBack}
      <path d="M40 160 C42 122, 60 112, 80 112 C100 112, 118 122, 120 160 Z" fill="${sweater}" />
      <path d="M62 114 Q80 128 98 114" fill="none" stroke="#fff5d6" stroke-width="4" stroke-linecap="round" opacity="0.85" />
      <rect x="72" y="96" width="16" height="20" rx="8" fill="${skin}" />
      <circle cx="57" cy="77" r="5" fill="${skin}" />
      <circle cx="103" cy="77" r="5" fill="${skin}" />
      <ellipse cx="80" cy="76" rx="23" ry="26" fill="${skin}" />
      ${hairFront}
      <circle cx="70" cy="74" r="2.7" fill="#1e1b18" />
      <circle cx="90" cy="74" r="2.7" fill="#1e1b18" />
      <circle cx="71" cy="73" r="0.9" fill="#ffffff" />
      <circle cx="91" cy="73" r="0.9" fill="#ffffff" />
      <ellipse cx="64" cy="82" rx="4" ry="2.2" fill="#e57373" opacity="0.4" />
      <ellipse cx="96" cy="82" rx="4" ry="2.2" fill="#e57373" opacity="0.4" />
      <path d="M72 88 Q80 95 88 88" fill="none" stroke="#6d3b27" stroke-width="2.4" stroke-linecap="round" />
      ${glassesSvg}
      ${santaHatSvg}
      <rect x="108" y="128" width="40" height="20" rx="10" fill="rgba(0,0,0,0.45)" stroke="rgba(255,215,120,0.6)" stroke-width="1" />
      <text x="128" y="142" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#ffe699" text-anchor="middle">${initials}</text>
    </svg>`;

    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  return { createSampleAvatar };
})();
