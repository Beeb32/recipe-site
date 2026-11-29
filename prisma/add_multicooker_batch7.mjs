import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 7 (8 recipes): Filipino, Thai, Russian, Polish, Belgian and Moroccan
// soups and stews. Same rules as before: at least 250 ml liquid, never past PRESSURE MAX, delicate ingredients and
// coconut-milk soups simmered on SEAR/SAUTÉ instead of under pressure, egg liaisons added off the heat, times are
// conventional Hi-pressure estimates.
const variants = [
  {
    slug: "tinola",
    minutes: 35,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4), heat the oil and cook the ginger for 2 minutes until fragrant. Add the garlic and onion for 3 minutes.",
      "Add the chicken pieces and fish sauce and cook, stirring, for 3 minutes. Pour in 4 cups (950 ml) of water (less than the original, since nothing evaporates under pressure). Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 8 minutes, then release with VENT.",
      "Select SEAR/SAUTÉ (level 4), add the green papaya or chayote and simmer with the lid open for 8-10 minutes until just tender.",
      "Stir in the moringa or spinach for the last minute until wilted. Season with salt and pepper and serve hot with rice.",
    ],
    tip: "The papaya or chayote goes in after the pressure stage so it stays in pieces instead of dissolving.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте олиото и гответе джинджифила 2 минути, докато замирише. Добавете чесъна и лука за 3 минути.",
        "Добавете парчетата пиле и рибения сос и гответе, като бъркате, 3 минути. Налейте 4 чаши (950 мл) вода (по-малко от оригинала, защото под налягане нищо не се изпарява). Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 8 минути, после освободете налягането с „VENT“.",
        "Изберете „SEAR/SAUTÉ“ (ниво 4), добавете зелената папая или чайота и варете с отворен капак 8-10 минути, докато току-що омекнат.",
        "Добавете морингата или спанака за последната минута, докато клюмнат. Овкусете със сол и пипер и сервирайте горещо с ориз.",
      ],
      tip: "Папаята или чайотът влизат след етапа под налягане, за да останат на парчета, вместо да се разтворят.",
    },
  },
  {
    slug: "sinigang",
    minutes: 55,
    programs: ["sear", "pressure"],
    steps: [
      "Put the pork, 6 cups (1.4 L) of water (less than the original, since nothing evaporates under pressure), the onion and tomatoes in the pot.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 20 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT. Skim off any foam.",
      "Select SEAR/SAUTÉ (level 4), add the daikon, green beans and eggplant and simmer with the lid open for 10-12 minutes until tender.",
      "Stir in the tamarind paste only now, then the green chilies and the water spinach for the last minute until wilted.",
      "Season with fish sauce and serve hot with steamed rice.",
    ],
    tip: "As in the original, the tamarind goes in after the vegetables are cooked so they do not turn mushy while the sourness builds.",
    bg: {
      steps: [
        "Сложете свинското, 6 чаши (1,4 л) вода (по-малко от оригинала, защото под налягане нищо не се изпарява), лука и доматите в тенджерата.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 20 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“. Махнете пяната.",
        "Изберете „SEAR/SAUTÉ“ (ниво 4), добавете дайкона, зеления фасул и патладжана и варете с отворен капак 10-12 минути до омекване.",
        "Добавете пастата от тамаринд едва сега, после зелените чушки и водния спанак за последната минута, докато клюмне.",
        "Овкусете с рибен сос и сервирайте горещо с ориз на пара.",
      ],
      tip: "Както в оригинала, тамариндът влиза, след като зеленчуците са сготвени, за да не станат на каша, докато се изгражда киселинката.",
    },
  },
  {
    slug: "kare-kare",
    minutes: 110,
    programs: ["sear", "pressure"],
    steps: [
      "Put the oxtail, onion and 5 cups (1.2 L) of water in the pot. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 45 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Lift out the oxtail. Strain the broth into a bowl, skim off the fat and keep 3-4 cups of it.",
      "With the lid open, select SEAR/SAUTÉ at Hi 5 and brown the oxtail pieces for 2-3 minutes per side in batches. Set aside.",
      "Select SEAR/SAUTÉ (level 3), add the annatto oil and cook the garlic for 1 minute. Gradually whisk in the reserved broth, then the toasted rice flour and peanut butter, a little at a time to avoid lumps.",
      "Return the oxtail and simmer uncovered for 10 minutes until the sauce is thick enough to coat the meat.",
      "Add the long beans and eggplant and simmer 8 minutes until nearly tender, then the bok choy for 2 minutes. Serve with steamed rice and sautéed bagoong.",
    ],
    tip: "The peanut sauce is made after the pressure stage, because the rice flour and peanut butter are too thick to go under pressure.",
    bg: {
      steps: [
        "Сложете говеждата опашка, лука и 5 чаши (1,2 л) вода в тенджерата. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 45 минути. Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“.",
        "Извадете опашката. Прецедете бульона в купа, махнете мазнината и запазете 3-4 чаши от него.",
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5 и запечете парчетата опашка по 2-3 минути от всяка страна, на порции. Оставете настрана.",
        "Изберете „SEAR/SAUTÉ“ (ниво 3), добавете олиото от анато и гответе чесъна 1 минута. Постепенно добавете запазения бульон, после препеченото оризово брашно и фъстъченото масло, по малко, за да няма бучки.",
        "Върнете опашката и варете без капак 10 минути, докато соса стане достатъчно гъст, за да покрива месото.",
        "Добавете дългия фасул и патладжана и варете 8 минути до почти омекване, после бок чоя за 2 минути. Сервирайте с ориз на пара и запържен багоонг.",
      ],
      tip: "Фъстъченият сос се прави след етапа под налягане, защото оризовото брашно и фъстъченото масло са твърде гъсти, за да влязат под налягане.",
    },
  },
  {
    slug: "tom-kha-gai",
    minutes: 20,
    programs: ["sear"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 3) and bring the stock and 1 cup of the coconut milk to a gentle simmer with the galangal, lemongrass and half the lime leaves. Lower to level 2 and simmer 5 minutes.",
      "Add the sliced chicken and mushrooms and simmer gently for 5-6 minutes until the chicken is just cooked through.",
      "Stir in the remaining coconut milk, the Thai chilies, fish sauce and palm sugar and heat through without letting it boil.",
      "Press START/STOP, add the rest of the lime leaves and stir in the lime juice.",
      "Balance the soup (creamy, salty, sour and mildly sweet) and serve with cilantro. Leave the galangal, lemongrass and lime leaves in the bowl uneaten.",
    ],
    tip: "Coconut milk soup is never boiled hard and needs no pressure, so the Ninja pot is used as a hob at a low setting.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 3) и доведете бульона и 1 чаша от кокосовото мляко до леко къкрене с галангала, лимонената трева и половината листа от лайм. Намалете на ниво 2 и варете 5 минути.",
        "Добавете нарязаното на тънко пиле и гъбите и варете леко 5-6 минути, докато пилето току-що се сготви.",
        "Добавете останалото кокосово мляко, тайландските чушки, рибения сос и палмовата захар и затоплете, без да оставяте да заври.",
        "Натиснете „START/STOP“, добавете останалите листа от лайм и разбъркайте сока от лайм.",
        "Балансирайте супата (кремообразна, солена, кисела и леко сладка) и сервирайте с кориандър. Галангалът, лимонената трева и листата от лайм се оставят в купата неизядени.",
      ],
      tip: "Супата с кокосово мляко никога не се вари бурно и не иска налягане, затова тенджерата на Ninja се използва като котлон на слаба степен.",
    },
  },
  {
    slug: "solyanka",
    minutes: 35,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4), heat the oil and cook the onion and carrot for 5 minutes. Add the tomato paste and fry 2-3 minutes until it darkens.",
      "Add 5 cups (1.2 L) of beef broth (less than the original, since nothing evaporates under pressure), the bay leaf, smoked pork, salami, bologna or boiled beef and the diced pickles. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 5 minutes, then release with VENT.",
      "Stir in the olives and capers, then add the pickle brine gradually, tasting as you go, until the soup is pleasantly tart and salty.",
      "Serve hot with a spoonful of sour cream, a lemon wedge and chopped dill in each bowl.",
    ],
    tip: "The meats are already cooked, so 5 minutes under pressure is enough to marry the flavours.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте олиото и задушете лука и моркова 5 минути. Добавете доматеното пюре и пържете 2-3 минути, докато потъмнее.",
        "Добавете 5 чаши (1,2 л) телешки бульон (по-малко от оригинала, защото под налягане нищо не се изпарява), дафиновия лист, пушеното свинско, салама, болонския колбас или варено говеждо и нарязаните кисели краставички. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 5 минути, после освободете налягането с „VENT“.",
        "Добавете маслините и каперсите, после постепенно добавяйте саламурата от киселите краставички, като опитвате, докато супата стане приятно кисела и солена.",
        "Сервирайте горещо с лъжица заквасена сметана, резен лимон и нарязан копър във всяка купа.",
      ],
      tip: "Месата вече са сготвени, затова 5 минути под налягане са достатъчни, за да се съчетаят вкусовете.",
    },
  },
  {
    slug: "bigos",
    minutes: 75,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5 and render the bacon until crisp. Remove it. Brown the pork shoulder in the fat in 2 batches and set aside.",
      "Add the onion for 3 minutes, then the fresh cabbage until it starts to wilt, about 5 minutes. Stir in the sauerkraut, mushrooms, tomato paste, bay leaves, allspice and caraway.",
      "Return the bacon and pork, add the kielbasa, prunes and 1 cup (240 ml) of red wine or water, and scrape the bottom. Do not fill past the PRESSURE MAX line. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 30 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Stir well, adding a little of the reserved sauerkraut liquid if it looks dry. Season with salt and pepper and serve hot with crusty bread.",
    ],
    tip: "A big pile of cabbage shrinks a lot as it cooks, so start with the onion and wilt the cabbage first to make room.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5 и изпържете бекона до хрупкавост. Извадете го. Запечете свинската плешка в мазнината на 2 порции и оставете настрана.",
        "Добавете лука за 3 минути, после пресното зеле, докато започне да клюмва, около 5 минути. Добавете киселото зеле, гъбите, доматеното пюре, дафиновите листа, бахара и кимиона.",
        "Върнете бекона и свинското, добавете полската наденица, сливите и 1 чаша (240 мл) червено вино или вода и изстържете дъното. Не пълнете над линията „PRESSURE MAX“. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 30 минути. Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“.",
        "Разбъркайте добре, като добавите малко от запазената течност от киселото зеле, ако изглежда сухо. Овкусете със сол и пипер и сервирайте горещо с хрупкав хляб.",
      ],
      tip: "Голямата купчина зеле се свива много при готвенето, затова започнете с лука и първо оставете зелето да клюмне, за да направите място.",
    },
  },
  {
    slug: "waterzooi",
    minutes: 45,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 3), melt the butter and cook the onion, leeks, carrots, celery, parsnip and thyme with a pinch of salt for 5 minutes.",
      "Season the chicken and lay it on top of the vegetables. Pour in 4 cups (950 ml) of chicken broth (less than the original, since nothing evaporates under pressure). Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 12 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Lift out the chicken, pull the meat from the bones in large pieces and return it to the pot.",
      "With the heat off, whisk the egg yolks and cream together, slowly add a ladleful of hot soup while whisking, then stir it back into the pot.",
      "Warm gently on SEAR/SAUTÉ (level 1) without boiling, season with salt and serve garnished with parsley.",
    ],
    tip: "Never let the soup boil once the yolks and cream are in, or the liaison will curdle.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 3), разтопете маслото и задушете лука, праза, морковите, целината, пащърнака и мащерката с щипка сол 5 минути.",
        "Овкусете пилето и го наредете върху зеленчуците. Налейте 4 чаши (950 мл) пилешки бульон (по-малко от оригинала, защото под налягане нищо не се изпарява). Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 12 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Извадете пилето, откъснете месото от костите на големи парчета и го върнете в тенджерата.",
        "При изключено нагряване разбийте жълтъците със сметаната, бавно добавете черпак горещ бульон, като разбивате, после ги върнете в тенджерата.",
        "Затоплете леко със „SEAR/SAUTÉ“ (ниво 1), без да оставяте да заври, овкусете със сол и сервирайте украсено с магданоз.",
      ],
      tip: "Никога не оставяйте супата да заври, след като жълтъците и сметаната са вътре, иначе сместа ще се пресече.",
    },
  },
  {
    slug: "harira",
    minutes: 70,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4), heat the oil and cook the onion and celery for 4 minutes, then brown the lamb for 3 minutes. Stir in the tomato paste for 1 minute.",
      "Add the spices, 6 cups (1.4 L) of water or broth (less than the original, since nothing evaporates under pressure), the crushed tomatoes and the rinsed lentils. The pot must be no more than half full. Scrape the bottom well and press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 12 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Select SEAR/SAUTÉ (level 3), add the chickpeas and vermicelli and simmer with the lid open for 8-10 minutes until the vermicelli is cooked.",
      "Whisk the flour with the 1/2 cup of water until smooth and stir it in gradually, simmering 5-8 minutes until the soup turns velvety. Add the cilantro and parsley and serve with lemon and dates.",
    ],
    tip: "The vermicelli is cooked on SEAR/SAUTÉ at the end, never under pressure; lentils foam, so keep the pot under half full.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте олиото и задушете лука и целината 4 минути, после запечете агнешкото за 3 минути. Добавете доматеното пюре за 1 минута.",
        "Добавете подправките, 6 чаши (1,4 л) вода или бульон (по-малко от оригинала, защото под налягане нищо не се изпарява), счупените домати и измитата леща. Тенджерата трябва да е пълна най-много до половината. Изстържете добре дъното и натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 12 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Изберете „SEAR/SAUTÉ“ (ниво 3), добавете нахута и фиде и варете с отворен капак 8-10 минути, докато фидето се свари.",
        "Разбийте брашното с 1/2 чаша вода до гладко и го добавяйте постепенно, като варите 5-8 минути, докато супата стане кадифена. Добавете кориандъра и магданоза и сервирайте с лимон и фурми.",
      ],
      tip: "Фидето се вари със „SEAR/SAUTÉ“ накрая, никога под налягане; лещата пени, затова дръжте тенджерата пълна под половината.",
    },
  },
];

saveVariants(variants);
