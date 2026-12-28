import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 15 (4 recipes): the Bulgarian dishes of batch 39 that gain from the
// multicooker (two soups, the pork-and-cabbage stew and the lamb with potatoes). Everything goes under PRESSURE with at
// least 250 ml of liquid; crushed tomatoes are poured on top and not stirred in; paprika is stirred in off the heat and the
// pot is deglazed so nothing sticks; noodles, the egg-and-yogurt zaleva and the paprika butter are added only after the
// pressure stage; the cabbage is wilted first and cooked under a short second pressure; the lamb is browned in the
// Cook & Crisp Basket on AIR FRY after it is lifted out. Times are conventional estimates (the owner's guide has no
// cooking chart). Not covered on purpose: the meatballs in white sauce (a sauce that needs stirring in an open pan), the
// spinach with rice (rice and spinach must not go under pressure with so little liquid), the pogacha, the tulumbi, the
// biscuit cake and the creme caramel (dough, deep frying and desserts).
const variants = [
  {
    slug: "pileshka-supa",
    minutes: 60,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and cook the onion and carrots for 4-5 minutes until soft. Add the chicken, 6 cups (1.5 liters) of cold water and 1 tsp salt.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 15 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Lift out the chicken and skim most of the fat from the broth. Remove the skin and bones and shred the meat into bite-size pieces.",
      "Add 2 cups (500 ml) of hot water to the pot, select SEAR/SAUTÉ at Hi 5 with the lid open and bring to a boil. Add the vermicelli and cook at level 3 for 5-6 minutes, until soft. Return the shredded chicken and cook for 2 minutes. Press STOP.",
      "Whisk the eggs with the yogurt in a bowl, slowly pour in 1 cup (250 ml) of the hot broth while whisking, then stir the mixture into the soup (do not boil it again). Melt the butter in a small pan, take it off the heat, stir in the paprika for 10 seconds and pour it over the soup. Add the lemon juice, parsley, salt and pepper and serve hot.",
    ],
    tip: "Noodles never go under pressure, because they turn to mush, and the egg-and-yogurt zaleva is added at the end so it does not curdle. The chicken needs about 15 minutes under pressure; skinless boneless pieces need only 8.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и задушете лука и морковите 4-5 минути, докато омекнат. Добавете пилето, 6 чаши (1,5 литра) студена вода и 1 ч.л. сол.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 15 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Извадете пилето и свалете по-голямата част от мазнината от бульона. Отстранете кожата и костите и накъсайте месото на хапки.",
        "Добавете 2 чаши (500 мл) гореща вода в тенджерата, изберете „SEAR/SAUTÉ“ на Hi 5 с отворен капак и доведете до кипване. Добавете фидето и варете на ниво 3 за 5-6 минути, докато омекне. Върнете накъсаното пиле и гответе 2 минути. Натиснете „STOP“.",
        "Разбийте яйцата с киселото мляко в купа, налейте бавно 1 чаша (250 мл) от горещия бульон, като бъркате, после разбъркайте сместа в супата (не я връщайте да ври). Стопете маслото в малък тиган, махнете го от огъня, разбъркайте червения пипер за 10 секунди и го излейте върху супата. Добавете лимоновия сок, магданоза, сол и пипер и сервирайте горещо.",
      ],
      tip: "Юфките никога не се готвят под налягане, защото се разкашват, а застройката от яйце и кисело мляко се добавя накрая, за да не се пресече. Пилето иска около 15 минути под налягане; без кожа и кости стигат 8.",
    },
  },
  {
    slug: "supa-topcheta",
    minutes: 45,
    programs: ["sear", "pressure"],
    steps: [
      "Make the meatballs as in the main recipe (mince, half of the onion, 1 egg, 2 tbsp rice, savory, salt and pepper) and roll them lightly in the flour.",
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and cook the remaining onion and the carrot for 4 minutes. Add 6 cups (1.5 liters) of hot water, the potatoes (diced into 2 cm pieces), the rest of the rice and 1 1/2 tsp salt. Drop the meatballs onto the surface one by one, without stirring.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 4 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Press STOP. Whisk the remaining egg with the yogurt in a bowl, slowly pour in 1 cup (250 ml) of the hot broth while whisking, then stir the mixture gently into the soup (do not boil it again). If the soup is too thick, add up to 1/2 cup (120 ml) of hot water.",
      "Melt the butter in a small pan, take it off the heat, stir in the paprika for 10 seconds and pour it over the soup. Sprinkle with parsley and pepper and serve hot.",
    ],
    tip: "Do not stir after the meatballs go in, or they can break up while the pressure builds. The meatballs need 71°C in the middle; 4 minutes under pressure is enough for 16 g balls, and bigger ones need 6.",
    bg: {
      steps: [
        "Направете топчетата както в основната рецепта (каймата, половината лук, 1 яйце, 2 с.л. ориз, чубрица, сол и пипер) и ги овалете леко в брашното.",
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и задушете останалия лук и моркова 4 минути. Добавете 6 чаши (1,5 литра) гореща вода, картофите (нарязани на кубчета по 2 см), останалия ориз и 1 1/2 ч.л. сол. Пуснете топчетата върху повърхността едно по едно, без да бъркате.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 4 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Натиснете „STOP“. Разбийте останалото яйце с киселото мляко в купа, налейте бавно 1 чаша (250 мл) от горещия бульон, като бъркате, после разбъркайте сместа внимателно в супата (не я връщайте да ври). Ако супата е твърде гъста, добавете до 1/2 чаша (120 мл) гореща вода.",
        "Стопете маслото в малък тиган, махнете го от огъня, разбъркайте червения пипер за 10 секунди и го излейте върху супата. Поръсете с магданоз и пипер и сервирайте горещо.",
      ],
      tip: "Не бъркайте, след като топчетата влязат, иначе могат да се разпаднат, докато се набира налягане. Топчетата трябва да достигнат 71°C в средата; 4 минути под налягане стигат за топчета от 16 г, а по-големите искат 6.",
    },
  },
  {
    slug: "svinsko-sas-zele",
    minutes: 80,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat 1 tbsp of the oil and brown the pork in 2 batches for 4-5 minutes each. Take it out. Add the rest of the oil, the onion and the carrots and cook for 4 minutes.",
      "Press STOP, stir the paprika and tomato paste into the vegetables for 20 seconds, then pour in 1 cup (250 ml) of hot water and scrape the bottom of the pot well so that nothing sticks. Return the pork, add the bay leaves and pour the crushed tomatoes on top without stirring.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 20 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Open the lid, select SEAR/SAUTÉ at level 4 and add the cabbage in 3 portions, stirring until each one wilts (about 8 minutes in total), then season with 1 1/2 tsp salt and some pepper and stir everything together. Do not fill the pot above the max line.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 4 minutes, then turn the valve to VENT for a quick release. Stir in the savory, remove the bay leaves, let the stew rest for 10 minutes and serve hot with bread and yogurt.",
    ],
    tip: "The cabbage goes in after the first pressure stage and gets only 4 minutes, so it stays sweet and tender instead of turning to mush. Wilting it first keeps the pot below the max fill line.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте 1 с.л. от олиото и запържете месото на 2 порции по 4-5 минути. Извадете го. Добавете останалото олио, лука и морковите и ги задушете 4 минути.",
        "Натиснете „STOP“, разбъркайте червения пипер и доматеното пюре със зеленчуците за 20 секунди, после налейте 1 чаша (250 мл) гореща вода и обстържете добре дъното на тенджерата, за да не залепне нищо. Върнете месото, добавете дафиновите листа и излейте натрошените домати отгоре, без да бъркате.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 20 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Отворете капака, изберете „SEAR/SAUTÉ“ на ниво 4 и добавете зелето на 3 порции, като бъркате, докато всяка спадне (общо около 8 минути), после овкусете с 1 1/2 ч.л. сол и малко пипер и разбъркайте всичко. Не пълнете тенджерата над маркираната максимална линия.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 4 минути, после завъртете клапана на „VENT“ за бързо изпускане. Добавете чубрицата, извадете дафиновите листа, оставете яденето да постои 10 минути и сервирайте горещо с хляб и кисело мляко.",
      ],
      tip: "Зелето влиза след първото налягане и получава само 4 минути, така че остава сладко и нежно, вместо да се разкашва. Предварителното му омекване държи тенджерата под линията за максимално пълнене.",
    },
  },
  {
    slug: "agneshko-s-kartofi",
    minutes: 105,
    programs: ["sear", "pressure", "airfry"],
    steps: [
      "Salt the lamb. With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and brown the lamb in 2-3 batches for 4-5 minutes each, until golden. Take it out. Melt the butter and cook the onions and garlic for 3 minutes.",
      "Press STOP, stir the paprika into the onions for 20 seconds, then pour in 1 cup (250 ml) of hot water and scrape the bottom of the pot well so that nothing sticks. Return the lamb, add the bay leaves and savory and pour the crushed tomatoes on top without stirring.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 35 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Lift the lamb out and put it in the Cook & Crisp Basket. Toss the potato wedges with 1 tsp salt and pepper, add them to the sauce in the pot and stir. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 4 minutes, then turn the valve to VENT for a quick release. Tip the potatoes and sauce into a serving dish and cover with foil.",
      "Put the basket with the lamb into the dry pot, slide to AIR FRY/HOB and AIR FRY at 200°C for 10-12 minutes, until the lamb is browned and crisp at the edges. Spoon off excess fat from the sauce, rest the lamb for 10 minutes and serve on the potatoes.",
    ],
    tip: "The lamb gets tender under pressure in a third of the oven time, and the air fry gives it the roasted crust. Wedges of 4-5 cm stay whole after 4 minutes; cut smaller, they will break up, so give them only 3.",
    bg: {
      steps: [
        "Посолете агнешкото. С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и запържете агнешкото на 2-3 порции по 4-5 минути, докато стане златисто. Извадете го. Стопете маслото и задушете лука и чесъна 3 минути.",
        "Натиснете „STOP“, разбъркайте червения пипер с лука за 20 секунди, после налейте 1 чаша (250 мл) гореща вода и обстържете добре дъното на тенджерата, за да не залепне нищо. Върнете агнешкото, добавете дафиновите листа и чубрицата и излейте натрошените домати отгоре, без да бъркате.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 35 минути. Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“.",
        "Извадете агнешкото и го сложете в кошницата „Cook & Crisp“. Разбъркайте картофите с 1 ч.л. сол и пипер, добавете ги в соса в тенджерата и разбъркайте. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 4 минути, после завъртете клапана на „VENT“ за бързо изпускане. Изсипете картофите със соса в съд за сервиране и покрийте с фолио.",
        "Поставете кошницата с агнешкото в сухата тенджера, преместете плъзгача на „AIR FRY/HOB“ и „AIR FRY“ на 200°C за 10-12 минути, докато агнешкото се запече и краищата станат хрупкави. Отлейте излишната мазнина от соса, оставете агнешкото да почине 10 минути и сервирайте върху картофите.",
      ],
      tip: "Агнешкото омеква под налягане за една трета от времето във фурната, а еър фрайърът му дава печената коричка. Дялове от 4-5 см остават цели след 4 минути; ако са нарязани по-ситно, ще се разпаднат, затова им дайте само 3.",
    },
  },
];

saveVariants(variants);
