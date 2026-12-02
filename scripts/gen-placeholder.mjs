// One-off: generates a tasteful placeholder portrait + social image when no photo is supplied.
// Replace with a real photo (pic1.jpeg + pic.png) and run `npm run images` to override these.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const W = 900, H = 1200;
const portraitSvg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="bg" cx="50%" cy="34%" r="70%">
      <stop offset="0%" stop-color="#7a0f24"/>
      <stop offset="42%" stop-color="#2a0912"/>
      <stop offset="100%" stop-color="#07070a"/>
    </radialGradient>
    <linearGradient id="fig" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#14141b"/>
      <stop offset="100%" stop-color="#050507"/>
    </linearGradient>
    <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ff3d5a" stop-opacity="0.0"/>
      <stop offset="55%" stop-color="#ff3d5a" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#ff3d5a" stop-opacity="0.0"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <!-- scanlines -->
  <g opacity="0.05">
    ${Array.from({length: 60}, (_, i) => `<rect x="0" y="${i*20}" width="${W}" height="9" fill="#ffffff"/>`).join('')}
  </g>
  <!-- halo ring -->
  <circle cx="450" cy="470" r="300" fill="none" stroke="#ff3d5a" stroke-opacity="0.22" stroke-width="2"/>
  <!-- bust silhouette -->
  <g transform="translate(450 0)">
    <path d="M0 980 C -230 980 -300 880 -300 760 C -300 650 -210 600 -120 585 C -165 545 -190 480 -190 420 C -190 300 -110 210 0 210 C 110 210 190 300 190 420 C 190 480 165 545 120 585 C 210 600 300 650 300 760 C 300 880 230 980 0 980 Z"
      fill="url(#fig)" stroke="url(#rim)" stroke-width="3"/>
  </g>
  <!-- monogram -->
  <text x="450" y="520" text-anchor="middle" font-family="Oswald, Impact, Arial Narrow, sans-serif" font-size="320" font-weight="700" fill="#f4f1ec" fill-opacity="0.96" letter-spacing="-10">SC</text>
  <text x="450" y="610" text-anchor="middle" font-family="Inter, Helvetica, Arial, sans-serif" font-size="30" font-weight="700" fill="#ff6176" letter-spacing="14">SABAREESH</text>
  <!-- bottom fade -->
  <rect x="0" y="930" width="${W}" height="270" fill="#07070a" opacity="0.0"/>
</svg>`;

const base = await sharp(Buffer.from(portraitSvg)).png().toBuffer();
for (const w of [1100, 720, 420]) {
  await sharp(base).resize({ width: w }).webp({ quality: 88, alphaQuality: 90 }).toFile(`${OUT}/portrait-${w}.webp`);
}

// Social share image 1200x630
const portrait = await sharp(base).resize({ height: 600 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    { input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g" cx="78%" cy="45%" r="45%"><stop offset="0" stop-color="#e5132b" stop-opacity="0.45"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`) },
    { input: portrait, gravity: 'southeast' },
    { input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <text x="72" y="300" font-family="Impact, 'Arial Narrow', sans-serif" font-size="118" fill="#f4f1ec" letter-spacing="3">SABAREESH</text>
        <text x="78" y="352" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="26" fill="#ff3d5a" letter-spacing="16">THE SERIES</text>
        <text x="78" y="420" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#a7a6ad" letter-spacing="5">FULL-STACK DEVELOPER • AI / ML • MERN STACK</text>
      </svg>`) },
  ]).jpeg({ quality: 85 }).toFile(`${OUT}/og-image.jpg`);
console.log('placeholder assets built');
