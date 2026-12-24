// Pure procedural archival editorial SVG motifs for scripts/render-editorial-plates.mjs
// Strictly non-figurative where required (Adab-safe Islamic geometry, botanical sprigs, brass lanterns, arches).

const PAL = {
  bg: '#F7F3EA',
  card: '#EFE9DC',
  ink: '#1A211E',
  muted: '#5A635E',
  terra: '#B83B1D',
  slate: '#244C60',
  slateSoft: '#5B7F95',
  ochre: '#8C511F',
  gold: '#D99B48',
  sage: '#1E5A47',
  sageSoft: '#567D6B',
  creamLine: 'rgba(26,33,30,0.12)',
};

function starPolygon(cx, cy, rOuter, rInner, points, rotDeg = -90) {
  const pts = [];
  const total = points * 2;
  for (let i = 0; i < total; i += 1) {
    const angle = ((rotDeg + (i * 360) / total) * Math.PI) / 180;
    const r = i % 2 === 0 ? rOuter : rInner;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`);
  }
  return pts.join(' ');
}

function petalRing(cx, cy, rBase, rTip, w, count, color, opacity = 0.22, rotDeg = 0) {
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const a = rotDeg + (i * 360) / count;
    out += `<path d="M 0 ${-rBase} C ${w} ${-(rBase + rTip) * 0.55}, ${w * 0.7} ${-rTip * 0.92}, 0 ${-rTip} C ${-w * 0.7} ${-rTip * 0.92}, ${-w} ${-(rBase + rTip) * 0.55}, 0 ${-rBase} Z" fill="${color}" fill-opacity="${opacity}" stroke="${color}" stroke-width="1.2" transform="translate(${cx} ${cy}) rotate(${a.toFixed(1)})"/>`;
  }
  return out;
}

function oliveSprig(x, y, scale = 1, flip = 1, color = PAL.sageSoft) {
  return `<g transform="translate(${x} ${y}) scale(${flip * scale} ${scale})" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round">
    <path d="M0 78 C 8 52, 16 28, 22 -14"/>
    <path d="M6 56 C -14 52, -22 40, -14 34 C -6 30, 4 44, 6 56 Z" fill="${color}" fill-opacity="0.22"/>
    <path d="M10 42 C 28 38, 34 26, 26 20 C 18 16, 10 30, 10 42 Z" fill="${color}" fill-opacity="0.22"/>
    <path d="M14 26 C -6 22, -12 8, -4 2 C 4 -2, 12 14, 14 26 Z" fill="${color}" fill-opacity="0.22"/>
    <path d="M18 10 C 34 6, 40 -6, 32 -12 C 24 -16, 18 -2, 18 10 Z" fill="${color}" fill-opacity="0.22"/>
    <path d="M22 -14 C 16 -28, 24 -36, 30 -24 C 34 -16, 26 -10, 22 -14 Z" fill="${color}" fill-opacity="0.28"/>
  </g>`;
}

function brassLantern(cx, cy, scale = 1, color = PAL.ochre, glow = PAL.gold) {
  return `<g transform="translate(${cx} ${cy}) scale(${scale})">
    <circle cx="0" cy="4" r="36" fill="${glow}" fill-opacity="0.18"/>
    <circle cx="0" cy="4" r="22" fill="${glow}" fill-opacity="0.22"/>
    <line x1="0" y1="-58" x2="0" y2="-36" stroke="${color}" stroke-width="2"/>
    <circle cx="0" cy="-34" r="4" fill="none" stroke="${color}" stroke-width="1.8"/>
    <path d="M -14 -22 Q 0 -36 14 -22 L 18 -14 L -18 -14 Z" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M -16 -14 L -20 14 L -12 24 L 12 24 L 20 14 L 16 -14 Z" fill="${glow}" fill-opacity="0.26" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/>
    <line x1="-6" y1="-14" x2="-7" y2="24" stroke="${color}" stroke-width="1.1" stroke-opacity="0.6"/>
    <line x1="6" y1="-14" x2="7" y2="24" stroke="${color}" stroke-width="1.1" stroke-opacity="0.6"/>
    <path d="M -10 24 L -13 30 L 13 30 L 10 24 Z" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="1.6"/>
    <path d="M 0 -5 C 5 2, 5 10, 0 12 C -5 10, -5 2, 0 -5 Z" fill="#FBF3D5" stroke="${PAL.gold}" stroke-width="1.2"/>
  </g>`;
}

function crescentMoon(cx, cy, r, color = PAL.gold) {
  return `<path d="M ${cx + r * 0.35} ${cy - r * 0.88} A ${r} ${r} 0 1 0 ${cx + r * 0.35} ${cy + r * 0.88} A ${r * 0.78} ${r * 0.78} 0 1 1 ${cx + r * 0.35} ${cy - r * 0.88} Z" fill="${color}" fill-opacity="0.85"/>`;
}

function archPath(style, cx, topY, w, h) {
  const hw = w / 2;
  const xL = cx - hw;
  const xR = cx + hw;
  const bot = topY + h;
  const springY = topY + h * 0.42;
  if (style === 'ogee') {
    return `M ${xL} ${bot} L ${xL} ${springY} C ${xL} ${topY + h * 0.16}, ${cx - hw * 0.25} ${topY + h * 0.14}, ${cx} ${topY} C ${cx + hw * 0.25} ${topY + h * 0.14}, ${xR} ${topY + h * 0.16}, ${xR} ${springY} L ${xR} ${bot} Z`;
  }
  if (style === 'horseshoe') {
    const r = hw * 1.06;
    return `M ${xL + hw * 0.12} ${bot} L ${xL + hw * 0.12} ${springY + 12} A ${r} ${r} 0 1 1 ${xR - hw * 0.12} ${springY + 12} L ${xR - hw * 0.12} ${bot} Z`;
  }
  if (style === 'multifoil') {
    return `M ${xL} ${bot} L ${xL} ${springY} Q ${xL + 10} ${springY - 26} ${xL + 30} ${springY - 34} Q ${xL + 42} ${topY + 26} ${xL + 68} ${topY + 20} Q ${cx - 24} ${topY} ${cx} ${topY - 6} Q ${cx + 24} ${topY} ${xR - 68} ${topY + 20} Q ${xR - 42} ${topY + 26} ${xR - 30} ${springY - 34} Q ${xR - 10} ${springY - 26} ${xR} ${springY} L ${xR} ${bot} Z`;
  }
  if (style === 'lancet') {
    return `M ${xL} ${bot} L ${xL} ${springY + 14} Q ${xL} ${topY + 22} ${cx} ${topY - 8} Q ${xR} ${topY + 22} ${xR} ${springY + 14} L ${xR} ${bot} Z`;
  }
  if (style === 'keyhole') {
    return `M ${xL + 18} ${bot} L ${xL + 18} ${springY + 18} C ${xL - 12} ${springY - 6}, ${xL - 4} ${topY + 18}, ${cx} ${topY} C ${xR + 4} ${topY + 18}, ${xR + 12} ${springY - 6}, ${xR - 18} ${springY + 18} L ${xR - 18} ${bot} Z`;
  }
  // pointed dome / cupola
  return `M ${xL} ${bot} L ${xL} ${springY} C ${xL} ${topY + 28}, ${cx - hw * 0.45} ${topY + 8}, ${cx} ${topY} C ${cx + hw * 0.45} ${topY + 8}, ${xR} ${topY + 28}, ${xR} ${springY} L ${xR} ${bot} Z`;
}

// =========================================================================
// 1. 15 DISTINCT STRICTLY ADAB-SAFE GEOMETRIC PLATES
// =========================================================================
const ADAB_SPECS = {
  'wisdom-quran-31-13-19': { folds: 8, arch: 'ogee', primary: PAL.sage, secondary: PAL.gold, accent: PAL.slateSoft, motif: 'dual-lanterns' },
  'wisdom-quran-17-23-24': { folds: 10, arch: 'pointed', primary: PAL.ochre, secondary: PAL.gold, accent: PAL.sageSoft, motif: 'canopy-arches' },
  'wisdom-quran-14-40-41': { folds: 12, arch: 'lancet', primary: PAL.sage, secondary: PAL.slateSoft, accent: PAL.gold, motif: 'rehal-rays' },
  'wisdom-quran-3-159': { folds: 6, arch: 'horseshoe', primary: PAL.slate, secondary: PAL.sageSoft, accent: PAL.gold, motif: 'ripples' },
  'wisdom-quran-46-15': { folds: 8, arch: 'multifoil', primary: PAL.ochre, secondary: PAL.sage, accent: PAL.terra, motif: 'olive-trunk' },
  'wisdom-quran-19-13-14': { folds: 12, arch: 'keyhole', primary: PAL.slateSoft, secondary: PAL.gold, accent: PAL.sageSoft, motif: 'water-bowl' },
  'wisdom-dua-protection': { folds: 16, arch: 'pointed', primary: PAL.sage, secondary: PAL.ochre, accent: PAL.gold, motif: 'shield-star' },
  'wisdom-prophetic-mercy': { folds: 10, arch: 'ogee', primary: PAL.terra, secondary: PAL.gold, accent: PAL.sageSoft, motif: 'rose-lattice' },
  'wisdom-quran-30-21': { folds: 8, arch: 'horseshoe', primary: PAL.terra, secondary: PAL.sage, accent: PAL.gold, motif: 'twin-vases' },
  'wisdom-quran-24-58': { folds: 6, arch: 'lancet', primary: PAL.slate, secondary: PAL.ochre, accent: PAL.gold, motif: 'door-knocker' },
  'wisdom-quran-39-53': { folds: 12, arch: 'multifoil', primary: PAL.gold, secondary: PAL.sage, accent: PAL.terra, motif: 'open-dawn-door' },
  'tarbiyah-jasmani': { folds: 6, arch: 'pointed', primary: PAL.sage, secondary: PAL.gold, accent: PAL.terra, motif: 'pitcher-water' },
  'tarbiyah-aqli': { folds: 10, arch: 'lancet', primary: PAL.slate, secondary: PAL.gold, accent: PAL.sageSoft, motif: 'astrolabe' },
  'tarbiyah-ijtimai': { folds: 8, arch: 'horseshoe', primary: PAL.ochre, secondary: PAL.sage, accent: PAL.terra, motif: 'tea-circle' },
  'tarbiyah-haya': { folds: 16, arch: 'keyhole', primary: PAL.slate, secondary: PAL.sageSoft, accent: PAL.gold, motif: 'veiled-arch' },
};

function adabCenterMotif(motif, p, s, a) {
  const cx = 190, cy = 196;
  switch (motif) {
    case 'dual-lanterns':
      return brassLantern(cx - 34, cy - 6, 0.85, PAL.ochre, s) + brassLantern(cx + 36, cy + 16, 0.62, p, s) + oliveSprig(82, 240, 0.85, 1, p) + oliveSprig(298, 240, 0.85, -1, p);
    case 'canopy-arches':
      return `<path d="M 96 270 C 110 170, 165 140, 190 132 C 215 140, 270 170, 284 270" fill="none" stroke="${p}" stroke-width="2"/>
        <path d="M 118 270 C 132 190, 170 165, 190 158 C 210 165, 248 190, 262 270" fill="${s}" fill-opacity="0.14" stroke="${s}" stroke-width="1.5"/>
        <path d="M 134 268 L 246 268" stroke="${p}" stroke-width="3" stroke-linecap="round"/>
        <rect x="172" y="246" width="36" height="20" rx="4" fill="${p}" fill-opacity="0.18" stroke="${p}" stroke-width="1.5"/>` + oliveSprig(96, 250, 0.72, 1, a) + oliveSprig(284, 250, 0.72, -1, a);
    case 'rehal-rays':
      return `<g stroke="${s}" stroke-width="1.2" stroke-opacity="0.45">
          ${[-50,-32,-16,0,16,32,50].map(ang => `<line x1="${cx}" y1="${cy-48}" x2="${cx + Math.sin(ang*Math.PI/180)*110}" y2="${cy-48 + Math.cos(ang*Math.PI/180)*110}" />`).join('')}
        </g>
        <path d="M 146 242 L 234 242 L 242 254 L 138 254 Z" fill="${p}" fill-opacity="0.18" stroke="${p}" stroke-width="1.6"/>
        <path d="M 164 242 L 216 206 M 216 242 L 164 206" stroke="${PAL.ochre}" stroke-width="4" stroke-linecap="round"/>
        <path d="M 150 202 L 190 214 L 230 202 L 230 220 L 190 232 L 150 220 Z" fill="${PAL.bg}" stroke="${p}" stroke-width="1.7"/>
        ${crescentMoon(cx, 128, 16, a)}`;
    case 'ripples':
      return `<circle cx="${cx}" cy="${cy + 34}" r="66" fill="none" stroke="${p}" stroke-opacity="0.25" stroke-width="1.4"/>
        <circle cx="${cx}" cy="${cy + 34}" r="48" fill="none" stroke="${s}" stroke-opacity="0.4" stroke-width="1.6"/>
        <circle cx="${cx}" cy="${cy + 34}" r="30" fill="${p}" fill-opacity="0.12" stroke="${p}" stroke-width="1.6"/>
        <path d="M 176 168 Q 190 144 204 168 Q 204 196 190 202 Q 176 196 176 168 Z" fill="${s}" fill-opacity="0.25" stroke="${p}" stroke-width="1.7"/>` + oliveSprig(84, 240, 0.78, 1, s) + oliveSprig(296, 240, 0.78, -1, s);
    case 'olive-trunk':
      return `<path d="M 184 274 C 182 238, 178 214, 190 186 C 202 214, 198 238, 196 274 Z" fill="${p}" fill-opacity="0.26" stroke="${p}" stroke-width="2"/>
        <circle cx="${cx}" cy="162" r="46" fill="${s}" fill-opacity="0.16" stroke="${s}" stroke-width="1.5"/>
        <circle cx="152" cy="182" r="30" fill="${s}" fill-opacity="0.14" stroke="${s}" stroke-width="1.3"/>
        <circle cx="228" cy="182" r="30" fill="${s}" fill-opacity="0.14" stroke="${s}" stroke-width="1.3"/>
        <ellipse cx="148" cy="264" rx="16" ry="12" fill="${a}" fill-opacity="0.22" stroke="${a}" stroke-width="1.5"/>
        <ellipse cx="232" cy="264" rx="18" ry="13" fill="${a}" fill-opacity="0.22" stroke="${a}" stroke-width="1.5"/>`;
    case 'water-bowl':
      return `${crescentMoon(cx, 134, 18, s)}
        <path d="M 122 214 Q 190 264 258 214 Z" fill="${p}" fill-opacity="0.22" stroke="${p}" stroke-width="1.8"/>
        <ellipse cx="${cx}" cy="214" rx="68" ry="12" fill="#DCE6EB" stroke="${p}" stroke-width="1.6"/>
        <ellipse cx="${cx}" cy="214" rx="44" ry="6" fill="none" stroke="${s}" stroke-width="1.2"/>
        ${[-26, 0, 26].map(dx => `<circle cx="${cx + dx}" cy="213" r="6" fill="${PAL.bg}" stroke="${a}" stroke-width="1.2"/>`).join('')}` + oliveSprig(80, 232, 0.72, 1, a) + oliveSprig(300, 232, 0.72, -1, a);
    case 'shield-star':
      return `<polygon points="${starPolygon(cx, cy, 88, 66, 8, -22.5)}" fill="${p}" fill-opacity="0.10" stroke="${p}" stroke-width="2"/>
        <polygon points="${starPolygon(cx, cy, 68, 50, 8, 0)}" fill="none" stroke="${s}" stroke-width="1.5"/>
        ${brassLantern(cx, cy + 4, 0.76, s, a)}`;
    case 'rose-lattice':
      return `${petalRing(cx, cy + 4, 12, 62, 16, 12, p, 0.16, 15)}
        <circle cx="${cx}" cy="${cy + 4}" r="18" fill="${s}" fill-opacity="0.35" stroke="${p}" stroke-width="1.5"/>
        ${oliveSprig(84, 248, 0.8, 1, a)}${oliveSprig(296, 248, 0.8, -1, a)}`;
    case 'twin-vases':
      return `${crescentMoon(cx, 126, 16, a)}
        ${[-38, 38].map((dx, i) => `<g transform="translate(${cx + dx} 226)">
          <path d="M -18 42 C -28 18, -22 -14, -8 -24 L -10 -38 L 10 -38 L 8 -24 C 22 -14, 28 18, 18 42 Z" fill="${i===0?p:s}" fill-opacity="0.24" stroke="${i===0?p:s}" stroke-width="1.8"/>
          ${oliveSprig(0, -40, 0.56, i===0?1:-1, s)}
        </g>`).join('')}`;
    case 'door-knocker':
      return `<rect x="130" y="138" width="120" height="142" rx="4" fill="${p}" fill-opacity="0.08" stroke="${p}" stroke-width="2"/>
        <path d="M 130 138 Q 190 92 250 138" fill="${p}" fill-opacity="0.14" stroke="${p}" stroke-width="2"/>
        <line x1="190" y1="112" x2="190" y2="280" stroke="${p}" stroke-width="1.4" stroke-opacity="0.5"/>
        <circle cx="190" cy="204" r="18" fill="none" stroke="${s}" stroke-width="3.2"/>
        <circle cx="190" cy="186" r="5" fill="${a}" stroke="${p}" stroke-width="1.4"/>`;
    case 'open-dawn-door':
      return `<circle cx="${cx}" cy="208" r="56" fill="${p}" fill-opacity="0.26"/>
        <circle cx="${cx}" cy="208" r="34" fill="#FBF3D5" fill-opacity="0.85"/>
        <path d="M 122 278 L 122 162 L 154 140 L 154 278 Z" fill="${s}" fill-opacity="0.22" stroke="${s}" stroke-width="1.8"/>
        <path d="M 258 278 L 258 162 L 226 140 L 226 278 Z" fill="${s}" fill-opacity="0.22" stroke="${s}" stroke-width="1.8"/>
        <path d="M 120 278 L 260 278 M 136 264 L 244 264" stroke="${a}" stroke-width="2.5"/>`;
    case 'pitcher-water':
      return `<path d="M 164 252 C 146 226, 148 186, 174 166 L 172 146 L 208 146 L 206 166 C 232 186, 234 226, 216 252 Z" fill="${p}" fill-opacity="0.20" stroke="${p}" stroke-width="2"/>
        <path d="M 212 178 C 244 176, 246 218, 218 224" fill="none" stroke="${p}" stroke-width="2.2"/>
        <circle cx="142" cy="242" r="14" fill="${a}" fill-opacity="0.22" stroke="${a}" stroke-width="1.5"/>
        <circle cx="242" cy="246" r="12" fill="${s}" fill-opacity="0.28" stroke="${s}" stroke-width="1.5"/>` + oliveSprig(82, 232, 0.72, 1, p);
    case 'astrolabe':
      return `<circle cx="${cx}" cy="${cy}" r="66" fill="none" stroke="${p}" stroke-width="2.2"/>
        <circle cx="${cx}" cy="${cy}" r="50" fill="${s}" fill-opacity="0.10" stroke="${s}" stroke-width="1.5" stroke-dasharray="4 4"/>
        <ellipse cx="${cx}" cy="${cy}" rx="64" ry="22" transform="rotate(-24 ${cx} ${cy})" fill="none" stroke="${p}" stroke-width="1.5"/>
        <line x1="${cx - 72}" y1="${cy + 36}" x2="${cx + 72}" y2="${cy - 36}" stroke="${s}" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="${cx}" cy="${cy}" r="8" fill="${s}"/>`;
    case 'tea-circle':
      return `<ellipse cx="${cx}" cy="206" rx="84" ry="52" fill="${p}" fill-opacity="0.09" stroke="${p}" stroke-width="1.6"/>
        <ellipse cx="${cx}" cy="206" rx="26" ry="20" fill="${p}" fill-opacity="0.26" stroke="${p}" stroke-width="1.8"/>
        <path d="M 190 186 L 190 174 M 216 202 C 232 198, 232 216, 214 214" fill="none" stroke="${p}" stroke-width="2"/>
        ${[0,90,180,270].map(aDeg => {
          const rad = (aDeg + 45) * Math.PI / 180;
          const x = cx + Math.cos(rad) * 56;
          const y = 206 + Math.sin(rad) * 34;
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" fill="${PAL.bg}" stroke="${s}" stroke-width="1.8"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${a}" fill-opacity="0.35"/>`;
        }).join('')}`;
    default: // veiled-arch
      return `<path d="M 118 134 C 132 184, 134 234, 118 278 L 154 278 C 148 228, 152 178, 174 134 Z" fill="${p}" fill-opacity="0.18" stroke="${p}" stroke-width="1.6"/>
        <path d="M 262 134 C 248 184, 246 234, 262 278 L 226 278 C 232 228, 228 178, 206 134 Z" fill="${p}" fill-opacity="0.18" stroke="${p}" stroke-width="1.6"/>
        <circle cx="${cx}" cy="202" r="28" fill="${a}" fill-opacity="0.16" stroke="${a}" stroke-width="1.6"/>
        ${crescentMoon(cx, 202, 14, a)}`;
  }
}

export function renderAdabGeometricSvg(id) {
  const spec = ADAB_SPECS[id] || ADAB_SPECS['wisdom-quran-31-13-19'];
  const { folds, arch, primary, secondary, accent, motif } = spec;
  const cx = 190, cy = 196;
  return `<svg viewBox="0 0 380 392" width="380" height="392" xmlns="http://www.w3.org/2000/svg">
    <path d="${archPath(arch, cx, 26, 316, 336)}" fill="${primary}" fill-opacity="0.05" stroke="${primary}" stroke-width="1.8"/>
    <path d="${archPath(arch, cx, 42, 284, 304)}" fill="none" stroke="${secondary}" stroke-width="1.1" stroke-opacity="0.65" stroke-dasharray="5 5"/>
    <polygon points="${starPolygon(cx, cy, 128, 102, folds, -90)}" fill="${secondary}" fill-opacity="0.07" stroke="${secondary}" stroke-width="1"/>
    <polygon points="${starPolygon(cx, cy, 106, 82, folds, -90 + 180/folds)}" fill="none" stroke="${primary}" stroke-width="0.9" stroke-opacity="0.35"/>
    ${petalRing(cx, cy, 62, 118, 11, folds, accent, 0.08, 0)}
    <circle cx="${cx}" cy="58" r="6" fill="${secondary}" fill-opacity="0.5"/>
    ${adabCenterMotif(motif, primary, secondary, accent)}
    <path d="M 52 342 L 328 342" stroke="${primary}" stroke-width="1.4" stroke-opacity="0.45"/>
    <circle cx="190" cy="342" r="4" fill="${secondary}"/>
  </svg>`;
}

// =========================================================================
// 2. BOOK PILLAR HEADER EMBLEMS (STRICTLY NON-FIGURATIVE)
// =========================================================================
export function renderBookPillarEmblem(pillar, num) {
  const seedRot = (num * 17) % 45;
  if (pillar === 'islamic') {
    const folds = num % 2 === 0 ? 8 : 12;
    return `<svg viewBox="0 0 220 220" width="210" height="210" xmlns="http://www.w3.org/2000/svg">
      <circle cx="110" cy="110" r="96" fill="${PAL.sage}" fill-opacity="0.05" stroke="${PAL.sage}" stroke-width="1.2" stroke-dasharray="4 4"/>
      <polygon points="${starPolygon(110, 110, 88, 62, folds, -90 + seedRot)}" fill="${PAL.gold}" fill-opacity="0.14" stroke="${PAL.sage}" stroke-width="1.5"/>
      <polygon points="${starPolygon(110, 110, 62, 42, folds, -90 + seedRot + 180/folds)}" fill="${PAL.bg}" stroke="${PAL.ochre}" stroke-width="1.2"/>
      ${brassLantern(110, 112, 0.62, PAL.sage, PAL.gold)}
    </svg>`;
  }
  if (pillar === 'practice') {
    return `<svg viewBox="0 0 220 220" width="210" height="210" xmlns="http://www.w3.org/2000/svg">
      <circle cx="110" cy="110" r="94" fill="${PAL.ochre}" fill-opacity="0.05" stroke="${PAL.ochre}" stroke-width="1.2"/>
      ${petalRing(110, 110, 26, 76, 14, 6 + (num % 3) * 2, PAL.sageSoft, 0.16, seedRot)}
      <circle cx="110" cy="110" r="32" fill="${PAL.bg}" stroke="${PAL.ochre}" stroke-width="1.5"/>
      <path d="M 86 122 Q 110 92 134 122" fill="none" stroke="${PAL.ochre}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="110" cy="100" r="8" fill="${PAL.gold}" fill-opacity="0.7" stroke="${PAL.ochre}" stroke-width="1.3"/>
      <text x="110" y="136" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700" fill="${PAL.ochre}" letter-spacing="1.5">#${String(num).padStart(2,'0')}</text>
    </svg>`;
  }
  // science neural concentric diagram
  return `<svg viewBox="0 0 220 220" width="210" height="210" xmlns="http://www.w3.org/2000/svg">
    <circle cx="110" cy="110" r="94" fill="${PAL.slate}" fill-opacity="0.05" stroke="${PAL.slate}" stroke-width="1.2"/>
    <ellipse cx="110" cy="110" rx="82" ry="34" transform="rotate(${seedRot - 25} 110 110)" fill="none" stroke="${PAL.slateSoft}" stroke-width="1.3" stroke-opacity="0.6"/>
    <ellipse cx="110" cy="110" rx="82" ry="34" transform="rotate(${seedRot + 35} 110 110)" fill="none" stroke="${PAL.slate}" stroke-width="1.3" stroke-opacity="0.5"/>
    <ellipse cx="110" cy="110" rx="82" ry="34" transform="rotate(${seedRot + 95} 110 110)" fill="none" stroke="${PAL.gold}" stroke-width="1.3" stroke-opacity="0.65"/>
    ${[0, 60, 120, 180, 240, 300].map(a => {
      const rad = (a + seedRot) * Math.PI / 180;
      return `<circle cx="${(110 + 70*Math.cos(rad)).toFixed(1)}" cy="${(110 + 70*Math.sin(rad)).toFixed(1)}" r="4.5" fill="${PAL.slate}" fill-opacity="0.65"/>`;
    }).join('')}
    <circle cx="110" cy="110" r="28" fill="${PAL.bg}" stroke="${PAL.slate}" stroke-width="1.6"/>
    <text x="110" y="116" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700" fill="${PAL.slate}" letter-spacing="1">#${String(num).padStart(2,'0')}</text>
  </svg>`;
}

// =========================================================================
// 3. 11 UNIQUE CRISIS PLAYBOOK MOTIFS (pb-salah-adab STRICTLY ADAB-SAFE)
// =========================================================================
export function renderPlaybookMotifSvg(id) {
  const wrap = (inner, accent = PAL.terra) =>
    `<svg viewBox="0 0 180 120" width="160" height="106" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="164" height="104" rx="14" fill="${accent}" fill-opacity="0.06" stroke="${accent}" stroke-opacity="0.28" stroke-width="1.2"/>
      ${inner}
    </svg>`;
  switch (id) {
    case 'pb-explosive-defiant':
      return wrap(`<path d="M 28 78 Q 52 38, 72 74 Q 90 96, 110 66 Q 130 48, 152 60" fill="none" stroke="${PAL.terra}" stroke-width="2.6" stroke-linecap="round"/><path d="M 28 84 L 152 84" stroke="${PAL.sage}" stroke-width="1.8" stroke-dasharray="4 4"/>`, PAL.terra);
    case 'pb-discipline-no-yell':
      return wrap(`<path d="M 38 60 L 66 60 Q 76 34, 86 60 Q 96 86, 106 60 Q 114 48, 122 60 L 146 60" fill="none" stroke="${PAL.slate}" stroke-width="2.5" stroke-linecap="round"/><circle cx="144" cy="60" r="6" fill="${PAL.sage}"/>`, PAL.slate);
    case 'pb-academic-pressure':
      return wrap(`<path d="M 36 86 L 76 86 L 76 62 L 112 62 L 112 40 L 148 40" fill="none" stroke="${PAL.slate}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="148" cy="40" r="7" fill="${PAL.gold}"/>`, PAL.slate);
    case 'pb-repair-temper':
      return wrap(`<path d="M 30 74 Q 90 22, 150 74" fill="none" stroke="${PAL.sage}" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="74" r="10" fill="${PAL.terra}" fill-opacity="0.25" stroke="${PAL.terra}" stroke-width="1.8"/><circle cx="132" cy="74" r="10" fill="${PAL.sage}" fill-opacity="0.25" stroke="${PAL.sage}" stroke-width="1.8"/>`, PAL.sage);
    case 'pb-salah-adab': // STRICTLY ADAB-SAFE
      return wrap(`<rect x="42" y="42" width="38" height="52" rx="4" fill="${PAL.sage}" fill-opacity="0.24" stroke="${PAL.sage}" stroke-width="1.8"/><rect x="100" y="42" width="38" height="52" rx="4" fill="${PAL.ochre}" fill-opacity="0.22" stroke="${PAL.ochre}" stroke-width="1.8"/><polygon points="${starPolygon(90, 26, 10, 5, 8)}" fill="${PAL.gold}"/>`, PAL.sage);
    case 'pb-muslim-identity':
      return wrap(`<circle cx="90" cy="60" r="34" fill="none" stroke="${PAL.sage}" stroke-width="1.8"/><polygon points="90,32 100,60 90,88 80,60" fill="${PAL.sage}" fill-opacity="0.24" stroke="${PAL.sage}" stroke-width="1.5"/>${crescentMoon(122, 34, 9, PAL.gold)}`, PAL.sage);
    case 'pb-vape-addiction':
      return wrap(`<path d="M 90 24 L 130 38 L 122 80 Q 90 100, 58 80 L 50 38 Z" fill="${PAL.slate}" fill-opacity="0.14" stroke="${PAL.slate}" stroke-width="2"/><path d="M 74 62 L 86 74 L 108 48" fill="none" stroke="${PAL.sage}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`, PAL.slate);
    case 'pb-explicit-media':
      return wrap(`<rect x="52" y="34" width="76" height="50" rx="6" fill="none" stroke="${PAL.slate}" stroke-width="2.2"/><line x1="42" y1="88" x2="138" y2="88" stroke="${PAL.slate}" stroke-width="2.5" stroke-linecap="round"/><path d="M 68 59 Q 90 42, 112 59 Q 90 76, 68 59 Z" fill="none" stroke="${PAL.terra}" stroke-width="1.8"/><line x1="72" y1="74" x2="108" y2="44" stroke="${PAL.terra}" stroke-width="2.2" stroke-linecap="round"/>`, PAL.slate);
    case 'pb-stealing-return':
      return wrap(`<path d="M 52 72 A 38 30 0 1 1 128 72" fill="none" stroke="${PAL.ochre}" stroke-width="2.4"/><polygon points="52,72 44,58 60,60" fill="${PAL.ochre}"/><rect x="76" y="58" width="28" height="22" rx="4" fill="${PAL.gold}" fill-opacity="0.45" stroke="${PAL.ochre}" stroke-width="1.6"/>`, PAL.ochre);
    case 'pb-chronic-lying':
      return wrap(`<path d="M 90 26 L 90 92 M 48 48 L 132 48" stroke="${PAL.ochre}" stroke-width="2.2" stroke-linecap="round"/><path d="M 48 48 L 36 72 L 60 72 Z" fill="${PAL.terra}" fill-opacity="0.22" stroke="${PAL.ochre}" stroke-width="1.5"/><path d="M 132 48 L 120 72 L 144 72 Z" fill="${PAL.sage}" fill-opacity="0.28" stroke="${PAL.sage}" stroke-width="1.5"/>`, PAL.ochre);
    default: // pb-bullying-stand
      return wrap(`<path d="M 90 22 L 128 38 L 120 82 Q 90 100, 60 82 L 52 38 Z" fill="${PAL.sage}" fill-opacity="0.16" stroke="${PAL.sage}" stroke-width="2"/>${oliveSprig(90, 92, 0.42, 1, PAL.sage)}`, PAL.sage);
  }
}

// =========================================================================
// 4. 14 BESPOKE SCIENCE / NEUROBIOLOGY DIAGRAMS
// =========================================================================
export function renderScienceDiagramSvg(id, lang = 'bm') {
  const isEn = lang === 'en';
  const lbl = (bm, en) => (isEn ? en : bm);
  const t = (x, y, s, color = PAL.muted, size = 11, anchor = 'middle', weight = 600) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Plus Jakarta Sans, sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}" letter-spacing="0.4">${s}</text>`;

  const frame = (inner) => `<svg viewBox="0 0 640 280" width="100%" height="265" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  switch (id) {
    case 'thinker-paul-ekman':
      return frame(`
        <line x1="60" y1="224" x2="590" y2="224" stroke="${PAL.ink}" stroke-opacity="0.3" stroke-width="1.5"/>
        <rect x="170" y="34" width="230" height="190" fill="${PAL.terra}" fill-opacity="0.10" rx="8"/>
        <line x1="170" y1="34" x2="170" y2="224" stroke="${PAL.terra}" stroke-dasharray="5 4" stroke-width="1.4"/>
        <line x1="400" y1="34" x2="400" y2="224" stroke="${PAL.sage}" stroke-dasharray="5 4" stroke-width="1.4"/>
        <path d="M 60 220 Q 130 218, 170 110 Q 220 30, 290 66 Q 370 108, 430 185 Q 500 220, 585 220" fill="${PAL.terra}" fill-opacity="0.12" stroke="${PAL.terra}" stroke-width="3" stroke-linecap="round"/>
        ${t(285, 24, lbl('TEMPOH REFRAKTORI EMOSI', 'EMOTIONAL REFRACTORY PERIOD'), PAL.terra, 12, 'middle', 700)}
        ${t(285, 165, lbl('Fakta bertentangan ditapis keluar', 'Contradictory facts filtered out'), PAL.terra, 12)}
        ${t(110, 246, lbl('Pencetus', 'Trigger'), PAL.muted, 11)}
        ${t(285, 246, lbl('Jeda 10 Minit', '10-Min Pause'), PAL.ink, 11, 'middle', 700)}
        ${t(500, 246, lbl('Dengar Semula', 'Listening Returns'), PAL.sage, 11, 'middle', 700)}
      `);
    case 'thinker-robert-sapolsky':
      return frame(`
        <line x1="60" y1="226" x2="590" y2="226" stroke="${PAL.ink}" stroke-opacity="0.3" stroke-width="1.5"/>
        <path d="M 60 214 C 160 198, 250 156, 360 108 C 440 72, 510 52, 580 48" fill="none" stroke="${PAL.sage}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M 60 66 C 170 74, 240 120, 350 132 C 450 144, 520 180, 580 194" fill="none" stroke="${PAL.terra}" stroke-width="2.5" stroke-dasharray="6 5"/>
        <line x1="320" y1="36" x2="320" y2="226" stroke="${PAL.slate}" stroke-dasharray="4 4" stroke-width="1.4"/>
        <circle cx="320" cy="126" r="7" fill="${PAL.gold}" stroke="${PAL.ink}" stroke-width="1.5"/>
        <circle cx="568" cy="49" r="7" fill="${PAL.sage}" stroke="${PAL.ink}" stroke-width="1.5"/>
        ${t(100, 250, lbl('5 thn', 'Age 5'), PAL.muted, 11)}
        ${t(320, 250, lbl('15 thn (Remaja)', 'Age 15 (Teen)'), PAL.slate, 11, 'middle', 700)}
        ${t(560, 250, lbl('25 thn (PFC Matang)', 'Age 25 (Mature PFC)'), PAL.sage, 11, 'end', 700)}
        ${t(465, 36, lbl('Kematangan Korteks Prefrontal', 'Prefrontal Cortex Maturation'), PAL.sage, 11, 'middle', 700)}
        ${t(150, 54, lbl('Pengaruh Emosi & Kortisol', 'Emotion & Cortisol Surge'), PAL.terra, 11, 'middle', 700)}
      `);
    case 'thinker-lisa-feldman-barrett':
      return frame(`
        <line x1="120" y1="158" x2="520" y2="158" stroke="${PAL.ink}" stroke-width="3" stroke-linecap="round"/>
        <polygon points="320,158 294,218 346,218" fill="${PAL.ochre}" fill-opacity="0.24" stroke="${PAL.ochre}" stroke-width="2"/>
        <rect x="130" y="72" width="130" height="80" rx="12" fill="${PAL.terra}" fill-opacity="0.14" stroke="${PAL.terra}" stroke-width="2"/>
        <rect x="380" y="72" width="130" height="80" rx="12" fill="${PAL.sage}" fill-opacity="0.16" stroke="${PAL.sage}" stroke-width="2"/>
        ${t(195, 108, lbl('PENGELUARAN', 'WITHDRAWALS'), PAL.terra, 11, 'middle', 700)}
        ${t(195, 130, lbl('Lapar, Penat, Bising', 'Hunger, Sleep Loss'), PAL.ink, 11)}
        ${t(445, 108, lbl('DEPOSIT TENAGA', 'DEPOSITS'), PAL.sage, 11, 'middle', 700)}
        ${t(445, 130, lbl('Air, Rehat, Peluk', 'Water, Rest, Calm'), PAL.ink, 11)}
        ${t(320, 246, lbl('BAJET TUBUH (ALLOSTASIS)', 'BODY BUDGET (ALLOSTASIS)'), PAL.ochre, 12, 'middle', 700)}
      `);
    case 'thinker-maria-konnikova':
      return frame(`
        <circle cx="220" cy="140" r="96" fill="${PAL.slate}" fill-opacity="0.08" stroke="${PAL.slate}" stroke-dasharray="5 5" stroke-width="1.4"/>
        <polygon points="88,140 370,66 370,214" fill="${PAL.gold}" fill-opacity="0.16" stroke="${PAL.ochre}" stroke-width="1.6"/>
        <circle cx="88" cy="140" r="18" fill="${PAL.ochre}" fill-opacity="0.25" stroke="${PAL.ochre}" stroke-width="2"/>
        <circle cx="310" cy="140" r="12" fill="${PAL.sage}"/>
        <circle cx="485" cy="94" r="11" fill="${PAL.terra}" fill-opacity="0.45"/>
        <circle cx="515" cy="178" r="11" fill="${PAL.terra}" fill-opacity="0.45"/>
        ${t(235, 144, lbl('Fokus Sedar', 'Deliberate Focus'), PAL.ink, 12, 'middle', 700)}
        ${t(495, 68, lbl('Titik Buta', 'Blind Spot'), PAL.terra, 11, 'middle', 700)}
        ${t(495, 210, lbl('Helah Emosi', 'Emotional Shortcut'), PAL.terra, 11, 'middle', 700)}
        ${t(88, 184, lbl('Pemerhati', 'Observer'), PAL.ochre, 11, 'middle', 700)}
      `);
    case 'thinker-steven-pinker':
      return frame(`
        <polygon points="270,58 370,58 320,212" fill="${PAL.slate}" fill-opacity="0.10" stroke="${PAL.slate}" stroke-width="2"/>
        <line x1="60" y1="135" x2="294" y2="135" stroke="${PAL.ink}" stroke-width="3"/>
        <line x1="346" y1="118" x2="565" y2="74" stroke="${PAL.terra}" stroke-width="2.6"/>
        <line x1="346" y1="146" x2="565" y2="196" stroke="${PAL.sage}" stroke-width="2.6"/>
        ${t(140, 122, lbl('Fakta & Situasi', 'Neutral Facts'), PAL.ink, 12, 'middle', 700)}
        ${t(320, 44, lbl('PRISMA PENAAKULAN', 'REASONING PRISM'), PAL.slate, 11, 'middle', 700)}
        ${t(486, 62, lbl('Bias Emosi / Label', 'Myside Bias / Label'), PAL.terra, 11, 'middle', 700)}
        ${t(486, 224, lbl('Semak Kemahiran Sebenar', 'Check Lagging Skills'), PAL.sage, 11, 'middle', 700)}
      `);
    case 'thinker-antonio-damasio':
      return frame(`
        <circle cx="170" cy="140" r="68" fill="${PAL.terra}" fill-opacity="0.12" stroke="${PAL.terra}" stroke-width="2"/>
        <circle cx="470" cy="140" r="68" fill="${PAL.slate}" fill-opacity="0.12" stroke="${PAL.slate}" stroke-width="2"/>
        <path d="M 244 114 Q 320 62, 396 114" fill="none" stroke="${PAL.ochre}" stroke-width="2.6"/>
        <path d="M 396 166 Q 320 218, 244 166" fill="none" stroke="${PAL.sage}" stroke-width="2.6"/>
        <circle cx="320" cy="140" r="24" fill="${PAL.gold}" fill-opacity="0.35" stroke="${PAL.ochre}" stroke-width="1.8"/>
        ${t(170, 136, lbl('ISYARAT TUBUH', 'BODY SIGNAL'), PAL.terra, 12, 'middle', 700)}
        ${t(170, 156, lbl('Emosi & Naluri', 'Feeling & State'), PAL.ink, 11)}
        ${t(470, 136, lbl('AKAL PFC', 'PREFRONTAL'), PAL.slate, 12, 'middle', 700)}
        ${t(470, 156, lbl('Refleksi Bijak', 'Wise Judgment'), PAL.ink, 11)}
        ${t(320, 145, lbl('HIKMAH', 'WISE'), PAL.ochre, 10, 'middle', 700)}
        ${t(320, 242, lbl('Penanda Somatik: Emosi memandu pertimbangan', 'Somatic Marker: Emotion guides wise judgment'), PAL.sage, 11, 'middle', 700)}
      `);
    case 'thinker-jaak-panksepp': {
      const sys = [
        { k: 'SEEKING', c: PAL.gold }, { k: 'CARE', c: PAL.sage }, { k: 'PLAY', c: PAL.sageSoft },
        { k: 'RAGE', c: PAL.terra }, { k: 'FEAR', c: PAL.slate }, { k: 'PANIC', c: PAL.ochre }, { k: 'LUST', c: PAL.terra }
      ];
      return frame(`
        <circle cx="320" cy="142" r="96" fill="none" stroke="${PAL.ink}" stroke-opacity="0.16" stroke-dasharray="5 5" stroke-width="1.4"/>
        <circle cx="320" cy="142" r="34" fill="${PAL.card}" stroke="${PAL.ink}" stroke-width="1.6"/>
        ${t(320, 140, '7', PAL.ink, 20, 'middle', 700)}
        ${t(320, 156, lbl('SISTEM', 'SYSTEMS'), PAL.muted, 9, 'middle', 700)}
        ${sys.map((s, i) => {
          const ang = (-90 + i * (360 / 7)) * Math.PI / 180;
          const x = 320 + Math.cos(ang) * 96;
          const y = 142 + Math.sin(ang) * 96;
          return `<line x1="${(320 + Math.cos(ang)*34).toFixed(1)}" y1="${(142 + Math.sin(ang)*34).toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${s.c}" stroke-width="1.5" stroke-opacity="0.6"/>
            <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="26" fill="${PAL.bg}" stroke="${s.c}" stroke-width="2.2"/>
            ${t(x.toFixed(1), (y + 4).toFixed(1), s.k, s.c, 9.5, 'middle', 700)}`;
        }).join('')}
      `);
    }
    case 'thinker-helen-fisher':
      return frame(`
        <line x1="60" y1="224" x2="590" y2="224" stroke="${PAL.ink}" stroke-opacity="0.3" stroke-width="1.5"/>
        <path d="M 60 202 Q 160 198, 250 74 Q 310 38, 370 76 Q 450 156, 585 186" fill="${PAL.terra}" fill-opacity="0.10" stroke="${PAL.terra}" stroke-width="3"/>
        <path d="M 60 92 Q 160 96, 250 184 Q 310 214, 370 184 Q 450 120, 585 100" fill="none" stroke="${PAL.slate}" stroke-width="2.6" stroke-dasharray="6 4"/>
        ${t(315, 34, lbl('Lonjakan Dopamin VTA', 'VTA Dopamine Surge'), PAL.terra, 12, 'middle', 700)}
        ${t(315, 212, lbl('Penilaian Kritikal PFC Menurun', 'PFC Critical Judgment Dips'), PAL.slate, 11, 'middle', 700)}
        ${t(315, 252, lbl('Jangan buat janji kekal ketika puncak asyik', 'Wait before permanent vows during peak surge'), PAL.ochre, 11, 'middle', 700)}
      `);
    case 'thinker-anna-lembke':
      return frame(`
        <g transform="rotate(14 320 152)">
          <line x1="120" y1="152" x2="520" y2="152" stroke="${PAL.ink}" stroke-width="4" stroke-linecap="round"/>
          <circle cx="170" cy="126" r="24" fill="${PAL.terra}" fill-opacity="0.24" stroke="${PAL.terra}" stroke-width="2"/>
          <circle cx="470" cy="126" r="24" fill="${PAL.slate}" fill-opacity="0.24" stroke="${PAL.slate}" stroke-width="2"/>
          ${t(170, 130, lbl('NIKMAT', 'PLEASURE'), PAL.terra, 9.5, 'middle', 700)}
          ${t(470, 130, lbl('SAKIT', 'PAIN'), PAL.slate, 9.5, 'middle', 700)}
        </g>
        <polygon points="320,152 288,224 352,224" fill="${PAL.ochre}" fill-opacity="0.24" stroke="${PAL.ochre}" stroke-width="2"/>
        ${t(320, 252, lbl('Rangsangan melampau menekan timbangan ke rasa kosong & cemas', 'Hyper-stimulation tips the balance into craving & anxiety'), PAL.terra, 11, 'middle', 700)}
      `);
    case 'thinker-jonathan-haidt':
      return frame(`
        <line x1="60" y1="224" x2="590" y2="224" stroke="${PAL.ink}" stroke-opacity="0.3" stroke-width="1.5"/>
        <path d="M 60 150 Q 200 132, 320 112 Q 450 86, 580 70" fill="none" stroke="${PAL.sage}" stroke-width="3.2"/>
        <path d="M 60 154 Q 210 156, 300 164 Q 420 198, 580 212" fill="none" stroke="${PAL.terra}" stroke-width="3.2"/>
        <line x1="300" y1="40" x2="300" y2="224" stroke="${PAL.slate}" stroke-dasharray="4 4" stroke-width="1.4"/>
        ${t(300, 30, lbl('Peralihan ke Telefon Pintar', 'Smartphone Shift'), PAL.slate, 11, 'middle', 700)}
        ${t(480, 62, lbl('Zaman Bermain Sebenar', 'Play-Based Childhood'), PAL.sage, 11, 'middle', 700)}
        ${t(480, 200, lbl('Zaman Skrin & Cemas', 'Phone-Based Anxiety'), PAL.terra, 11, 'middle', 700)}
      `);
    case 'love-unregulated-infatuation':
      return frame(`
        <rect x="64" y="42" width="150" height="72" rx="12" fill="${PAL.terra}" fill-opacity="0.14" stroke="${PAL.terra}" stroke-width="2"/>
        <rect x="246" y="42" width="150" height="72" rx="12" fill="${PAL.ochre}" fill-opacity="0.12" stroke="${PAL.ochre}" stroke-width="2"/>
        <rect x="428" y="42" width="150" height="72" rx="12" fill="${PAL.slate}" fill-opacity="0.12" stroke="${PAL.slate}" stroke-width="2"/>
        ${t(139, 73, '1. ' + lbl('DOPAMIN VTA', 'VTA DOPAMINE'), PAL.terra, 11, 'middle', 700)}
        ${t(139, 95, lbl('Asyik mendahului akal', 'Rush precedes vetting'), PAL.ink, 10.5)}
        ${t(321, 73, '2. ' + lbl('PFC KABUR', 'PFC DIMMED'), PAL.ochre, 11, 'middle', 700)}
        ${t(321, 95, lbl('Tanda bahaya terabai', 'Red flags ignored'), PAL.ink, 10.5)}
        ${t(503, 73, '3. ' + lbl('RISIKO LUKA', 'HARM RISK'), PAL.slate, 11, 'middle', 700)}
        ${t(503, 95, lbl('Tekanan & penyesalan', 'Coercion & regret'), PAL.ink, 10.5)}
        <path d="M 218 78 L 242 78 M 400 78 L 424 78" stroke="${PAL.terra}" stroke-width="2.5"/>
        <path d="M 100 182 Q 250 118, 390 198 T 570 218" fill="none" stroke="${PAL.terra}" stroke-width="3" stroke-dasharray="6 4"/>
        ${t(320, 246, lbl('Litar cepat tanpa sempadan akad & saringan akhlak', 'Unregulated loop before moral vetting or covenant'), PAL.terra, 11.5, 'middle', 700)}
      `);
    case 'love-covenant-first-love':
      return frame(`
        <rect x="64" y="42" width="150" height="72" rx="12" fill="${PAL.slate}" fill-opacity="0.12" stroke="${PAL.slate}" stroke-width="2"/>
        <rect x="246" y="42" width="150" height="72" rx="12" fill="${PAL.ochre}" fill-opacity="0.12" stroke="${PAL.ochre}" stroke-width="2"/>
        <rect x="428" y="42" width="150" height="72" rx="12" fill="${PAL.sage}" fill-opacity="0.16" stroke="${PAL.sage}" stroke-width="2"/>
        ${t(139, 73, '1. ' + lbl('SARINGAN AKAL', 'PFC VETTING'), PAL.slate, 11, 'middle', 700)}
        ${t(139, 95, lbl('Nilai & amanah jelas', 'Character tested first'), PAL.ink, 10.5)}
        ${t(321, 73, '2. ' + lbl('IKATAN AKAD', 'COVENANT'), PAL.ochre, 11, 'middle', 700)}
        ${t(321, 95, lbl('Sakinah & tanggungjawab', 'Mutual commitment'), PAL.ink, 10.5)}
        ${t(503, 73, '3. ' + lbl('KASIH KEKAL', 'DEEP BOND'), PAL.sage, 11, 'middle', 700)}
        ${t(503, 95, lbl('Oksitosin & maruah', 'Oxytocin & dignity'), PAL.ink, 10.5)}
        <path d="M 218 78 L 242 78 M 400 78 L 424 78" stroke="${PAL.sage}" stroke-width="2.5"/>
        <path d="M 90 212 Q 260 196, 420 162 T 565 138" fill="none" stroke="${PAL.sage}" stroke-width="3.2"/>
        ${t(320, 246, lbl('Saringan jernih dahulu, kemesraan mendalam dalam nikah', 'Clear vetting first, deep intimacy inside covenant'), PAL.sage, 11.5, 'middle', 700)}
      `);
    case 'neuro-conflict':
      return frame(`
        <circle cx="150" cy="136" r="56" fill="${PAL.terra}" fill-opacity="0.12" stroke="${PAL.terra}" stroke-width="2"/>
        <circle cx="490" cy="136" r="56" fill="${PAL.slate}" fill-opacity="0.12" stroke="${PAL.slate}" stroke-width="2"/>
        <path d="M 214 136 Q 320 56, 426 136" fill="none" stroke="${PAL.sage}" stroke-width="3" stroke-linecap="round"/>
        <rect x="260" y="120" width="120" height="36" rx="18" fill="${PAL.bg}" stroke="${PAL.sage}" stroke-width="2"/>
        ${t(150, 134, lbl('TEGANG', 'ALARM'), PAL.terra, 12, 'middle', 700)}
        ${t(150, 152, lbl('Nada tinggi', 'Raised voice'), PAL.ink, 10.5)}
        ${t(490, 134, lbl('BERTAHAN', 'DEFENSE'), PAL.slate, 12, 'middle', 700)}
        ${t(490, 152, lbl('Hati tertutup', 'Closed mind'), PAL.ink, 10.5)}
        ${t(320, 143, lbl('JEDA 10 MIN', '10-MIN PAUSE'), PAL.sage, 11, 'middle', 700)}
        ${t(320, 232, lbl('Tenangkan sistem saraf sebelum menyelesaikan perbezaan', 'Settle nervous systems before solving disagreement'), PAL.sage, 12, 'middle', 700)}
      `);
    default: // neuro-pioneers
      return frame(`
        <circle cx="320" cy="138" r="100" fill="none" stroke="${PAL.slate}" stroke-opacity="0.18" stroke-dasharray="4 5" stroke-width="1.4"/>
        <circle cx="320" cy="138" r="54" fill="${PAL.card}" stroke="${PAL.ochre}" stroke-width="1.6"/>
        ${t(320, 134, '10', PAL.ochre, 24, 'middle', 700)}
        ${t(320, 154, lbl('PERINTIS', 'PIONEERS'), PAL.ink, 10, 'middle', 700)}
        ${['Ekman','Sapolsky','Barrett','Konnikova','Pinker','Damasio','Panksepp','Fisher','Lembke','Haidt'].map((n, i) => {
          const ang = (-90 + i * 36) * Math.PI / 180;
          const x = 320 + Math.cos(ang) * 102;
          const y = 138 + Math.sin(ang) * 102;
          const col = [PAL.terra, PAL.sage, PAL.slate, PAL.ochre][i % 4];
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="22" fill="${PAL.bg}" stroke="${col}" stroke-width="1.8"/>
            ${t(x.toFixed(1), (y + 3.5).toFixed(1), n.slice(0, 7), col, 8.2, 'middle', 700)}`;
        }).join('')}
      `);
  }
}

// =========================================================================
// 5. STAGE / DIGNITY / COMPASS / VILLAGE / SOUNDSCAPE SVGs
// =========================================================================
export function renderSexEdRingsSvg(stageIdx) {
  const colors = [PAL.terra, PAL.ochre, PAL.gold, PAL.slateSoft, PAL.slate, PAL.sage];
  const rMax = 148;
  const cx = 175, cy = 175;
  let out = `<svg viewBox="0 0 350 350" width="320" height="320" xmlns="http://www.w3.org/2000/svg">`;
  for (let i = 5; i >= 0; i -= 1) {
    const r = 34 + i * 22;
    const active = i <= stageIdx;
    const current = i === stageIdx;
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${current ? colors[i] : PAL.card}" fill-opacity="${current ? 0.24 : active ? 0.35 : 0.14}" stroke="${active ? colors[i] : 'rgba(26,33,30,0.14)'}" stroke-width="${current ? 2.6 : 1.3}"/>`;
  }
  out += `<circle cx="${cx}" cy="${cy}" r="22" fill="${colors[stageIdx]}"/>`;
  out += `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700" fill="${PAL.bg}">${stageIdx + 1}/6</text>`;
  out += `</svg>`;
  return out;
}

export function renderCompassRoseSvg(labels) {
  const cx = 220, cy = 220;
  const cols = [PAL.terra, PAL.ochre, PAL.gold, PAL.slateSoft, PAL.slate, PAL.sage];
  let out = `<svg viewBox="0 0 440 440" width="380" height="380" xmlns="http://www.w3.org/2000/svg">
    <circle cx="${cx}" cy="${cy}" r="186" fill="none" stroke="${PAL.ink}" stroke-opacity="0.16" stroke-width="1.4"/>
    <circle cx="${cx}" cy="${cy}" r="144" fill="${PAL.card}" fill-opacity="0.35" stroke="${PAL.ochre}" stroke-opacity="0.4" stroke-dasharray="4 4" stroke-width="1.2"/>
    <polygon points="${starPolygon(cx, cy, 88, 28, 6, -90)}" fill="${PAL.gold}" fill-opacity="0.22" stroke="${PAL.ochre}" stroke-width="1.5"/>
    <circle cx="${cx}" cy="${cy}" r="22" fill="${PAL.bg}" stroke="${PAL.ink}" stroke-width="1.8"/>`;
  labels.forEach((lbl, i) => {
    const ang = (-90 + i * 60) * Math.PI / 180;
    const x = cx + Math.cos(ang) * 144;
    const y = cy + Math.sin(ang) * 144;
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="34" fill="${PAL.bg}" stroke="${cols[i]}" stroke-width="2.2"/>`;
    out += `<text x="${x.toFixed(1)}" y="${(y - 3).toFixed(1)}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="${cols[i]}">${lbl.age}</text>`;
    out += `<text x="${x.toFixed(1)}" y="${(y + 12).toFixed(1)}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="600" fill="${PAL.ink}">${lbl.word}</text>`;
  });
  out += `</svg>`;
  return out;
}

export function renderVillageMandalaSvg(labels, coreLabel = 'TERAS') {
  const cx = 195, cy = 195;
  const cols = [PAL.sage, PAL.slateSoft, PAL.ochre, PAL.gold];
  let out = `<svg viewBox="0 0 390 390" width="340" height="340" xmlns="http://www.w3.org/2000/svg">`;
  [164, 128, 92].forEach((r, i) => {
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cols[i]}" fill-opacity="0.08" stroke="${cols[i]}" stroke-width="1.4" stroke-dasharray="${i === 1 ? '6 4' : 'none'}"/>`;
  });
  labels.forEach((txt, i) => {
    const ang = (-90 + i * 90) * Math.PI / 180;
    const x = cx + Math.cos(ang) * 136;
    const y = cy + Math.sin(ang) * 136;
    out += `<rect x="${(x - 62).toFixed(1)}" y="${(y - 17).toFixed(1)}" width="124" height="34" rx="17" fill="${PAL.bg}" stroke="${cols[i]}" stroke-width="1.8"/>`;
    out += `<text x="${x.toFixed(1)}" y="${(y + 4.5).toFixed(1)}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700" fill="${cols[i]}">${txt}</text>`;
  });
  out += `<circle cx="${cx}" cy="${cy}" r="52" fill="${PAL.terra}" fill-opacity="0.16" stroke="${PAL.terra}" stroke-width="2.2"/>`;
  out += `<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="${PAL.terra}">${coreLabel}</text>`;
  out += `</svg>`;
  return out;
}

export function renderSoundscapeSvg() {
  const wave = (yBase, amp, freq, col, op, w) => {
    let d = `M 80 ${yBase}`;
    for (let x = 80; x <= 1072; x += 16) {
      const env = Math.sin(((x - 80) / 992) * Math.PI);
      const y = yBase + Math.sin((x - 80) * freq) * amp * env;
      d += ` L ${x} ${y.toFixed(1)}`;
    }
    return `<path d="${d}" fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width="${w}" stroke-linecap="round"/>`;
  };
  return `<svg viewBox="0 0 1152 864" width="1152" height="864" xmlns="http://www.w3.org/2000/svg">
    <rect width="1152" height="864" fill="#1F2B2E"/>
    <circle cx="576" cy="360" r="320" fill="${PAL.gold}" fill-opacity="0.09"/>
    <circle cx="576" cy="360" r="200" fill="${PAL.gold}" fill-opacity="0.11"/>
    <circle cx="576" cy="360" r="105" fill="${PAL.gold}" fill-opacity="0.16"/>
    ${Array.from({ length: 24 }).map((_, i) => {
      const x = 90 + (i * 42) % 980;
      const y = 90 + ((i * 97) % 340);
      return `<line x1="${x}" y1="${y}" x2="${x - 10}" y2="${y + 42}" stroke="#9BB6C4" stroke-opacity="0.22" stroke-width="1.6" stroke-linecap="round"/>`;
    }).join('')}
    <path d="${archPath('ogee', 576, 128, 360, 440)}" fill="none" stroke="#D9CBB2" stroke-opacity="0.28" stroke-width="2.2"/>
    ${brassLantern(576, 360, 1.55, '#D99B48', '#F2C57C')}
    ${oliveSprig(230, 560, 1.3, 1, '#6E9A84')}
    ${oliveSprig(922, 560, 1.3, -1, '#6E9A84')}
    ${wave(660, 26, 0.015, '#8FB0BF', 0.55, 2.4)}
    ${wave(686, 18, 0.022, '#6E9A84', 0.5, 2.0)}
    ${wave(712, 12, 0.031, '#D99B48', 0.45, 1.8)}
    ${wave(738, 8, 0.018, '#D9CBB2', 0.3, 1.4)}
    <rect x="34" y="34" width="1084" height="796" fill="none" stroke="#D9CBB2" stroke-opacity="0.18" stroke-width="1.4"/>
  </svg>`;
}
