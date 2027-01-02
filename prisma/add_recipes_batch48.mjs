import { prisma, runTranslations } from "./translate-lib.mjs";

// Batch 48 (8 recipes): part 2 of the owner's "from films and series" pack (tag "movies"): anime and Studio Ghibli.
// Titles name the real dish and say where it appears; nothing official is claimed. Checked against:
// - Miso chashu ramen: Naruto orders miso chashu ramen at Ichiraku; Just One Cookbook homemade chashu miso ramen (rolled
//   pork belly braised in soy/sake/mirin/sugar ~2 h, ajitama in the braise, miso broth finished off the boil), Eat Healthy
//   365 / Babish Ichiraku versions (chashu, ajitama, narutomaki, menma, scallion, nori).
// - Turkey legs for Luffy's "meat on the bone": no canon recipe (SoraNews24's One Piece chicken = drumstick with the meat
//   pushed up the bone); the look is a big roasted leg with the bone sticking out, so: dry-brined, slow-roasted turkey
//   drumsticks, crisped at the end (dark meat best at 80-85 C, safe from 74 C).
// - Howl's bacon and eggs: the film scene (thick bacon, eggs cracked into the fat, sunny side up, bread and cheese on the
//   table), SoraNews24 / Babish / Geek Tyrant recreations (bacon from a cold pan, eggs fried in the rendered fat).
// - Herring and pumpkin pie: SoraNews24 (pickled herring, pumpkin, mushrooms, onion, white sauce, olives), GMA/bonobos25
//   (herring fillets, shimeji, 600 g pumpkin, 80 g butter, 55 g flour, 600 ml milk, yolk glaze), Babish (smoked herring,
//   kabocha, puff pastry, 40-45 min); the film pie has a pastry fish on top and olives around it.
// - Laputa bread: the fried egg on thick toast Pazu makes in the film (Japanese "Laputa pan"); Norecipes egg toast.
// - Satsuki's bento: Japanese Taste / yjc.tokyo / official "Ghibli's Table: My Neighbor Totoro": rice with an umeboshi in
//   the middle (hinomaru), green peas, pink sakura denbu (sweet cod flakes) and small fish laid across.
// - Jigo's porridge: the rice-and-miso pot Jigo cooks for Ashitaka; Pen Online okayu recipe from the film, Wikipedia
//   zosui/okayu (okayu = raw rice simmered in water, miso stirred in at the end, not boiled).
// - Bell peppers and beef: Cowboy Bebop wiki (chinjao rosu; Jet often leaves out the beef), Just One Cookbook beef and
//   green pepper stir-fry (bamboo shoots = Japanese style), Cooking with Dog, Babish.
// Nutrition per serving from the ingredient amounts (kcal = 4P + 4C + 9F, rounded).
const newRecipes = [
  {
    slug: "miso-chashu-ramen",
    title: "Miso Chashu Ramen (Naruto's Favourite at Ichiraku)",
    description:
      "The bowl Naruto orders every time he sits down at Ichiraku: miso ramen with slices of slow-braised chashu pork belly, a marinated soft-boiled egg, a swirl of narutomaki fish cake, bamboo shoots, green onion and nori. It takes an afternoon because the pork braises for two hours, but the broth itself is quick: chicken stock with fried ground pork, garlic, ginger and miso stirred in at the end.",
    imageEmoji: "🍜",
    cookTimeMinutes: 180,
    servings: 4,
    caloriesPerServing: 975,
    proteinG: 48,
    carbsG: 78,
    fatG: 52,
    ingredients: [
      { text: "1 lb 2 oz (500 g) boneless pork belly, skin removed, in one piece", ingredient: "pork belly", quantity: 500 },
      { text: "1/2 cup (120 ml) soy sauce, for the chashu", ingredient: "soy sauce", quantity: 0.5 },
      { text: "1/2 cup (120 ml) sake", ingredient: "sake", quantity: 0.5 },
      { text: "1/2 cup (120 ml) mirin", ingredient: "mirin", quantity: 0.5 },
      { text: "3 tbsp sugar", ingredient: "sugar", quantity: 3 },
      { text: "1 thumb (30 g) fresh ginger: half sliced for the chashu, half grated for the broth", ingredient: "ginger", quantity: 1 },
      { text: "4 green onions: the green tops for the chashu, the rest sliced to serve", ingredient: "green onion", quantity: 4 },
      { text: "4 large eggs", ingredient: "eggs", quantity: 4 },
      { text: "6 1/2 cups (1.6 l) unsalted chicken stock", ingredient: "chicken broth", quantity: 6.5 },
      { text: "1 tbsp toasted sesame oil", ingredient: "sesame oil", quantity: 1 },
      { text: "3 1/2 oz (100 g) ground pork", ingredient: "ground pork", quantity: 100 },
      { text: "3 cloves garlic, grated", ingredient: "garlic", quantity: 3 },
      { text: "5 tbsp (90 g) miso, half white and half red", ingredient: "miso paste", quantity: 5 },
      { text: "4 portions fresh ramen noodles (about 1 lb 2 oz / 500 g)", ingredient: "ramen noodles", quantity: 4 },
      { text: "8 slices narutomaki fish cake (optional)", ingredient: "narutomaki", quantity: 8 },
      { text: "3 1/2 oz (100 g) seasoned bamboo shoots (menma)", ingredient: "bamboo shoots", quantity: 100 },
      { text: "4 small sheets nori", ingredient: "nori", quantity: 4 },
    ],
    steps: [
      "Chashu: roll the pork belly up tightly from a long side and tie it with kitchen string every 2-3 cm. Brown it on all sides in a heavy pot just big enough to hold it, 8-10 minutes. Add the soy sauce, sake, mirin, 2 tbsp of the sugar, 1 cup (250 ml) water, the sliced ginger and the green onion tops. Bring to a simmer, cover with the lid slightly open and cook on very low heat for 2 hours, turning the roll every 30 minutes, until a skewer slides in easily.",
      "Eggs: while the pork cooks, lower the eggs into boiling water and boil for exactly 6 1/2 minutes, then move them to ice water and peel. When the chashu is done, mix 1/2 cup (120 ml) of its cooking liquid with 1/2 cup (120 ml) water and the last 1 tbsp sugar, and marinate the eggs in it in a bag or small container for at least 2 hours, ideally overnight.",
      "Let the chashu cool in its liquid (chilled, it slices much more neatly), take off the string and cut it into 5 mm slices. Just before serving, warm the slices in a hot dry pan or with a kitchen torch until the edges caramelise.",
      "Broth: heat the sesame oil in a pot over medium heat and fry the ground pork, grated garlic and grated ginger for 3-4 minutes, breaking up the meat. Pour in the chicken stock and bring to a simmer. Whisk the miso with a ladle of hot broth in a bowl until smooth and stir it back into the pot. From now on keep the broth hot but never boiling, or the miso loses its aroma. Taste: add a splash of soy sauce if it needs salt.",
      "Cook the noodles in a large pot of unsalted boiling water as the packet says (usually 1-2 minutes), then drain them very well. Warm the bowls with hot water.",
      "Divide the noodles among the bowls, ladle the hot broth over them and top with the chashu slices, a halved egg, narutomaki slices, bamboo shoots and sliced green onion. Tuck a sheet of nori in at the edge and serve straight away, before the noodles soften. Naruto would ask for extra chashu.",
    ],
    tags: ["lunch", "dinner", "soup", "japanese", "movies"],
    bg: {
      title: "Мисо рамен с чашу (любимият рамен на Наруто от „Ичираку“)",
      description:
        "Купата, която Наруто поръчва всеки път, щом седне в „Ичираку“: мисо рамен с резени бавно задушена свинска гърди чашу, мариновано рохко яйце, спирала от рибен кейк нарутомаки, бамбукови издънки, зелен лук и нори. Отнема един следобед, защото месото се задушава два часа, но самият бульон е бърз: пилешки бульон със запържена свинска кайма, чесън, джинджифил и мисо, добавено накрая.",
      steps: [
        "Чашу: навийте свинската гърди на плътно руло по дългата страна и го завържете с кухненски конец през 2-3 см. Запържете рулото от всички страни в тежка тенджера, точно колкото да го побере, 8-10 минути. Добавете соевия сос, сакето, мирина, 2 с.л. от захарта, 250 мл вода, нарязания джинджифил и зелените части на лука. Оставете да заври, покрийте с леко открехнат капак и варете на много слаб огън 2 часа, като обръщате рулото на всеки 30 минути, докато шишът влиза лесно.",
        "Яйца: докато месото се готви, спуснете яйцата във вряща вода и ги варете точно 6 1/2 минути, после ги прехвърлете в ледена вода и ги обелете. Когато чашуто е готово, смесете 120 мл от течността му със 120 мл вода и последната 1 с.л. захар и мариновайте яйцата в тази смес в плик или малка кутия поне 2 часа, най-добре през нощта.",
        "Оставете чашуто да изстине в течността си (охладено се реже много по-чисто), махнете конеца и го нарежете на резени от 5 мм. Точно преди сервиране затоплете резените в горещ сух тиган или с кухненска горелка, докато краищата се карамелизират.",
        "Бульон: загрейте сусамовото олио в тенджера на среден огън и запържете каймата, настъргания чесън и настъргания джинджифил 3-4 минути, като разбивате месото. Налейте пилешкия бульон и оставете да заври леко. Разбъркайте мисото с черпак горещ бульон в купа до гладкост и го върнете в тенджерата. Оттук нататък дръжте бульона горещ, но никога да не ври, иначе мисото губи аромата си. Опитайте и добавете малко соев сос, ако има нужда от сол.",
        "Сварете нудлите в голяма тенджера несолена вряща вода според опаковката (обикновено 1-2 минути) и ги отцедете много добре. Затоплете купите с гореща вода.",
        "Разпределете нудлите в купите, залейте ги с горещия бульон и наредете отгоре резените чашу, разполовено яйце, резенчета нарутомаки, бамбукови издънки и нарязан зелен лук. Пъхнете лист нори отстрани и сервирайте веднага, преди нудлите да омекнат. Наруто би поискал още чашу.",
      ],
      ingredients: [
        "500 г свинска гърди без кости и кожа, на едно парче",
        "120 мл соев сос, за чашуто",
        "120 мл саке",
        "120 мл мирин",
        "3 с.л. захар",
        "1 парче (30 г) пресен джинджифил: половината нарязан за чашуто, половината настърган за бульона",
        "4 стръка зелен лук: зелените връхчета за чашуто, останалото нарязано за сервиране",
        "4 големи яйца",
        "1,6 л несолен пилешки бульон",
        "1 с.л. печено сусамово олио",
        "100 г свинска кайма",
        "3 скилидки чесън, настъргани",
        "5 с.л. (90 г) мисо, половината бяло и половината червено",
        "4 порции пресни нудли за рамен (около 500 г)",
        "8 резенчета рибен кейк нарутомаки (по желание)",
        "100 г подправени бамбукови издънки (менма)",
        "4 малки листа нори",
      ],
    },
  },
  {
    slug: "roasted-turkey-legs",
    title: "Roasted Turkey Legs, Meat on the Bone (Luffy's Favourite from One Piece)",
    description:
      "Luffy's giant meat on the bone is the most famous food in One Piece, and the closest real thing is a big roasted turkey drumstick with the bone sticking out. Dry-brined with salt, brown sugar, smoked paprika and garlic, roasted low and slow under foil until the meat is tender, then blasted hot until the skin is crisp and shiny. Eaten by hand, of course.",
    imageEmoji: "🍖",
    cookTimeMinutes: 150,
    servings: 4,
    caloriesPerServing: 700,
    proteinG: 85,
    carbsG: 4,
    fatG: 38,
    ingredients: [
      { text: "4 turkey drumsticks (about 5 lb / 2.4 kg in total)", ingredient: "turkey drumsticks", quantity: 4 },
      { text: "1 tbsp fine salt", ingredient: "salt", quantity: 1 },
      { text: "1 tbsp brown sugar", ingredient: "brown sugar", quantity: 1 },
      { text: "2 tsp smoked paprika", ingredient: "smoked paprika", quantity: 2 },
      { text: "2 tsp garlic powder", ingredient: "garlic powder", quantity: 2 },
      { text: "1 tsp onion powder", ingredient: "onion powder", quantity: 1 },
      { text: "1 tsp black pepper", ingredient: "black pepper", quantity: 1 },
      { text: "1 tsp dried thyme", ingredient: "thyme", quantity: 1 },
      { text: "3 tbsp (45 g) butter, melted", ingredient: "butter", quantity: 3 },
      { text: "1/2 cup (125 ml) chicken stock", ingredient: "chicken broth", quantity: 0.5 },
    ],
    steps: [
      "Pat the drumsticks dry. Mix the salt, brown sugar, smoked paprika, garlic powder, onion powder, pepper and thyme and rub it all over them, also under the skin where you can. Lay them on a rack over a tray and leave them uncovered in the fridge for at least 4 hours, ideally overnight: the salt seasons the meat deep down and the skin dries, so it crisps later.",
      "Heat the oven to 165°C (330°F). Put the drumsticks in a roasting tin, pour the stock into the tin (not over the legs) and cover tightly with foil. Roast for 75 minutes.",
      "Take off the foil, brush the legs all over with the melted butter, turn the oven up to 220°C (430°F) and roast for 20-25 minutes more, until the skin is deep brown and crisp and the meat near the bone reads 80-85°C (175-185°F). Dark meat is safe from 74°C but only turns really tender above 80°C.",
      "Rest them for 10 minutes. Wrap a napkin around the bone end, pick one up and eat it like Luffy, straight off the bone.",
    ],
    tags: ["dinner", "american", "movies"],
    bg: {
      title: "Печени пуешки бутчета, „месо на кокал“ (любимото на Луфи от „Ван Пийс“)",
      description:
        "Огромното месо на кокал на Луфи е най-прочутата храна във „Ван Пийс“, а най-близкото истинско ястие е голямо печено пуешко бутче с щръкнала кост. Осолено на сухо със сол, кафява захар, пушен червен пипер и чесън, печено дълго на ниска температура под фолио, докато месото омекне, а накрая на силен огън, докато кожата стане хрупкава и лъскава. Яде се с ръце, разбира се.",
      steps: [
        "Подсушете бутчетата. Смесете солта, кафявата захар, пушения червен пипер, чесъна на прах, лука на прах, черния пипер и мащерката и ги натрийте добре отвсякъде, а където може, и под кожата. Наредете ги на решетка над тава и ги оставете непокрити в хладилника поне 4 часа, най-добре през нощта: солта овкусява месото навътре, а кожата изсъхва и после става хрупкава.",
        "Загрейте фурната на 165°C. Сложете бутчетата в тава, налейте бульона в тавата (не върху месото) и покрийте плътно с фолио. Печете 75 минути.",
        "Махнете фолиото, намажете бутчетата отвсякъде с разтопеното масло, увеличете фурната на 220°C и печете още 20-25 минути, докато кожата стане тъмнокафява и хрупкава, а месото до костта покаже 80-85°C. Тъмното месо е безопасно от 74°C, но става наистина крехко над 80°C.",
        "Оставете ги да починат 10 минути. Увийте салфетка около края на костта, хванете едно бутче и го яжте като Луфи, направо от кокала.",
      ],
      ingredients: [
        "4 пуешки бутчета (долни бутчета, общо около 2,4 кг)",
        "1 с.л. ситна сол",
        "1 с.л. кафява захар",
        "2 ч.л. пушен червен пипер",
        "2 ч.л. чесън на прах",
        "1 ч.л. лук на прах",
        "1 ч.л. черен пипер",
        "1 ч.л. сушена мащерка",
        "3 с.л. (45 г) масло, разтопено",
        "125 мл пилешки бульон",
      ],
    },
  },
  {
    slug: "howls-bacon-and-eggs",
    title: "Bacon and Eggs from Howl's Moving Castle",
    description:
      "The breakfast Howl cooks over Calcifer: thick slices of bacon fried until the fat turns crisp, then eggs cracked straight into the hot fat and fried sunny side up, with every yolk unbroken. Served from the pan with crusty bread toasted in the same fat. Simple, loud and sizzling, like the scene.",
    imageEmoji: "🍳",
    cookTimeMinutes: 20,
    servings: 3,
    caloriesPerServing: 645,
    proteinG: 32,
    carbsG: 30,
    fatG: 44,
    ingredients: [
      { text: "6 thick slices smoked bacon (about 10 oz / 300 g)", ingredient: "bacon", quantity: 6 },
      { text: "6 large eggs", ingredient: "eggs", quantity: 6 },
      { text: "3 thick slices crusty country bread", ingredient: "bread", quantity: 3 },
      { text: "Salt and black pepper", ingredient: "salt", quantity: 1 },
      { text: "A piece of hard cheese, to serve (optional)", ingredient: "cheese", quantity: 1 },
    ],
    steps: [
      "Lay the bacon in a large cold cast-iron pan without overlapping and set it over medium-low heat. Fry for 8-10 minutes, turning once or twice, until the fat has melted out and the edges are crisp. Starting cold renders the fat slowly so the bacon crisps instead of burning.",
      "Move the bacon to the sides of the pan (or to a warm plate) and pour off the fat, leaving about 2 tbsp in the pan.",
      "Crack the eggs into the hot fat one by one, gently so the yolks stay whole. Fry over medium-low heat for 3-4 minutes, spooning a little hot fat over the whites, until they are set and the yolks still runny. Season with salt and pepper.",
      "Toast the bread in the pan next to the eggs, or in a second pan with a little of the poured-off fat, until golden. Serve the bacon and eggs straight from the pan with the bread, and a piece of cheese if you like, like the breakfast on Howl's table.",
    ],
    tags: ["breakfast", "quick", "british", "movies"],
    bg: {
      title: "Бекон с яйца (закуската от „Подвижният замък на Хоул“)",
      description:
        "Закуската, която Хоул приготвя над Калцифер: дебели резени бекон, изпържени, докато мазнината стане хрупкава, после яйца, счупени направо в горещата мазнина и изпържени на очи, без нито един спукан жълтък. Сервират се направо от тигана с хрупкав хляб, запечен в същата мазнина. Просто, шумно и цвърчащо, като в сцената.",
      steps: [
        "Наредете бекона в голям студен чугунен тиган, без да се застъпва, и сложете на средно слаб огън. Пържете 8-10 минути, като обърнете веднъж-дваж, докато мазнината се стопи и краищата станат хрупкави. Когато се започне от студен тиган, мазнината се топи бавно и беконът става хрупкав, вместо да загори.",
        "Избутайте бекона встрани в тигана (или в топла чиния) и отлейте мазнината, като оставите около 2 с.л. в тигана.",
        "Чупете яйцата едно по едно в горещата мазнина, внимателно, за да останат жълтъците цели. Пържете на средно слаб огън 3-4 минути, като поливате белтъците с малко гореща мазнина, докато се стегнат, а жълтъците останат течни. Посолете и поръсете с пипер.",
        "Запечете хляба в тигана до яйцата или в друг тиган с малко от отлятата мазнина, докато стане златист. Сервирайте бекона и яйцата направо от тигана с хляба и парче сирене, ако искате, като закуската на масата на Хоул.",
      ],
      ingredients: [
        "6 дебели резена пушен бекон (около 300 г)",
        "6 големи яйца",
        "3 дебели филии хрупкав селски хляб",
        "Сол и черен пипер",
        "Парче твърдо сирене, за сервиране (по желание)",
      ],
    },
  },
  {
    slug: "herring-and-pumpkin-pie",
    title: "Herring and Pumpkin Pie from Kiki's Delivery Service",
    description:
      "The pie the old lady bakes in a wood-fired oven for her granddaughter, the one Kiki flies through the rain to deliver. Under a golden puff pastry lid with a pastry fish on top sits a creamy filling of roasted pumpkin, smoked herring, mushrooms and onion in a nutmeg white sauce. The sweet pumpkin and the salty fish work much better together than it sounds.",
    imageEmoji: "🥧",
    cookTimeMinutes: 105,
    servings: 6,
    caloriesPerServing: 585,
    proteinG: 17,
    carbsG: 43,
    fatG: 38,
    ingredients: [
      { text: "1 1/2 lb (700 g) kabocha or butternut squash, peeled and cut into 2 cm (3/4 in) cubes", ingredient: "pumpkin", quantity: 700 },
      { text: "9 oz (250 g) smoked or salted herring fillets (not sweet-pickled), skinned and cut into pieces", ingredient: "herring", quantity: 250 },
      { text: "1 onion, chopped", ingredient: "onion", quantity: 1 },
      { text: "5 oz (150 g) mushrooms (shimeji or button), sliced", ingredient: "mushrooms", quantity: 150 },
      { text: "4 tbsp (60 g) butter", ingredient: "butter", quantity: 4 },
      { text: "6 tbsp (50 g) plain flour", ingredient: "all-purpose flour", quantity: 6 },
      { text: "2 cups (500 ml) whole milk", ingredient: "milk", quantity: 2 },
      { text: "1/4 tsp grated nutmeg", ingredient: "nutmeg", quantity: 0.25 },
      { text: "1 tsp dried thyme", ingredient: "thyme", quantity: 1 },
      { text: "Black pepper and a little salt", ingredient: "black pepper", quantity: 1 },
      { text: "1 sheet ready-rolled puff pastry (about 11 oz / 320 g), plus the trimmings", ingredient: "puff pastry", quantity: 1 },
      { text: "1 egg yolk beaten with 1 tbsp milk, to glaze", ingredient: "eggs", quantity: 1 },
      { text: "10 pitted black olives", ingredient: "black olives", quantity: 10 },
    ],
    steps: [
      "Heat the oven to 200°C (400°F). Toss the pumpkin cubes with a little oil on a lined tray and roast for 15-20 minutes, until just tender but still holding their shape.",
      "Melt the butter in a wide pan over medium heat and cook the onion and mushrooms for 6-8 minutes, until soft and lightly golden. Stir in the flour and cook for 1 minute, then add the milk a little at a time, stirring well after each addition. Simmer for 3-4 minutes, until you have a thick, smooth sauce. Season with the nutmeg, thyme and pepper; add salt only after tasting, because the herring is salty.",
      "Gently fold the pumpkin and the herring into the sauce and spread it in a baking dish of about 23 x 30 cm (9 x 12 in). Let it cool for 10 minutes, so the pastry does not melt when it goes on.",
      "Lay the pastry over the dish, trim the edges and press them onto the rim. From the trimmings cut out a fish and lay it in the middle; mark the scales with the tip of a spoon and the fins with a knife, and press in an olive for the eye. Cut the rest of the olives in half and set them in a border around the fish, as on the pie in the film. Brush everything with the egg yolk and cut 2-3 small slits for steam.",
      "Bake for 30-35 minutes, until the pastry is puffed and deep golden. Let it rest for 10 minutes before cutting, so the filling sets.",
    ],
    tags: ["dinner", "baking", "swedish", "movies"],
    bg: {
      title: "Пай с херинга и тиква (от „Службата за доставки на Кики“)",
      description:
        "Паят, който старата дама пече в пещта на дърва за внучката си и който Кики лети през дъжда да достави. Под златиста капачка от бутер тесто с тестена рибка отгоре има кремообразна плънка от печена тиква, пушена херинга, гъби и лук в бял сос с индийско орехче. Сладката тиква и солената риба се съчетават много по-добре, отколкото звучи.",
      steps: [
        "Загрейте фурната на 200°C. Овалайте кубчетата тиква с малко олио в тава с хартия и ги печете 15-20 минути, докато омекнат, но да запазят формата си.",
        "Разтопете маслото в широк тиган на среден огън и задушете лука и гъбите 6-8 минути, докато омекнат и леко порозовеят. Добавете брашното и бъркайте 1 минута, после наливайте млякото на малко, като разбърквате добре след всяко наливане. Варете 3-4 минути, докато получите гъст, гладък сос. Овкусете с индийското орехче, мащерката и пипера; солта сложете чак след като опитате, защото херингата е солена.",
        "Внимателно вмесете тиквата и херингата в соса и разстелете сместа в тава около 23 x 30 см. Оставете да поизстине 10 минути, за да не се разтопи тестото, като го сложите отгоре.",
        "Покрийте тавата с тестото, подрежете краищата и ги притиснете към ръба. От изрезките изрежете рибка и я сложете в средата; отбележете люспите с върха на лъжица, а перките с нож, и притиснете маслина за око. Разрежете останалите маслини наполовина и ги наредете като рамка около рибката, както на пая във филма. Намажете всичко с жълтъка и направете 2-3 малки прореза за парата.",
        "Печете 30-35 минути, докато тестото бухне и стане тъмнозлатисто. Оставете пая да почине 10 минути преди рязане, за да се стегне плънката.",
      ],
      ingredients: [
        "700 г тиква (кабоча или мускатна), обелена и нарязана на кубчета от 2 см",
        "250 г пушено или осолено филе херинга (не сладко маринована), без кожа, нарязано на парчета",
        "1 глава лук, нарязана",
        "150 г гъби (шимеджи или печурки), нарязани",
        "60 г масло",
        "50 г бяло брашно",
        "500 мл пълномаслено прясно мляко",
        "1/4 ч.л. настъргано индийско орехче",
        "1 ч.л. сушена мащерка",
        "Черен пипер и малко сол",
        "1 лист готово бутер тесто (около 320 г), плюс изрезките",
        "1 жълтък, разбит с 1 с.л. мляко, за намазване",
        "10 черни маслини без костилки",
      ],
    },
  },
  {
    slug: "laputa-toast",
    title: "Fried Egg on Toast from Castle in the Sky (Laputa Bread)",
    description:
      "The breakfast Pazu shares with Sheeta on the morning after she floats down from the sky: a fried egg slid onto a thick slice of toast. In Japan it is simply called Laputa bread. The trick is to eat it like in the film: slurp the soft egg off first, then the buttery toast.",
    imageEmoji: "🍞",
    cookTimeMinutes: 10,
    servings: 2,
    caloriesPerServing: 330,
    proteinG: 11,
    carbsG: 35,
    fatG: 16,
    ingredients: [
      { text: "2 thick slices (about 3 cm / 1 in) white bread or milk bread", ingredient: "white bread", quantity: 2 },
      { text: "1 tbsp (15 g) soft butter", ingredient: "butter", quantity: 1 },
      { text: "2 large eggs", ingredient: "eggs", quantity: 2 },
      { text: "1 tsp oil", ingredient: "vegetable oil", quantity: 1 },
      { text: "Salt and black pepper", ingredient: "salt", quantity: 1 },
    ],
    steps: [
      "Toast the bread in a toaster or a dry pan until golden on both sides and spread it with the butter while it is hot.",
      "Heat the oil in a non-stick or well-seasoned pan over medium-low heat and crack in the eggs. Fry them for 3 minutes, until the whites are set and the yolks still runny; cover the pan for the last 30 seconds if the tops of the whites are still clear.",
      "Slide one egg onto each slice of toast, season with salt and pepper and eat at once, by hand, the way Pazu and Sheeta do.",
    ],
    tags: ["breakfast", "quick", "vegetarian", "japanese", "movies"],
    bg: {
      title: "Филия с пържено яйце (хлябът от „Лапута: Замъкът в небето“)",
      description:
        "Закуската, която Пазу споделя с Шийта сутринта, след като тя се спуска от небето: пържено яйце, плъзнато върху дебела препечена филия. В Япония я наричат просто „хлябът от Лапута“. Номерът е да се яде като във филма: първо се изсърбва мекото яйце, после маслената филия.",
      steps: [
        "Препечете хляба в тостер или сух тиган, докато стане златист от двете страни, и го намажете с маслото, докато е горещ.",
        "Загрейте олиото в незалепващ или добре каляван тиган на средно слаб огън и счупете яйцата. Пържете ги 3 минути, докато белтъците се стегнат, а жълтъците останат течни; ако белтъкът отгоре е още прозрачен, покрийте тигана за последните 30 секунди.",
        "Плъзнете по едно яйце върху всяка филия, посолете, поръсете с пипер и яжте веднага, с ръце, както Пазу и Шийта.",
      ],
      ingredients: [
        "2 дебели филии (около 3 см) бял или млечен хляб",
        "1 с.л. (15 г) меко масло",
        "2 големи яйца",
        "1 ч.л. олио",
        "Сол и черен пипер",
      ],
    },
  },
  {
    slug: "satsuki-bento",
    title: "Satsuki's Bento from My Neighbor Totoro",
    description:
      "The lunch boxes Satsuki packs in a hurry for herself, little Mei and their dad: white rice with a red umeboshi in the middle, green peas on one side, fluffy pink sakura denbu on the other and small grilled fish laid across the top. Everything can be made at home, including the sweet pink cod flakes, which take ten minutes in a dry pan.",
    imageEmoji: "🍱",
    cookTimeMinutes: 60,
    servings: 3,
    caloriesPerServing: 505,
    proteinG: 24,
    carbsG: 86,
    fatG: 7,
    ingredients: [
      { text: "1 1/2 cups (300 g) Japanese short-grain rice", ingredient: "sushi rice", quantity: 1.5 },
      { text: "3 umeboshi (Japanese pickled plums)", ingredient: "umeboshi", quantity: 3 },
      { text: "1/2 cup (60 g) frozen green peas", ingredient: "green peas", quantity: 0.5 },
      { text: "3 1/2 oz (100 g) skinless cod fillet, for the sakura denbu", ingredient: "cod", quantity: 100 },
      { text: "1 tbsp sugar", ingredient: "sugar", quantity: 1 },
      { text: "1 tbsp sake or water", ingredient: "sake", quantity: 1 },
      { text: "1 tsp beetroot juice or a tiny drop of red food colouring", ingredient: "beet", quantity: 1 },
      { text: "6 small whole fish such as shishamo (capelin) or fresh sardines", ingredient: "sardines", quantity: 6 },
      { text: "Salt", ingredient: "salt", quantity: 1 },
    ],
    steps: [
      "Rice: rinse the rice in several changes of cold water until the water runs almost clear, drain and leave it to soak in 1 3/4 cups (420 ml) fresh water for 30 minutes. Bring to a boil, cover, turn the heat to the lowest setting and cook for 13 minutes, then leave it covered off the heat for 10 minutes more. Fluff it up and season with a pinch of salt.",
      "Sakura denbu: simmer the cod in salted water for 5 minutes, drain, remove any bones and flake it very finely with a fork (or rub it in a clean tea towel). Put it in a dry non-stick pan with the sugar, sake, a pinch of salt and the beetroot juice and stir over low heat with a few chopsticks for 5-8 minutes, until the flakes are dry, fluffy and pale pink.",
      "Boil the peas in salted water for 2 minutes and drain. Season the fish with salt and grill or pan-fry them for 3-4 minutes a side, until golden.",
      "Pack each box like Satsuki: fill it with rice, press an umeboshi into the middle, spoon the peas along one side and the pink denbu along the other, and lay the fish across the top. Let the bento cool before closing the lid, so it does not steam and go soggy.",
    ],
    tags: ["lunch", "japanese", "movies"],
    bg: {
      title: "Бентото на Сацуки (от „Моят съсед Тоторо“)",
      description:
        "Кутиите за обяд, които Сацуки приготвя набързо за себе си, малката Мей и баща им: бял ориз с червена сушена слива умебоши в средата, зелен грах от едната страна, пухкаво розово сакура денбу от другата и малки печени рибки, наредени отгоре. Всичко може да се направи вкъщи, дори сладките розови люспи от треска, които стават за десет минути в сух тиган.",
      steps: [
        "Ориз: измийте ориза в няколко води, докато водата стане почти бистра, отцедете го и го накиснете в 420 мл прясна вода за 30 минути. Оставете да заври, покрийте, намалете на най-слабия огън и варете 13 минути, после го оставете покрит извън котлона още 10 минути. Разрохкайте го и го посолете с щипка сол.",
        "Сакура денбу: сварете треската в подсолена вода 5 минути, отцедете я, махнете костите и я разронете много ситно с вилица (или я изтъркайте в чиста кърпа). Сложете я в сух незалепващ тиган със захарта, сакето, щипка сол и сока от цвекло и бъркайте на слаб огън с няколко клечки 5-8 минути, докато люспите станат сухи, пухкави и бледорозови.",
        "Сварете граха в подсолена вода 2 минути и го отцедете. Посолете рибките и ги изпечете на скара или в тиган по 3-4 минути от страна, докато станат златисти.",
        "Подредете всяка кутия като Сацуки: напълнете я с ориз, натиснете една умебоши в средата, наредете граха по едната страна, а розовото денбу по другата, и сложете рибките напряко отгоре. Оставете бентото да изстине, преди да затворите капака, за да не се запари и размекне.",
      ],
      ingredients: [
        "300 г японски ориз с къси зърна",
        "3 умебоши (японски мариновани сливи)",
        "60 г замразен зелен грах",
        "100 г филе от треска без кожа, за сакура денбу",
        "1 с.л. захар",
        "1 с.л. саке или вода",
        "1 ч.л. сок от цвекло или капка червен хранителен оцветител",
        "6 малки цели рибки, например шишамо (мойва) или пресни сардини",
        "Сол",
      ],
    },
  },
  {
    slug: "jigo-miso-rice-porridge",
    title: "Miso Rice Porridge (Jigo's Pot from Princess Mononoke)",
    description:
      "The rice that the wandering monk Jigo cooks over a campfire and shares with Ashitaka, seasoned with miso and eaten from wooden bowls. Here it is a Japanese okayu: rice simmered slowly in plenty of water until creamy, with mushrooms and a handful of greens, and miso stirred in at the very end so it keeps its aroma. Plain, warming food for the road.",
    imageEmoji: "🍚",
    cookTimeMinutes: 50,
    servings: 3,
    caloriesPerServing: 235,
    proteinG: 7,
    carbsG: 46,
    fatG: 2,
    ingredients: [
      { text: "3/4 cup (150 g) Japanese short-grain rice", ingredient: "sushi rice", quantity: 0.75 },
      { text: "5 cups (1.2 l) water or dashi", ingredient: "water", quantity: 5 },
      { text: "5 oz (150 g) mushrooms (shiitake, shimeji or oyster), sliced", ingredient: "shiitake mushrooms", quantity: 150 },
      { text: "3 tbsp (55 g) miso", ingredient: "miso paste", quantity: 3 },
      { text: "2 handfuls (60 g) wild greens, spinach or chard, roughly chopped", ingredient: "spinach", quantity: 60 },
      { text: "2 green onions, sliced", ingredient: "green onion", quantity: 2 },
      { text: "Soy sauce, to taste (optional)", ingredient: "soy sauce", quantity: 1 },
    ],
    steps: [
      "Rinse the rice in cold water until the water runs almost clear and put it in a heavy pot with the water or dashi. Bring to a boil, then turn the heat to the lowest setting, set the lid slightly ajar and simmer for 35-40 minutes, stirring now and then and scraping the bottom, until the grains have burst and the porridge is thick and creamy.",
      "Add the mushrooms for the last 10 minutes.",
      "Take the pot off the heat. Stir the miso with a ladle of the porridge in a bowl until smooth, then stir it back into the pot. Do not let it boil again, or the miso loses its aroma.",
      "Stir in the greens and let them wilt for a minute in the heat of the pot. Taste and add a little soy sauce if it needs more salt. Serve in wooden bowls with the green onion on top, the way Jigo does by the fire.",
    ],
    tags: ["breakfast", "lunch", "vegetarian", "vegan", "japanese", "movies"],
    bg: {
      title: "Оризова каша с мисо (котлето на Джиго от „Принцеса Мононоке“)",
      description:
        "Оризът, който скитащият монах Джиго готви на огъня и споделя с Ашитака, овкусен с мисо и изяден от дървени купички. Тук е японска окаю: ориз, варен бавно в много вода, докато стане кремообразен, с гъби и шепа зеленина, а мисото се добавя чак накрая, за да запази аромата си. Проста, стопляща храна за път.",
      steps: [
        "Измийте ориза в студена вода, докато водата стане почти бистра, и го сложете в тежка тенджера с водата или дашито. Оставете да заври, после намалете на най-слабия огън, открехнете капака и варете 35-40 минути, като бъркате от време на време и остъргвате дъното, докато зърната се разпукат и кашата стане гъста и кремообразна.",
        "Добавете гъбите за последните 10 минути.",
        "Свалете тенджерата от огъня. Разбъркайте мисото с черпак от кашата в купа до гладкост и го върнете в тенджерата. Не оставяйте кашата да заври отново, иначе мисото губи аромата си.",
        "Вмесете зеленината и я оставете да омекне минута от топлината на тенджерата. Опитайте и добавете малко соев сос, ако има нужда от сол. Сервирайте в дървени купички със зеления лук отгоре, както Джиго край огъня.",
      ],
      ingredients: [
        "150 г японски ориз с къси зърна",
        "1,2 л вода или даши",
        "150 г гъби (шийтаке, шимеджи или кладница), нарязани",
        "3 с.л. (55 г) мисо",
        "2 шепи (60 г) диви зеленчуци, спанак или манголд, едро нарязани",
        "2 стръка зелен лук, нарязани",
        "Соев сос на вкус (по желание)",
      ],
    },
  },
  {
    slug: "bell-peppers-and-beef",
    title: "Bell Peppers and Beef (Chinjao Rosu from Cowboy Bebop)",
    description:
      "Jet's signature dish on the Bebop, the one Spike keeps complaining has no beef in it, because the crew is always broke. This is the version for a good week: thin strips of marinated beef stir-fried with green peppers, bamboo shoots and ginger in a glossy oyster-soy sauce, ready in 25 minutes. For Jet's version, leave out the beef.",
    imageEmoji: "🫑",
    cookTimeMinutes: 25,
    servings: 3,
    caloriesPerServing: 360,
    proteinG: 26,
    carbsG: 14,
    fatG: 22,
    ingredients: [
      { text: "10 oz (300 g) beef steak (flank or sirloin)", ingredient: "flank steak", quantity: 300 },
      { text: "2 tbsp soy sauce (1 for the beef, 1 for the sauce)", ingredient: "soy sauce", quantity: 2 },
      { text: "2 tbsp sake or Shaoxing wine (1 for the beef, 1 for the sauce)", ingredient: "sake", quantity: 2 },
      { text: "1 tbsp cornstarch for the beef, plus 1 tsp for the sauce", ingredient: "cornstarch", quantity: 1 },
      { text: "1 tsp toasted sesame oil", ingredient: "sesame oil", quantity: 1 },
      { text: "3 green bell peppers, cut into thin strips", ingredient: "green bell pepper", quantity: 3 },
      { text: "4 oz (120 g) bamboo shoots, cut into strips", ingredient: "bamboo shoots", quantity: 120 },
      { text: "1 thumb (15 g) fresh ginger, cut into thin matchsticks", ingredient: "ginger", quantity: 1 },
      { text: "1 clove garlic, chopped", ingredient: "garlic", quantity: 1 },
      { text: "1 1/2 tbsp oyster sauce", ingredient: "oyster sauce", quantity: 1.5 },
      { text: "1 tsp sugar", ingredient: "sugar", quantity: 1 },
      { text: "2 tbsp neutral oil", ingredient: "vegetable oil", quantity: 2 },
    ],
    steps: [
      "Slice the beef against the grain into thin strips about 5 mm wide (it cuts more easily if it spends 20 minutes in the freezer first). Mix it with 1 tbsp soy sauce, 1 tbsp sake, 1 tbsp cornstarch and the sesame oil and leave it for 10 minutes.",
      "Stir together the sauce: the oyster sauce, the rest of the soy sauce and sake, the sugar, 1 tsp cornstarch and 2 tbsp water.",
      "Heat a wok or large frying pan over high heat until it smokes, add 1 tbsp oil and stir-fry the beef for 1-2 minutes, spread out, until just browned. Tip it onto a plate.",
      "Add the rest of the oil, then the ginger and garlic for 20 seconds, then the peppers and bamboo shoots. Stir-fry for 2 minutes; the peppers should stay bright green and crisp.",
      "Put the beef back, stir the sauce and pour it in, and toss for 30-60 seconds until everything is glossy. Serve at once with steamed rice.",
    ],
    tags: ["dinner", "quick", "japanese", "chinese", "movies"],
    bg: {
      title: "Чушки с говеждо (чинджао росу от „Каубой Бибоп“)",
      description:
        "Коронното ястие на Джет на борда на „Бибоп“, за което Спайк все се оплаква, че няма говеждо, защото екипажът вечно е без пари. Това е версията за добра седмица: тънки ивици маринован говежди стек, запържени бързо със зелени чушки, бамбукови издънки и джинджифил в лъскав сос от стриди и соя, готови за 25 минути. За версията на Джет пропуснете говеждото.",
      steps: [
        "Нарежете месото напряко на влакната на тънки ивици, широки около 5 мм (реже се по-лесно, ако престои 20 минути във фризера). Смесете го с 1 с.л. соев сос, 1 с.л. саке, 1 с.л. нишесте и сусамовото олио и го оставете 10 минути.",
        "Разбъркайте соса: соса от стриди, останалия соев сос и саке, захарта, 1 ч.л. нишесте и 2 с.л. вода.",
        "Загрейте уок или голям тиган на силен огън, докато запуши, добавете 1 с.л. олио и запържете месото 1-2 минути, разстлано, само докато покафенее. Изсипете го в чиния.",
        "Добавете останалото олио, после джинджифила и чесъна за 20 секунди, след тях чушките и бамбуковите издънки. Пържете 2 минути, като бъркате; чушките трябва да останат яркозелени и хрупкави.",
        "Върнете месото, разбъркайте соса и го налейте, и разбърквайте 30-60 секунди, докато всичко стане лъскаво. Сервирайте веднага с варен ориз.",
      ],
      ingredients: [
        "300 г говежди стек (фланк или филе от бут)",
        "2 с.л. соев сос (1 за месото, 1 за соса)",
        "2 с.л. саке или китайско вино шаосин (1 за месото, 1 за соса)",
        "1 с.л. царевично нишесте за месото плюс 1 ч.л. за соса",
        "1 ч.л. печено сусамово олио",
        "3 зелени чушки, нарязани на тънки ивици",
        "120 г бамбукови издънки, нарязани на ивици",
        "1 парче (15 г) пресен джинджифил, нарязан на тънки клечки",
        "1 скилидка чесън, нарязана",
        "1 1/2 с.л. сос от стриди",
        "1 ч.л. захар",
        "2 с.л. олио",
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
