// One-off: the Bulgarian text of hong-shao-rou and bun-cha used "шкембе" for
// pork belly. In Bulgarian "шкембе" is the stomach (tripe) - pork belly is
// "свинска гърда", which is also what every other recipe on the site says.
//
// Safe to re-run: an edit whose new text is already in place is skipped, and an
// edit whose old text cannot be found stops the script with a clear message.
// Targets whatever DATABASE_URL points to (default: local dev.db).
import { prisma } from "./translate-lib.mjs";

const LOCALE = "bg";

const textEdits = [
  // --- Hong Shao Rou ---
  {
    slug: "hong-shao-rou",
    field: "title",
    from: "Хун шао жоу (червено задушено свинско шкембе)",
    to: "Хун шао жоу (червено задушена свинска гърда)",
  },
  {
    slug: "hong-shao-rou",
    field: "description",
    from: "Известното китайско червено задушено свинско шкембе, тук в хунанския стил „Мао“: свинско шкембе с кожа, бланширано, после запържено в захар, стопена до тъмен кехлибарен карамел, задушено бавно с вино Шаосин, соев сос, джинджифил, звезден анасон, касия и сушени чушки, и накрая сгъстено до лепкава, лъскава махагонова глазура.",
    to: "Известната китайска червено задушена свинска гърда, тук в хунанския стил „Мао“: свинска гърда с кожа, бланширана, после запържена в захар, стопена до тъмен кехлибарен карамел, задушена бавно с вино Шаосин, соев сос, джинджифил, звезден анасон, касия и сушени чушки, и накрая сгъстена до лепкава, лъскава махагонова глазура.",
  },
  // --- Bun Cha ---
  {
    slug: "bun-cha",
    field: "description",
    from: "карамелизирани резени свинско шкембе,",
    to: "карамелизирани резени свинска гърда,",
  },
  {
    slug: "bun-cha",
    field: "steps",
    from: "мариновайте резените шкембе с останалото.",
    to: "мариновайте резените свинска гърда с останалото.",
  },
  {
    slug: "bun-cha",
    field: "steps",
    from: "Изпечете ги с резените шкембе на силни въглища",
    to: "Изпечете ги с резените свинска гърда на силни въглища",
  },
];

// Ingredient lines are matched by position, as in translate-lib.mjs.
const ingredientEdits = [
  {
    slug: "hong-shao-rou",
    position: 0,
    from: "700г свинско шкембе с кожа, нарязано на кубчета по 2.5 см",
    to: "700г свинска гърда с кожа, нарязана на кубчета по 2.5 см",
  },
  {
    slug: "bun-cha",
    position: 1,
    from: "225г свинско шкембе, нарязано тънко",
    to: "225г свинска гърда, нарязана тънко",
  },
];

async function recipeBySlug(slug) {
  const recipe = await prisma.recipe.findUnique({ where: { slug } });
  if (!recipe) throw new Error(`Recipe not found: ${slug}`);
  return recipe;
}

let changed = 0;
let skipped = 0;

for (const edit of textEdits) {
  const recipe = await recipeBySlug(edit.slug);
  const row = await prisma.recipeTranslation.findUnique({
    where: { recipeId_locale: { recipeId: recipe.id, locale: LOCALE } },
  });
  if (!row) throw new Error(`No ${LOCALE} translation for ${edit.slug}`);
  const current = row[edit.field];
  if (current.includes(edit.from)) {
    await prisma.recipeTranslation.update({
      where: { id: row.id },
      data: { [edit.field]: current.replace(edit.from, edit.to) },
    });
    console.log(`changed  ${edit.slug}.${edit.field}`);
    changed++;
  } else if (current.includes(edit.to)) {
    console.log(`already  ${edit.slug}.${edit.field}`);
    skipped++;
  } else {
    throw new Error(`${edit.slug}.${edit.field}: neither the old nor the new text was found - stopping.`);
  }
}

for (const edit of ingredientEdits) {
  const recipe = await recipeBySlug(edit.slug);
  const line = await prisma.recipeIngredient.findFirst({
    where: { recipeId: recipe.id, position: edit.position },
  });
  if (!line) throw new Error(`${edit.slug}: no ingredient at position ${edit.position}`);
  const row = await prisma.recipeIngredientTranslation.findUnique({
    where: { recipeIngredientId_locale: { recipeIngredientId: line.id, locale: LOCALE } },
  });
  if (!row) throw new Error(`${edit.slug}: no ${LOCALE} ingredient text at position ${edit.position}`);
  if (row.displayText === edit.from) {
    await prisma.recipeIngredientTranslation.update({
      where: { id: row.id },
      data: { displayText: edit.to },
    });
    console.log(`changed  ${edit.slug}.ingredient[${edit.position}]`);
    changed++;
  } else if (row.displayText === edit.to) {
    console.log(`already  ${edit.slug}.ingredient[${edit.position}]`);
    skipped++;
  } else {
    throw new Error(`${edit.slug}.ingredient[${edit.position}]: unexpected text "${row.displayText}" - stopping.`);
  }
}

console.log(`Done: ${changed} changed, ${skipped} already in place.`);
await prisma.$disconnect();
