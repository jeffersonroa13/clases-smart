'use strict';

/* ============================================================
   Cartoon avatars (flat, outlined, friendly) drawn as inline SVG.
   avatar({ skin, hair, hairColor, shirt, top, glasses, beard, earrings, bg })
     hair: short | messy | bun | long | bob | ponytail | cap | curly | bald
     top:  tee | hoodie | jacket | overalls
   CAST holds the people used in the lessons; mystery() is a "who am I?" silhouette.
   ============================================================ */
const SKIN = { light: '#FFD9B8', fair: '#F9C9A4', tan: '#E0A47A', brown: '#B9774E', dark: '#8A5434' };
const INK = '#2E2433';

function avatar(o = {}) {
  const skin = SKIN[o.skin] || o.skin || SKIN.fair;
  const hc = o.hairColor || '#4A2E22';
  const shirt = o.shirt || '#3A86FF';
  const s = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
  const hair = o.hair || 'short';
  const parts = [];

  if (o.bg) parts.push(`<circle cx="60" cy="60" r="58" fill="${o.bg}"/>`);

  // Hair that sits behind the head
  if (hair === 'long') parts.push(`<path d="M32 54 Q28 18 60 18 Q92 18 88 54 L90 92 Q76 96 72 80 L48 80 Q44 96 30 92 Z" fill="${hc}" ${s}/>`);
  if (hair === 'bob') parts.push(`<path d="M31 58 Q26 18 60 18 Q94 18 89 58 Q90 76 80 78 L40 78 Q30 76 31 58 Z" fill="${hc}" ${s}/>`);
  if (hair === 'ponytail') parts.push(`<path d="M78 30 Q104 30 100 66 Q98 84 88 88 Q92 70 82 52 Z" fill="${hc}" ${s}/>`);
  if (hair === 'bun') parts.push(`<circle cx="60" cy="19" r="11" fill="${hc}" ${s}/>`);

  // Body and clothes
  parts.push(`<path d="M20 120 Q20 92 44 86 L76 86 Q100 92 100 120 Z" fill="${shirt}" ${s}/>`);
  parts.push(`<path d="M51 74 L51 88 Q60 94 69 88 L69 74 Z" fill="${skin}" ${s}/>`);
  if (o.top === 'hoodie') parts.push(`<path d="M40 88 Q46 100 60 100 Q74 100 80 88 Q74 92 60 92 Q46 92 40 88 Z" fill="${shirt}" ${s}/><path d="M54 100 L54 110 M66 100 L66 110" ${s} fill="none"/>`);
  if (o.top === 'jacket') parts.push(`<path d="M50 88 L60 120 L70 88 Z" fill="#fff" ${s}/><path d="M44 87 L54 104 L50 120 M76 87 L66 104 L70 120" ${s} fill="none"/>`);
  if (o.top === 'overalls') parts.push(`<path d="M40 120 L40 104 L80 104 L80 120" fill="${o.overalls || '#FFBE0B'}" ${s}/><path d="M44 104 L46 88 M76 104 L74 88" ${s} fill="none"/>`);
  if (o.top === 'tee' || !o.top) parts.push(`<path d="M50 88 Q60 96 70 88" ${s} fill="none"/>`);

  // Ears and head
  parts.push(`<circle cx="36" cy="56" r="6.5" fill="${skin}" ${s}/><circle cx="84" cy="56" r="6.5" fill="${skin}" ${s}/>`);
  parts.push(`<ellipse cx="60" cy="52" rx="24" ry="26" fill="${skin}" ${s}/>`);

  // Hair on top of the head
  const front = {
    short: `<path d="M35 50 Q32 22 60 22 Q88 22 85 50 Q82 38 72 35 Q62 41 48 37 Q40 41 35 50 Z" fill="${hc}" ${s}/>`,
    messy: `<path d="M34 50 Q30 26 44 22 Q48 14 60 18 Q72 12 78 22 Q92 26 86 50 Q82 36 72 36 L68 30 L62 37 L54 31 L48 38 Q40 40 34 50 Z" fill="${hc}" ${s}/>`,
    bun: `<path d="M35 50 Q34 26 60 26 Q86 26 85 50 Q78 34 60 34 Q44 34 35 50 Z" fill="${hc}" ${s}/>`,
    long: `<path d="M36 50 Q38 26 60 26 Q82 26 84 50 Q72 36 58 38 Q46 40 36 50 Z" fill="${hc}" ${s}/>`,
    bob: `<path d="M35 52 Q36 26 60 26 Q84 26 85 52 Q76 36 60 36 Q44 36 35 52 Z" fill="${hc}" ${s}/>`,
    ponytail: `<path d="M35 50 Q34 26 60 26 Q86 26 85 50 Q76 34 60 36 Q44 36 35 50 Z" fill="${hc}" ${s}/><circle cx="82" cy="32" r="5" fill="${o.scrunchie || '#FFBE0B'}" ${s}/>`,
    curly: `<g fill="${hc}" ${s}>${[[38, 40], [42, 30], [52, 24], [64, 22], [76, 27], [83, 38], [86, 48], [34, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g>`,
    cap: `<path d="M35 46 Q36 22 60 22 Q84 22 85 46 Z" fill="${o.capColor || '#8338EC'}" ${s}/><path d="M50 33 Q60 28 70 33 L70 40 L50 40 Z" fill="${INK}"/><path d="M33 46 L87 46" ${s}/>`,
    bald: ''
  };
  parts.push(front[hair] || '');

  // Beard (drawn before the mouth)
  if (o.beard) parts.push(`<path d="M37 56 Q38 82 60 82 Q82 82 83 56 Q80 70 70 68 Q60 66 50 68 Q40 70 37 56 Z" fill="${o.beard === true ? hc : o.beard}" ${s}/>`);

  // Face
  parts.push(`<circle cx="51" cy="54" r="2.8" fill="${INK}"/><circle cx="69" cy="54" r="2.8" fill="${INK}"/>`);
  parts.push(`<path d="M59 58 Q60 61 61 58" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`);
  parts.push(`<path d="M50 64 Q60 76 70 64 Z" fill="#fff" ${s}/>`);
  if (!o.beard) parts.push(`<circle cx="44" cy="62" r="4" fill="#FF7A8A" opacity=".35"/><circle cx="76" cy="62" r="4" fill="#FF7A8A" opacity=".35"/>`);
  if (o.glasses) parts.push(`<g fill="none" ${s}><circle cx="51" cy="54" r="7.5"/><circle cx="69" cy="54" r="7.5"/><path d="M58.5 54 L61.5 54"/></g>`);
  if (o.earrings) parts.push(`<circle cx="36" cy="65" r="3" fill="${o.earrings === true ? '#FFBE0B' : o.earrings}" ${s}/><circle cx="84" cy="65" r="3" fill="${o.earrings === true ? '#FFBE0B' : o.earrings}" ${s}/>`);

  return `<svg class="avatar" viewBox="0 0 120 120" role="img" aria-label="${o.label || 'person'}">${parts.join('')}</svg>`;
}

/* A grey silhouette with a question mark, for guessing games. */
let mysteryId = 0;
function mystery(bg = '#E7E0F3') {
  const s = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"`;
  const id = 'mq' + (++mysteryId);
  return `<svg class="avatar" viewBox="0 0 120 120" role="img" aria-label="mystery person">
    <clipPath id="${id}"><circle cx="60" cy="60" r="58"/></clipPath>
    <circle cx="60" cy="60" r="58" fill="${bg}"/>
    <g clip-path="url(#${id})"><path d="M20 120 Q20 92 44 86 L76 86 Q100 92 100 120 Z" fill="#9C93AD" ${s}/>
    <ellipse cx="60" cy="52" rx="24" ry="26" fill="#B7AFC6" ${s}/>
    <text x="60" y="64" text-anchor="middle" style="font:900 34px Nunito,sans-serif;fill:#fff">?</text></g>
  </svg>`;
}

/* The people in the lessons. */
const CAST = {
  kate:   { label: 'Kate', skin: 'fair', hair: 'bun', hairColor: '#3B2A3A', shirt: '#6FA36A', top: 'jacket', earrings: true },
  leo:    { label: 'Leo', skin: 'tan', hair: 'messy', hairColor: '#4A2E22', shirt: '#FFBE0B', top: 'hoodie' },
  mia:    { label: 'Mia', skin: 'tan', hair: 'long', hairColor: '#2E1F1A', shirt: '#8338EC', earrings: '#FF006E' },
  sofia:  { label: 'Sofía', skin: 'tan', hair: 'ponytail', hairColor: '#4A2E22', shirt: '#fff', top: 'overalls', earrings: true },
  kenji:  { label: 'Kenji', skin: 'light', hair: 'short', hairColor: '#1F1A24', shirt: '#3A86FF', glasses: true },
  ana:    { label: 'Ana', skin: 'brown', hair: 'bob', hairColor: '#2A1B16', shirt: '#FB5607', earrings: true },
  luis:   { label: 'Luis', skin: 'brown', hair: 'short', hairColor: '#2A1B16', shirt: '#6FA36A', top: 'jacket', beard: true },
  amira:  { label: 'Amira', skin: 'brown', hair: 'curly', hairColor: '#2A1B16', shirt: '#FF006E', earrings: true },
  omar:   { label: 'Omar', skin: 'dark', hair: 'cap', capColor: '#8338EC', shirt: '#FF6FA5', beard: '#3A2418' },
  laura:  { label: 'Laura', skin: 'fair', hair: 'long', hairColor: '#C8642E', shirt: '#8338EC', earrings: '#8338EC' },
  daniel: { label: 'Daniel', skin: 'fair', hair: 'short', hairColor: '#C8642E', shirt: '#FFBE0B', top: 'hoodie', glasses: true },
  nora:   { label: 'Nora', skin: 'dark', hair: 'curly', hairColor: '#1F1A24', shirt: '#3A86FF', top: 'jacket', earrings: true },
  sam:    { label: 'Sam', skin: 'light', hair: 'messy', hairColor: '#E2A33B', shirt: '#3A86FF', top: 'hoodie' },
  alex:   { label: 'Alex', skin: 'tan', hair: 'short', hairColor: '#2E1F1A', shirt: '#FF006E', top: 'jacket' }
};
const face = (name, extra = {}) => avatar({ ...CAST[name], ...extra });
