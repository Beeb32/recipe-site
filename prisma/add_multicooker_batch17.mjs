import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 17 (4 recipes): the dishes of batches 42-43 that gain from the
// multicooker (the vegetable stock, the green bean stew, the cream of zucchini soup and the beef stroganoff). Everything
// goes under PRESSURE with at least 250 ml of liquid and below the PRESSURE MAX line (two thirds of the pot); the stock is
// released naturally so the foam does not spurt; paprika is stirred in off the heat and the pot is deglazed so nothing
// sticks; crushed tomatoes go on top and are not stirred in; cream, sour cream and the flour thickener go in only after
// the pressure stage. The stroganoff uses beef chuck under pressure (sirloin would turn tough: for sirloin use the main
// recipe or simmer it for 5 minutes with the lid open). Times are conventional estimates (the owner's guide has no cooking
// chart). Not covered on purpose: the sauces, doughs, creams, desserts, the pasta dough, the roast pork loin, the roasted
// vegetables and the gravy (open-pan cooking, baking or sauces that must be stirred and reduced).
const variants = [
  {
    slug: "vegetable-stock",
    minutes: 55,
    programs: ["pressure"],
    steps: [
      "Put the onions, carrots, celery, leek, mushrooms, garlic, tomato paste, bay leaves, peppercorns, parsley and thyme in the pot and cover with cold water, without going above the PRESSURE MAX line (about 2-2.5 liters).",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 25 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Strain through a fine sieve lined with cheesecloth without pressing, and discard the vegetables. Do not add salt, so the stock can be reduced or seasoned in the dish where it is used.",
      "Cool quickly in a sink of iced water to below 5°C (41°F), then keep covered in the fridge for up to 4 days, or freeze for 3 months.",
    ],
    tip: "Under pressure the vegetables give all their flavour in 25 minutes instead of an hour of simmering, and the stock stays clear because it never boils. Natural release keeps it from foaming up through the valve. For a deeper, sweeter stock, brown the onions and carrots for 5 minutes on SEAR/SAUTÉ Hi 5 first.",
    bg: {
      steps: [
        "Сложете лука, морковите, целината, праза, гъбите, чесъна, доматеното пюре, дафиновите листа, черния пипер, магданоза и мащерката в тенджерата и залейте със студена вода, без да надвишавате линията „PRESSURE MAX“ (около 2-2,5 литра).",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 25 минути. Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“.",
        "Прецедете през ситно сито, постлано с марля, без да притискате, и изхвърлете зеленчуците. Не добавяйте сол, за да може бульонът да се свива или да се овкусява в ястието, в което ще се ползва.",
        "Охладете бързо в мивка с леден студ под 5°C, после пазете покрит в хладилник до 4 дни или замразете за 3 месеца.",
      ],
      tip: "Под налягане зеленчуците отдават целия си вкус за 25 минути вместо за час къкрене, а бульонът остава бистър, защото никога не кипи. Естественото спадане на налягането не позволява да запени и да изхвърчи през клапана. За по-наситен и по-сладък бульон първо запечете лука и морковите 5 минути на „SEAR/SAUTÉ“ Hi 5.",
    },
  },
  {
    slug: "zelen-fasul-yahnia",
    minutes: 35,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and cook the onion for 5 minutes until soft and golden. Add the garlic for 1 minute and stir in the tomato paste for 1 minute.",
      "Press STOP and stir in the paprika for 20 seconds (it burns easily on a hot pot). Pour in 1/2 cup (120 ml) of the hot water and scrape the bottom well, so nothing sticks and no burn notice appears.",
      "Add the green beans, potatoes, summer savory, 1 tsp salt, pepper and the remaining 1 cup (250 ml) hot water, so there is 1 1/2 cups (370 ml) of liquid in all. Spoon the crushed tomatoes on top and do not stir them in.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 8 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Stir gently and add the parsley. If the stew is too thin, select SEAR/SAUTÉ at Hi 5 with the lid open and boil for 3-4 minutes. Taste for salt and let it stand for 10 minutes before serving.",
    ],
    tip: "Green beans cut at 4 cm and potato cubes of 3 cm both become tender in 8 minutes under pressure, which is how soft the Bulgarian stew should be. Crushed tomatoes go on top without stirring so they cannot stick to the bottom and trigger a burn notice.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и задушете лука 5 минути до омекване и златисто. Добавете чесъна за 1 минута и разбъркайте доматеното пюре за 1 минута.",
        "Натиснете „STOP“ и вмесете червения пипер за 20 секунди (изгаря лесно в горещата тенджера). Налейте 1/2 чаша (120 мл) от горещата вода и изстържете добре дъното, за да не залепне нищо и да не се появи съобщение за загаряне.",
        "Добавете зеления фасул, картофите, чубрицата, 1 ч.л. сол, пипера и останалата 1 чаша (250 мл) гореща вода, така че общо течността да е 1 1/2 чаши (370 мл). Сложете натрошените домати отгоре с лъжица и не ги разбърквайте.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 8 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Разбъркайте внимателно и добавете магданоза. Ако яхнията е твърде рядка, изберете „SEAR/SAUTÉ“ на Hi 5 с отворен капак и я варете 3-4 минути. Опитайте за сол и оставете да почине 10 минути преди сервиране.",
      ],
      tip: "Зеленият фасул на парчета по 4 см и картофите на кубчета по 3 см омекват за 8 минути под налягане, а точно толкова мека трябва да е българската яхния. Натрошените домати се слагат отгоре без бъркане, за да не залепнат на дъното и да не предизвикат съобщение за загаряне.",
    },
  },
  {
    slug: "zucchini-cream-soup",
    minutes: 35,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, melt the butter and cook the onion for 4-5 minutes until soft and translucent. Add the garlic and cook for 1 minute.",
      "Add the potato, zucchini, broth (the liquid must be at least 1 cup / 250 ml) and 1/2 tsp of salt. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 4 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Blend the soup smooth with an immersion blender, taking care not to scratch the non-stick pot (or blend in batches in a blender with the lid vented, as hot liquid expands).",
      "Stir in the cream and half of the dill, select SEAR/SAUTÉ at Lo 1 and warm for 2-3 minutes without boiling. Press STOP, season with salt and pepper, and serve topped with the remaining dill.",
    ],
    tip: "Zucchini and diced potato are completely soft after only 4 minutes under pressure, so the soup keeps its fresh green colour and the whole pot is ready in 35 minutes. Cream goes in after the pressure stage, so it cannot split.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, стопете маслото и задушете лука 4-5 минути до омекване и прозрачност. Добавете чесъна и гответе 1 минута.",
        "Добавете картофа, тиквичките, бульона (течността трябва да е поне 1 чаша / 250 мл) и 1/2 ч.л. сол. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 4 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Пасирайте супата до гладко с пасатор, като внимавате да не надраскате тенджерата с незалепващо покритие (или пасирайте на порции в блендер с леко отворен капак, защото горещата течност се разширява).",
        "Добавете сметаната и половината копър, изберете „SEAR/SAUTÉ“ на Lo 1 и затоплете 2-3 минути, без да кипва. Натиснете „STOP“, овкусете със сол и пипер и сервирайте поръсена с останалия копър.",
      ],
      tip: "Тиквичките и картофът на кубчета омекват напълно само за 4 минути под налягане, така че супата запазва свежия си зелен цвят, а цялата тенджера е готова за 35 минути. Сметаната се добавя след налягането, за да не се пресече.",
    },
  },
  {
    slug: "beef-stroganoff",
    minutes: 60,
    programs: ["sear", "pressure"],
    steps: [
      "Cut 1 1/2 lb (680 g) of beef chuck (instead of sirloin) into strips 5 cm (2 in) long and 1.5 cm (1/2 in) thick, pat them dry and season with salt and pepper. With the lid open, select SEAR/SAUTÉ at Hi 5, heat 2 tbsp of the oil and brown the beef in 3 batches for 2 minutes per batch. Lift each batch onto a plate.",
      "Add the remaining oil and the butter and cook the onion for 4 minutes, then add the mushrooms and cook for 5 minutes until their liquid has evaporated. Stir in the tomato paste for 1 minute.",
      "Press STOP and pour in the broth with 1/4 cup (60 ml) of water, scraping up the browned bits from the bottom so nothing sticks and no burn notice appears (the liquid must be at least 1 cup / 250 ml). Return the beef and its juices.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 12 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT. Meanwhile cook the egg noodles in a separate pot of salted boiling water according to the package.",
      "Whisk the flour with 3 tbsp of cold water. Select SEAR/SAUTÉ at Hi 5 with the lid open, stir in the mustard and the flour mixture and simmer for 3-4 minutes until the sauce thickens.",
      "Press STOP, let the pot stand for 1 minute and stir in the sour cream until smooth, without boiling. Taste for salt and pepper, and serve over the noodles with the parsley.",
    ],
    tip: "Under pressure the cheaper chuck becomes as tender as sirloin in 12 minutes, and the multicooker does the browning and the sauce in one pot. Flour and sour cream go in only after the pressure stage, because thickeners cause a burn notice and the cream would split. If you use sirloin, skip the pressure stage and simmer the strips in the sauce for 5 minutes with the lid open.",
    bg: {
      steps: [
        "Нарежете 680 г телешка плешка (вместо бонфиле) на ивици 5 см дълги и 1,5 см дебели, подсушете ги и ги овкусете със сол и пипер. С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте 2 с.л. от олиото и запечете месото на 3 порции по 2 минути. Преместете всяка порция в чиния.",
        "Добавете останалото олио и маслото и задушете лука 4 минути, после добавете гъбите и гответе 5 минути, докато изпарят водата си. Разбъркайте доматеното пюре за 1 минута.",
        "Натиснете „STOP“ и налейте бульона с 1/4 чаша (60 мл) вода, като остъргвате покафенелите частици от дъното, за да не залепне нищо и да не се появи съобщение за загаряне (течността трябва да е поне 1 чаша / 250 мл). Върнете месото със соковете му.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 12 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“. Междувременно сварете яйчения нудълс в отделна тенджера с осолена вряща вода според опаковката.",
        "Разбийте брашното с 3 с.л. студена вода. Изберете „SEAR/SAUTÉ“ на Hi 5 с отворен капак, добавете горчицата и брашнената смес и къкрете 3-4 минути, докато сосът се сгъсти.",
        "Натиснете „STOP“, оставете тенджерата да постои 1 минута и вмесете заквасената сметана до гладко, без да кипва. Опитайте за сол и пипер и сервирайте върху нудълса с магданоза.",
      ],
      tip: "Под налягане по-евтината плешка омеква като бонфиле за 12 минути, а мултикукърът запича месото и прави соса в една тенджера. Брашното и заквасената сметана се добавят чак след налягането, защото сгъстителите предизвикват съобщение за загаряне, а сметаната би се пресекла. Ако ползвате бонфиле, пропуснете налягането и го къкрете в соса 5 минути с отворен капак.",
    },
  },
];

saveVariants(variants);
