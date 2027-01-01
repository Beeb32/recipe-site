import { prisma, runTranslations } from "./translate-lib.mjs";

// Batch 46 (1 recipe, asked for by the owner next to the beef bone broth): Japanese tonkotsu broth, the milky pork bone
// broth of Hakata/Fukuoka ramen, as a stand-alone base (the Tonkotsu Ramen recipe on the site has only a short version).
// Checked against ramenkaonashi (femur, back bones, trotters and pork fat, hard rolling boil ~10 h with topping up, no
// aromatics, seasoning only in the bowl via tare), norecipes (trotters + cut leg bones, blanched until no more blood
// and scrubbed; fried garlic, ginger and onion; minced fatback whisked in for creaminess; pressure cooker 1 h 45 min),
// Serious Eats' recipe as copied on umami.recipes (3 lb trotters, 2 lb chicken backs, 1 lb fatback; bones blanched and
// cleaned of dark marrow and blood so the broth stays white; charred onion, garlic, ginger, leek; fatback out after 4 h
// and whisked back in; ~12 h, bones always covered; reduce to 3 qt) and Tasting Table (blanch and rinse; blender to
// emulsify). The hard boil, unlike the gentle simmer of a clear stock, is what emulsifies fat and gelatin into the milky
// body. Food safety: attended boil, fast cooling (below 21 C within 2 h, below 5 C within 4 more), never cooled on the stove.
// Nutrition per 300 ml serving from the ingredient amounts (fatback 200 g whisked in, about 80 g of gelatin/protein and
// 60 g of fat from the bones, aromatics): 2674 kcal / 8 = 334; 4P+4C+9F = 334. Unsalted.
const newRecipes = [
  {
    slug: "tonkotsu-broth",
    title: "Tonkotsu Broth (Japanese Pork Bone Broth)",
    description:
      "The milky, creamy pork bone broth of Hakata ramen: pork trotters and cracked leg bones are blanched and scrubbed clean, then kept at a hard rolling boil for 10-12 hours with a piece of back fat, until the fat and gelatin emulsify into a broth as white and silky as light cream. It is left unsalted: season each bowl with tare, as in our Tonkotsu Ramen, or with salt, soy sauce or miso.",
    imageEmoji: "🍜",
    cookTimeMinutes: 780,
    servings: 8,
    caloriesPerServing: 334,
    proteinG: 11,
    carbsG: 5,
    fatG: 30,
    ingredients: [
      { text: "3.3 lb (1.5 kg) pork trotters, split lengthwise or cut in pieces (ask the butcher)", ingredient: "pig's feet", quantity: 3.3 },
      { text: "3.3 lb (1.5 kg) pork leg (femur) bones, cracked by the butcher so the marrow shows", ingredient: "pork bones", quantity: 3.3 },
      { text: "7 oz (200 g) fresh pork back fat (fatback), in one piece", ingredient: "pork fatback", quantity: 7 },
      { text: "About 5 quarts (5 L) water, plus boiling water for topping up", ingredient: "water", quantity: 5 },
      { text: "1 onion (150 g), halved, skin on (optional)", ingredient: "onion", quantity: 1 },
      { text: "1 head of garlic, halved crosswise (optional)", ingredient: "garlic", quantity: 1 },
      { text: "2 in (50 g) piece of ginger, sliced (optional)", ingredient: "ginger", quantity: 2 },
      { text: "Green part of 1 leek or 4 scallions (optional)", ingredient: "leek", quantity: 1 },
    ],
    steps: [
      "Put the trotters and leg bones in a very large pot (at least 10 L), cover with cold water and bring to a boil. Boil for 10-15 minutes, until no more blood and grey scum come out.",
      "Drain and wash the pot. Rinse the bones under cold running water and scrub off all the scum, dark clotted blood and loose dark marrow, and singe or shave off any hairs on the trotters. The bones should look grey-white; this is what keeps the broth white instead of brown.",
      "Return the bones to the clean pot with the back fat and add about 5 L of cold water, enough to cover them by 3 cm (1 in). Bring to a boil over high heat and skim off the foam for the first 20-30 minutes.",
      "Keep it at a hard, rolling boil, not a gentle simmer: the violent bubbling is what breaks the fat and gelatin into a milky emulsion. Set the lid slightly ajar, stir and scrape the bottom every hour so nothing sticks and burns, and top up with boiling water so the bones are always covered. After about 4 hours, lift out the soft back fat and keep it in the fridge. Do not leave the pot unattended: if you need to stop, cool it fast as in step 7, refrigerate, then bring it back to a hard boil and carry on.",
      "Total boiling time is 10-12 hours. For the last 2 hours you can add the aromatics: char the onion, garlic and ginger cut-side down in a dry pan until blackened in spots, then add them with the leek greens. For the pure Hakata taste, leave them out.",
      "When the broth is opaque, milky and about as thick as light cream, boil it uncovered on high until you have about 2.5 L (10 cups), then strain it through a fine sieve. Chop the reserved back fat very finely and whisk it in, or blend it in with an immersion blender for the creamiest result.",
      "Use it hot for ramen, about 300 ml (1 1/4 cups) per bowl with 2 tbsp of tare. To keep it, cool it fast in shallow containers or in a sink of iced water, below 21°C (70°F) within 2 hours and below 5°C (41°F) within 4 more. Keeps 4 days in the fridge or 3 months in the freezer. It sets firm and may separate when cold: bring it back to a hard boil and whisk or blend it before serving.",
    ],
    tags: ["soup", "japanese"],
    bg: {
      title: "Тонкоцу бульон (японски свински костен бульон)",
      description:
        "Млечнобелият, кремообразен бульон от свински кости на рамена от Хаката: свинските крачета и натрошените бутови кокали се бланшират и почистват, после врят силно 10-12 часа с парче сланина, докато мазнината и желатинът се смесят в бульон, бял и гладък като течна сметана. Не се соли: всяка купа се овкусява с таре, както в нашия Тонкоцу рамен, или със сол, соев сос или мисо.",
      steps: [
        "Сложете крачетата и кокалите в много голяма тенджера (поне 10 л), залейте със студена вода и доведете до кипване. Варете 10-15 минути, докато спре да излиза кръв и сива пяна.",
        "Отцедете и измийте тенджерата. Изплакнете костите под студена течаща вода и изчистете всичката пяна, съсирената кръв и разхлабения тъмен мозък, а по крачетата опърлете или обръснете косъмчетата. Костите трябва да са сиво-бели; така бульонът остава бял, а не кафяв.",
        "Върнете костите в чистата тенджера със сланината и налейте около 5 л студена вода, колкото да ги покрие с 3 см. Доведете до кипване на силен огън и обирайте пяната през първите 20-30 минути.",
        "Поддържайте силно, бурно кипене, а не тихо къкрене: бурното кипене разбива мазнината и желатина в млечна емулсия. Оставете капака леко открехнат, на всеки час разбърквайте и остъргвайте дъното, за да не залепне и загори, и доливайте вряща вода, така че костите винаги да са покрити. След около 4 часа извадете омекналата сланина и я приберете в хладилника. Не оставяйте тенджерата без надзор: ако трябва да спрете, охладете бързо като в стъпка 7, приберете в хладилник, после отново доведете до силно кипене и продължете.",
        "Общото време на варене е 10-12 часа. През последните 2 часа можете да добавите ароматните продукти: опърлете лука, чесъна и джинджифила с разрязаната страна надолу в сух тиган, докато почернеят на места, после ги добавете заедно със зелените части на праза. За чистия вкус от Хаката ги пропуснете.",
        "Когато бульонът стане непрозрачен, млечен и гъст колкото течна сметана, варете го без капак на силен огън, докато останат около 2,5 л, после го прецедете през ситно сито. Нарежете запазената сланина много ситно и я разбийте в бульона или я пасирайте с пасатор за най-кремообразен резултат.",
        "Използвайте го горещ за рамен, около 300 мл на купа с 2 с.л. таре. За съхранение го охладете бързо в плитки съдове или в мивка с ледена вода, под 21°C до 2 часа и под 5°C за още 4 часа. Стои 4 дни в хладилник или 3 месеца във фризер. Студен се стяга и може да се разслои: доведете го отново до силно кипене и го разбийте или пасирайте преди сервиране.",
      ],
      ingredients: [
        "1,5 кг свински крачета, разполовени по дължина или нарязани на парчета (помолете месаря)",
        "1,5 кг свински бутови кокали, натрошени от месаря, така че да се вижда мозъкът",
        "200 г прясна свинска сланина, на едно парче",
        "Около 5 л вода и още вряща вода за доливане",
        "1 глава лук (150 г), разрязана наполовина, с люспите (по желание)",
        "1 глава чесън, разрязана напречно (по желание)",
        "5 см (50 г) джинджифил, нарязан на филийки (по желание)",
        "Зелената част на 1 стрък праз или 4 стръка пресен лук (по желание)",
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
