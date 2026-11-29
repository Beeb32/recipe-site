import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 5 (8 recipes): Bulgarian classics, borscht, red-braised pork and
// homemade yogurt on the YOGURT program (pasteurise, cool, add the starter, ferment 6-12 hours - per the owner's guide).
// Same rules as before: at least 250 ml liquid, never past PRESSURE MAX, times are conventional Hi-pressure estimates.
const variants = [
  {
    slug: "shkembe-chorba",
    minutes: 100,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, bring 6 cups of water to a boil in the pot and boil the tripe for 10 minutes. Drain, rinse and wipe the pot.",
      "Put the tripe back with 6 cups (1.4 L) of beef broth (less than the original, since nothing evaporates under pressure), the onion, carrots, bay leaves and peppercorns. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 40 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Lift the tripe out and cut it into small strips. Strain the broth into a bowl and discard the vegetables.",
      "Select SEAR/SAUTÉ (level 3), melt the butter, cook the garlic for 30 seconds and whisk in the flour. Press START/STOP and stir in the paprika off the heat so it does not burn.",
      "Gradually whisk the broth back in, then add the tripe, milk, salt and pepper. Select SEAR/SAUTÉ (level 3) and simmer 10 minutes. Serve hot with garlic in vinegar and red pepper flakes on the side.",
    ],
    tip: "Pressure takes the tripe from 2-2 1/2 hours to about 40 minutes. Take the pot off the heat before stirring in the paprika, as in the original.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, доведете 6 чаши вода до кипване в тенджерата и варете шкембето 10 минути. Отцедете, изплакнете и избършете тенджерата.",
        "Върнете шкембето с 6 чаши (1,4 л) телешки бульон (по-малко от оригинала, защото под налягане нищо не се изпарява), лука, морковите, дафиновите листа и зърната черен пипер. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 40 минути. Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“.",
        "Извадете шкембето и го нарежете на малки ленти. Прецедете бульона в купа и изхвърлете зеленчуците.",
        "Изберете „SEAR/SAUTÉ“ (ниво 3), разтопете маслото, гответе чесъна 30 секунди и добавете брашното, като разбивате. Натиснете „START/STOP“ и добавете червения пипер при изключено нагряване, за да не загори.",
        "Постепенно върнете бульона, като разбивате, после добавете шкембето, млякото, солта и пипера. Изберете „SEAR/SAUTÉ“ (ниво 3) и варете 10 минути. Сервирайте горещо със счукан чесън в оцет и люспи червен пипер отстрани.",
      ],
      tip: "Налягането свежда шкембето от 2-2 1/2 часа до около 40 минути. Свалете тенджерата от огъня, преди да добавите червения пипер, както в оригинала.",
    },
  },
  {
    slug: "kurban-chorba",
    minutes: 65,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and brown the lamb in 2 batches, 3 minutes per side. Set aside.",
      "Add the onion, carrots and celery and cook 5 minutes, then the grated tomatoes for 2 minutes. Return the lamb.",
      "Add 6 cups (1.4 L) of water (less than the original, since nothing evaporates under pressure) and press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 25 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Whisk the eggs with the lemon juice and slowly add a ladleful of hot broth, whisking constantly. With the heat off, stir the mixture back into the soup.",
      "Season with salt and pepper, add the parsley and serve at once without letting it boil again.",
    ],
    tip: "Add the egg and lemon mixture with the heat off, and do not boil the soup afterwards, or the eggs will curdle.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и запечете агнешкото на 2 порции, по 3 минути от всяка страна. Оставете настрана.",
        "Добавете лука, морковите и целината и гответе 5 минути, после настърганите домати за 2 минути. Върнете агнешкото.",
        "Добавете 6 чаши (1,4 л) вода (по-малко от оригинала, защото под налягане нищо не се изпарява) и натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 25 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Разбийте яйцата с лимоновия сок и бавно добавете черпак горещ бульон, като разбивате постоянно. При изключено нагряване върнете сместа в супата.",
        "Овкусете със сол и пипер, добавете магданоза и сервирайте веднага, без да оставяте да заври отново.",
      ],
      tip: "Добавяйте сместа от яйца и лимон при изключено нагряване и не варете супата след това, иначе яйцата ще се пресекат.",
    },
  },
  {
    slug: "domashno-kiselo-mlyako",
    minutes: 600,
    programs: ["yogurt"],
    steps: [
      "Pour the milk into the pot and close the lid. Move the slider to AIR FRY/HOB, select YOGURT and choose \"YGt\" with the left arrows.",
      "Set the incubation time with the right arrows: 8 hours for a classic tang (12 hours gives a thicker, tangier, Greek-style yogurt). Press START/STOP.",
      "The unit shows \"boil\" while it pasteurises the milk and \"COOL\" while it cools. When it shows ADD and STIR, open the lid and skim the skin off the milk.",
      "Whisk the yogurt starter (at room temperature) with a few spoonfuls of the warm milk, then stir it into the pot. Close the lid and press START/STOP to start the incubation (the display shows \"FEr\").",
      "Do not open the lid or move the unit during incubation. When it beeps and \"END\" flashes, transfer the yogurt to clean jars.",
      "Refrigerate for at least 4 hours before eating, and keep 2-3 tablespoons as the starter for the next batch.",
    ],
    tip: "No thermometer and no jostling needed: the YOGURT program pasteurises, cools and keeps the milk at the right temperature for you. Use a starter with live cultures.",
    bg: {
      steps: [
        "Налейте млякото в тенджерата и затворете капака. Преместете плъзгача на „AIR FRY/HOB“, изберете „YOGURT“ и с левите стрелки изберете „YGt“.",
        "Задайте времето за ферментация с десните стрелки: 8 часа за класически вкус (12 часа дават по-гъсто и по-кисело кисело мляко, като гръцкото). Натиснете „START/STOP“.",
        "Уредът показва „boil“, докато пастьоризира млякото, и „COOL“, докато го охлажда. Когато покаже „ADD“ и „STIR“, отворете капака и свалете ципата от млякото.",
        "Разбийте закваската (на стайна температура) с няколко лъжици от топлото мляко, после я разбъркайте в тенджерата. Затворете капака и натиснете „START/STOP“, за да започне ферментацията (дисплеят показва „FEr“).",
        "Не отваряйте капака и не местете уреда по време на ферментацията. Когато писне и „END“ премигне, прехвърлете киселото мляко в чисти буркани.",
        "Охладете поне 4 часа преди ядене и запазете 2-3 лъжици за закваска за следващата партида.",
      ],
      tip: "Не ви трябва термометър, нито да мърдате съда: програмата „YOGURT“ пастьоризира, охлажда и държи млякото на правилната температура вместо вас. Използвайте закваска с живи култури.",
    },
  },
  {
    slug: "leshta-yahnia",
    minutes: 35,
    programs: ["sear", "pressure"],
    steps: [
      "Rinse the lentils well. With the lid open, select SEAR/SAUTÉ (level 4), heat the oil and cook the onion and carrot for 5 minutes. Add the garlic and paprika for 1 minute.",
      "Add the grated tomatoes, the lentils, the bay leaf and 4 cups (950 ml) of water. The pot must be no more than half full. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 10 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Stir in the chubritsa and simmer for 2 minutes with SEAR/SAUTÉ (level 3). Discard the bay leaf, season with salt and pepper and stir in the parsley.",
    ],
    tip: "Lentils foam under pressure: keep the pot under half full, use natural release for the first 10 minutes and keep the anti-clog cap clean.",
    bg: {
      steps: [
        "Измийте добре лещата. С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте олиото и задушете лука и моркова 5 минути. Добавете чесъна и червения пипер за 1 минута.",
        "Добавете настърганите домати, лещата, дафиновия лист и 4 чаши (950 мл) вода. Тенджерата трябва да е пълна най-много до половината. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 10 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Добавете чубрицата и варете 2 минути със „SEAR/SAUTÉ“ (ниво 3). Извадете дафиновия лист, овкусете със сол и пипер и добавете магданоза.",
      ],
      tip: "Лещата пени под налягане: дръжте тенджерата пълна под половината, използвайте естествено освобождаване първите 10 минути и поддържайте капачката срещу запушване чиста.",
    },
  },
  {
    slug: "gabena-yahnia",
    minutes: 35,
    programs: ["sear"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4), heat the oil and cook the onion and grated carrot for 5-6 minutes until softened. Add the red pepper for 2-3 minutes.",
      "Add the mushrooms and paprika and cook, stirring, for 10-12 minutes until the mushrooms have released their liquid and it has mostly evaporated.",
      "Whisk the flour into the cup of water until smooth and pour it in, stirring constantly.",
      "Lower to SEAR/SAUTÉ (level 3) and simmer for 8-10 minutes until the stew has thickened slightly.",
      "Season with salt and pepper, stir in the dill and serve hot with bread.",
    ],
    tip: "No pressure is needed here: the Ninja pot simply works as a hob, with no sticking thanks to the non-stick coating (use non-stick utensils).",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте олиото и задушете лука и настъргания морков 5-6 минути до омекване. Добавете червената чушка за 2-3 минути.",
        "Добавете гъбите и червения пипер и гответе, като бъркате, 10-12 минути, докато гъбите пуснат течността си и тя почти се изпари.",
        "Разбийте брашното в чашата вода до гладко и го излейте, като бъркате постоянно.",
        "Намалете на „SEAR/SAUTÉ“ (ниво 3) и варете 8-10 минути, докато яхнията леко се сгъсти.",
        "Овкусете със сол и пипер, добавете копъра и сервирайте горещо с хляб.",
      ],
      tip: "Тук не е нужно налягане: тенджерата на Ninja просто работи като котлон, а незалепващото покритие пази от залепване (използвайте прибори за незалепващи съдове).",
    },
  },
  {
    slug: "pacha",
    minutes: 95,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, bring 6 cups of water to a boil in the pot and boil the pig's feet and ears for 5 minutes. Drain, rinse them well and wipe the pot.",
      "Put them back with the onion, bay leaves, peppercorns and 6 cups (1.4 L) of water. Do not fill past the PRESSURE MAX line. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 50 minutes. Let the pressure release naturally for 20 minutes, then turn the valve to VENT.",
      "Lift out the feet and ears, let them cool slightly, and pick the meat off the bones, cutting it into small pieces.",
      "Return the meat to the pot, season with salt and stir in half the minced garlic.",
      "Serve hot with the vinegar, the remaining raw garlic and black pepper stirred in at the table.",
    ],
    tip: "The collagen turns the broth thick and glossy; boiling first keeps it clear.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, доведете 6 чаши вода до кипване в тенджерата и варете свинските краченца и уши 5 минути. Отцедете, изплакнете добре и избършете тенджерата.",
        "Върнете ги с лука, дафиновите листа, зърната черен пипер и 6 чаши (1,4 л) вода. Не пълнете над линията „PRESSURE MAX“. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 50 минути. Оставете налягането да спадне естествено 20 минути, после завъртете клапана на „VENT“.",
        "Извадете краченцата и ушите, оставете да поизстинат и обелете месото от костите, като го нарежете на малки парчета.",
        "Върнете месото в тенджерата, овкусете със сол и добавете половината счукан чесън.",
        "Сервирайте горещо с оцета, останалия суров чесън и черен пипер, добавени на масата.",
      ],
      tip: "Колагенът прави бульона гъст и лъскав; предварителното варене го пази бистър.",
    },
  },
  {
    slug: "borscht",
    minutes: 70,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4), heat half the oil and cook the grated beets and carrots for 8 minutes until softened. Add the onion for 3 minutes, then the tomato paste and garlic for 1 minute. Remove everything to a bowl.",
      "Put the beef in the pot with 6 cups (1.4 L) of water (less than the original, since nothing evaporates under pressure) and the bay leaves. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 25 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Add the potatoes, cabbage and the beet mixture. Close, SEAL, PRESSURE Hi for 2 minutes, then release with VENT.",
      "Stir in the vinegar, season with salt and pepper and remove the bay leaves. Serve with sour cream and dill.",
    ],
    tip: "The beets go in at the end so they stay bright red. Do not pressure cook the cabbage longer than 2 minutes.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте половината олио и задушете настърганото цвекло и моркови 8 минути до омекване. Добавете лука за 3 минути, после доматеното пюре и чесъна за 1 минута. Преместете всичко в купа.",
        "Сложете телешкото в тенджерата с 6 чаши (1,4 л) вода (по-малко от оригинала, защото под налягане нищо не се изпарява) и дафиновите листа. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 25 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Добавете картофите, зелето и сместа с цвекло. Затворете, „SEAL“, „PRESSURE“ Hi за 2 минути, после освободете налягането с „VENT“.",
        "Добавете оцета, овкусете със сол и пипер и извадете дафиновите листа. Сервирайте със заквасена сметана и копър.",
      ],
      tip: "Цвеклото влиза накрая, за да остане ярко червено. Не гответе зелето под налягане повече от 2 минути.",
    },
  },
  {
    slug: "hong-shao-rou",
    minutes: 60,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, bring 6 cups of water to a boil and blanch the pork for 3 minutes. Drain, rinse and wipe the pot.",
      "Select SEAR/SAUTÉ (level 4), heat the oil with the sugar and swirl for 4-6 minutes until it melts into a deep amber caramel. Watch it closely, as it burns fast.",
      "Add the pork at once and stir to coat for 2-3 minutes. Add the ginger, star anise, cassia, chilies, Shaoxing wine and both soy sauces.",
      "Add 1 cup (240 ml) of hot water and scrape the bottom. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 18 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Add the scallions, select SEAR/SAUTÉ at Hi 5 and cook uncovered, stirring constantly, for 8-10 minutes until the sauce is a sticky, glossy glaze. Serve with rice and blanched greens.",
    ],
    tip: "Never leave the caramel unattended, and do not run the empty pot for more than 10 minutes in total.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, доведете 6 чаши вода до кипване и бланширайте свинското 3 минути. Отцедете, изплакнете и избършете тенджерата.",
        "Изберете „SEAR/SAUTÉ“ (ниво 4), загрейте олиото със захарта и въртете 4-6 минути, докато се стопи в дълбок кехлибарен карамел. Наблюдавайте внимателно, защото загаря бързо.",
        "Добавете месото наведнъж и разбърквайте 2-3 минути. Добавете джинджифила, звездния анасон, касията, чушките, вината Шаошин и двата соеви соса.",
        "Добавете 1 чаша (240 мл) гореща вода и изстържете дъното. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 18 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Добавете пресния лук, изберете „SEAR/SAUTÉ“ на Hi 5 и гответе без капак, като бъркате постоянно, 8-10 минути, докато соса стане лепкава лъскава глазура. Сервирайте с ориз и бланширана зеленина.",
      ],
      tip: "Никога не оставяйте карамела без надзор и не нагрявайте празната тенджера повече от 10 минути общо.",
    },
  },
];

saveVariants(variants);
