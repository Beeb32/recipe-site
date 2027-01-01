import { prisma, runTranslations } from "./translate-lib.mjs";

// Batch 45 (1 recipe, asked for by the owner): beef bone broth (костен бульон) for sipping and as a soup base.
// Checked against nourishedkitchen (5 lb neck/shin/knuckle roasted 1 h at 200 C; avoid marrow bones, they make a greasy
// broth that does not gel; gentle simmer, skim), food.com (4 lb, roasted 1 h at 200 C, 1/4 cup cider vinegar soak 30 min,
// barely cover with water, vegetables late, chill and lift the fat, fridge 5-7 days), lifehacker.ru (roast 30 min at
// 180 C, 2 tbsp cider vinegar, lowest heat 6-12 h, vegetables 2 h before the end, fridge 5 days, freezer 4 months) and
// t-j.ru (2 kg bones to 4 L water gives 2.5 L, 2 tbsp cider vinegar, 8-12 h, pressure cooker option). The Bulgarian
// counterpart with feet and head is pacha, already on the site. Food safety: the broth is cooled from hot to below 21 C
// within 2 h and below 5 C within 4 more (FDA Food Code), and never left to cool on the stove overnight.
// Nutrition per 250 ml serving with the fat lifted off: about 45 kcal, 8 g protein (gelatin), 1 g carbs, 1 g fat
// (4P+4C+9F = 45), in line with the labels of commercial beef bone broths; unsalted.
const newRecipes = [
  {
    slug: "beef-bone-broth",
    title: "Beef Bone Broth",
    description:
      "A deep, gelatin-rich broth for sipping from a mug or as the base of soups and stews: cartilage-rich beef bones (knuckles, neck, shin, oxtail) are roasted, then kept at a bare simmer for 10-12 hours with a splash of apple cider vinegar, and the vegetables go in only at the end. Made well, it sets like a soft jelly in the fridge. It is left unsalted, so you season each mug or dish as you use it.",
    imageEmoji: "🦴",
    cookTimeMinutes: 780,
    servings: 10,
    caloriesPerServing: 45,
    proteinG: 8,
    carbsG: 1,
    fatG: 1,
    ingredients: [
      { text: "5 1/2 lb (2.5 kg) beef bones with plenty of cartilage: knuckles, neck, shin and oxtail (no more than 1-2 marrow bones)", ingredient: "veal bones", quantity: 5.5 },
      { text: "2 tbsp (30 ml) apple cider vinegar", ingredient: "apple cider vinegar", quantity: 2 },
      { text: "About 4 quarts (4 L) cold water, enough to cover the bones by 1 in (3 cm)", ingredient: "water", quantity: 4 },
      { text: "2 onions (300 g), halved", ingredient: "onion", quantity: 2 },
      { text: "2 carrots (200 g), cut in large pieces", ingredient: "carrot", quantity: 2 },
      { text: "2 celery stalks (100 g), cut in large pieces", ingredient: "celery", quantity: 2 },
      { text: "1 head of garlic, halved crosswise", ingredient: "garlic", quantity: 1 },
      { text: "2 bay leaves", ingredient: "bay leaves", quantity: 2 },
      { text: "1 tsp black peppercorns", ingredient: "black peppercorns", quantity: 1 },
      { text: "A handful of parsley stems", ingredient: "parsley", quantity: null },
      { text: "Salt, to season when serving", ingredient: "salt", quantity: null },
    ],
    steps: [
      "Heat the oven to 200°C (400°F). Spread the bones on a large roasting tray in one layer and roast for 45-60 minutes, turning them once, until deep brown but not burnt (burnt bits make the broth bitter).",
      "Move the bones to a large pot (at least 8 L). Pour the fat off the tray, add 1 cup (240 ml) of hot water to the tray, scrape up the browned bits and pour it all into the pot. Add the vinegar and enough cold water to cover the bones by 3 cm (1 in), and leave for 30 minutes.",
      "Bring slowly to a boil over medium heat and skim off the grey foam for the first 20-30 minutes. Then turn the heat to the lowest setting so the surface barely trembles: boiling makes the broth cloudy and greasy. Partly cover and cook for 10-12 hours, topping up with hot water if the bones start to show. Never leave the pot to cool on the stove overnight: if you need to stop, cool it fast as in step 6, refrigerate, then bring it back to a boil and carry on.",
      "For the last 2 hours, add the onions, carrots, celery, garlic, bay leaves, peppercorns and parsley stems.",
      "Strain through a fine sieve lined with cheesecloth and discard the bones and vegetables. You should have about 2.5 L (10 cups).",
      "Cool it fast: divide it into shallow containers, or set the pot in a sink of iced water and stir, so it drops below 21°C (70°F) within 2 hours and below 5°C (41°F) within 4 more. Refrigerate overnight.",
      "The next day, lift off the hardened fat (it is good for frying). A good broth sets like a soft jelly when cold; if yours stays liquid it is still good, and next time use more knuckles or oxtail, less water and a gentler heat. Keeps 5 days in the fridge or 3 months in the freezer. Warm a mug with a pinch of salt, or use it as the base for soups and stews.",
    ],
    tags: ["soup"],
    bg: {
      title: "Телешки костен бульон",
      description:
        "Наситен бульон, богат на желатин, за пиене от чаша или за основа на супи и яхнии: хрущялни телешки кокали (колена, врат, джолан, опашка) се запичат, после къкрят едва-едва 10-12 часа с малко ябълков оцет, а зеленчуците се добавят чак накрая. Когато е сварен правилно, в хладилника се стяга като меко желе. Не се соли, за да овкусявате всяка чаша или ястие при ползване.",
      steps: [
        "Загрейте фурната на 200°C. Наредете костите в голяма тава на един ред и ги печете 45-60 минути, като ги обърнете веднъж, докато станат тъмнокафяви, но не и загорели (загорелите части правят бульона горчив).",
        "Прехвърлете костите в голяма тенджера (поне 8 л). Излейте мазнината от тавата, налейте в нея 240 мл гореща вода, изстържете покафенелите частици и изсипете всичко в тенджерата. Добавете оцета и толкова студена вода, че да покрие костите с 3 см, и оставете за 30 минути.",
        "Доведете бавно до кипване на умерен огън и обирайте сивата пяна през първите 20-30 минути. После намалете на най-слабия огън, така че повърхността едва да трепти: при кипене бульонът става мътен и мазен. Похлупете наполовина и варете 10-12 часа, като доливате гореща вода, ако костите започнат да се показват. Никога не оставяйте тенджерата да изстива на котлона през нощта: ако трябва да спрете, охладете бързо като в стъпка 6, приберете в хладилник, после отново доведете до кипване и продължете.",
        "През последните 2 часа добавете лука, морковите, целината, чесъна, дафиновите листа, черния пипер на зърна и дръжките от магданоз.",
        "Прецедете през ситно сито, постлано с марля, и изхвърлете костите и зеленчуците. Трябва да получите около 2,5 л.",
        "Охладете бързо: разпределете в плитки съдове или сложете тенджерата в мивка с ледена вода и разбърквайте, така че да падне под 21°C до 2 часа и под 5°C за още 4 часа. Оставете в хладилника за през нощта.",
        "На другия ден махнете стегнатата мазнина (става за пържене). Хубавият бульон се стяга като меко желе, когато е студен; ако вашият остане течен, пак е добър, а следващия път сложете повече колена или опашка, по-малко вода и по-слаб огън. Стои 5 дни в хладилник или 3 месеца във фризер. Затоплете чаша с щипка сол или го използвайте за основа на супи и яхнии.",
      ],
      ingredients: [
        "2,5 кг телешки кокали с много хрущял: колена, врат, джолан и опашка (най-много 1-2 кокала с мозък)",
        "2 с.л. (30 мл) ябълков оцет",
        "Около 4 л студена вода, колкото да покрие костите с 3 см",
        "2 глави лук (300 г), разрязани наполовина",
        "2 моркова (200 г), нарязани на едри парчета",
        "2 стръка целина (100 г), нарязани на едри парчета",
        "1 глава чесън, разрязана напречно",
        "2 дафинови листа",
        "1 ч.л. черен пипер на зърна",
        "Шепа дръжки от магданоз",
        "Сол за овкусяване при сервиране",
      ],
    },
  },
];

async function main() {
  for (const recipe of newRecipes) {
    const created = await prisma.recipe.create({
      data: {
        slug: recipe.slug,
        title: recipe.title,
        description: recipe.description,
        imageEmoji: recipe.imageEmoji,
        cookTimeMinutes: recipe.cookTimeMinutes,
        servings: recipe.servings,
        steps: JSON.stringify(recipe.steps),
        tags: JSON.stringify(recipe.tags),
        caloriesPerServing: recipe.caloriesPerServing,
        proteinG: recipe.proteinG,
        carbsG: recipe.carbsG,
        fatG: recipe.fatG,
      },
    });

    for (let i = 0; i < recipe.ingredients.length; i++) {
      const ing = recipe.ingredients[i];
      const ingredient = await prisma.ingredient.upsert({
        where: { name: ing.ingredient },
        update: {},
        create: { name: ing.ingredient },
      });
      await prisma.recipeIngredient.create({
        data: {
          recipeId: created.id,
          ingredientId: ingredient.id,
          displayText: ing.text,
          quantity: ing.quantity,
          position: i,
        },
      });
    }

    console.log(`Created ${recipe.slug}`);
  }
  console.log(`Created ${newRecipes.length} recipes total.`);

  await runTranslations(
    newRecipes.map((r) => ({
      slug: r.slug,
      title: r.bg.title,
      description: r.bg.description,
      steps: r.bg.steps,
      ingredients: r.bg.ingredients,
    })),
  );
}

main();
