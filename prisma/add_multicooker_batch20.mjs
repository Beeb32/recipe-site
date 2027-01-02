import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 20 (7 recipes): the film-inspired recipes of batch 47 that gain from
// the multicooker. Air fry replaces deep frying for the donuts and beignets (softer, more bread-like: said in the tips)
// and the griddle for the arepas and burger patties; the meatballs are seared and then pressure-cooked with the tomatoes
// on top and not stirred (pasta cooked apart); the marmalade peel softens under pressure in 20 min instead of 2 h and
// the set is boiled with the lid open; the boar (smaller, in chunks) is seared, pressure-cooked and glazed in the air
// fryer. Times are conventional estimates (the owner's guide has no cooking chart). Not covered on purpose: confit
// byaldi (slow oven bake), the noodle soup and the pesto pasta (quick stovetop dishes).
const variants = [
  {
    slug: "spongebob-style-burger",
    minutes: 25,
    programs: ["airfry"],
    steps: [
      "Shape and season the patties as in the main recipe (150 g each, 1.5 cm thick, with a dimple in the middle).",
      "Put the Cook & Crisp Basket in the pot, slide to AIR FRY/HOB and preheat on AIR FRY at 200°C for 5 minutes.",
      "Lay the patties in the basket without touching (in 2 batches if needed) and AIR FRY at 200°C for 10-12 minutes, turning them halfway, until cooked through (71°C inside).",
      "Toast the buns cut-side up in the basket at 200°C for 1-2 minutes, then build the burgers in the order from the show.",
    ],
    tip: "The air fryer gives a little less crust than a very hot cast-iron pan, but no splatter. Keep the patties cold until the last moment so they stay juicy.",
    bg: {
      steps: [
        "Оформете и подправете кюфтетата както в основната рецепта (по 150 г, дебели 1,5 см, с вдлъбнатина в средата).",
        "Сложете кошницата Cook & Crisp в тенджерата, плъзгач на „AIR FRY/HOB“ и загрейте на „AIR FRY“ на 200°C за 5 минути.",
        "Наредете кюфтетата в кошницата, без да се допират (на 2 пъти, ако е нужно), и печете на „AIR FRY“ на 200°C 10-12 минути, като ги обърнете по средата, докато се изпекат напълно (71°C в средата).",
        "Запечете хлебчетата с разрязаната страна нагоре в кошницата на 200°C за 1-2 минути, после сглобете бургерите в реда от анимацията.",
      ],
      tip: "Еър фрайърът дава малко по-слаба коричка от много горещ чугунен тиган, но без пръски. Дръжте кюфтетата в хладилника до последния момент, за да останат сочни.",
    },
  },
  {
    slug: "pink-frosted-sprinkle-donuts",
    minutes: 150,
    programs: ["airfry"],
    steps: [
      "Make, rise, cut and proof the donuts as in steps 1-3 of the main recipe. Melt 4 tbsp (60 g) of extra butter.",
      "Put the Cook & Crisp Basket in the pot, line it with a round of baking paper with a few holes cut in it, slide to AIR FRY/HOB and preheat on AIR FRY at 180°C for 5 minutes.",
      "Brush the donuts all over with melted butter and AIR FRY 3-4 at a time, not touching, at 180°C for 5-6 minutes, until golden. Brush them again with butter as they come out.",
      "Let them cool for 15 minutes, then glaze and add the sprinkles as in the main recipe.",
    ],
    tip: "Air-fried donuts come out softer and more bread-like than fried ones, closer to a brioche bun, but with far less fat. The butter brushed on before and after is what gives them that fried-donut taste.",
    bg: {
      steps: [
        "Замесете, втасайте, изрежете и оставете поничките да набъбнат както в стъпки 1-3 на основната рецепта. Разтопете още 60 г масло.",
        "Сложете кошницата Cook & Crisp в тенджерата, застелете я с кръг хартия за печене с няколко изрязани дупки, плъзгач на „AIR FRY/HOB“ и загрейте на „AIR FRY“ на 180°C за 5 минути.",
        "Намажете поничките отвсякъде с разтопеното масло и ги печете на „AIR FRY“ по 3-4, без да се допират, на 180°C 5-6 минути, докато станат златисти. Намажете ги отново с масло, щом ги извадите.",
        "Оставете ги да изстинат 15 минути, после ги глазирайте и поръсете както в основната рецепта.",
      ],
      tip: "Поничките от еър фрайъра стават по-меки и по-хлебни от пържените, по-близо до бриош, но с много по-малко мазнина. Маслото преди и след печенето им дава вкуса на пържена поничка.",
    },
  },
  {
    slug: "spaghetti-and-meatballs",
    minutes: 45,
    programs: ["sear", "pressure"],
    steps: [
      "Make and roll the meatballs as in step 1 of the main recipe.",
      "Select SEAR/SAUTÉ at Hi 5, heat 2 tbsp of the olive oil and brown the meatballs in 2 batches on all sides, 5-6 minutes per batch. Set them aside.",
      "Turn down to 3, add the rest of the oil and the onion and cook for 5 minutes, then the remaining garlic and the oregano for 1 minute. Pour in 1/2 cup (125 ml) of water and scrape the bottom clean so nothing can catch.",
      "Put the meatballs back, pour the crushed tomatoes on top and do not stir. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 8 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Stir gently and add the basil; if the sauce is thin, simmer it on SEAR/SAUTÉ at 3 for 5 minutes with the lid open. Meanwhile cook the spaghetti in a pot on the stove, and serve as in the main recipe.",
    ],
    tip: "The tomatoes go on top and are not stirred in before pressure: thick sauce on the bottom of the pot is what sets off the burn warning. The spaghetti is cooked apart so it stays al dente.",
    bg: {
      steps: [
        "Пригответе и оформете кюфтетата както в стъпка 1 на основната рецепта.",
        "Изберете „SEAR/SAUTÉ“ на Hi 5, загрейте 2 с.л. от зехтина и запържете кюфтетата на 2 пъти от всички страни, по 5-6 минути на път. Оставете ги настрана.",
        "Намалете на 3, добавете останалия зехтин и лука и задушете 5 минути, после останалия чесън и ригана за 1 минута. Налейте 125 мл вода и остържете дъното чисто, за да не залепне нищо.",
        "Върнете кюфтетата, изсипете намачканите домати отгоре и не разбърквайте. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 8 минути. Оставете налягането да спада естествено 5 минути, после завъртете клапана на „VENT“.",
        "Разбъркайте внимателно и добавете босилека; ако сосът е рядък, поварете го на „SEAR/SAUTÉ“ на 3 още 5 минути с отворен капак. Междувременно сварете спагетите в тенджера на котлона и сервирайте както в основната рецепта.",
      ],
      tip: "Доматите се слагат отгоре и не се разбъркват преди налягането: гъстият сос на дъното е това, което задейства предупреждението за загаряне. Спагетите се варят отделно, за да останат ал денте.",
    },
  },
  {
    slug: "new-orleans-beignets",
    minutes: 110,
    programs: ["airfry"],
    steps: [
      "Make, rise and cut the dough as in steps 1-3 of the main recipe. Melt 3 tbsp (45 g) of extra butter.",
      "Put the Cook & Crisp Basket in the pot, line it with a round of baking paper with a few holes cut in it, slide to AIR FRY/HOB and preheat on AIR FRY at 180°C for 5 minutes.",
      "Brush the squares with melted butter and AIR FRY 6 at a time, spaced apart, at 180°C for 5-6 minutes, turning them halfway, until puffed and golden.",
      "Dust generously with powdered sugar while hot, and drizzle with honey if you like.",
    ],
    tip: "They puff up less than fried beignets and are more like soft little buns, but they are still lovely under a snowfall of sugar.",
    bg: {
      steps: [
        "Замесете, втасайте и нарежете тестото както в стъпки 1-3 на основната рецепта. Разтопете още 45 г масло.",
        "Сложете кошницата Cook & Crisp в тенджерата, застелете я с кръг хартия за печене с няколко изрязани дупки, плъзгач на „AIR FRY/HOB“ и загрейте на „AIR FRY“ на 180°C за 5 минути.",
        "Намажете квадратчетата с разтопено масло и ги печете на „AIR FRY“ по 6, на разстояние едно от друго, на 180°C 5-6 минути, като ги обърнете по средата, докато се издуят и станат златисти.",
        "Поръсете ги обилно с пудра захар, докато са горещи, и ако искате, ги полейте с мед.",
      ],
      tip: "Издуват се по-малко от пържените и приличат повече на малки меки хлебчета, но пак са чудесни под сняг от пудра захар.",
    },
  },
  {
    slug: "arepas-con-queso",
    minutes: 30,
    programs: ["airfry"],
    steps: [
      "Make and shape the arepas as in steps 1-2 of the main recipe and brush both sides with melted butter.",
      "Put the Cook & Crisp Basket in the pot, slide to AIR FRY/HOB and preheat on AIR FRY at 200°C for 5 minutes.",
      "AIR FRY 4 arepas at a time at 200°C for 12-14 minutes, turning them halfway, until golden and crisp.",
      "Split them, fill with the remaining cheese and AIR FRY for 1-2 minutes more to melt it.",
    ],
    tip: "The air fryer gives an even crust with much less butter. The arepas are ready when they sound hollow when you tap them.",
    bg: {
      steps: [
        "Пригответе и оформете арепите както в стъпки 1-2 на основната рецепта и ги намажете от двете страни с разтопено масло.",
        "Сложете кошницата Cook & Crisp в тенджерата, плъзгач на „AIR FRY/HOB“ и загрейте на „AIR FRY“ на 200°C за 5 минути.",
        "Печете на „AIR FRY“ по 4 арепи на 200°C 12-14 минути, като ги обърнете по средата, докато станат златисти и хрупкави.",
        "Разрежете ги, напълнете ги с останалото сирене и ги печете на „AIR FRY“ още 1-2 минути, за да се разтопи.",
      ],
      tip: "Еър фрайърът дава равномерна коричка с много по-малко масло. Арепите са готови, когато звучат кухо при почукване.",
    },
  },
  {
    slug: "seville-orange-marmalade",
    minutes: 120,
    programs: ["pressure", "sear"],
    steps: [
      "Put the whole oranges and the lemon in the pot with 2 1/2 cups (600 ml) of water. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 20 minutes. Let the pressure release naturally (about 15 minutes), then turn the valve to VENT.",
      "Lift the fruit out and let it cool. Scoop out the pulp and pips, boil them for 6 minutes in a small pan on the stove with 1 cup (250 ml) of the cooking liquid and press them through a sieve back into the Ninja pot. Slice the peel and add it.",
      "Add water to make about 1 litre (4 cups) of liquid with the peel. Select SEAR/SAUTÉ at 3, add the sugar and stir until it has dissolved.",
      "Turn up to Hi 5 and boil hard with the lid open for 15-25 minutes, stirring only now and then, until it reaches 104-105°C or passes the cold-saucer wrinkle test. Rest and jar it as in the main recipe.",
    ],
    tip: "Pressure softens the peel in 20 minutes instead of 2 hours. Boiling sugar foams up a lot: the pot must be no more than half full when the sugar goes in, and never leave it unattended.",
    bg: {
      steps: [
        "Сложете целите портокали и лимона в тенджерата с 600 мл вода. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 20 минути. Оставете налягането да спадне естествено (около 15 минути), после завъртете клапана на „VENT“.",
        "Извадете плодовете и ги оставете да изстинат. Изгребете вътрешността и семките, сварете ги 6 минути в малка тенджерка на котлона с 250 мл от течността и ги прецедете през сито обратно в тенджерата на Ninja, като притискате. Нарежете кората и я добавете.",
        "Долейте вода, така че заедно с кората да има около 1 л течност. Изберете „SEAR/SAUTÉ“ на 3, добавете захарта и бъркайте, докато се разтопи.",
        "Усилете на Hi 5 и варете на силно кипене с отворен капак 15-25 минути, като бъркате само от време на време, докато достигне 104-105°C или се набръчка при пробата със студена чинийка. Оставете да почине и разлейте в буркани както в основната рецепта.",
      ],
      tip: "Налягането омекотява кората за 20 минути вместо за 2 часа. Врящата захар силно се пени: тенджерата трябва да е пълна най-много до половината, когато сложите захарта, и никога не я оставяйте без надзор.",
    },
  },
  {
    slug: "roast-wild-boar",
    minutes: 150,
    programs: ["sear", "pressure", "airfry"],
    steps: [
      "Marinate the meat as in steps 1-2 of the main recipe, but use 1-1.2 kg (2 1/2 lb), cut into 3-4 large chunks so it fits in the pot, and half of the marinade.",
      "Pat the meat dry and season it. Select SEAR/SAUTÉ at Hi 5, heat the lard and brown the chunks well on all sides in 2 batches. Set aside.",
      "Add the marinade vegetables and 1 1/2 cups (375 ml) of the strained marinade, scrape the bottom clean and put the meat back on top.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 60 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT. The meat should be tender and at least 71°C inside.",
      "Lift the meat onto a plate and pour the juices into a bowl. Put the Cook & Crisp Basket in the pot, add the meat, brush it with some of the juices, slide to AIR FRY/HOB and AIR FRY at 200°C for 8-10 minutes to glaze.",
      "Take out the basket and the meat, pour the juices back into the pot, skim off the fat, stir in the jelly or honey and reduce on SEAR/SAUTÉ at Hi 5 for 5-8 minutes into a light sauce.",
    ],
    tip: "Pressure turns the lean boar tender in an hour instead of three, and the air fryer gives back the roasted crust.",
    bg: {
      steps: [
        "Мариновайте месото както в стъпки 1-2 на основната рецепта, но с 1-1,2 кг месо, нарязано на 3-4 големи парчета, за да се събере в тенджерата, и с половината марината.",
        "Подсушете месото и го подправете. Изберете „SEAR/SAUTÉ“ на Hi 5, загрейте маста и запържете парчетата добре от всички страни на 2 пъти. Оставете ги настрана.",
        "Добавете зеленчуците от марината и 375 мл от прецедената марината, остържете дъното чисто и върнете месото отгоре.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 60 минути. Оставете налягането да спада естествено 15 минути, после завъртете клапана на „VENT“. Месото трябва да е крехко и поне 71°C в средата.",
        "Извадете месото в чиния, а соса излейте в купа. Сложете кошницата Cook & Crisp в тенджерата, наредете месото, намажете го с малко от соса, плъзгач на „AIR FRY/HOB“ и печете на „AIR FRY“ на 200°C 8-10 минути, за да хване глазура.",
        "Извадете кошницата и месото, върнете соса в тенджерата, оберете мазнината, добавете желето или меда и сгъстете на „SEAR/SAUTÉ“ на Hi 5 за 5-8 минути до лек сос.",
      ],
      tip: "Налягането прави постното месо от глиган крехко за час вместо за три, а еър фрайърът му връща печената коричка.",
    },
  },
];

saveVariants(variants);
