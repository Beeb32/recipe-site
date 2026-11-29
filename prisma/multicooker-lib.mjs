import { prisma } from "./translate-lib.mjs";

// Shared by every add_multicooker_*.mjs batch: upserts one MulticookerVariant (+ its Bulgarian translation) per entry
// { slug, minutes, programs, steps, tip, bg: { steps, tip } } and adds the "ninja" tag that drives the homepage filter.
export async function saveVariants(variants) {
  let saved = 0;
  for (const v of variants) {
    const recipe = await prisma.recipe.findUnique({ where: { slug: v.slug } });
    if (!recipe) {
      console.warn(`Skipping ${v.slug}: recipe not found`);
      continue;
    }
    const data = {
      minutes: v.minutes,
      programs: JSON.stringify(v.programs),
      steps: JSON.stringify(v.steps),
      tip: v.tip,
    };
    const variant = await prisma.multicookerVariant.upsert({
      where: { recipeId: recipe.id },
      update: data,
      create: { recipeId: recipe.id, ...data },
    });
    await prisma.multicookerVariantTranslation.upsert({
      where: { variantId_locale: { variantId: variant.id, locale: "bg" } },
      update: { steps: JSON.stringify(v.bg.steps), tip: v.bg.tip },
      create: { variantId: variant.id, locale: "bg", steps: JSON.stringify(v.bg.steps), tip: v.bg.tip },
    });
    const tags = JSON.parse(recipe.tags);
    if (!tags.includes("ninja")) {
      await prisma.recipe.update({ where: { id: recipe.id }, data: { tags: JSON.stringify([...tags, "ninja"]) } });
    }
    saved++;
    console.log(`Multicooker variant saved for ${v.slug}`);
  }
  console.log(`${saved} variants saved.`);
}
