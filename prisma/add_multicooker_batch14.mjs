import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 14 (4 recipes): the pork dishes of the Bulgarian New Year batch 38.
// The two stews go under PRESSURE with at least 250 ml of liquid (the sauerkraut and the water; paprika is stirred in
// off the heat and the pot is deglazed so nothing sticks, tomato paste is dissolved in the water), and the rice is
// added only after the pressure stage and simmered with the lid open, because rice must not go under pressure with
// so little liquid. The knuckles and the ribs are tenderised under PRESSURE and finished in the Cook & Crisp Basket
// on AIR FRY for the crackling and the sticky glaze; the basket fits only one knuckle at a time, so the potatoes are
// air-fried first and the knuckles last. Times are conventional estimates (the owner's guide has no cooking chart).
// Not covered on purpose: the banitsa, the stuffed turkey (too big for the pot), the salad, the pumpkin, the honey
// cake and the cookies (oven or nothing to cook).
const variants = [
  {
    slug: "svinsko-s-kiselo-zele",
    minutes: 85,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat 1 tbsp of the oil and brown the pork in 2 batches for 4-5 minutes each, until golden. Take it out. Add the rest of the oil and the onions and cook for 4 minutes until soft.",
      "Press STOP, stir the paprika into the onions for 20 seconds (it burns easily), then immediately pour in 1 cup (250 ml) of hot water and scrape the bottom of the pot well so that nothing sticks.",
      "Return the pork and add the sauerkraut, bay leaves and peppercorns without stirring the sauerkraut in too much. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 25 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Open the lid, stir in the rinsed rice and the savory and add 1/2 cup (120 ml) of hot water. Select SEAR/SAUTÉ at level 3 with the lid open and simmer for 15 minutes, stirring often, until the rice is soft and the sauce has thickened.",
      "Taste and add salt only if needed, because the sauerkraut is already salty. Let the stew rest for 10 minutes and serve hot with fresh bread and hot peppers.",
    ],
    tip: "Rice must never go under pressure with so little liquid, which is why it goes in afterwards. If the pot shows a burn warning, the paprika or the bottom was not scraped enough: cancel, release the pressure, scrape and add 1/2 cup of water.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте 1 с.л. от олиото и запържете месото на 2 порции по 4-5 минути, докато стане златисто. Извадете го. Добавете останалото олио и лука и го задушете 4 минути, докато омекне.",
        "Натиснете „STOP“, разбъркайте червения пипер с лука за 20 секунди (изгаря лесно), после веднага налейте 1 чаша (250 мл) гореща вода и обстържете добре дъното на тенджерата, за да не залепне нищо.",
        "Върнете месото и добавете киселото зеле, дафиновите листа и черния пипер на зърна, без да разбърквате много зелето. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 25 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Отворете капака, добавете изплакнатия ориз и чубрицата и долейте 1/2 чаша (120 мл) гореща вода. Изберете „SEAR/SAUTÉ“ на ниво 3 с отворен капак и къкрете 15 минути, като бъркате често, докато оризът омекне, а сосът се сгъсти.",
        "Опитайте и подсолете само ако е нужно, защото зелето е вече солено. Оставете яденето да постои 10 минути и сервирайте горещо със свеж хляб и люти чушки.",
      ],
      tip: "Оризът не бива да се готви под налягане с толкова малко течност, затова се добавя накрая. Ако уредът покаже предупреждение за загаряне, червеният пипер или дъното не са били достатъчно обстържени: прекратете, изпуснете налягането, обстържете и добавете 1/2 чаша вода.",
    },
  },
  {
    slug: "svinsko-s-praz",
    minutes: 80,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat 1 tbsp of the oil and brown the pork in 2 batches for 4-5 minutes each. Take it out. Add the rest of the oil, the onion and the carrots and cook for 4 minutes.",
      "Press STOP, stir the paprika into the vegetables for 20 seconds, then pour in 1 cup (250 ml) of hot water in which you have dissolved the tomato paste. Scrape the bottom of the pot well so that nothing sticks.",
      "Return the pork. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 20 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Open the lid, add the leeks (cut into 2.5 cm pieces), the rinsed rice, the salt and 1/2 cup (120 ml) of hot water. Select SEAR/SAUTÉ at level 3 with the lid open and simmer for 20-25 minutes, stirring now and then, until the leeks and the rice are very soft. Add a splash of hot water if it gets too thick.",
      "Taste, sprinkle with the parsley and black pepper, let it rest for 10 minutes and serve hot.",
    ],
    tip: "The leeks go in after the pressure stage, because under pressure they turn to mush and the pot would overfill with their volume. The rice is added at the same time, never under pressure.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте 1 с.л. от олиото и запържете месото на 2 порции по 4-5 минути. Извадете го. Добавете останалото олио, лука и морковите и ги задушете 4 минути.",
        "Натиснете „STOP“, разбъркайте червения пипер със зеленчуците за 20 секунди, после налейте 1 чаша (250 мл) гореща вода, в която сте разтворили доматеното пюре. Обстържете добре дъното на тенджерата, за да не залепне нищо.",
        "Върнете месото. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 20 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Отворете капака, добавете праза (нарязан на парчета по 2,5 см), изплакнатия ориз, солта и 1/2 чаша (120 мл) гореща вода. Изберете „SEAR/SAUTÉ“ на ниво 3 с отворен капак и къкрете 20-25 минути, като бъркате от време на време, докато празът и оризът станат много меки. Ако стане твърде гъсто, добавете малко гореща вода.",
        "Опитайте, поръсете с магданоза и черен пипер, оставете да постои 10 минути и сервирайте горещо.",
      ],
      tip: "Празът се добавя след налягането, защото под налягане се разкашва, а обемът му би препълнил тенджерата. Оризът се добавя едновременно с него, никога под налягане.",
    },
  },
  {
    slug: "pecheni-svinski-dzholan",
    minutes: 135,
    programs: ["pressure", "airfry"],
    steps: [
      "Put the onion, carrot, the 3 whole garlic cloves, bay leaves, peppercorns and 1 tbsp salt in the pot. Pour in the beer and 2 cups (500 ml) of water. Stand the knuckles in the pot (they can lean on each other; the liquid should come about halfway up), skin side up.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 45 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT. (Keep the broth for soup.)",
      "Lift the knuckles out with two tongs or a wide spatula, because they are very tender, and set them on a rack. Dry them very well, score the skin in a diamond pattern about 1 cm deep, and rub with the crushed garlic, paprika, savory, 1 tsp salt and 1 tbsp of the oil. Leave them uncovered for 10 minutes so the skin dries.",
      "Toss the potato wedges with the rest of the oil and a pinch of salt and put them in the Cook & Crisp Basket. Slide to AIR FRY/HOB, AIR FRY at 200°C for 18-20 minutes, shaking the basket halfway, until golden. Tip them into a dish and cover loosely with foil.",
      "Put one knuckle, skin side up, in the empty basket (the basket fits one at a time) and AIR FRY at 200°C for 12-15 minutes, until the skin is bubbly and crisp. Keep it warm under foil and crisp the second one the same way.",
      "Rest for 5 minutes and serve half a knuckle per person with the potatoes, and sauerkraut or pickles on the side.",
    ],
    tip: "Pressure does in 45 minutes what the stove needs 1 1/2 hours for, and the air fry gives the crackling without heating the oven. If the knuckles are over 1 kg each, add 5 minutes under pressure. Pat the skin completely dry, or it will steam instead of crisp.",
    bg: {
      steps: [
        "Сложете лука, моркова, 3-те цели скилидки чесън, дафиновите листа, черния пипер на зърна и 1 с.л. сол в тенджерата. Налейте бирата и 2 чаши (500 мл) вода. Поставете джоланите в тенджерата (могат да се подпират един в друг; течността трябва да стига до около половината им), с кожата нагоре.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 45 минути. Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“. (Бульонът запазете за супа.)",
        "Извадете джоланите с две щипки или широка лопатка, защото са много крехки, и ги оставете върху решетка. Подсушете ги много добре, направете по кожата ромбовидни прорези на дълбочина около 1 см и ги намажете със счукания чесън, червения пипер, чубрицата, 1 ч.л. сол и 1 с.л. от олиото. Оставете ги непокрити 10 минути, за да изсъхне кожата.",
        "Разбъркайте картофите с останалото олио и щипка сол и ги сложете в кошницата „Cook & Crisp“. Преместете плъзгача на „AIR FRY/HOB“, „AIR FRY“ на 200°C за 18-20 минути, като разклатите кошницата по средата, докато станат златисти. Изсипете ги в съд и покрийте хлабаво с фолио.",
        "Поставете един джолан с кожата нагоре в празната кошница (в нея се събира по един) и „AIR FRY“ на 200°C за 12-15 минути, докато кожата стане мехурчеста и хрупкава. Дръжте го топъл под фолио и запечете втория по същия начин.",
        "Оставете да починат 5 минути и сервирайте по половин джолан на човек, с картофите, и кисело зеле или туршия.",
      ],
      tip: "Налягането свършва за 45 минути работата, за която на печката трябват 1 1/2 часа, а еър фрайърът дава хрупкавата кожа, без да загрява фурната. Ако джоланите са над 1 кг всеки, добавете 5 минути под налягане. Подсушете кожата докрай, иначе ще се задуши вместо да хруптне.",
    },
  },
  {
    slug: "pecheni-svinski-rebarca-s-kartofi",
    minutes: 90,
    programs: ["pressure", "airfry"],
    steps: [
      "Rub the ribs with the marinade of garlic, honey, mustard, paprika, savory, 1 tbsp of the oil, 1 1/2 tsp salt and pepper and leave for 30 minutes (or overnight in the fridge). Cut each rack into portions of 3-4 ribs.",
      "Pour 1 cup (250 ml) of water into the pot and put the reversible rack in the lower position. Stand the rib portions upright around the rack, meaty side out.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 25 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Toss the potato wedges with the remaining oil and 1/2 tsp salt and put them in the Cook & Crisp Basket. Slide to AIR FRY/HOB, AIR FRY at 200°C for 18-20 minutes, shaking the basket halfway, until golden. Tip them into a dish and cover loosely with foil.",
      "Lift the ribs carefully into the empty basket (in 2 batches) and brush them with a little of the marinade juices that stayed in the pot, skimmed of fat. AIR FRY at 220°C for 6-8 minutes, brushing again halfway, until deep golden and sticky.",
      "Rest for 10 minutes and serve the ribs with the potatoes, with a shopska salad or pickles.",
    ],
    tip: "The ribs are tender after pressure, so the air fry only has to caramelise the glaze; do not leave them in longer or the honey burns. Thick ribs may need 5 more minutes under pressure.",
    bg: {
      steps: [
        "Натрийте ребърцата с маринатата от чесън, мед, горчица, червен пипер, чубрица, 1 с.л. от олиото, 1 1/2 ч.л. сол и черен пипер и оставете 30 минути (или цяла нощ в хладилника). Нарежете всеки комплект на порции по 3-4 ребра.",
        "Налейте 1 чаша (250 мл) вода в тенджерата и сложете решетката в долно положение. Наредете порциите ребра прави около решетката, с месестата страна навън.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 25 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Разбъркайте картофите с останалото олио и 1/2 ч.л. сол и ги сложете в кошницата „Cook & Crisp“. Преместете плъзгача на „AIR FRY/HOB“, „AIR FRY“ на 200°C за 18-20 минути, като разклатите кошницата по средата, докато станат златисти. Изсипете ги в съд и покрийте хлабаво с фолио.",
        "Прехвърлете внимателно ребърцата в празната кошница (на 2 порции) и намажете с малко от соковете от маринатата, останали в тенджерата, обезмаслени. „AIR FRY“ на 220°C за 6-8 минути, като намажете отново по средата, докато станат наситено златисти и лепкави.",
        "Оставете да починат 10 минути и сервирайте ребърцата с картофите, със шопска салата или туршия.",
      ],
      tip: "Ребърцата са меки след налягането, така че еър фрайърът само карамелизира глазурата; не ги оставяйте по-дълго, защото медът изгаря. По-дебелите ребра може да искат още 5 минути под налягане.",
    },
  },
];

saveVariants(variants);
