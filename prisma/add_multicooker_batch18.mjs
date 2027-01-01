import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) version, batch 18 (1 recipe): the sour-and-spicy sauerkraut juice soup with pork belly
// of batch 44. The belly is browned in its own fat, then goes under PRESSURE with 1.25 L of water (no evaporation under
// pressure, so 250 ml less than the pot recipe), well below the PRESSURE MAX line; paprika and hot peppers are stirred in
// off the heat and the pot is deglazed so nothing sticks. The rice, the chopped sauerkraut, the juice and the optional
// egg-and-yogurt finish go in after the pressure stage with the lid open (rice foams under pressure, and the juice and
// yogurt must not boil long). Times are conventional estimates (the owner's guide has no cooking chart).
const variants = [
  {
    slug: "chorba-sas-zelev-sok",
    minutes: 75,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5 and cook the pork belly without oil for 8-10 minutes, stirring often, until the fat melts out and the pieces are golden. Add the onion and leek and cook for 4 minutes.",
      "Press STOP and stir in the paprika and the crumbled hot peppers for 20 seconds (paprika burns easily on a hot pot). Pour in 1 cup (250 ml) of the hot water and scrape the bottom well, so nothing sticks and no burn notice appears.",
      "Add another 4 cups (1 L) of hot water, so there is 5 cups (1.25 L) in all, and the bay leaf. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 20 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "With the lid open, select SEAR/SAUTÉ at Hi 5, add the rice, and the chopped sauerkraut if using, and simmer for 15 minutes, stirring now and then, until the rice is soft.",
      "Pour in 2 cups (500 ml) of the sauerkraut juice, taste and add more until the soup is clearly sour. Add the savory and black pepper and simmer for 5 minutes. It should be sour and hot: crumble in another pepper if it is too mild. Only now taste for salt and take out the bay leaf.",
      "For the optional finish, press STOP and let the pot stand for 1 minute. Whisk the egg with the yogurt, whisk in 2 ladles of the hot soup a spoonful at a time, stir the mixture into the pot and select SEAR/SAUTÉ at Lo 1 for 2 minutes, stirring, without letting it boil. Serve with more savory and chili flakes.",
    ],
    tip: "Under pressure the pork belly becomes tender in 20 minutes instead of an hour of simmering. The rice and the sauerkraut juice go in with the lid open after the pressure stage: rice foams up under pressure, and the juice keeps its fresh sour taste only if it boils for a few minutes.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5 и запържете свинската гърда без мазнина 8-10 минути, като разбърквате често, докато пусне мазнината си и се зачерви. Добавете лука и праза и задушете 4 минути.",
        "Натиснете „STOP“ и вмесете червения пипер и натрошените люти чушки за 20 секунди (пиперът изгаря лесно в горещата тенджера). Налейте 1 чаша (250 мл) от горещата вода и изстържете добре дъното, за да не залепне нищо и да не се появи съобщение за загаряне.",
        "Добавете още 1 л гореща вода, така че общо да е 1,25 л, и дафиновия лист. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 20 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, добавете ориза и, ако ползвате, нарязаното кисело зеле и варете 15 минути, като разбърквате от време на време, докато оризът омекне.",
        "Налейте 500 мл от зелевия сок, опитайте и добавяйте още, докато чорбата стане ясно кисела. Добавете чубрицата и черния пипер и варете 5 минути. Трябва да е кисела и люта: натрошете още една чушка, ако е слаба. Чак сега опитайте за сол и извадете дафиновия лист.",
        "За застройката (по желание) натиснете „STOP“ и оставете тенджерата да постои 1 минута. Разбийте яйцето с киселото мляко, добавете 2 черпака от горещата чорба, като наливате по малко и бъркате, изсипете сместа в тенджерата и изберете „SEAR/SAUTÉ“ на Lo 1 за 2 минути, като бъркате, без да кипва. Сервирайте с още чубрица и люспи чили.",
      ],
      tip: "Под налягане свинската гърда омеква за 20 минути вместо за час варене. Оризът и зелевият сок се добавят с отворен капак след налягането: оризът запенва под налягане, а сокът запазва свежия си кисел вкус само ако ври няколко минути.",
    },
  },
];

saveVariants(variants);
