import { prisma } from "./translate-lib.mjs";

// Pilot: Ninja Foodi MAX SmartLid (OL650) versions for 10 existing recipes. Facts taken from the OL650 owner's guide:
// at least 250 ml liquid for pressure cooking, never past the PRESSURE MAX line, expanding foods (rice, beans, grains,
// split lentils) no more than half full, no pasta/noodles under pressure (they foam and clog the valve), Sear/Sauté
// levels LO 1-4 and Hi 5, release by natural release or by turning the valve to VENT. The guide has no cooking-time
// chart, so every time below is a conventional pressure-cooking estimate (Hi pressure) and is labelled as such on the site.
// "minutes" = estimated total machine time including heating up, pressurising and pressure release.
const variants = [
  {
    slug: "simple-lentil-soup",
    minutes: 35,
    programs: ["sear", "pressure"],
    steps: [
      "Leave the lid open, select SEAR/SAUTÉ (level 3) and add 1 tbsp oil. Cook the onion, carrots and garlic for 5 minutes, then stir in the cumin for 30 seconds. Press START/STOP to turn it off.",
      "Rinse the red lentils well. Add them to the pot with the vegetable broth and 1 tsp oil (it reduces foaming). The pot must be no more than half full.",
      "Close the lid, turn the valve to SEAL, move the slider to PRESSURE, choose Hi and set 8 minutes. Press START/STOP.",
      "When the time is up, let the pressure release naturally for 10 minutes, then turn the valve to VENT to release the rest.",
      "Open the lid, stir, and season with salt. For a thicker soup, mash a few spoonfuls of lentils against the side of the pot.",
    ],
    tip: "Lentils foam under pressure: keep the pot under half full, use natural release for the first 10 minutes and keep the anti-clog cap clean.",
    bg: {
      steps: [
        "Оставете капака отворен, изберете „SEAR/SAUTÉ“ (ниво 3) и добавете 1 с.л. олио. Задушете лука, морковите и чесъна 5 минути, после добавете кимиона за 30 секунди. Натиснете „START/STOP“, за да изключите.",
        "Измийте добре червената леща. Добавете я в тенджерата със зеленчуковия бульон и 1 ч.л. олио (намалява пяната). Тенджерата трябва да е пълна най-много до половината.",
        "Затворете капака, завъртете клапана на „SEAL“, преместете плъзгача на „PRESSURE“, изберете Hi и задайте 8 минути. Натиснете „START/STOP“.",
        "Когато времето изтече, оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“, за да излезе остатъкът.",
        "Отворете капака, разбъркайте и овкусете със сол. За по-гъста супа намачкайте няколко лъжици леща о стената на тенджерата.",
      ],
      tip: "Лещата пени под налягане: дръжте тенджерата пълна под половината, използвайте естествено освобождаване първите 10 минути и поддържайте капачката срещу запушване чиста.",
    },
  },
  {
    slug: "simple-chicken-soup",
    minutes: 40,
    programs: ["pressure", "sear"],
    steps: [
      "Put the chicken breasts, carrots, celery, onion, bay leaf and chicken broth in the pot. Do not fill past the PRESSURE MAX line.",
      "Close the lid, turn the valve to SEAL, move the slider to PRESSURE, choose Hi and set 8 minutes. Press START/STOP.",
      "When the time is up, turn the valve to VENT for a quick release. When the display shows OPN LID, open the lid.",
      "Lift out the chicken and shred it. Move the slider to AIR FRY/HOB, select SEAR/SAUTÉ (level 4) and bring the soup to a simmer.",
      "Add the egg noodles and cook with the lid open for 6-8 minutes until tender. Return the chicken, remove the bay leaf and season with salt and pepper.",
    ],
    tip: "Never pressure cook the noodles: pasta foams and can clog the pressure valve. Add them after the pressure is released.",
    bg: {
      steps: [
        "Сложете пилешките гърди, морковите, целината, лука, дафиновия лист и пилешкия бульон в тенджерата. Не пълнете над линията „PRESSURE MAX“.",
        "Затворете капака, завъртете клапана на „SEAL“, преместете плъзгача на „PRESSURE“, изберете Hi и задайте 8 минути. Натиснете „START/STOP“.",
        "Когато времето изтече, завъртете клапана на „VENT“ за бързо освобождаване. Когато дисплеят покаже „OPN LID“, отворете капака.",
        "Извадете пилешкото и го накъсайте. Преместете плъзгача на „AIR FRY/HOB“, изберете „SEAR/SAUTÉ“ (ниво 4) и доведете супата до леко кипване.",
        "Добавете яйчните фиде и варете с отворен капак 6-8 минути до омекване. Върнете пилешкото, извадете дафиновия лист и овкусете със сол и пипер.",
      ],
      tip: "Никога не гответе фидето под налягане: пастата пени и може да запуши клапана. Добавете го, след като налягането е освободено.",
    },
  },
  {
    slug: "hearty-beef-stew",
    minutes: 85,
    programs: ["sear", "pressure"],
    steps: [
      "Pat the beef dry and toss it in the flour. With the lid open, select SEAR/SAUTÉ at Hi 5 and let the pot heat for 3 minutes. Add 1 tbsp oil and brown the beef in 2-3 batches, about 2 minutes per side. Set aside.",
      "Add the onion and cook 3 minutes. Pour in the red wine, scrape up all the browned bits from the bottom of the pot and boil for 2 minutes. Press START/STOP.",
      "Stir in the tomato paste, then add 2 1/2 cups (600 ml) of beef broth (less than the oven version, because nothing evaporates under pressure) and return the beef to the pot.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 30 minutes. Press START/STOP.",
      "Let the pressure release naturally for 10 minutes, then turn the valve to VENT. Open the lid and add the potatoes and carrots, cut into big chunks.",
      "Close, SEAL, PRESSURE Hi for 4 minutes, then release with VENT.",
      "If the stew is thin, select SEAR/SAUTÉ (level 4) and simmer uncovered for 5 minutes. Season to taste.",
    ],
    tip: "Adding the potatoes and carrots in a second short stage keeps them whole instead of turning to mush.",
    bg: {
      steps: [
        "Подсушете телешкото и го оваляйте в брашното. С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5 и оставете тенджерата да се загрее 3 минути. Добавете 1 с.л. олио и запечете телешкото на 2-3 порции, около 2 минути от всяка страна. Оставете настрана.",
        "Добавете лука и гответе 3 минути. Налейте червеното вино, изстържете всички зачервени парченца от дъното и оставете да къкри 2 минути. Натиснете „START/STOP“.",
        "Добавете доматеното пюре, после 2 1/2 чаши (600 мл) телешки бульон (по-малко, отколкото във фурната, защото под налягане нищо не се изпарява) и върнете телешкото в тенджерата.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 30 минути. Натиснете „START/STOP“.",
        "Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“. Отворете капака и добавете картофите и морковите, нарязани на едри парчета.",
        "Затворете, „SEAL“, „PRESSURE“ Hi за 4 минути, после освободете налягането с „VENT“.",
        "Ако яхнията е рядка, изберете „SEAR/SAUTÉ“ (ниво 4) и варете без капак 5 минути. Овкусете на вкус.",
      ],
      tip: "Картофите и морковите във втори кратък етап остават цели, вместо да се разпаднат.",
    },
  },
  {
    slug: "hungarian-goulash",
    minutes: 85,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 3), melt the lard and cook the onions for 10-12 minutes, stirring, until deeply softened and golden.",
      "Press START/STOP to turn the heat off and wait 1 minute. Stir in the paprika, caraway and garlic for 30 seconds - paprika scorches easily and turns bitter on direct heat.",
      "Add the beef, tomato and bell pepper, then pour in 6 cups (1.4 L) of beef broth, scraping the bottom of the pot well so nothing sticks and burns.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 25 minutes. Press START/STOP.",
      "Let the pressure release naturally for 10 minutes, then turn the valve to VENT. Open the lid, add the potatoes, close again and cook at PRESSURE Hi for 3 minutes, then release with VENT.",
      "Mix the flour, egg and a pinch of salt into a stiff dough. Select SEAR/SAUTÉ (level 4), bring the soup to a boil, pinch pea-sized pieces of dough into it and cook, lid open, for 6-8 minutes until they float.",
      "Season with salt and pepper before serving.",
    ],
    tip: "Pressure cooking loses almost no liquid, so 6 cups of broth give the same brothy gulyás soup as 8 cups simmered on the hob.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 3), разтопете мазнината и гответе лука 10-12 минути, като бъркате, докато стане дълбоко мек и златист.",
        "Натиснете „START/STOP“, за да изключите нагряването, и изчакайте 1 минута. Добавете червения пипер, кимиона и чесъна за 30 секунди - червеният пипер лесно загаря и става горчив на директен огън.",
        "Добавете телешкото, домата и чушката, после налейте 6 чаши (1,4 л) телешки бульон, като изстържете добре дъното на тенджерата, за да не залепне и загори нищо.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 25 минути. Натиснете „START/STOP“.",
        "Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“. Отворете капака, добавете картофите, затворете отново и гответе на „PRESSURE“ Hi 3 минути, после освободете налягането с „VENT“.",
        "Омесете брашното, яйцето и щипка сол на твърдо тесто. Изберете „SEAR/SAUTÉ“ (ниво 4), доведете супата до кипване, късайте парченца тесто колкото грахово зърно и гответе с отворен капак 6-8 минути, докато изплуват.",
        "Овкусете със сол и пипер преди сервиране.",
      ],
      tip: "Под налягане почти не се губи течност, затова 6 чаши бульон дават същата бульонна гулаш супа като 8 чаши, варени на котлон.",
    },
  },
  {
    slug: "pulled-pork-sandwiches",
    minutes: 100,
    programs: ["pressure", "airfry"],
    steps: [
      "Rub the pork shoulder with the mustard, then coat with the paprika, brown sugar, salt and pepper. Cut the pork into 3-4 large chunks so it fits in the pot and cooks evenly.",
      "Scatter the sliced onion over the bottom of the pot and pour in 1 cup (250 ml) of water or broth. Put the pork on top.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 60 minutes. Press START/STOP.",
      "Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Lift out the pork and shred it with two forks, stirring in a few spoonfuls of the cooking liquid, then toss with the barbecue sauce.",
      "Optional, for crisp edges: spread the shredded pork (before adding the sauce) in the Cook & Crisp Basket, slide to AIR FRY/HOB, AIR FRY at 200°C for 5 minutes, then toss with the sauce.",
      "Pile onto the buns and top with coleslaw.",
    ],
    tip: "No time pressure? Use SLOW COOK (LO) for 8 hours instead - same result as the original slow cooker recipe.",
    bg: {
      steps: [
        "Намажете плешката с горчицата, после я обсипете с червения пипер, кафявата захар, солта и черния пипер. Нарежете месото на 3-4 големи парчета, за да се побере в тенджерата и да се готви равномерно.",
        "Разпръснете нарязания лук по дъното на тенджерата и налейте 1 чаша (250 мл) вода или бульон. Сложете месото отгоре.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 60 минути. Натиснете „START/STOP“.",
        "Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“.",
        "Извадете месото и го разкъсайте с две вилици, като добавите няколко лъжици от течността от готвенето, после го смесете с барбекю сос.",
        "По желание, за хрупкави краища: разстелете разкъсаното месо (преди соса) в кошницата „Cook & Crisp“, преместете плъзгача на „AIR FRY/HOB“, „AIR FRY“ на 200°C за 5 минути, после смесете със соса.",
        "Натрупайте върху питките и украсете със салата коулслоу.",
      ],
      tip: "Не бързате ли? Използвайте „SLOW COOK“ (LO) 8 часа - същият резултат като в оригиналната рецепта за бавно готвене.",
    },
  },
  {
    slug: "kavarma",
    minutes: 65,
    programs: ["sear", "pressure"],
    steps: [
      "Season the pork with salt and pepper. With the lid open, select SEAR/SAUTÉ at Hi 5, heat the pot for 3 minutes, add the sunflower oil and brown the pork in 2 batches, about 3 minutes per side. Set aside.",
      "Lower to level 3 and cook the leeks and garlic for 3 minutes, then add the red pepper and mushrooms and cook 3 minutes more.",
      "Add the tomatoes, bay leaves and chubritsa, pour in the white wine and boil for 2 minutes, scraping up everything from the bottom.",
      "Return the pork and add 1/2 cup (120 ml) of water, so there are at least 250 ml of liquid in total. Stir and press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 20 minutes. Press START/STOP.",
      "Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "If the sauce is thin, select SEAR/SAUTÉ (level 4) and simmer uncovered for 5-8 minutes. Discard the bay leaves, garnish with parsley and serve with crusty bread.",
    ],
    tip: "Mushrooms and tomatoes release a lot of water while cooking, so the sauce stays generous even with little added liquid.",
    bg: {
      steps: [
        "Овкусете свинското със сол и пипер. С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте тенджерата 3 минути, добавете слънчогледовото олио и запечете месото на 2 порции, около 3 минути от всяка страна. Оставете настрана.",
        "Намалете на ниво 3 и задушете праза и чесъна 3 минути, после добавете червената чушка и гъбите и гответе още 3 минути.",
        "Добавете доматите, дафиновите листа и чубрицата, налейте бялото вино и оставете да къкри 2 минути, като изстържете всичко от дъното.",
        "Върнете месото и добавете 1/2 чаша (120 мл) вода, така че общо да има поне 250 мл течност. Разбъркайте и натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 20 минути. Натиснете „START/STOP“.",
        "Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Ако соса е рядък, изберете „SEAR/SAUTÉ“ (ниво 4) и варете без капак 5-8 минути. Извадете дафиновите листа, украсете с магданоз и сервирайте с хрупкав хляб.",
      ],
      tip: "Гъбите и доматите пускат много вода по време на готвенето, така че соса остава обилен дори с малко добавена течност.",
    },
  },
  {
    slug: "butter-chicken",
    minutes: 40,
    programs: ["sear", "pressure"],
    steps: [
      "Marinate the chicken as in the main recipe (at least 30 minutes).",
      "With the lid open, select SEAR/SAUTÉ (level 4), melt the butter and cook the onion for 4 minutes. Add the remaining garlic and ginger for 1 minute, then the remaining garam masala for 30 seconds.",
      "Pour in 1/2 cup (120 ml) of water and scrape the bottom of the pot clean. Add the crushed tomatoes, then lay the marinated chicken on top. Do not stir. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 6 minutes. Press START/STOP. Release with VENT when finished.",
      "Lift the chicken out with a slotted spoon into a bowl. Blend the sauce smooth with an immersion blender (keep the blades off the non-stick surface) or in a blender.",
      "Select SEAR/SAUTÉ (level 3), stir in the cream, sugar and chicken and simmer for 5 minutes. Crush the kasuri methi between your palms and stir it in with salt to taste.",
    ],
    tip: "Do not stir the tomatoes into the bottom of the pot before pressurising: a thick layer on the base can scorch and stop the pot from building pressure. For the smoky tandoor edge of the original, give the cooked chicken 5 minutes in the Cook & Crisp Basket on AIR FRY at 220°C before returning it to the sauce.",
    bg: {
      steps: [
        "Мариновайте пилето както в основната рецепта (поне 30 минути).",
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), разтопете маслото и задушете лука 4 минути. Добавете останалия чесън и джинджифил за 1 минута, после останалата гарам масала за 30 секунди.",
        "Налейте 1/2 чаша (120 мл) вода и изстържете дъното на тенджерата. Добавете счупените домати, после наредете мариновеното пиле отгоре. Не разбърквайте. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 6 минути. Натиснете „START/STOP“. Когато свърши, освободете налягането с „VENT“.",
        "Извадете пилето с шумиера в купа. Пасирайте соса до гладко с потопяем пасатор (пазете ножовете от незалепващата повърхност) или в блендер.",
        "Изберете „SEAR/SAUTÉ“ (ниво 3), добавете сметаната, захарта и пилето и варете 5 минути. Натрошете касури метхи между дланите си и го добавете със сол на вкус.",
      ],
      tip: "Не бъркайте доматите по дъното на тенджерата преди налягането: дебел слой на дъното може да загори и да не позволи на уреда да набере налягане. За опушения тандур ръб на оригинала сложете готовото пиле за 5 минути в кошницата „Cook & Crisp“ на „AIR FRY“ 220°C, преди да го върнете в соса.",
    },
  },
  {
    slug: "ukrainian-borscht",
    minutes: 75,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4), heat half the oil and cook the grated beets with the vinegar for 5 minutes. Remove them to a bowl.",
      "Add the remaining oil, the onion and carrots and cook 4 minutes, then stir in the tomato paste for 2 minutes and add it to the beets. Press START/STOP.",
      "Put the beef in the pot with 6 cups (1.4 L) of water and scrape the bottom. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 25 minutes.",
      "Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Open the lid and add the potatoes, cabbage, bay leaves, garlic and the beet mixture. Close, SEAL, PRESSURE Hi for 2 minutes, then release with VENT.",
      "Season with salt and pepper, remove the bay leaves, stir in most of the dill and serve with sour cream and the remaining dill.",
    ],
    tip: "The beets go in at the end so they stay bright red; the vinegar fixes the colour. Do not pressure cook the cabbage longer than 2 minutes or it turns to mush.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте половината олио и задушете настърганото цвекло с оцета 5 минути. Преместете го в купа.",
        "Добавете останалото олио, лука и морковите и гответе 4 минути, после добавете доматеното пюре за 2 минути и го смесете с цвеклото. Натиснете „START/STOP“.",
        "Сложете телешкото в тенджерата с 6 чаши (1,4 л) вода и изстържете дъното. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 25 минути.",
        "Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Отворете капака и добавете картофите, зелето, дафиновите листа, чесъна и сместа с цвекло. Затворете, „SEAL“, „PRESSURE“ Hi 2 минути, после освободете налягането с „VENT“.",
        "Овкусете със сол и пипер, извадете дафиновите листа, добавете голяма част от копъра и сервирайте със заквасена сметана и останалия копър.",
      ],
      tip: "Цвеклото влиза накрая, за да остане ярко червено; оцетът фиксира цвета. Не гответе зелето под налягане повече от 2 минути, иначе се разпада.",
    },
  },
  {
    slug: "osso-buco-alla-milanese",
    minutes: 95,
    programs: ["sear", "pressure"],
    steps: [
      "Nick the thin membrane around each shank in a few places, season with salt and pepper and dredge lightly in the flour.",
      "With the lid open, select SEAR/SAUTÉ at Hi 5 and heat the pot for 3 minutes. Add 1 tbsp of the butter and the olive oil and brown the shanks, 2 at a time, 3-4 minutes per side. Set aside.",
      "Lower to level 3, add the remaining butter, onion, carrot and celery and cook 5 minutes. Pour in the wine, scrape up the browned bits and boil until reduced by half, about 4 minutes.",
      "Add 1 cup (240 ml) of stock (less than the oven version, since nothing evaporates under pressure) and the bay leaf. Press START/STOP. Stand the shanks upright in the sauce so the marrow stays in the bones.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 40 minutes. Press START/STOP.",
      "Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Lift out the shanks carefully, they will be very tender. If the sauce is thin, select SEAR/SAUTÉ (level 4) and boil it down for 8-10 minutes. Mix the gremolata and serve over the shanks with saffron risotto.",
    ],
    tip: "Four 1-lb shanks fit standing in a ring in the pot; if it is tight, cook 3 shanks, and never go past the PRESSURE MAX line.",
    bg: {
      steps: [
        "Направете няколко прореза в тънката ципа около всеки джолан, овкусете със сол и пипер и оваляйте леко в брашното.",
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5 и загрейте тенджерата 3 минути. Добавете 1 с.л. от маслото и зехтина и запечете джоланите по 2 наведнъж, 3-4 минути от всяка страна. Оставете настрана.",
        "Намалете на ниво 3, добавете останалото масло, лука, моркова и целината и гответе 5 минути. Налейте виното, изстържете зачервените парченца и оставете да къкри, докато намалее наполовина, около 4 минути.",
        "Добавете 1 чаша (240 мл) бульон (по-малко, отколкото във фурната, защото под налягане нищо не се изпарява) и дафиновия лист. Натиснете „START/STOP“. Наредете джоланите прави в соса, така че костният мозък да остане в костите.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 40 минути. Натиснете „START/STOP“.",
        "Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“.",
        "Извадете внимателно джоланите, ще са много нежни. Ако соса е рядък, изберете „SEAR/SAUTÉ“ (ниво 4) и го оставете да къкри 8-10 минути. Смесете гремолатата и сервирайте върху джоланите с ризото с шафран.",
      ],
      tip: "Четири джолана от по около 450 г се побират прави в кръг в тенджерата; ако е тясно, гответе 3 джолана и никога не пълнете над линията „PRESSURE MAX“.",
    },
  },
  {
    slug: "mashed-potatoes",
    minutes: 25,
    programs: ["pressure"],
    steps: [
      "Peel the potatoes and cut them into 1 1/2-inch (4 cm) pieces. Put them in the pot with 1 cup (250 ml) of water and 1 tsp salt.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 6 minutes. Press START/STOP.",
      "When the time is up, turn the valve to VENT for a quick release, then open the lid.",
      "Drain the potatoes well and let them steam dry for 2 minutes, then mash by hand or pass through a ricer.",
      "Warm the milk. Fold in the softened butter and warm milk until smooth and creamy, mixing gently, and season with salt.",
    ],
    tip: "Use only 1 cup of water - more makes the potatoes waterlogged and the mash gluey. Letting them steam dry after draining makes them fluffier.",
    bg: {
      steps: [
        "Обелете картофите и ги нарежете на парчета по 4 см. Сложете ги в тенджерата с 1 чаша (250 мл) вода и 1 ч.л. сол.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 6 минути. Натиснете „START/STOP“.",
        "Когато времето изтече, завъртете клапана на „VENT“ за бързо освобождаване, после отворете капака.",
        "Отцедете добре картофите и ги оставете да се изсушат на пара 2 минути, после ги намачкайте на ръка или ги прекарайте през преса за картофи.",
        "Затоплете млякото. Добавете омекналото масло и топлото мляко, като разбърквате внимателно, до гладко и кремообразно, и овкусете със сол.",
      ],
      tip: "Използвайте само 1 чаша вода - повече прави картофите водни, а пюрето лепкаво. Изсушаването на пара след отцеждането ги прави по-пухкави.",
    },
  },
];

async function main() {
  for (const v of variants) {
    const recipe = await prisma.recipe.findUnique({ where: { slug: v.slug } });
    if (!recipe) {
      console.warn(`Skipping ${v.slug}: recipe not found`);
      continue;
    }
    const data = {
      minutes: v.minutes,
      programs: JSON.stringify(v.programs),
      steps: JSON.stringify(v.steps),
      tip: v.tip,
    };
    const variant = await prisma.multicookerVariant.upsert({
      where: { recipeId: recipe.id },
      update: data,
      create: { recipeId: recipe.id, ...data },
    });
    await prisma.multicookerVariantTranslation.upsert({
      where: { variantId_locale: { variantId: variant.id, locale: "bg" } },
      update: { steps: JSON.stringify(v.bg.steps), tip: v.bg.tip },
      create: { variantId: variant.id, locale: "bg", steps: JSON.stringify(v.bg.steps), tip: v.bg.tip },
    });
    // The "ninja" tag drives the homepage filter chip.
    const tags = JSON.parse(recipe.tags);
    if (!tags.includes("ninja")) {
      await prisma.recipe.update({ where: { id: recipe.id }, data: { tags: JSON.stringify([...tags, "ninja"]) } });
    }
    console.log(`Multicooker variant saved for ${v.slug}`);
  }
}

main();
