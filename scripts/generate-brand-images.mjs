/**
 * Generate brand images via Gemini 3 Pro Image (Nano Banana Pro).
 *
 * Usage:
 *   GEMINI_API_KEY=... node scripts/generate-brand-images.mjs [1 2 3 4 5 6]
 *
 * No args → generates all 6.
 * Output: public/images/brand/<slug>.png
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const LOGO_PATH = path.join(ROOT, 'public/images/brand/mocco-logo-brown.png');
const OUT_DIR = path.join(ROOT, 'public/images/brand');

const PROMPTS = [
  {
    slug: 'chef-workshop',
    aspectRatio: '4:5',
    prompt: `Hyperrealistic 35mm film photograph, medium shot of a Ukrainian pastry chef in his late 30s, hands flouring a marble worktop in a small Kharkiv patisserie workshop. Soft morning light from a large industrial window with sheer linen curtain on left. Warm cream and beige palette. He wears a beige linen apron with the Mocco logo (provided as reference image) embroidered in chocolate-brown thread on the chest pocket — logo follows the natural fabric weave texture, not a flat sticker. Shallow depth of field, slight 35mm film grain, Kodak Portra 400 color tones. Editorial Kinfolk magazine style. Candid moment, not posed. No text overlays, no captions other than the embroidered logo. Photoreal.`,
  },
  {
    slug: 'freezer-boxes',
    aspectRatio: '4:5',
    prompt: `Hyperrealistic 35mm photograph, interior view inside a professional patisserie freezer at -18°C. Three matte craft-paper boxes stacked on a stainless steel shelf. Each box sealed with a kraft sticker bearing the Mocco logo (provided as reference image) printed in single chocolate-brown ink — logo crisp but with natural paper texture, slight indent from embossing. Faint cold mist rolling off the boxes. Cool blue-white LED light on metal contrasting with warm cream Mocco-branded labels. Eye-level composition. Narrow depth of field. Slight 35mm film grain. No text other than the logo. Editorial documentary realism. Photoreal product-storytelling shot.`,
  },
  {
    slug: 'olena-portrait',
    aspectRatio: '3:4',
    prompt: `Hyperrealistic 35mm portrait photograph of a Ukrainian woman in her early 30s named Olena. Warm brown eyes, soft natural smile. Sitting at a small round oak table in a Kharkiv coffee shop window seat. A cup of cappuccino and an open paper notebook in front of her. Golden hour late-afternoon light from window-left. Soft bokeh of the cafe interior behind. She wears a cream linen blouse and a small enamel pin on the collar with the Mocco logo (provided as reference image) — pin tiny but readable, natural metallic sheen catching the warm light. Shallow depth of field. Kodak Portra 400 color palette. Editorial Aesop-style portrait. Candid not staged. No text overlays. Photoreal.`,
  },
  {
    slug: 'van-cafe-delivery',
    aspectRatio: '3:2',
    prompt: `Hyperrealistic 35mm photograph, side three-quarter view of a small white Mercedes Vito refrigerated delivery van parked on a quiet cobblestone Kharkiv side street at 7am. Soft overcast morning light. The driver's-side cargo door open with two craft boxes being lifted out by gloved hands. The Mocco logo (provided as reference image) applied as a clean matte vinyl decal on the cargo door in chocolate-brown — logo follows the slight curvature of the door, realistic decal finish, not floating overlay. A small "-18°C" sticker beneath the logo. Faint cold breath visible from the open cargo compartment. The cafe doorway in the soft-bokeh background with a chalkboard sign. Color palette cream-beige-warm grey. Slight 35mm film grain. Kodak Portra 400. Editorial documentary realism. No extra text. Photoreal.`,
  },
  {
    slug: 'partner-display',
    aspectRatio: '3:2',
    prompt: `Hyperrealistic 35mm photograph, eye-level view of a beautifully arranged pastry display case in a small Kharkiv specialty coffee shop. Seven different dessert types neatly lined up — trifles in clear cups, two whole cheesecakes with caramel drips, choux pastries with cracquelin. Each priced on a small kraft-paper price tag clipped to the glass, every price tag printed with the Mocco logo (provided as reference image) in chocolate-brown ink at the top — logo crisp, paper has slight tactile texture, tags slightly angled. Warm tungsten display lighting from above mixing with cool daylight from cafe window on right. Palette cream-caramel-chocolate-gold. Shallow depth of field. Slight 35mm film grain. Kodak Portra 400. Editorial Kinfolk-style food retail photography. No other text on tags besides the logo. Photoreal.`,
  },
  {
    slug: 'trifle-on-table',
    aspectRatio: '3:2',
    prompt: `Hyperrealistic 35mm overhead-three-quarter photograph. A Mocco salted caramel trifle dessert served in its clear glass cup on a small round oak cafe table. A flat-white coffee in a cream ceramic cup beside it with subtle latte art. A brass dessert spoon resting on a folded beige linen napkin. The napkin has the Mocco logo (provided as reference image) woven as a subtle tone-on-tone monogram in the corner — natural fabric weave, low-contrast, not a print. Soft golden window light from upper-left casting long warm shadow. Palette cream-caramel-chocolate-brass. The trifle layers visible through the glass: chocolate crumble, vanilla cream, caramel layer, sea-salt flakes on top catching light. Shallow depth of field. Slight 35mm film grain. Kodak Portra 400. Editorial Aesop × Kinfolk magazine-cover quality. Sensory and inviting. No extra text. Photoreal.`,
  },
];

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Missing GEMINI_API_KEY env var');
    process.exit(1);
  }

  // Parse which indices to generate (1-based from CLI)
  const argIndices = process.argv.slice(2).map(Number).filter((n) => n >= 1 && n <= PROMPTS.length);
  const targets = argIndices.length > 0
    ? argIndices.map((i) => PROMPTS[i - 1])
    : PROMPTS;

  await fs.mkdir(OUT_DIR, { recursive: true });

  const logoBytes = await fs.readFile(LOGO_PATH);
  const logoBase64 = logoBytes.toString('base64');

  const ai = new GoogleGenAI({ apiKey });
  // Nano Banana Pro (gemini-3-pro-image-preview) needs paid tier.
  // gemini-2.5-flash-image-preview = original Nano Banana, free tier OK.
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash-image';

  for (const item of targets) {
    const startTs = Date.now();
    console.log(`[${item.slug}] generating (${item.aspectRatio}) …`);

    // Flash model ignores imageConfig — embed aspect ratio in prompt instead.
    const aspectHint = `\n\nOutput aspect ratio: ${item.aspectRatio}.`;
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          role: 'user',
          parts: [
            { inlineData: { mimeType: 'image/png', data: logoBase64 } },
            { text: item.prompt + aspectHint },
          ],
        },
      ],
    });

    const parts = response.candidates?.[0]?.content?.parts ?? [];
    const imgPart = parts.find((p) => p.inlineData?.data);
    if (!imgPart) {
      console.error(`[${item.slug}] no image in response`, JSON.stringify(response, null, 2).slice(0, 600));
      continue;
    }

    const outPath = path.join(OUT_DIR, `${item.slug}.png`);
    await fs.writeFile(outPath, Buffer.from(imgPart.inlineData.data, 'base64'));
    const ms = Date.now() - startTs;
    console.log(`[${item.slug}] saved → ${outPath} (${ms}ms)`);
  }

  console.log('done.');
}

main().catch((err) => {
  console.error('fatal:', err);
  process.exit(1);
});
