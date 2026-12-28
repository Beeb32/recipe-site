import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 16 (6 recipes): the dishes of batches 40-41 that gain from the
// multicooker (the two stocks, the carrot-coconut soup, the two vegetable stews and the veal with vegetables). Everything
// goes under PRESSURE with at least 250 ml of liquid and below the PRESSURE MAX line (two thirds of the pot); the stocks
// are released naturally so the foam does not spurt; paprika is stirred in off the heat and the pot is deglazed so nothing
// sticks; crushed tomatoes go on top and are not stirred in; potatoes for the veal go in for a short second pressure stage
// and the peas after it. Times are conventional estimates (the owner's guide has no cooking chart). Not covered on purpose:
// the sauces, doughs, creams, pate, quiche bites, salmon, cake, moussaka (layered and baked) and the chicken in cream sauce
// (open-pan cooking, baking or sauces that must be stirred and reduced).
const variants = [
  {
    slug: "brown-veal-stock",
    minutes: 170,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5 and brown the bones in 2-3 batches for 5-6 minutes per side until deep brown. Lift each batch onto a plate. (For an even darker stock you can instead roast the bones in the oven as in the main recipe.)",
      "Cook the onions, carrots and celery in the rendered fat for 5 minutes, then stir in the tomato paste for 1 minute. Press STOP, pour in the wine and scrape the bottom well, so nothing sticks and no burn notice appears.",
      "Return the bones. Add the garlic, peppercorns, bay leaves, thyme and parsley and cover with cold water, without going above the PRESSURE MAX line (about 2.5-3 liters).",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 90 minutes. Let the pressure release naturally for 30 minutes, then turn the valve to VENT.",
      "Strain through a fine sieve lined with cheesecloth, cool quickly in a sink of iced water to below 5°C (41°F) and lift off the solid fat. For a demi-glace, return the strained stock to the pot, select SEAR/SAUTÉ at Hi 5 with the lid open and reduce by two thirds.",
    ],
    tip: "Pressure extracts in 90 minutes what takes 6-8 hours on the hob, and nothing boils away, so you get about 2.5 liters. Keep the liquid below the PRESSURE MAX line and always release naturally, because the fatty foam can spurt from the valve if you vent it at once.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5 и запечете костите на 2-3 порции по 5-6 минути от всяка страна, докато станат тъмнокафяви. Преместете всяка порция в чиния. (За още по-тъмен бульон можете вместо това да изпечете костите във фурна, както в основната рецепта.)",
        "Задушете лука, морковите и целината в отделената мазнина 5 минути, после разбъркайте доматеното пюре за 1 минута. Натиснете „STOP“, налейте виното и изстържете добре дъното, за да не залепне нищо и да не се появи съобщение за загаряне.",
        "Върнете костите. Добавете чесъна, черния пипер, дафиновите листа, мащерката и магданоза и залейте със студена вода, без да надвишавате линията „PRESSURE MAX“ (около 2,5-3 литра).",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 90 минути. Оставете налягането да спадне естествено 30 минути, после завъртете клапана на „VENT“.",
        "Прецедете през ситно сито, постлано с марля, охладете бързо в мивка с леден студ под 5°C и свалете втвърдената мазнина. За деми-гляс върнете прецедения бульон в тенджерата, изберете „SEAR/SAUTÉ“ на Hi 5 с отворен капак и го сведете до една трета.",
      ],
      tip: "Под налягане се извлича за 90 минути това, което на котлона отнема 6-8 часа, и нищо не се изпарява, така че получавате около 2,5 литра. Дръжте течността под линията „PRESSURE MAX“ и винаги оставяйте налягането да спада естествено, защото мазната пяна може да изскочи от клапана, ако го отворите веднага.",
    },
  },
  {
    slug: "light-chicken-stock",
    minutes: 90,
    programs: ["pressure"],
    steps: [
      "Rinse the wings and put them in the pot with the onions, carrots, celery, leek, peppercorns, bay leaves, parsley and thyme. Cover with cold water, without going above the PRESSURE MAX line (about 2.5 liters). Do not salt.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 40 minutes. Let the pressure release naturally for 20 minutes, then turn the valve to VENT.",
      "Strain through a fine sieve lined with cheesecloth without pressing. Cool quickly in a sink of iced water to below 5°C (41°F), lift off the fat and keep covered in the fridge for up to 3 days or freeze in portions.",
    ],
    tip: "The foam stays in the closed pot, so you do not need to skim, and the stock turns out rich in 40 minutes under pressure instead of 2 1/2 hours. A gentle natural release keeps it clear.",
    bg: {
      steps: [
        "Изплакнете крилцата и ги сложете в тенджерата с лука, морковите, целината, праза, черния пипер, дафиновите листа, магданоза и мащерката. Залейте със студена вода, без да надвишавате линията „PRESSURE MAX“ (около 2,5 литра). Не соляйте.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 40 минути. Оставете налягането да спадне естествено 20 минути, после завъртете клапана на „VENT“.",
        "Прецедете през ситно сито, постлано с марля, без да притискате. Охладете бързо в мивка с леден студ под 5°C, свалете мазнината и съхранявайте покрит в хладилник до 3 дни или замразете на порции.",
      ],
      tip: "Пяната остава в затворената тенджера, така че не е нужно да я сваляте, а бульонът става наситен за 40 минути под налягане вместо за 2 часа и половина. Леката естествена декомпресия го пази бистър.",
    },
  },
  {
    slug: "carrot-coconut-soup",
    minutes: 40,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and cook the onion for 4-5 minutes until soft. Add the garlic, ginger and cumin and cook for 1 minute.",
      "Add the carrots and the broth (the liquid must be at least 1 cup / 250 ml). Close the lid, valve to SEAL, slider to PRESSURE, Hi, 6 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Blend the soup smooth with an immersion blender, taking care not to scratch the non-stick pot (or blend in batches in a blender with the lid vented, as hot liquid expands).",
      "Stir in the coconut milk (keeping 2 tbsp for serving), select SEAR/SAUTÉ at Lo 1 and warm for 3-4 minutes without boiling. Press STOP, add the lemon juice, salt and pepper, and serve with a swirl of the reserved coconut milk and the parsley.",
    ],
    tip: "Coconut milk goes in after the pressure stage, because it can split under high pressure and heat. Carrots cook through in 6 minutes, so the whole soup is ready in 40 minutes with very little attention.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и задушете лука 4-5 минути до омекване. Добавете чесъна, джинджифила и кимиона и гответе 1 минута.",
        "Добавете морковите и бульона (течността трябва да е поне 1 чаша / 250 мл). Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 6 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Пасирайте супата до гладко със пасатор, като внимавате да не надраскате тенджерата с незалепващо покритие (или пасирайте на порции в блендер с леко отворен капак, защото горещата течност се разширява).",
        "Добавете кокосовото мляко (оставете 2 с.л. за сервиране), изберете „SEAR/SAUTÉ“ на Lo 1 и затоплете 3-4 минути, без да кипва. Натиснете „STOP“, добавете лимоновия сок, солта и пипера и сервирайте с вихър от оставеното кокосово мляко и магданоза.",
      ],
      tip: "Кокосовото мляко се добавя след налягането, защото може да се пресече при високо налягане и топлина. Морковите омекват за 6 минути, така че цялата супа е готова за 40 минути с много малко грижи.",
    },
  },
  {
    slug: "grah-yahnia",
    minutes: 35,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and cook the onion and carrots for 5 minutes until soft. Stir in the tomato paste for 1 minute.",
      "Press STOP and stir in the paprika for 20 seconds (it burns easily on a hot pot). Pour in 1/2 cup (120 ml) of the hot water and scrape the bottom well, so nothing sticks and no burn notice appears.",
      "Add the potatoes, the peas (no need to thaw them if frozen), 1 tsp salt and the remaining 1 cup (250 ml) hot water, so there is 1 1/2 cups (370 ml) of liquid in all.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 5 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Stir in the dill and parsley. If the stew is too thin, select SEAR/SAUTÉ at Hi 5 with the lid open and boil for 3-4 minutes. Season with salt and pepper and let it stand for 10 minutes before serving.",
    ],
    tip: "Peas and potatoes need only 5 minutes under pressure, so the stew keeps its shape and colour. The 1 1/2 cups of liquid are enough to build pressure, and thickening at the end with the lid open gives the right Bulgarian consistency.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и задушете лука и морковите 5 минути до омекване. Разбъркайте доматеното пюре за 1 минута.",
        "Натиснете „STOP“ и вмесете червения пипер за 20 секунди (изгаря лесно в горещата тенджера). Налейте 1/2 чаша (120 мл) от горещата вода и изстържете добре дъното, за да не залепне нищо и да не се появи съобщение за загаряне.",
        "Добавете картофите, граха (не е нужно да се размразява, ако е замразен), 1 ч.л. сол и останалата 1 чаша (250 мл) гореща вода, така че общо течността да е 1 1/2 чаши (370 мл).",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 5 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Добавете копъра и магданоза. Ако яхнията е твърде рядка, изберете „SEAR/SAUTÉ“ на Hi 5 с отворен капак и я варете 3-4 минути. Овкусете със сол и пипер и оставете да почине 10 минути преди сервиране.",
      ],
      tip: "Грахът и картофите се нуждаят само от 5 минути под налягане, така че яхнията запазва формата и цвета си. 1 1/2 чаши течност са достатъчни за налягането, а сгъстяването накрая с отворен капак дава правилната българска консистенция.",
    },
  },
  {
    slug: "kartofena-yahnia",
    minutes: 35,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and cook the onion and carrots for 5 minutes until soft. Stir in the tomato paste for 1 minute.",
      "Press STOP and stir in the paprika for 20 seconds (it burns easily on a hot pot). Pour in 1/2 cup (120 ml) of the hot water and scrape the bottom well, so nothing sticks and no burn notice appears.",
      "Add the potatoes, savory, bay leaf, 1 tsp salt and the remaining 1 cup (250 ml) hot water, so there is 1 1/2 cups (370 ml) of liquid in all.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 6 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Remove the bay leaf, stir in the garlic and press a few potato cubes against the side to thicken the sauce. If it is too thin, select SEAR/SAUTÉ at Hi 5 with the lid open and boil for 3-4 minutes. Season, sprinkle with the parsley and let it stand for 10 minutes.",
    ],
    tip: "Potato cubes of 4 cm are tender after 6 minutes under pressure and hold their shape. The garlic goes in at the end so it stays fresh, and a few mashed potato cubes thicken the sauce without flour.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и задушете лука и морковите 5 минути до омекване. Разбъркайте доматеното пюре за 1 минута.",
        "Натиснете „STOP“ и вмесете червения пипер за 20 секунди (изгаря лесно в горещата тенджера). Налейте 1/2 чаша (120 мл) от горещата вода и изстържете добре дъното, за да не залепне нищо и да не се появи съобщение за загаряне.",
        "Добавете картофите, чубрицата, дафиновия лист, 1 ч.л. сол и останалата 1 чаша (250 мл) гореща вода, така че общо течността да е 1 1/2 чаши (370 мл).",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 6 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Извадете дафиновия лист, добавете чесъна и притиснете няколко кубчета картоф към стената, за да се сгъсти сосът. Ако е твърде рядък, изберете „SEAR/SAUTÉ“ на Hi 5 с отворен капак и го варете 3-4 минути. Овкусете, поръсете с магданоза и оставете да почине 10 минути.",
      ],
      tip: "Кубчета картоф от 4 см омекват за 6 минути под налягане и запазват формата си. Чесънът се добавя накрая, за да остане свеж, а няколко намачкани кубчета сгъстяват соса без брашно.",
    },
  },
  {
    slug: "teleshko-sas-zelenchutsi",
    minutes: 80,
    programs: ["sear", "pressure"],
    steps: [
      "Pat the veal dry and season with 1 1/2 tsp salt and pepper. With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and brown the veal in 2-3 batches for 4-5 minutes each, then lift it onto a plate.",
      "Cook the onions, carrots and pepper for 5 minutes, then stir in the tomato paste for 1 minute. Press STOP and stir in the paprika for 20 seconds. Pour in the wine and scrape the bottom well, so nothing sticks and no burn notice appears.",
      "Return the veal with its juices and add the bay leaves, savory and 1 cup (250 ml) of the hot water. Pour the crushed tomatoes over the top and do not stir them in, so they do not settle on the bottom and trigger the burn notice.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 20 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Add the potatoes and 1/2 cup (120 ml) of the hot water and stir. Close the lid, valve to SEAL, PRESSURE, Hi, 4 minutes, then turn the valve to VENT to release the pressure at once.",
      "Stir in the peas, select SEAR/SAUTÉ at Hi 5 with the lid open and simmer for 4-5 minutes until the peas are tender and the sauce has thickened. Remove the bay leaves, season, sprinkle with the parsley and let it stand for 10 minutes.",
    ],
    tip: "Veal shoulder becomes fork-tender in 20 minutes under pressure instead of 1 1/2 hours on the hob. The potatoes go in for a short second stage so they stay whole, and the peas only at the end to keep their colour.",
    bg: {
      steps: [
        "Подсушете телешкото и го овкусете с 1 1/2 ч.л. сол и пипер. С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и запечете телешкото на 2-3 порции по 4-5 минути, после го вдигнете в чиния.",
        "Задушете лука, морковите и чушката 5 минути, после разбъркайте доматеното пюре за 1 минута. Натиснете „STOP“ и вмесете червения пипер за 20 секунди. Налейте виното и изстържете добре дъното, за да не залепне нищо и да не се появи съобщение за загаряне.",
        "Върнете телешкото със соковете му и добавете дафиновите листа, чубрицата и 1 чаша (250 мл) от горещата вода. Излейте натрошените домати отгоре и не ги разбърквайте, за да не се утаят на дъното и да не задействат съобщението за загаряне.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 20 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Добавете картофите и 1/2 чаша (120 мл) от горещата вода и разбъркайте. Затворете капака, клапан на „SEAL“, „PRESSURE“, Hi, 4 минути, после завъртете клапана на „VENT“, за да освободите налягането веднага.",
        "Добавете граха, изберете „SEAR/SAUTÉ“ на Hi 5 с отворен капак и къкрете 4-5 минути, докато грахът омекне и сосът се сгъсти. Извадете дафиновите листа, овкусете, поръсете с магданоза и оставете да почине 10 минути.",
      ],
      tip: "Телешката плешка омеква от вилица за 20 минути под налягане вместо за 1 час и половина на котлона. Картофите влизат за кратък втори етап, за да останат цели, а грахът чак накрая, за да запази цвета си.",
    },
  },
];

saveVariants(variants);
