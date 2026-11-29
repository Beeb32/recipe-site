import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 8 (10 recipes): Czech roast, Japanese stews and broths, ramen bones,
// mole, and Indian vegetable curries. Same rules as before: at least 250 ml liquid, never past PRESSURE MAX, noodles
// and delicate fish cakes never under pressure, miso and cream added with the heat off or low, spinach cooked on
// SEAR/SAUTÉ, times are conventional Hi-pressure estimates.
const variants = [
  {
    slug: "svickova",
    minutes: 105,
    programs: ["sear", "pressure"],
    steps: [
      "Lard the beef with the bacon strips as in the main recipe and cut it into 2 pieces so it fits the pot. Season with salt.",
      "With the lid open, select SEAR/SAUTÉ at Hi 5, melt the butter and sear the beef for 3 minutes per side. Set aside.",
      "Put the carrots, parsley root, celery root, onion, bay leaves, allspice and peppercorns in the pot with 1 cup (250 ml) of water, and set the beef on top. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 55 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Lift out the beef and let it rest. Blend the vegetables and cooking liquid smooth with an immersion blender (keep it off the non-stick surface).",
      "Select SEAR/SAUTÉ (level 1), stir in the cream, vinegar, sugar and salt and heat gently without boiling. Slice the beef thinly and serve with the sauce, bread dumplings, cranberry sauce and lemon.",
    ],
    tip: "The roast needs about 1 hour instead of 2-3 and keeps the juices in; the cream goes in only after the pressure stage and is never boiled.",
    bg: {
      steps: [
        "Нашпиговайте месото с лентите бекон както в основната рецепта и го нарежете на 2 парчета, за да се побере в тенджерата. Овкусете със сол.",
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, разтопете маслото и запечете месото по 3 минути от всяка страна. Оставете настрана.",
        "Сложете морковите, магданозения корен, целината, лука, дафиновите листа, бахара и зърната пипер в тенджерата с 1 чаша (250 мл) вода и поставете месото отгоре. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 55 минути. Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“.",
        "Извадете месото и го оставете да почине. Пасирайте зеленчуците и течността от готвенето до гладко с потопяем пасатор (пазете го от незалепващата повърхност).",
        "Изберете „SEAR/SAUTÉ“ (ниво 1), добавете сметаната, оцета, захарта и солта и затоплете леко, без да вреете. Нарежете месото на тънко и сервирайте със соса, кнедли от хляб, мус от червени боровинки и лимон.",
      ],
      tip: "Печенето иска около 1 час вместо 2-3 и запазва соковете; сметаната влиза само след етапа под налягане и никога не се вари.",
    },
  },
  {
    slug: "nikujaga",
    minutes: 35,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4), heat the oil and cook the beef with the ginger and a pinch of salt until browned, about 3 minutes. Remove and set aside.",
      "Add the onion, carrots and potatoes and cook for 3 minutes. Return the beef and pour in the dashi, soy sauce, sugar, mirin and sake. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 4 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "If using shirataki, select SEAR/SAUTÉ (level 3), add the noodles and simmer uncovered for 2 minutes until the sauce thickens slightly.",
      "Garnish with peas and let the stew rest for 30 minutes before reheating, so the potatoes absorb the sauce.",
    ],
    tip: "The pressure stage replaces the drop lid and the 20-minute simmer. Cut the potatoes into chunks about 4 cm so they hold their shape.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте олиото и запечете месото с джинджифила и щипка сол до зачервяване, около 3 минути. Извадете и оставете настрана.",
        "Добавете лука, морковите и картофите и гответе 3 минути. Върнете месото и налейте даши, соевия сос, захарта, мирин и саке. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 4 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Ако използвате ширатаки, изберете „SEAR/SAUTÉ“ (ниво 3), добавете фидето и варете без капак 2 минути, докато соса леко се сгъсти.",
        "Украсете с грах и оставете яхнията да почине 30 минути преди претопляне, за да попият картофите соса.",
      ],
      tip: "Етапът под налягане замества капака за потапяне и 20-минутното къкрене. Нарежете картофите на парчета около 4 см, за да запазят формата си.",
    },
  },
  {
    slug: "oden",
    minutes: 45,
    programs: ["pressure", "sear"],
    steps: [
      "Peel and bevel the daikon rounds (about 3 cm thick) and score a shallow cross into one side of each. Blanch the konnyaku in boiling water for 2 minutes and drain.",
      "Put the dashi (6 cups / 1.4 L, less than the original, since nothing evaporates under pressure), soy sauce, mirin, sake, daikon, eggs and konnyaku in the pot. Do not fill past the PRESSURE MAX line.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 8 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Add the atsuage, select SEAR/SAUTÉ (level 2) and simmer gently with the lid open for 15 minutes.",
      "Add the chikuwa and hanpen for the last 10 minutes only, since delicate fish cakes fall apart if cooked too long.",
      "Serve with Japanese mustard. For the best flavour, cool the pot and rest it overnight in the fridge, then reheat gently.",
    ],
    tip: "Pressure does in 8 minutes what takes 30 minutes of daikon simmering; the fish cakes are always added at the end and never go under pressure.",
    bg: {
      steps: [
        "Обелете и закосете ръбовете на колелата дайкон (около 3 см дебели) и направете плитък кръстат прорез от едната страна на всяко. Бланширайте коняку във вряща вода 2 минути и отцедете.",
        "Сложете даши (6 чаши / 1,4 л, по-малко от оригинала, защото под налягане нищо не се изпарява), соевия сос, мирин, саке, дайкона, яйцата и коняку в тенджерата. Не пълнете над линията „PRESSURE MAX“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 8 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Добавете пърженото тофу (ацуаге), изберете „SEAR/SAUTÉ“ (ниво 2) и варете леко с отворен капак 15 минути.",
        "Добавете чикуа и ханпен само за последните 10 минути, защото нежните рибни кюфтета се разпадат, ако се готвят твърде дълго.",
        "Сервирайте с японска горчица. За най-добър вкус охладете тенджерата и я оставете за една нощ в хладилника, после претоплете леко.",
      ],
      tip: "Налягането свършва за 8 минути работата на 30 минути къкрене на дайкона; рибните кюфтета винаги се добавят накрая и никога не влизат под налягане.",
    },
  },
  {
    slug: "tonjiru",
    minutes: 25,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4), heat the oil and cook the pork slices until no longer pink. Add the daikon, carrot, potato, burdock and konnyaku for 2 minutes.",
      "Pour in 3 cups (720 ml) of dashi and press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 3 minutes, then release with VENT.",
      "Ladle some hot broth into a bowl and whisk in the miso until dissolved. With the heat off, stir it back into the pot.",
      "Add the green onions and serve at once. Do not boil the soup after the miso goes in, or its flavour fades.",
    ],
    tip: "Miso always goes in last with the heat off, as in the original.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте олиото и запечете резените свинско, докато престанат да са розови. Добавете дайкона, моркова, картофа, репея (гобо) и коняку за 2 минути.",
        "Налейте 3 чаши (720 мл) даши и натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 3 минути, после освободете налягането с „VENT“.",
        "Налейте малко горещ бульон в купа и разбийте в него мисото, докато се разтвори. При изключено нагряване го върнете в тенджерата.",
        "Добавете зеления лук и сервирайте веднага. Не варете супата, след като мисото е вътре, иначе вкусът му избледнява.",
      ],
      tip: "Мисото винаги влиза последно, при изключено нагряване, както в оригинала.",
    },
  },
  {
    slug: "tonkotsu-ramen",
    minutes: 180,
    programs: ["sear", "pressure"],
    steps: [
      "For the chashu, put the rolled pork belly in the pot with the soy sauce, mirin, 4 cloves of garlic and 1 cup (240 ml) of water. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 35 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT. Lift out and cool (it slices neatly when chilled) and keep the braising liquid for the tare. Wash the pot.",
      "For the broth, select SEAR/SAUTÉ at Hi 5, bring the pot of water to a boil and blanch the pork bones for 10 minutes. Drain, scrub off any scum under running water and wipe the pot.",
      "Put the cleaned bones back in the pot and add fresh water up to 2 cm below the PRESSURE MAX line. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 75 minutes. Let the pressure release naturally for 20 minutes, then turn the valve to VENT.",
      "Meanwhile, fry the thinly sliced garlic in the sesame oil in a small pan over low heat, stirring constantly, until deeply browned, to make the black garlic oil.",
      "Strain the broth through a fine sieve, discarding the bones. Return it to the pot and keep it hot on SEAR/SAUTÉ (level 2).",
      "Cook the noodles separately in boiling water for 60-90 seconds. Spoon the tare into each bowl, add the hot broth, noodles, sliced chashu, egg, black garlic oil, scallions and nori.",
    ],
    tip: "Both the chashu and the milky broth are done in the same pot, one after the other; the noodles are always cooked separately.",
    bg: {
      steps: [
        "За чашуто сложете навития на руло свински корем в тенджерата със соевия сос, мирин, 4 скилидки чесън и 1 чаша (240 мл) вода. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 35 минути. Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“. Извадете и оставете да изстине (реже се чисто, когато е студено) и запазете течността от готвенето за тарето. Измийте тенджерата.",
        "За бульона изберете „SEAR/SAUTÉ“ на Hi 5, доведете тенджерата с вода до кипване и бланширайте свинските кокали 10 минути. Отцедете, изтъркайте пяната под течаща вода и избършете тенджерата.",
        "Върнете почистените кокали в тенджерата и добавете прясна вода до 2 см под линията „PRESSURE MAX“. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 75 минути. Оставете налягането да спадне естествено 20 минути, после завъртете клапана на „VENT“.",
        "Междувременно запържете нарязания на тънко чесън в сусамовото олио в малък тиган на слаб огън, като бъркате постоянно, до дълбоко кафяво, за да направите олиото от черен чесън.",
        "Прецедете бульона през ситно сито и изхвърлете кокалите. Върнете го в тенджерата и го дръжте горещ на „SEAR/SAUTÉ“ (ниво 2).",
        "Сварете фидето отделно във вряща вода 60-90 секунди. Сипете тарето във всяка купа, добавете горещия бульон, фидето, нарязаното чашу, яйцето, олиото от черен чесън, пресния лук и нори.",
      ],
      tip: "И чашуто, и млечният бульон се правят в една и съща тенджера, едно след друго; фидето винаги се вари отделно.",
    },
  },
  {
    slug: "mole-poblano",
    minutes: 110,
    programs: ["sear", "pressure"],
    steps: [
      "Put the chicken, 3 cups (720 ml) of water, salt and a few aromatics in the pot. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 10 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT. Lift out the chicken and keep 3 cups of the broth. Wipe the pot.",
      "With the lid open, select SEAR/SAUTÉ (level 3) and toast the chiles in the dry pot for a few seconds per side, then soak them in hot water for 20 minutes. Toast the sesame seeds, nuts, seeds and spices separately and fry the raisins until puffed.",
      "Blend the soaked chiles, charred tomatoes, tomatillos, onion and garlic, the nuts, seeds, raisins, tortilla, bread and spices in batches with a little broth into a smooth purée.",
      "Select SEAR/SAUTÉ at Hi 5, heat the lard and pour in the purée (it will splatter). Fry for 10 minutes, stirring constantly, until it darkens and thickens.",
      "Stir in the 3 cups of broth and the chocolate, select SEAR/SAUTÉ (level 2) and simmer with the lid on for 30-40 minutes, stirring often, until the sauce is thick and glossy. Season with salt and a little sugar.",
      "Return the chicken and warm through for 10 minutes. Serve scattered with toasted sesame seeds, with rice and warm tortillas.",
    ],
    tip: "The pressure stage only cooks the chicken and makes the broth; the rich sauce is made on SEAR/SAUTÉ, because a thick, sweet purée would scorch under pressure.",
    bg: {
      steps: [
        "Сложете пилето, 3 чаши (720 мл) вода, сол и няколко ароматни подправки в тенджерата. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 10 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“. Извадете пилето и запазете 3 чаши от бульона. Избършете тенджерата.",
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 3) и препечете чушките в сухата тенджера по няколко секунди от всяка страна, после ги накиснете в гореща вода за 20 минути. Препечете сусама, ядките, семките и подправките поотделно и запържете стафидите, докато се надуят.",
        "Пасирайте накиснатите чушки, изпечените домати, зелените домати, лука и чесъна, ядките, семките, стафидите, тортилата, хляба и подправките на порции с малко бульон до гладко пюре.",
        "Изберете „SEAR/SAUTÉ“ на Hi 5, загрейте мазнината и излейте пюрето (ще пръска). Пържете 10 минути, като бъркате постоянно, докато потъмнее и се сгъсти.",
        "Добавете 3-те чаши бульон и шоколада, изберете „SEAR/SAUTÉ“ (ниво 2) и варете със затворен капак 30-40 минути, като бъркате често, докато соса стане гъст и лъскав. Овкусете със сол и малко захар.",
        "Върнете пилето и затоплете 10 минути. Сервирайте поръсено с препечен сусам, с ориз и топли тортили.",
      ],
      tip: "Етапът под налягане само сварява пилето и прави бульона; богатият сос се прави със „SEAR/SAUTÉ“, защото гъсто, сладко пюре би загоряло под налягане.",
    },
  },
  {
    slug: "palak-paneer",
    minutes: 30,
    programs: ["sear"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, bring 4 cups of salted water to a boil in the pot and blanch the spinach for 2-3 minutes. Transfer it to ice water, drain and blend with the tomato, 3 cloves of garlic, ginger and green chili into a smooth purée. Wipe the pot.",
      "Select SEAR/SAUTÉ (level 4), heat the oil and cook the remaining chopped garlic until fragrant, then the onion until softened, about 5 minutes.",
      "Stir in the spinach purée with a splash of water, close the lid and simmer on level 3 for 10 minutes. Season with the garam masala, turmeric, chili powder and salt.",
      "Stir in the cream and paneer and simmer 3 minutes. Press START/STOP, then stir in the kasoori methi and a squeeze of lemon juice.",
    ],
    tip: "Spinach cooks in minutes and needs no pressure; here the Ninja pot is just a hob, with a quick blanch to keep the colour bright green.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, доведете 4 чаши подсолена вода до кипване в тенджерата и бланширайте спанака 2-3 минути. Прехвърлете го в леденена вода, отцедете и пасирайте с домата, 3 скилидки чесън, джинджифила и зелената чушка до гладко пюре. Избършете тенджерата.",
        "Изберете „SEAR/SAUTÉ“ (ниво 4), загрейте олиото и гответе останалия нарязан чесън, докато замирише, после лука до омекване, около 5 минути.",
        "Добавете пюрето от спанак с малко вода, затворете капака и варете на ниво 3 10 минути. Овкусете с гарам масала, куркума, чили на прах и сол.",
        "Добавете сметаната и сиренето панир и варете 3 минути. Натиснете „START/STOP“, после добавете касури метхи и малко лимонов сок.",
      ],
      tip: "Спанакът се готви за минути и не иска налягане; тук тенджерата на Ninja е просто котлон, с кратко бланширане, за да остане ярко зелен.",
    },
  },
  {
    slug: "saag-aloo",
    minutes: 30,
    programs: ["pressure", "sear"],
    steps: [
      "Put the potatoes in the pot with 1 cup (250 ml) of water. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 3 minutes, then release with VENT. Drain and set aside; wipe the pot.",
      "With the lid open, select SEAR/SAUTÉ (level 4), heat the oil, sizzle the cumin seeds, then cook the onion until translucent.",
      "Add the ginger, garlic and green chilies for 1-2 minutes, then the turmeric, chili powder and coriander.",
      "Add the potatoes and the chopped spinach and cook, tossing, for 5 minutes until the spinach has wilted and everything is coated in the spices.",
      "Stir in the garam masala, season with salt and serve.",
    ],
    tip: "The potatoes are only partly cooked under pressure (about 3 minutes) so they stay whole when tossed with the spinach.",
    bg: {
      steps: [
        "Сложете картофите в тенджерата с 1 чаша (250 мл) вода. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 3 минути, после освободете налягането с „VENT“. Отцедете и оставете настрана; избършете тенджерата.",
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте олиото, запържете семената кимион, после гответе лука до прозрачност.",
        "Добавете джинджифила, чесъна и зелените чушки за 1-2 минути, после куркумата, чили на прах и кориандъра.",
        "Добавете картофите и нарязания спанак и гответе, като разбърквате, 5 минути, докато спанакът клюмне и всичко се покрие с подправките.",
        "Добавете гарам масала, овкусете със сол и сервирайте.",
      ],
      tip: "Картофите се сготвят само отчасти под налягане (около 3 минути), за да останат цели при разбъркването със спанака.",
    },
  },
  {
    slug: "aloo-gobi",
    minutes: 30,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4), heat the oil and sizzle the cumin seeds, then cook the onion until translucent. Add the ginger, garlic and green chilies for 1-2 minutes.",
      "Add the tomatoes and cook until soft, then the turmeric, coriander, chili powder and amchur for 1 minute.",
      "Add the potatoes and 1 cup (250 ml) of water and scrape the bottom, then lay the cauliflower florets on top. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 2 minutes, then release with VENT.",
      "Select SEAR/SAUTÉ (level 4) and cook uncovered for 5-8 minutes, tossing gently, until the liquid has evaporated and the vegetables are coated. Season with salt and garnish with cilantro.",
    ],
    tip: "Keep the pressure time to 2 minutes or the cauliflower falls apart.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте олиото и запържете семената кимион, после гответе лука до прозрачност. Добавете джинджифила, чесъна и зелените чушки за 1-2 минути.",
        "Добавете доматите и гответе до омекване, после куркумата, кориандъра, чили на прах и амчур за 1 минута.",
        "Добавете картофите и 1 чаша (250 мл) вода и изстържете дъното, после наредете розичките карфиол отгоре. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 2 минути, после освободете налягането с „VENT“.",
        "Изберете „SEAR/SAUTÉ“ (ниво 4) и гответе без капак 5-8 минути, като разбърквате внимателно, докато течността се изпари и зеленчуците се покрият. Овкусете със сол и украсете с кориандър.",
      ],
      tip: "Дръжте налягането 2 минути, иначе карфиолът се разпада.",
    },
  },
  {
    slug: "vegetable-curry",
    minutes: 25,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4) and cook the onion in a spoonful of oil for 4 minutes. Add the garlic, ginger and curry powder for 1 minute.",
      "Add the potatoes, cauliflower, coconut milk and 1/2 cup (120 ml) of water so there are at least 250 ml of liquid. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 3 minutes, then release with VENT.",
      "Select SEAR/SAUTÉ (level 3), stir in the peas and salt and simmer with the lid open for 3-5 minutes.",
    ],
    tip: "Peas are added after the pressure stage because they cook in minutes and would turn grey.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4) и задушете лука в лъжица олио 4 минути. Добавете чесъна, джинджифила и къри на прах за 1 минута.",
        "Добавете картофите, карфиола, кокосовото мляко и 1/2 чаша (120 мл) вода, така че да има поне 250 мл течност. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 3 минути, после освободете налягането с „VENT“.",
        "Изберете „SEAR/SAUTÉ“ (ниво 3), добавете граха и солта и варете с отворен капак 3-5 минути.",
      ],
      tip: "Грахът се добавя след етапа под налягане, защото се готви за минути и би посивял.",
    },
  },
];

saveVariants(variants);
