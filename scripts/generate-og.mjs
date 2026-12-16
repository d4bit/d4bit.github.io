/**
 * Generates public/og.png — the 1200x630 card that appears when the site is
 * shared on LinkedIn, WhatsApp or Slack. Without it, every link you post
 * renders as a bare grey URL, which matters a lot when LinkedIn is your main
 * distribution channel.
 *
 * Run: node scripts/generate-og.mjs
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'og.png');

const FONT = 'Helvetica Neue, Helvetica, Arial, sans-serif';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#032d60"/>
      <stop offset="100%" stop-color="#01203f"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#1b96ff" stroke-opacity="0.10" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <circle cx="1120" cy="70" r="260" fill="#1b96ff" fill-opacity="0.10"/>

  <rect x="80" y="86" width="10" height="52" rx="5" fill="#1b96ff"/>
  <text x="112" y="126" font-family="${FONT}" font-size="30" font-weight="700" fill="#ffffff">David Rom&#225;n</text>
  <text x="112" y="160" font-family="${FONT}" font-size="19" font-weight="600" fill="#1b96ff" letter-spacing="3">SALESFORCE ARCHITECT</text>

  <text x="80" y="285" font-family="${FONT}" font-size="62" font-weight="800" fill="#ffffff">Salesforce architecture</text>
  <text x="80" y="358" font-family="${FONT}" font-size="62" font-weight="800" fill="#ffffff">reviews, before the</text>
  <text x="80" y="431" font-family="${FONT}" font-size="62" font-weight="800" fill="#1b96ff">rebuild gets expensive.</text>

  <text x="80" y="510" font-family="${FONT}" font-size="25" fill="#ffffff" fill-opacity="0.72">Sharing models &#183; Integration design &#183; Apex &amp; LWC &#183; Agentforce</text>

  <line x1="80" y1="548" x2="1120" y2="548" stroke="#ffffff" stroke-opacity="0.15" stroke-width="1"/>
  <text x="80" y="586" font-family="${FONT}" font-size="21" font-weight="600" fill="#ffffff" fill-opacity="0.6">13 Salesforce certifications &#183; 3 architect-level</text>
  <text x="1120" y="586" text-anchor="end" font-family="${FONT}" font-size="21" font-weight="600" fill="#1b96ff">d4bit.github.io</text>
</svg>`;

const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
writeFileSync(OUT, png);

const meta = await sharp(png).metadata();
console.log(`og.png written: ${meta.width}x${meta.height}, ${(png.length / 1024).toFixed(1)} KB`);
