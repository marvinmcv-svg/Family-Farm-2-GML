#!/bin/bash
# Family Farm Bolivia - Brand Image Generation
# Generates all hero, product, recipe, and founder images.
OUT=/home/z/my-project/public/images
LOG=/home/z/my-project/image-gen.log
echo "Starting image generation at $(date)" > "$LOG"

# 1. HERO - warm family farm rustic scene with rice crackers & toppings
echo "[1/8] Generating hero..." | tee -a "$LOG"
z-ai image -p "Warm artisanal food photography hero shot, rustic wooden table with woven placemat, a kraft paper bag of rice crackers spilling out a few round golden rice crackers, fresh strawberries, blueberries, a small jar of honey, sprig of sage, soft natural window light, terracotta and warm beige color palette, shallow depth of field, premium wholesome family farm brand aesthetic, no text, photorealistic, high quality" -o "$OUT/hero.png" -s 1440x720 >> "$LOG" 2>&1 && echo "  done hero" >> "$LOG"

# 2. PRODUCT - Plain (Sin Sal) - close up of plain rice crackers
echo "[2/8] Generating product plain..." | tee -a "$LOG"
z-ai image -p "Professional product photography of a stack of plain round white rice crackers on a soft beige linen napkin, minimalist kraft paper packaging softly blurred in background with sage green ribbon, warm natural light, terracotta clay accents, clean soft white background, premium wholesome snack brand, photorealistic, no text, high quality" -o "$OUT/product-plain.png" -s 1024x1024 >> "$LOG" 2>&1 && echo "  done plain" >> "$LOG"

# 3. PRODUCT - Salty (Salado)
echo "[3/8] Generating product salty..." | tee -a "$LOG"
z-ai image -p "Professional product photography of golden salted rice crackers sprinkled with sea salt crystals, on a rustic ceramic plate, terracotta clay colored background, warm natural light, a small bowl of salt flakes beside, premium artisanal snack brand aesthetic, photorealistic, no text, high quality" -o "$OUT/product-salty.png" -s 1024x1024 >> "$LOG" 2>&1 && echo "  done salty" >> "$LOG"

# 4. PRODUCT - Sweet (Dulce)
echo "[4/8] Generating product sweet..." | tee -a "$LOG"
z-ai image -p "Professional product photography of sweet rice crackers lightly dusted with fine sugar and cinnamon, on a soft pink and cream plate, warm caramel and beige tones, a drizzle of honey and a cinnamon stick beside, warm natural light, premium wholesome snack brand, photorealistic, no text, high quality" -o "$OUT/product-sweet.png" -s 1024x1024 >> "$LOG" 2>&1 && echo "  done sweet" >> "$LOG"

# 5. RECIPE 1 - Antioxidant Blast
echo "[5/8] Generating recipe 1..." | tee -a "$LOG"
z-ai image -p "Overhead food photography of a plain rice cracker topped with lactose free cream cheese, fresh sliced strawberries, blueberries, and a light drizzle of golden honey, on a white plate with woven placemat, warm natural light, fresh and vibrant, wholesome healthy snack, photorealistic, no text, high quality" -o "$OUT/recipe-1.png" -s 1024x1024 >> "$LOG" 2>&1 && echo "  done recipe1" >> "$LOG"

# 6. RECIPE 2 - Grandma's Breakfast
echo "[6/8] Generating recipe 2..." | tee -a "$LOG"
z-ai image -p "Overhead food photography of a plain rice cracker topped with cream cheese, thinly sliced apples, plump raisins, a sprinkle of granola and honey, on a soft white plate with rustic woven placemat, warm morning natural light, cozy wholesome breakfast, photorealistic, no text, high quality" -o "$OUT/recipe-2.png" -s 1024x1024 >> "$LOG" 2>&1 && echo "  done recipe2" >> "$LOG"

# 7. RECIPE 3 - 3-Minute Platter
echo "[7/8] Generating recipe 3..." | tee -a "$LOG"
z-ai image -p "Overhead food photography of a wooden serving board with three rice crackers, each topped differently: one with strawberries and honey, one with sliced pear and chopped nuts, one with blueberries and granola, all on cream cheese base, warm natural light, rustic elegant platter, wholesome entertaining, photorealistic, no text, high quality" -o "$OUT/recipe-3.png" -s 1024x1024 >> "$LOG" 2>&1 && echo "  done recipe3" >> "$LOG"

# 8. FOUNDER/ABOUT - family farm warm scene
echo "[8/8] Generating about/founder..." | tee -a "$LOG"
z-ai image -p "Warm lifestyle photograph of a sunlit rustic family farm kitchen in Bolivia, hands arranging fresh rice crackers and fruit on a wooden table, woven textiles, terracotta and sage green tones, natural warm window light, wholesome family love and health, no faces visible, photorealistic, high quality" -o "$OUT/about.png" -s 864x1152 >> "$LOG" 2>&1 && echo "  done about" >> "$LOG"

echo "Image generation complete at $(date)" | tee -a "$LOG"
ls -la "$OUT" >> "$LOG" 2>&1
