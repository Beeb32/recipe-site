import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 13 (7 recipes): the new batch-37 dishes that gain from the
// multicooker. Lentils go under PRESSURE (at least 250 ml liquid, never past PRESSURE MAX), crushed tomatoes sit on top
// and are not stirred in, pasta stays outside the pressure stage, and the dishes that are oven-baked in the main recipe
// (egg muffins, stuffed chicken, halloumi, cod in foil) use the Cook & Crisp Basket on AIR FRY. Times are conventional
// estimates (the owner's guide has no cooking chart). Not covered on purpose: the pancakes (a flat pan is better), the
// tuna and bean salad and the chia pudding (nothing to cook).
const variants = [
  {
    slug: "vegan-lentil-bolognese",
    minutes: 50,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat the olive oil and cook the onion, carrots and celery with a pinch of salt for 6-8 minutes until soft. Add the garlic and tomato paste and cook for 2 minutes until the paste darkens.",
      "Pour in the vegetable broth and scrape the bottom of the pot well so that nothing sticks. Add the rinsed lentils, oregano and bay leaf and stir. Pour the crushed tomatoes on top and do not stir them in: tomatoes on the bottom can scorch under pressure. Press START/STOP to switch off.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 12 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Remove the bay leaf and stir the sauce well. If it is too thin, select SEAR/SAUTÉ (level 4) with the lid open and simmer for 5 minutes. Stir in the balsamic vinegar and season with salt and pepper.",
      "Cook the spaghetti separately in well-salted boiling water, because pasta must not go under pressure. Keep 1 cup of the pasta water, drain, toss the spaghetti with the sauce and a splash of the pasta water, and serve with torn basil.",
    ],
    tip: "Green lentils keep their shape and need about 2 minutes more; red lentils turn to mush under pressure, so do not use them here.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте зехтина и задушете лука, морковите и целината с щипка сол 6-8 минути, докато омекнат. Добавете чесъна и доматеното пюре и пържете 2 минути, докато пюрето потъмнее.",
        "Налейте зеленчуковия бульон и обстържете добре дъното на тенджерата, за да не залепне нищо. Добавете изплакнатата леща, ригана и дафиновия лист и разбъркайте. Изсипете натрошените домати отгоре и не ги бъркайте: доматите на дъното могат да загорят под налягане. Натиснете „START/STOP“, за да изключите.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 12 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Извадете дафиновия лист и разбъркайте добре соса. Ако е твърде рядък, изберете „SEAR/SAUTÉ“ (ниво 4) с отворен капак и къкрете 5 минути. Добавете балсамовия оцет и овкусете със сол и черен пипер.",
        "Сварете спагетите отделно в добре подсолена вряща вода, защото пастата не бива да се готви под налягане. Запазете 1 чаша от водата, отцедете, разбъркайте спагетите със соса и малко от водата и сервирайте с накъсан босилек.",
      ],
      tip: "Зелената леща запазва формата си и иска около 2 минути повече; червената леща се разпада под налягане, затова не я използвайте тук.",
    },
  },
  {
    slug: "halloumi-lentil-salad",
    minutes: 35,
    programs: ["pressure", "airfry"],
    steps: [
      "Rinse the lentils and put them in the pot with the bay leaf and 500 ml of water (pressure cooking needs at least 250 ml of liquid).",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 8 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT. Salt the lentils, drain them well and let them cool slightly.",
      "In a large bowl whisk the olive oil, lemon juice, honey, garlic, salt and pepper. Add the warm lentils, cucumber, tomatoes, mint and rocket and toss.",
      "Empty the pot and put the Cook & Crisp Basket in it. Brush the halloumi slices very lightly with oil and arrange them in one layer in the basket.",
      "Close the lid, slider to AIR FRY/HOB, select AIR FRY, set 200°C and 8 minutes. Press START/STOP and turn the slices over halfway, until golden with crisp edges.",
      "Divide the salad between plates and put the hot halloumi on top. Serve at once.",
    ],
    tip: "Brown lentils soften faster: cut the pressure time to 6 minutes. Halloumi turns rubbery as it cools, so air fry it last.",
    bg: {
      steps: [
        "Изплакнете лещата и я сложете в тенджерата с дафиновия лист и 500 мл вода (за готвене под налягане са нужни поне 250 мл течност).",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 8 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“. Подсолете лещата, отцедете я добре и я оставете да поизстине.",
        "В голяма купа разбийте зехтина, лимоновия сок, меда, чесъна, солта и черния пипер. Добавете топлата леща, краставицата, доматите, ментата и руколата и разбъркайте.",
        "Изпразнете тенджерата и поставете в нея кошницата „Cook & Crisp“. Намажете резените халуми съвсем леко с олио и ги наредете на един слой в кошницата.",
        "Затворете капака, преместете плъзгача на „AIR FRY/HOB“, изберете „AIR FRY“, задайте 200°C и 8 минути. Натиснете „START/STOP“ и обърнете резените по средата, докато станат златисти с хрупкави краища.",
        "Разпределете салатата в чинии и сложете отгоре горещото халуми. Сервирайте веднага.",
      ],
      tip: "Кафявата леща омеква по-бързо: намалете налягането на 6 минути. Халумито се втвърдява, когато изстине, затова го пекете на въздух най-накрая.",
    },
  },
  {
    slug: "spinach-feta-egg-muffins",
    minutes: 35,
    programs: ["airfry"],
    steps: [
      "Wilt the spinach: put it in a bowl, pour boiling water over it, leave for 1 minute, drain, squeeze out all the water and chop it finely.",
      "Whisk the eggs with the milk, salt and pepper. Stir in the spinach, bell pepper, scallions and feta.",
      "Divide the mixture between 6 silicone muffin cups, filling them about three quarters full, and stand the cups in the Cook & Crisp Basket inside the pot.",
      "Close the lid, slider to AIR FRY/HOB, select AIR FRY, set 170°C and 13 minutes. Press START/STOP. The muffins are done when they are puffed and set in the middle.",
      "Lift the cups out with tongs, let them cool for 5 minutes, then repeat with the rest of the mixture for a second batch of 6.",
    ],
    tip: "Use silicone cups: paper liners can lift in the stream of air from the fan. If your cups are tall, check the muffins at 11 minutes.",
    bg: {
      steps: [
        "Бланширайте спанака: сложете го в купа, залейте го с вряща вода, оставете 1 минута, отцедете, изстискайте цялата вода и го нарежете ситно.",
        "Разбийте яйцата с млякото, солта и черния пипер. Добавете спанака, чушката, пресния лук и фетата.",
        "Разпределете сместа в 6 силиконови формички за мъфини, като ги пълните до около три четвърти, и ги наредете в кошницата „Cook & Crisp“ в тенджерата.",
        "Затворете капака, преместете плъзгача на „AIR FRY/HOB“, изберете „AIR FRY“, задайте 170°C и 13 минути. Натиснете „START/STOP“. Мъфините са готови, когато се надуят и се стегнат в средата.",
        "Извадете формичките с щипки, оставете ги да изстинат 5 минути и повторете с остатъка от сместа за втора порция от 6 мъфина.",
      ],
      tip: "Ползвайте силиконови формички: хартиените могат да се повдигнат от въздушната струя на вентилатора. Ако формичките ви са високи, проверете мъфините на 11-ата минута.",
    },
  },
  {
    slug: "spinach-feta-stuffed-chicken-breast",
    minutes: 40,
    programs: ["sear", "airfry"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat 1 tbsp of the oil and cook the garlic for 30 seconds. Add the spinach in batches and stir for about 2 minutes until wilted. Press START/STOP, transfer the spinach to a plate, let it cool for 5 minutes, squeeze out the excess liquid, chop roughly and mix with the feta. Wipe out the pot.",
      "Pat the chicken dry. Holding the knife flat, cut a deep pocket into the thick side of each breast, taking care not to cut through the other side. Fill the pockets with the spinach and feta mixture and close them with toothpicks.",
      "Rub the breasts with the remaining oil, the paprika, oregano, salt and pepper and put them in the Cook & Crisp Basket inside the pot.",
      "Close the lid, slider to AIR FRY/HOB, select AIR FRY, set 190°C and 20 minutes. Press START/STOP and turn the breasts over halfway. The thickest part should reach 74°C.",
      "Rest for 5 minutes, remove the toothpicks, slice and serve with lemon wedges.",
    ],
    tip: "Breasts of different thickness cook at different speeds: check each one with a thermometer (74°C) and take out the thinner ones first.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте 1 с.л. от зехтина и запържете чесъна 30 секунди. Добавяйте спанака на порции и бъркайте около 2 минути, докато увехне. Натиснете „START/STOP“, прехвърлете спанака в чиния, оставете го да изстине 5 минути, изстискайте излишната течност, нарежете го грубо и го смесете с фетата. Избършете тенджерата.",
        "Подсушете пилешките гърди. С нож, държан успоредно на плота, направете дълбок джоб в по-дебелата страна на всяка гръд, като внимавате да не пробиете отсрещната страна. Напълнете джобовете със сместа от спанак и фета и ги затворете с клечки за зъби.",
        "Намажете гърдите с останалия зехтин, червения пипер, ригана, солта и черния пипер и ги поставете в кошницата „Cook & Crisp“ в тенджерата.",
        "Затворете капака, преместете плъзгача на „AIR FRY/HOB“, изберете „AIR FRY“, задайте 190°C и 20 минути. Натиснете „START/STOP“ и обърнете гърдите по средата. Най-дебелата част трябва да достигне 74°C.",
        "Оставете да починат 5 минути, махнете клечките, нарежете на филии и сервирайте с резени лимон.",
      ],
      tip: "Гърди с различна дебелина се пекат с различна скорост: проверете всяка с термометър (74°C) и извадете по-тънките първи.",
    },
  },
  {
    slug: "cod-baked-in-foil-tomatoes-olives",
    minutes: 35,
    programs: ["airfry"],
    steps: [
      "Tear off four sheets of foil, each about 40 cm long, and brush the middle of each with a little of the oil.",
      "Pat the fish dry, season both sides with salt and pepper and put one fillet on each sheet.",
      "Mix the tomatoes, olives, capers, garlic, oregano, the remaining oil and half of the lemon juice, spoon it over the fish and top with the lemon slices.",
      "Fold the foil into sealed parcels, leaving a little room inside for the steam, and put 2 parcels in the Cook & Crisp Basket inside the pot (the other 2 go in the second batch).",
      "Close the lid, slider to AIR FRY/HOB, select AIR FRY, set 200°C and 13 minutes. Press START/STOP. Repeat with the other two parcels.",
      "Open the parcels carefully, as hot steam escapes. The fish should flake easily (63°C). Scatter with parsley and serve with the juices from the parcels.",
    ],
    tip: "Fold the foil tightly: the fan can blow a loose parcel open. Thick fillets (over 3 cm) need about 2 minutes more.",
    bg: {
      steps: [
        "Отрежете четири листа фолио, всяко дълго около 40 см, и намажете средата на всяко с малко от олиото.",
        "Подсушете рибата, овкусете я от двете страни със сол и черен пипер и сложете по едно филе на всеки лист.",
        "Смесете доматите, маслините, каперсите, чесъна, ригана, останалото олио и половината от лимоновия сок, разпределете сместа върху рибата и отгоре сложете резените лимон.",
        "Сгънете фолиото на запечатани пакетчета, като оставите малко място вътре за парата, и сложете 2 пакетчета в кошницата „Cook & Crisp“ в тенджерата (другите 2 са за втората порция).",
        "Затворете капака, преместете плъзгача на „AIR FRY/HOB“, изберете „AIR FRY“, задайте 200°C и 13 минути. Натиснете „START/STOP“. Повторете с другите две пакетчета.",
        "Отворете пакетчетата внимателно, защото излиза гореща пара. Рибата трябва да се разпада лесно на люспи (63°C). Поръсете с магданоз и сервирайте със соса от пакетчетата.",
      ],
      tip: "Сгънете фолиото плътно: вентилаторът може да отвори хлабаво пакетче. Дебели филета (над 3 см) искат около 2 минути повече.",
    },
  },
  {
    slug: "tofu-scramble-black-beans",
    minutes: 25,
    programs: ["sear"],
    steps: [
      "Drain the tofu and press it between clean kitchen towels under a heavy pan for 10 minutes, to squeeze out the water.",
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and cook the onion and bell pepper for 4-5 minutes until soft, then add the garlic for 30 seconds.",
      "Crumble the tofu into the pot in uneven pieces. Add the turmeric, cumin, paprika, nutritional yeast and salt. Stir and cook for 5-6 minutes, until the liquid has evaporated and the pieces are dry and lightly golden.",
      "Fold in the black beans and spinach and cook for 2 minutes more. Press START/STOP, taste, add more salt or pepper if you like and serve hot.",
    ],
    tip: "If the tofu starts to stick, turn the heat down to level 4. The pot works best with the lid open the whole time.",
    bg: {
      steps: [
        "Отцедете тофуто и го притиснете между чисти кухненски кърпи с тежък тиган отгоре за 10 минути, за да изцедите водата.",
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и задушете лука и чушката 4-5 минути, докато омекнат, после добавете чесъна за 30 секунди.",
        "Натрошете тофуто с ръце в тенджерата на неравни парчета. Добавете куркумата, кимиона, пушения червен пипер, хранителната мая и солта. Бъркайте и гответе 5-6 минути, докато течността се изпари и парчетата станат сухи и леко златисти.",
        "Добавете черния боб и спанака и гответе още 2 минути. Натиснете „START/STOP“, опитайте, добавете още сол или пипер, ако желаете, и сервирайте топло.",
      ],
      tip: "Ако тофуто започне да залепва, намалете огъня на ниво 4. Тенджерата работи най-добре с отворен капак през цялото време.",
    },
  },
  {
    slug: "greek-yogurt-chicken-lettuce-cups",
    minutes: 35,
    programs: ["pressure"],
    steps: [
      "Pour 350 ml of water and a teaspoon of salt into the pot and add the chicken breasts.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 9 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Check that the inside of the chicken reaches 74°C and there is no pink. Lift it out, let it cool for a few minutes, then shred it or dice it finely.",
      "In a large bowl stir together the yogurt, Dijon mustard, lemon juice, dill, salt and pepper. Add the chicken, celery and apple and stir until everything is coated.",
      "Wash and dry the lettuce leaves, spoon some filling into each leaf and serve right away.",
    ],
    tip: "Keep the cooking liquid: it is a light chicken broth for soups or rice. Frozen breasts need about 5 minutes more.",
    bg: {
      steps: [
        "Налейте 350 мл вода и една чаена лъжичка сол в тенджерата и добавете пилешките гърди.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 9 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Проверете дали вътрешността на пилето достига 74°C и няма розово. Извадете го, оставете го да изстине няколко минути, после го накъсайте или го нарежете на ситни кубчета.",
        "В голяма купа смесете киселото мляко, дижонския синап, лимоновия сок, копъра, солта и черния пипер. Добавете пилето, целината и ябълката и разбъркайте, докато всичко се покрие със соса.",
        "Измийте и подсушете листата маруля, сложете малко от плънката във всяко листо и сервирайте веднага.",
      ],
      tip: "Запазете течността от готвенето: става за лек пилешки бульон за супи или ориз. Замразените гърди искат около 5 минути повече.",
    },
  },
];

saveVariants(variants);
