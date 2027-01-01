import { prisma, runTranslations } from "./translate-lib.mjs";

// Batch 44 (1 recipe, asked for by the owner): the Bulgarian sour-and-spicy soup with sauerkraut juice and pork
// (chorba sas zelev sok, also called kurkudena chorba). The owner's brief: it must be sour and hot, with a lot of summer
// savory, and made with fatty pork such as belly. Checked against Bulgarian home recipes: gotvetesmen "Люта куркудена
// чорба" (sauerkraut juice and hot peppers are the two constants; in northern Bulgaria the juice itself is called
// "kurkuda"; "шарено" fatty pork; rice and/or vermicelli; chopped sauerkraut; egg-yogurt finish), gotvach r-40850
// (шарено pork, onion or leek, 1 L juice, paprika, bay leaf, savory; "клин чорба" around Pernik), domashnakunyasdani
// (leek, dried hot pepper, bay leaf, 1 L juice, savory at the end), az-jenata (fried in pork fat; Sevlievo tradition).
// The belly renders its own fat, so no oil is added and the fat stays in the soup. The juice is salty, so salt is
// checked only at the end. Food safety: the optional egg mixture is tempered, then heated 2 minutes in the hot soup.
// Nutrition per serving from the ingredient amounts (pork belly 500 g at USDA raw values, rice 100 g, juice 750 ml,
// sauerkraut 150 g, egg and yogurt included): 3294 kcal / 6 = 549; 4P+4C+9F = 546, within 1% of the kcal.
const newRecipes = [
  {
    slug: "chorba-sas-zelev-sok",
    title: "Kurkudena Chorba (Bulgarian Sour and Spicy Sauerkraut Juice Soup with Pork Belly)",
    description:
      "The Bulgarian winter soup that is meant to be sour and hot: fatty pork belly browned in its own fat with onion and leek, simmered with paprika, dried hot peppers and rice, then soured with plenty of sauerkraut brine and finished with a generous spoonful of summer savory. In northern Bulgaria the brine is called kurkuda, which gives the soup its name. Some cooks add chopped sauerkraut, use vermicelli instead of rice or finish it with egg and yogurt. The brine is salty, so the salt goes in last.",
    imageEmoji: "🌶️",
    cookTimeMinutes: 110,
    servings: 6,
    caloriesPerServing: 549,
    proteinG: 11,
    carbsG: 22,
    fatG: 46,
    ingredients: [
      { text: "1.1 lb (500 g) skinless pork belly, cut in 2 cm (3/4 in) cubes (or other fatty pork, such as neck or ribs)", ingredient: "pork belly", quantity: 1.1 },
      { text: "1 large onion (150 g), finely chopped", ingredient: "onion", quantity: 1 },
      { text: "1 leek, white and light green part (100 g), thinly sliced", ingredient: "leek", quantity: 1 },
      { text: "2 tsp sweet paprika", ingredient: "sweet paprika", quantity: 2 },
      { text: "3-4 dried hot red peppers, crumbled", ingredient: "dried red chili", quantity: 3 },
      { text: "1 bay leaf", ingredient: "bay leaf", quantity: 1 },
      { text: "6 cups (1.5 L) hot water", ingredient: "water", quantity: 6 },
      { text: "1/2 cup (100 g) white rice, rinsed (or a handful of vermicelli)", ingredient: "rice", quantity: 0.5 },
      { text: "5 oz (150 g) sauerkraut, finely chopped (optional)", ingredient: "sauerkraut", quantity: 5 },
      { text: "3 cups (750 ml) sauerkraut juice (the brine from a barrel or jar of sauerkraut), plus more to taste", ingredient: "sauerkraut juice", quantity: 3 },
      { text: "1 tbsp dried summer savory, plus more to serve", ingredient: "summer savory", quantity: 1 },
      { text: "Black pepper, to taste", ingredient: "black pepper", quantity: null },
      { text: "Salt, only if needed (the juice is salty)", ingredient: "salt", quantity: null },
      { text: "1 egg (optional, for the egg-and-yogurt finish)", ingredient: "egg", quantity: 1 },
      { text: "3 tbsp (45 g) plain yogurt (optional, for the finish)", ingredient: "plain yogurt", quantity: 3 },
      { text: "Chili flakes, to serve", ingredient: "chili flakes", quantity: null },
    ],
    steps: [
      "Put the pork belly in a large dry pot (at least 4 L) over medium heat and cook for 10-12 minutes, stirring often, until the fat melts out and the pieces are golden. Keep the fat: it carries the paprika and the heat of the peppers.",
      "Add the onion and leek and cook for 6-8 minutes, stirring, until soft.",
      "Take the pot off the heat and stir in the paprika and the crumbled hot peppers for a few seconds (paprika burns and turns bitter on direct heat), then pour in the hot water right away and add the bay leaf. Bring to a boil, skim off the foam, partly cover and simmer gently for 50-60 minutes, until the pork is tender.",
      "Add the rice, and the chopped sauerkraut if using, and simmer for 15 minutes, until the rice is soft.",
      "Pour in 2 cups (500 ml) of the sauerkraut juice, taste, and keep adding the rest until the soup is clearly sour. Add the savory and black pepper and simmer for 10 minutes. Taste again: it should be sour and hot, so crumble in another pepper if it is too mild. Only now add salt, if it needs any, and take out the bay leaf.",
      "For the optional finish, whisk the egg with the yogurt in a bowl, then whisk in 2 ladles of the hot soup, a spoonful at a time. Take the pot off the heat, stir in the mixture, then return it to very low heat for 2 minutes, stirring, without letting it boil, or it will curdle.",
      "Serve hot with bread, with more savory and chili flakes on the table for everyone to add. Keeps 3 days in the fridge; if you added the egg and yogurt, reheat gently without boiling.",
    ],
    tags: ["dinner", "soup", "bulgarian"],
    bg: {
      title: "Чорба със зелев сок (куркудена чорба)",
      description:
        "Зимната чорба, която трябва да е кисела и люта: мазна свинска гърда, запържена в собствената си мазнина с лук и праз, сварена с червен пипер, люти чушки и ориз, после вкиселена с много зелев сок и завършена с щедра лъжица чубрица. В Северна България зелевият сок се нарича куркуда, оттам и името на чорбата. Някои добавят и ситно нарязано кисело зеле, слагат фиде вместо ориз или я застройват с яйце и кисело мляко. Сокът е солен, затова солта е последна.",
      steps: [
        "Сложете свинската гърда в голяма суха тенджера (поне 4 л) на умерен огън и я запържете 10-12 минути, като разбърквате често, докато пусне мазнината си и се зачерви. Не махайте мазнината: тя носи вкуса на червения пипер и лютивината на чушките.",
        "Добавете лука и праза и задушете 6-8 минути, като разбърквате, докато омекнат.",
        "Махнете тенджерата от огъня и разбъркайте за няколко секунди червения пипер и натрошените люти чушки (на огъня пиперът изгаря и става горчив), после веднага налейте горещата вода и добавете дафиновия лист. Доведете до кипване, обберете пяната, похлупете наполовина и варете на тих огън 50-60 минути, докато месото омекне.",
        "Добавете ориза и, ако ползвате, нарязаното кисело зеле и варете 15 минути, докато оризът омекне.",
        "Налейте 500 мл от зелевия сок, опитайте и добавяйте от останалия, докато чорбата стане ясно кисела. Добавете чубрицата и черния пипер и варете 10 минути. Опитайте отново: трябва да е кисела и люта, затова натрошете още една чушка, ако е слаба. Чак сега добавете сол, ако трябва, и извадете дафиновия лист.",
        "За застройката (по желание) разбийте яйцето с киселото мляко в купа, после добавете 2 черпака от горещата чорба, като наливате по малко и бъркате. Махнете тенджерата от огъня, изсипете застройката, после я върнете на съвсем слаб огън за 2 минути, като бъркате, без да кипва, за да не се пресече.",
        "Сервирайте гореща с хляб, а на масата сложете още чубрица и люспи чили, за да си добави всеки. Стои 3 дни в хладилник; ако е застроена, затопляйте я внимателно, без да кипва.",
      ],
      ingredients: [
        "500 г свинска гърда без кожа, нарязана на кубчета по 2 см (или друго по-мазно свинско, например врат или ребра)",
        "1 голяма глава лук (150 г), ситно нарязана",
        "1 стрък праз, бялата и светлозелената част (100 г), нарязан на тънки колелца",
        "2 ч.л. сладък червен пипер",
        "3-4 сушени люти чушки, натрошени",
        "1 дафинов лист",
        "1,5 л гореща вода",
        "100 г бял ориз, измит (или шепа фиде)",
        "150 г кисело зеле, ситно нарязано (по желание)",
        "750 мл зелев сок (от бурето или буркана с кисело зеле) и още на вкус",
        "1 с.л. суха чубрица и още за сервиране",
        "Черен пипер на вкус",
        "Сол, само ако трябва (сокът е солен)",
        "1 яйце (по желание, за застройката)",
        "3 с.л. (45 г) кисело мляко (по желание, за застройката)",
        "Люспи чили за сервиране",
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
