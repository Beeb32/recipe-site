import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 3 (11 recipes). Same rules as the earlier batches: at least 250 ml
// liquid, never past PRESSURE MAX, no pasta/rice layers under pressure, thick tomato or coconut layers never stirred into
// the base before pressurising, times are conventional Hi-pressure estimates (the owner's guide has no cooking chart).
const variants = [
  {
    slug: "chicken-adobo",
    minutes: 40,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4), heat the oil and cook the onion and garlic for 3 minutes. Add the chicken, skin side down, and sear for 3 minutes per side, in two batches if needed.",
      "Pour in the vinegar, soy sauce, 1/2 cup (120 ml) of water, the bay leaves, peppercorns and brown sugar. Let it boil for 5 minutes without stirring to mellow the vinegar. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 8 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Lift out the chicken. Select SEAR/SAUTÉ (level 4) and simmer the sauce uncovered for 8-10 minutes until it thickens to a glaze.",
      "Return the chicken, spoon the sauce over it, and serve over rice.",
    ],
    tip: "Only 1/2 cup of water is needed (half the original), since nothing evaporates under pressure. Reduce the sauce at the end for the sticky adobo glaze.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте олиото и задушете лука и чесъна 3 минути. Добавете пилето, с кожата надолу, и запечете по 3 минути от всяка страна, на 2 порции при нужда.",
        "Налейте оцета, соевия сос, 1/2 чаша (120 мл) вода, дафиновите листа, зърната черен пипер и кафявата захар. Оставете да къкри 5 минути, без да разбърквате, за да омекне оцетът. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 8 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Извадете пилето. Изберете „SEAR/SAUTÉ“ (ниво 4) и варете соса без капак 8-10 минути, докато се сгъсти до глазура.",
        "Върнете пилето, полейте със соса и сервирайте върху ориз.",
      ],
      tip: "Нужна е само 1/2 чаша вода (половината от оригинала), защото под налягане нищо не се изпарява. Свийте соса накрая за лепкавата глазура на адобото.",
    },
  },
  {
    slug: "beef-rendang",
    minutes: 150,
    programs: ["sear", "pressure"],
    steps: [
      "Blend the shallots, garlic, chilies, lemongrass, galangal, ginger and turmeric into a smooth paste (rempah).",
      "With the lid open, select SEAR/SAUTÉ (level 3) and fry the paste for 10 minutes, stirring, until it darkens and smells rich. Add the beef and stir to coat.",
      "Add one can of coconut milk, the lime leaves, cinnamon, star anise and tamarind. Scrape the bottom well and press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 35 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Add the second can of coconut milk. Select SEAR/SAUTÉ (level 4) and simmer uncovered for 30-40 minutes, stirring more often toward the end, until the liquid has reduced, the oil has separated and the sauce clings to the meat.",
      "Stir in the toasted coconut if using, season with salt and sugar and serve with steamed rice.",
    ],
    tip: "Pressure only tenderises the beef; real rendang is finished by reducing the coconut milk until the oil separates, so the last step stays on SEAR/SAUTÉ.",
    bg: {
      steps: [
        "Пасирайте шалотите, чесъна, чушките, лимонената трева, галангала, джинджифила и куркумата до гладка паста (ремпа).",
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 3) и пържете пастата 10 минути, като бъркате, докато потъмнее и замирише наситено. Добавете телешкото и разбъркайте.",
        "Добавете една кутия кокосово мляко, листата от лайм, канелата, звездния анасон и тамаринда. Изстържете добре дъното и натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 35 минути. Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“.",
        "Добавете втората кутия кокосово мляко. Изберете „SEAR/SAUTÉ“ (ниво 4) и варете без капак 30-40 минути, като бъркате по-често към края, докато течността намалее, олиото се отдели и соса залепне по месото.",
        "Добавете препеченото кокосово, ако го използвате, овкусете със сол и захар и сервирайте с ориз на пара.",
      ],
      tip: "Налягането само омекотява месото; истинският рендан се довършва чрез свиване на кокосовото мляко, докато олиото се отдели, затова последната стъпка остава на „SEAR/SAUTÉ“.",
    },
  },
  {
    slug: "massaman-curry",
    minutes: 65,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 3). Fry the massaman paste in the thick coconut cream from the top of the can for 5 minutes until fragrant.",
      "Add the beef and cook 3 minutes. Pour in the rest of the coconut milk and 1/2 cup (120 ml) of water, so there are at least 250 ml of liquid, and scrape the bottom. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 25 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Add the potatoes, close, SEAL, PRESSURE Hi for 3 minutes, then release with VENT.",
      "Stir in the peanuts, fish sauce, tamarind and palm sugar, tasting and balancing the sweet, sour and salty before serving.",
    ],
    tip: "Potatoes go in at the end for 3 minutes so they soften without falling apart.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 3). Запържете пастата масаман в гъстата кокосова сметана от горната част на кутията за 5 минути, докато замирише.",
        "Добавете телешкото и гответе 3 минути. Налейте останалото кокосово мляко и 1/2 чаша (120 мл) вода, така че да има поне 250 мл течност, и изстържете дъното. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 25 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Добавете картофите, затворете, „SEAL“, „PRESSURE“ Hi за 3 минути, после освободете налягането с „VENT“.",
        "Добавете фъстъците, рибения сос, тамаринда и палмовата захар, като опитате и балансирате сладкото, киселото и солта преди сервиране.",
      ],
      tip: "Картофите влизат накрая за 3 минути, за да омекнат, без да се разпаднат.",
    },
  },
  {
    slug: "korean-bbq-short-ribs",
    minutes: 25,
    programs: ["airfry"],
    steps: [
      "Soak the short ribs in cold water for 10-20 minutes, then drain. Blend the pear and onion smooth and whisk with the soy sauce, water, honey, garlic, ginger, sesame oil and pepper.",
      "Marinate the ribs, covered, in the fridge for at least 6 hours, ideally overnight.",
      "Shake the excess marinade off the ribs. Lay them in a single layer in the Cook & Crisp Basket (in 2 batches), without crowding.",
      "Slide to AIR FRY/HOB and AIR FRY at 200°C for 8 minutes, flip, and cook 4 more minutes until caramelised at the edges.",
      "Rest for a few minutes before serving.",
    ],
    tip: "Flanken-cut ribs are thin, so they cook quickly by air frying; no pressure is needed. Shake off the marinade so it does not burn.",
    bg: {
      steps: [
        "Накиснете ребрата в студена вода за 10-20 минути, после отцедете. Пасирайте крушата и лука до гладко и разбийте със соевия сос, водата, меда, чесъна, джинджифила, сусамовото олио и пипера.",
        "Мариновайте ребрата, покрити, в хладилника поне 6 часа, най-добре за една нощ.",
        "Изтръскайте излишната марината от ребрата. Наредете ги в един слой в кошницата „Cook & Crisp“ (на 2 порции), без да ги пренатъпквате.",
        "Преместете плъзгача на „AIR FRY/HOB“ и „AIR FRY“ на 200°C за 8 минути, обърнете и гответе още 4 минути, докато краищата карамелизират.",
        "Оставете да починат няколко минути преди сервиране.",
      ],
      tip: "Ребрата, нарязани на тънко (флънкен), се готвят бързо с еър фрайър, не е нужно налягане. Изтръскайте марината, за да не загори.",
    },
  },
  {
    slug: "bbq-pulled-chicken",
    minutes: 30,
    programs: ["pressure", "sear"],
    steps: [
      "Season the chicken breasts with salt and pepper and put them in the pot with the chicken broth.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 8 minutes, then release with VENT straight away.",
      "Lift out the chicken and shred it with two forks. Pour off most of the broth, keeping 1/4 cup.",
      "Select SEAR/SAUTÉ (level 2), return the shredded chicken with the barbecue sauce and simmer for 5-10 minutes, stirring.",
      "Pile onto buns and serve.",
    ],
    tip: "Add the barbecue sauce only after the pressure cooking: its sugar can scorch on the base of the pot.",
    bg: {
      steps: [
        "Овкусете пилешките гърди със сол и пипер и ги сложете в тенджерата с пилешкия бульон.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 8 минути, после веднага освободете налягането с „VENT“.",
        "Извадете пилето и го разкъсайте с две вилици. Излейте по-голямата част от бульона, като оставите 1/4 чаша.",
        "Изберете „SEAR/SAUTÉ“ (ниво 2), върнете разкъсаното пиле с барбекю соса и варете 5-10 минути, като бъркате.",
        "Натрупайте върху питките и сервирайте.",
      ],
      tip: "Добавяйте барбекю соса едва след готвенето под налягане: захарта в него може да загори по дъното на тенджерата.",
    },
  },
  {
    slug: "easy-tomato-soup",
    minutes: 25,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 3), melt the butter and cook the onion and garlic for 5 minutes. Pour in the vegetable broth and scrape the bottom.",
      "Pour the crushed tomatoes and sugar on top and do not stir. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 5 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Blend smooth with an immersion blender (keep it off the non-stick surface) or in a blender.",
      "Stir in the cream and basil and season with salt before serving.",
    ],
    tip: "Do not stir the tomatoes into the base before pressurising: thick tomato on the bottom can scorch and stop the pot from building pressure.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 3), разтопете маслото и задушете лука и чесъна 5 минути. Налейте зеленчуковия бульон и изстържете дъното.",
        "Излейте счупените домати и захарта отгоре и не разбърквайте. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 5 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Пасирайте до гладко с потопяем пасатор (пазете го от незалепващата повърхност) или в блендер.",
        "Добавете сметаната и босилека и овкусете със сол преди сервиране.",
      ],
      tip: "Не бъркайте доматите по дъното преди налягането: гъстият домат по дъното може да загори и да не позволи на уреда да набере налягане.",
    },
  },
  {
    slug: "simple-vegetable-soup",
    minutes: 25,
    programs: ["pressure", "sear"],
    steps: [
      "Put the carrots, celery, onion, garlic, potatoes and vegetable broth in the pot. Do not fill past the PRESSURE MAX line.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 4 minutes, then release with VENT.",
      "Add the diced tomatoes, select SEAR/SAUTÉ (level 3) and simmer with the lid open for 5 minutes.",
      "Season with salt and pepper before serving.",
    ],
    tip: "The tomatoes go in after the pressure stage so the acidity does not slow the vegetables down and nothing scorches.",
    bg: {
      steps: [
        "Сложете морковите, целината, лука, чесъна, картофите и зеленчуковия бульон в тенджерата. Не пълнете над линията „PRESSURE MAX“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 4 минути, после освободете налягането с „VENT“.",
        "Добавете нарязаните домати, изберете „SEAR/SAUTÉ“ (ниво 3) и варете с отворен капак 5 минути.",
        "Овкусете със сол и пипер преди сервиране.",
      ],
      tip: "Доматите влизат след етапа под налягане, така че киселината им да не забавя зеленчуците и нищо да не загори.",
    },
  },
  {
    slug: "chicken-tortilla-soup",
    minutes: 30,
    programs: ["pressure", "sear"],
    steps: [
      "Put the chicken breasts, chicken broth, onion, garlic, diced tomatoes and cumin in the pot.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 8 minutes, then release with VENT.",
      "Lift out the chicken, shred it and return it to the pot. Select SEAR/SAUTÉ (level 3) and simmer for 5 minutes.",
      "Meanwhile, fry the tortilla strips in the oil in a skillet on the hob until crisp, 2-3 minutes, and drain on paper towels.",
      "Ladle into bowls and top with the tortilla strips and a squeeze of lime.",
    ],
    tip: "Keep the tortilla strips out of the pot until serving so they stay crunchy.",
    bg: {
      steps: [
        "Сложете пилешките гърди, пилешкия бульон, лука, чесъна, нарязаните домати и кимиона в тенджерата.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 8 минути, после освободете налягането с „VENT“.",
        "Извадете пилето, разкъсайте го и го върнете в тенджерата. Изберете „SEAR/SAUTÉ“ (ниво 3) и варете 5 минути.",
        "Междувременно запържете лентите от тортили в олиото в тиган на котлона до хрупкавост, 2-3 минути, и оцедете на кухненска хартия.",
        "Сипете в купи и украсете с лентите от тортили и сок от лайм.",
      ],
      tip: "Дръжте лентите от тортили извън тенджерата до сервирането, за да останат хрупкави.",
    },
  },
  {
    slug: "gyuvech",
    minutes: 60,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat the sunflower oil and brown the pork for 5 minutes, then add the onion and garlic for 3 minutes. Season with salt, pepper and chubritsa.",
      "Add the carrot, tomatoes and 1/2 cup (120 ml) of water so there are at least 250 ml of liquid with the tomato juices. Scrape the bottom and press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 15 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Add the potatoes, eggplant, bell pepper and zucchini, close, SEAL, PRESSURE Hi for 4 minutes, then release with VENT.",
      "Stir gently, taste for salt and serve hot.",
    ],
    tip: "The softer vegetables go in at the end in a short second stage so they stay in pieces instead of dissolving.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте слънчогледовото олио и запечете свинското 5 минути, после добавете лука и чесъна за 3 минути. Овкусете със сол, пипер и чубрица.",
        "Добавете моркова, доматите и 1/2 чаша (120 мл) вода, така че заедно със сока на доматите да има поне 250 мл течност. Изстържете дъното и натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 15 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Добавете картофите, патладжана, чушката и тиквичката, затворете, „SEAL“, „PRESSURE“ Hi за 4 минути, после освободете налягането с „VENT“.",
        "Разбъркайте внимателно, опитайте за сол и сервирайте горещо.",
      ],
      tip: "По-меките зеленчуци влизат накрая във втори кратък етап, така че остават на парчета, вместо да се разтворят.",
    },
  },
  {
    slug: "birria-tacos",
    minutes: 110,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 3) and toast the chiles in the dry pot for 30 seconds per side. Soak them in hot water for 15 minutes, drain, and blend with the onion, garlic, tomatoes, cumin and oregano into a thick paste.",
      "Season the beef with salt. Select SEAR/SAUTÉ at Hi 5, add 1 tbsp oil and brown the beef in 2-3 batches. Press START/STOP.",
      "Return the beef and add the chile paste, cinnamon, bay leaves and 4 cups (950 ml) of beef broth (less than the original, since nothing evaporates under pressure). Scrape the bottom well.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 60 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Lift out the beef and shred it. Skim the fat off the consommé and keep some of the fat.",
      "Dip each tortilla in the consommé, fill with beef and cheese and fold. Fry in a skillet in the reserved fat for 2-3 minutes per side until crisp. Serve with the warm consommé, cilantro, onion and lime.",
    ],
    tip: "The consommé is more concentrated because less liquid is used; add a splash of water or broth if it tastes too intense.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 3) и препечете чушките в сухата тенджера по 30 секунди от всяка страна. Накиснете ги в гореща вода за 15 минути, отцедете и ги пасирайте с лука, чесъна, доматите, кимиона и ригана до гъста паста.",
        "Овкусете телешкото със сол. Изберете „SEAR/SAUTÉ“ на Hi 5, добавете 1 с.л. олио и запечете месото на 2-3 порции. Натиснете „START/STOP“.",
        "Върнете месото и добавете пастата от чушки, канелата, дафиновите листа и 4 чаши (950 мл) телешки бульон (по-малко от оригинала, защото под налягане нищо не се изпарява). Изстържете добре дъното.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 60 минути. Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“.",
        "Извадете месото и го разкъсайте. Обезмаслете консомето и запазете част от мазнината.",
        "Потопете всяка тортила в консомето, напълнете с месо и сирене и сгънете. Запържете в тиган в запазената мазнина по 2-3 минути от всяка страна до хрупкавост. Сервирайте с топлото консоме, кориандър, лук и лайм.",
      ],
      tip: "Консомето е по-концентрирано, защото се използва по-малко течност; добавете малко вода или бульон, ако ви се стори прекалено наситено.",
    },
  },
  {
    slug: "slow-cooker-chicken-curry",
    minutes: 35,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4), add a spoonful of oil and cook the onion, garlic and ginger for 4 minutes. Stir in the curry powder for 1 minute.",
      "Add the chicken thighs, diced tomatoes and coconut milk, and salt. Scrape the bottom well and press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 8 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "If the sauce is thin, select SEAR/SAUTÉ (level 4) and simmer uncovered for 5 minutes.",
      "Serve over rice.",
    ],
    tip: "Prefer to leave it all day? Put everything in the pot and SLOW COOK (LO) for 5 hours, exactly as in the original recipe.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), добавете лъжица олио и задушете лука, чесъна и джинджифила 4 минути. Добавете къри на прах за 1 минута.",
        "Добавете пилешките бутчета, нарязаните домати, кокосовото мляко и солта. Изстържете добре дъното и натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 8 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Ако соса е рядък, изберете „SEAR/SAUTÉ“ (ниво 4) и варете без капак 5 минути.",
        "Сервирайте върху ориз.",
      ],
      tip: "Предпочитате да го оставите за целия ден? Сложете всичко в тенджерата и „SLOW COOK“ (LO) 5 часа, точно като в оригиналната рецепта.",
    },
  },
];

saveVariants(variants);
