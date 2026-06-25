import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

const OUT = '/home/z/my-project/public/images';
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

const tasks = [
  {
    name: 'hero.png',
    size: '1344x768',
    prompt: 'Warm artisanal food photography hero shot, rustic wooden table with woven placemat, a kraft paper bag of rice crackers spilling out a few round golden rice crackers, fresh strawberries, blueberries, a small jar of honey, sprig of sage, soft natural window light, terracotta and warm beige color palette, shallow depth of field, premium wholesome family farm brand aesthetic, no text, photorealistic, high quality',
  },
  {
    name: 'product-plain.png',
    size: '1024x1024',
    prompt: 'Professional product photography of a stack of plain round white rice crackers on a soft beige linen napkin, minimalist kraft paper packaging softly blurred in background with sage green ribbon, warm natural light, terracotta clay accents, clean soft white background, premium wholesome snack brand, photorealistic, no text, high quality',
  },
  {
    name: 'product-salty.png',
    size: '1024x1024',
    prompt: 'Professional product photography of golden salted rice crackers sprinkled with sea salt crystals, on a rustic ceramic plate, terracotta clay colored background, warm natural light, a small bowl of salt flakes beside, premium artisanal snack brand aesthetic, photorealistic, no text, high quality',
  },
  {
    name: 'product-sweet.png',
    size: '1024x1024',
    prompt: 'Professional product photography of sweet rice crackers lightly dusted with fine sugar and cinnamon, on a soft pink and cream plate, warm caramel and beige tones, a drizzle of honey and a cinnamon stick beside, warm natural light, premium wholesome snack brand, photorealistic, no text, high quality',
  },
  {
    name: 'recipe-1.png',
    size: '1024x1024',
    prompt: 'Overhead food photography of a plain rice cracker topped with lactose free cream cheese, fresh sliced strawberries, blueberries, and a light drizzle of golden honey, on a white plate with woven placemat, warm natural light, fresh and vibrant, wholesome healthy snack, photorealistic, no text, high quality',
  },
  {
    name: 'recipe-2.png',
    size: '1024x1024',
    prompt: 'Overhead food photography of a plain rice cracker topped with cream cheese, thinly sliced apples, plump raisins, a sprinkle of granola and honey, on a soft white plate with rustic woven placemat, warm morning natural light, cozy wholesome breakfast, photorealistic, no text, high quality',
  },
  {
    name: 'recipe-3.png',
    size: '1024x1024',
    prompt: 'Overhead food photography of a wooden serving board with three rice crackers, each topped differently: one with strawberries and honey, one with sliced pear and chopped nuts, one with blueberries and granola, all on cream cheese base, warm natural light, rustic elegant platter, wholesome entertaining, photorealistic, no text, high quality',
  },
  {
    name: 'about.png',
    size: '864x1152',
    prompt: 'Warm lifestyle photograph of a sunlit rustic family farm kitchen in Bolivia, hands arranging fresh rice crackers and fruit on a wooden table, woven textiles, terracotta and sage green tones, natural warm window light, wholesome family love and health, no faces visible, photorealistic, high quality',
  },
];

async function main() {
  const zai = await ZAI.create();
  console.log(`[gen] starting ${tasks.length} images`);
  for (let i = 0; i < tasks.length; i++) {
    const t = tasks[i];
    const outPath = path.join(OUT, t.name);
    // skip if already exists and non-empty
    if (fs.existsSync(outPath) && fs.statSync(outPath).size > 1000) {
      console.log(`[gen] [${i + 1}/${tasks.length}] SKIP ${t.name} (exists)`);
      continue;
    }
    console.log(`[gen] [${i + 1}/${tasks.length}] generating ${t.name} (${t.size})`);
    try {
      const res = await zai.images.generations.create({ prompt: t.prompt, size: t.size });
      const b64 = res.data[0].base64;
      fs.writeFileSync(outPath, Buffer.from(b64, 'base64'));
      console.log(`[gen] [${i + 1}/${tasks.length}] OK ${t.name} (${fs.statSync(outPath).size} bytes)`);
    } catch (e) {
      console.error(`[gen] [${i + 1}/${tasks.length}] FAIL ${t.name}: ${e instanceof Error ? e.message : String(e)}`);
    }
  }
  console.log('[gen] done');
}

main().catch((e) => { console.error('[gen] fatal', e); process.exit(1); });
