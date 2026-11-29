import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 9 (10 recipes): stews, steamed dumplings and cakes, a steamed egg
// custard and a baked custard. Steaming uses the STEAM program (slider on AIR FRY/HOB, rack in the pot, 250 ml water,
// up to 30 minutes in 5-minute steps, no temperature adjustment); delicate custards use PRESSURE LO. Same rules as
// before: never past PRESSURE MAX, times are conventional estimates (the owner's guide has no cooking chart).
const variants = [
  {
    slug: "ratatouille",
    minutes: 40,
    programs: ["sear"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat a few tablespoons of olive oil and sauté the eggplant on its own until golden and softened, about 5 minutes. Remove and set aside.",
      "Add a little more oil and sauté the zucchini until lightly golden, then the bell peppers until softened, each on its own. Remove them too.",
      "Lower to level 4, add the onion in a little more oil until translucent, then the garlic for 1 minute.",
      "Add the tomatoes, herbes de Provence and bay leaf and simmer for 10 minutes until the tomatoes break down.",
      "Return all the vegetables, season with salt and pepper, close the lid and simmer on level 2 for 15-20 minutes, stirring occasionally.",
      "Discard the bay leaf and serve warm or at room temperature.",
    ],
    tip: "Ratatouille is best with each vegetable browned separately, so the Ninja pot is used as a hob here, without pressure, which would make it mushy.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте няколко супени лъжици зехтин и запържете патладжана сам, докато стане златист и мек, около 5 минути. Извадете и оставете настрана.",
        "Добавете още малко олио и запържете тиквичките до леко златисто, после чушките до омекване, всяко поотделно. Извадете и тях.",
        "Намалете на ниво 4, добавете лука в още малко олио до прозрачност, после чесъна за 1 минута.",
        "Добавете доматите, провансалските билки и дафиновия лист и варете 10 минути, докато доматите се разпаднат.",
        "Върнете всички зеленчуци, овкусете със сол и пипер, затворете капака и варете на ниво 2 15-20 минути, като бъркате от време на време.",
        "Извадете дафиновия лист и сервирайте топло или на стайна температура.",
      ],
      tip: "Рататуят е най-добър, когато всеки зеленчук се запържва отделно, затова тенджерата на Ninja тук се използва като котлон, без налягане, което би го направило на каша.",
    },
  },
  {
    slug: "sauerbraten",
    minutes: 125,
    programs: ["sear", "pressure"],
    steps: [
      "Marinate the roast in the cooled spiced wine-vinegar marinade for 3-5 days in the fridge, as in the main recipe. Lift it out, pat very dry, and strain the marinade, keeping the vegetables.",
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and brown the beef on all sides, 8-10 minutes (cut the roast in 2 pieces if it does not fit). Add the reserved vegetables for 3 minutes.",
      "Pour in 2 cups (480 ml) of the strained marinade (less than the original, since nothing evaporates under pressure) and scrape the bottom. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 70 minutes. Let the pressure release naturally for 20 minutes, then turn the valve to VENT.",
      "Lift out the beef and keep it warm. Strain the liquid back into the pot, add the raisins and crushed gingersnaps, select SEAR/SAUTÉ (level 4) and simmer 10 minutes until thickened.",
      "Slice the roast against the grain and serve with the gravy, potato dumplings and red cabbage.",
    ],
    tip: "The long marinade stays as in the original; pressure replaces the 2 1/2-3 hours of oven braising.",
    bg: {
      steps: [
        "Мариновайте печеното в охладената подправена марината от вино и оцет 3-5 дни в хладилника, както в основната рецепта. Извадете го, подсушете много добре и прецедете маринатата, като запазите зеленчуците.",
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и запечете месото от всички страни, 8-10 минути (нарежете го на 2 парчета, ако не се побира). Добавете запазените зеленчуци за 3 минути.",
        "Налейте 2 чаши (480 мл) от прецедената марината (по-малко от оригинала, защото под налягане нищо не се изпарява) и изстържете дъното. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 70 минути. Оставете налягането да спадне естествено 20 минути, после завъртете клапана на „VENT“.",
        "Извадете месото и го дръжте топло. Прецедете течността обратно в тенджерата, добавете стафидите и натрошените джинджифилови бисквити, изберете „SEAR/SAUTÉ“ (ниво 4) и варете 10 минути, докато се сгъсти.",
        "Нарежете печеното напряко на влакната и сервирайте със соса, картофени кнедли и червено зеле.",
      ],
      tip: "Дългото мариноване остава както в оригинала; налягането замества 2 1/2-3-те часа задушаване във фурна.",
    },
  },
  {
    slug: "kimchi-jjigae",
    minutes: 35,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4) and cook the pork belly for 3 minutes until some fat renders. Add the kimchi and stir-fry for 4 minutes, letting it caramelise slightly.",
      "Stir in the gochugaru and gochujang, then add the onion, garlic, kimchi juice and 1 1/2 cups (360 ml) of water or anchovy broth. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 8 minutes, then release with VENT.",
      "Select SEAR/SAUTÉ (level 3), add the tofu and scallions and simmer gently for 5 minutes. Add the sugar if the kimchi is very sour.",
      "Finish with the sesame oil and serve bubbling hot with steamed rice.",
    ],
    tip: "The tofu goes in after the pressure stage so it does not break apart.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4) и гответе свинския корем 3 минути, докато се отдели част от мазнината. Добавете кимчито и пържете 4 минути, като оставите леко да карамелизира.",
        "Добавете гочугару и гочуджанга, после лука, чесъна, сока от кимчи и 1 1/2 чаши (360 мл) вода или бульон от аншоа. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 8 минути, после освободете налягането с „VENT“.",
        "Изберете „SEAR/SAUTÉ“ (ниво 3), добавете тофуто и пресния лук и варете леко 5 минути. Добавете захарта, ако кимчито е много кисело.",
        "Завършете със сусамовото олио и сервирайте къкрещо горещо с ориз на пара.",
      ],
      tip: "Тофуто влиза след етапа под налягане, за да не се разпадне.",
    },
  },
  {
    slug: "khinkali",
    minutes: 30,
    programs: ["steam"],
    steps: [
      "Make the dough, filling and khinkali as in the main recipe: the cold water or broth worked into the meat is what makes the soup inside.",
      "Pour 250 ml of water into the pot and put in the 2-tier reversible rack. Brush the rack with oil and arrange the khinkali on both tiers with space between them (cook in 2 batches if needed).",
      "Close the lid, move the slider to AIR FRY/HOB, select STEAM and set 15 minutes. Press START/STOP.",
      "When the time is up, lift the khinkali out carefully and serve at once, dusted with black pepper.",
      "Eat by hand, holding the twisted top: bite a small hole first to sip the broth, then eat the rest and leave the top.",
    ],
    tip: "Steaming keeps the broth inside the dumplings, instead of leaving some of it in the boiling water.",
    bg: {
      steps: [
        "Направете тестото, плънката и хинкалите както в основната рецепта: студената вода или бульонът, вмесени в месото, правят супата вътре.",
        "Налейте 250 мл вода в тенджерата и сложете двуетажната решетка. Намажете решетката с олио и наредете хинкалите на двата етажа с разстояние между тях (на 2 порции при нужда).",
        "Затворете капака, преместете плъзгача на „AIR FRY/HOB“, изберете „STEAM“ и задайте 15 минути. Натиснете „START/STOP“.",
        "Когато времето изтече, внимателно извадете хинкалите и сервирайте веднага, поръсени с черен пипер.",
        "Яжте с ръка, като държите усуканата горна част: първо отхапете малка дупка, за да изпиете бульона, после изяжте останалото и оставете върха.",
      ],
      tip: "Варенето на пара запазва бульона вътре в кнедлите, вместо част от него да остане във врящата вода.",
    },
  },
  {
    slug: "manti",
    minutes: 25,
    programs: ["steam"],
    steps: [
      "Make the dough and filling and shape the little manti as in the main recipe.",
      "Pour 250 ml of water into the pot and put in the 2-tier reversible rack. Brush the rack with oil and arrange the manti on both tiers, not touching.",
      "Close the lid, move the slider to AIR FRY/HOB, select STEAM and set 10 minutes. Press START/STOP. If the dough is still pale and firm, steam 5 minutes more.",
      "Whisk the yogurt with the garlic and a pinch of salt. Melt the butter with the red pepper flakes and mint until fragrant and bubbling.",
      "Spoon the cool garlic yogurt over the manti, then pour the hot spiced butter on top just before serving.",
    ],
    tip: "Cook the manti in 2 batches if they will not fit on the tiers without touching; they stick together if crowded.",
    bg: {
      steps: [
        "Направете тестото и плънката и оформете малките манти както в основната рецепта.",
        "Налейте 250 мл вода в тенджерата и сложете двуетажната решетка. Намажете решетката с олио и наредете мантите на двата етажа, без да се докосват.",
        "Затворете капака, преместете плъзгача на „AIR FRY/HOB“, изберете „STEAM“ и задайте 10 минути. Натиснете „START/STOP“. Ако тестото е още бледо и твърдо, варете на пара още 5 минути.",
        "Разбийте киселото мляко с чесъна и щипка сол. Разтопете маслото с люспите червен пипер и мента, докато замирише и забълбука.",
        "Сложете студеното чеснено кисело мляко върху мантите, после налейте горещото подправено масло отгоре точно преди сервиране.",
      ],
      tip: "Гответе мантите на 2 порции, ако не се побират на етажите без да се докосват; слепват се, ако са натъпкани.",
    },
  },
  {
    slug: "momos",
    minutes: 25,
    programs: ["steam"],
    steps: [
      "Make the dough, filling and momos as in the main recipe.",
      "Pour 250 ml of water into the pot and put in the 2-tier reversible rack. Brush the rack with oil and arrange the momos on both tiers, not touching.",
      "Close the lid, move the slider to AIR FRY/HOB, select STEAM and set 10 minutes. Press START/STOP. Steam 5 minutes more if the wrappers are not yet glossy and translucent.",
      "Blend the roasted tomatoes, garlic, chili, sesame seeds, cilantro, lemon juice and salt into a chunky achar.",
      "Serve the hot momos with the achar for dipping.",
    ],
    tip: "STEAM works in 5-minute steps, so use 10 minutes and add 5 more only if needed.",
    bg: {
      steps: [
        "Направете тестото, плънката и момосите както в основната рецепта.",
        "Налейте 250 мл вода в тенджерата и сложете двуетажната решетка. Намажете решетката с олио и наредете момосите на двата етажа, без да се докосват.",
        "Затворете капака, преместете плъзгача на „AIR FRY/HOB“, изберете „STEAM“ и задайте 10 минути. Натиснете „START/STOP“. Варете на пара още 5 минути, ако листата още не са лъскави и прозрачни.",
        "Пасирайте печените домати, чесъна, чушката, сусама, кориандъра, лимоновия сок и солта на гъст ачар.",
        "Сервирайте горещите момоси с ачара за топене.",
      ],
      tip: "„STEAM“ работи на стъпки от 5 минути, затова задайте 10 минути и добавете още 5 само при нужда.",
    },
  },
  {
    slug: "chawanmushi",
    minutes: 25,
    programs: ["pressure"],
    steps: [
      "Beat the eggs gently without making foam, whisk in the dashi, soy sauce, mirin and salt, and strain through a fine sieve into a pitcher.",
      "Divide the shrimp, chicken and shiitake among 4 heatproof cups and pour in the egg mixture, filling each about 80%. Cover each cup tightly with foil.",
      "Pour 1 cup (250 ml) of water into the pot, put in the reversible rack (lower position) and stand the cups on it.",
      "Close the lid, valve to SEAL, slider to PRESSURE, choose LO and set 5 minutes. Press START/STOP. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "The custard should be just set and still tremble in the centre. Garnish with a mitsuba or spinach leaf and serve hot in the cups.",
    ],
    tip: "LO pressure gives a gentle, silky set; the foil cover stops water dripping on the surface.",
    bg: {
      steps: [
        "Разбийте яйцата леко, без да правите пяна, добавете даши, соевия сос, мирин и солта и прецедете през ситно сито в кана.",
        "Разпределете скаридите, пилето и шийтаке в 4 термоустойчиви чаши и налейте яйчената смес, като напълните всяка около 80%. Покрийте всяка чаша плътно с фолио.",
        "Налейте 1 чаша (250 мл) вода в тенджерата, поставете решетката (долно положение) и наредете чашите върху нея.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, изберете LO и задайте 5 минути. Натиснете „START/STOP“. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Кремът трябва да е току-що стегнат и да трепери в средата. Украсете с лист митсуба или спанак и сервирайте горещо в чашите.",
      ],
      tip: "Налягането LO дава нежно, копринено стягане; фолиото пази от капки вода по повърхността.",
    },
  },
  {
    slug: "dhokla",
    minutes: 30,
    programs: ["steam"],
    steps: [
      "Whisk the gram flour, yogurt, water, ginger, green chili, turmeric, sugar and salt into a smooth thick batter. Cover and rest for 20-30 minutes.",
      "Grease a round tin that fits in the pot (up to about 18 cm / 7 inches across). Pour 250 ml of water into the pot and put in the reversible rack.",
      "Just before steaming, stir the oil into the batter, sprinkle over the Eno and stir gently in one direction only, then pour into the tin straight away and set it on the rack.",
      "Close the lid, move the slider to AIR FRY/HOB, select STEAM and set 15 minutes. Press START/STOP. If a toothpick does not come out clean, steam 5 minutes more.",
      "Let the dhokla cool slightly, then cut it into squares in the tin.",
      "Heat 2 tbsp oil in a small pan for the tempering, pop the mustard seeds, then add the curry leaves, slit chilies and asafoetida. Stir in the sugar water and pour it over the dhokla. Garnish with cilantro and coconut.",
    ],
    tip: "Pour the batter into the tin as soon as the Eno has been stirred in, before the bubbles go down, or the dhokla will be dense.",
    bg: {
      steps: [
        "Разбийте нахутеното брашно (бесан), киселото мляко, водата, джинджифила, зелената чушка, куркумата, захарта и солта до гладко гъсто тесто. Покрийте и оставете да почине 20-30 минути.",
        "Намажете с мазнина кръгла форма, която се побира в тенджерата (до около 18 см в диаметър). Налейте 250 мл вода в тенджерата и сложете решетката.",
        "Точно преди варенето на пара добавете олиото към тестото, поръсете Ено и разбъркайте леко само в една посока, после веднага излейте във формата и я поставете на решетката.",
        "Затворете капака, преместете плъзгача на „AIR FRY/HOB“, изберете „STEAM“ и задайте 15 минути. Натиснете „START/STOP“. Ако клечката не излезе чиста, варете още 5 минути.",
        "Оставете дхоклата да поизстине, после я нарежете на квадрати във формата.",
        "Загрейте 2 с.л. олио в малък тиган за запръжката, оставете синапеното семе да запука, после добавете листата от къри, разцепените чушки и асафетидата. Добавете водата със захар и излейте върху дхоклата. Украсете с кориандър и кокос.",
      ],
      tip: "Излейте тестото във формата веднага след добавянето на Ено, преди мехурчетата да спаднат, иначе дхоклата ще е плътна.",
    },
  },
  {
    slug: "creme-brulee",
    minutes: 35,
    programs: ["pressure"],
    steps: [
      "Heat the cream in a saucepan until just steaming. Whisk the egg yolks, 1/4 cup of the sugar and the salt until pale, then slowly pour in the hot cream, whisking, to temper the eggs.",
      "Stir in the vanilla, strain through a fine sieve into a pitcher and skim off any foam. Divide among 4 ramekins and cover each tightly with foil.",
      "Pour 1 1/2 cups (360 ml) of water into the pot, put in the reversible rack (lower position) and stand the ramekins on it.",
      "Close the lid, valve to SEAL, slider to PRESSURE, choose LO and set 8 minutes. Press START/STOP. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Lift the ramekins out, let them cool, then refrigerate for at least 2 hours until fully chilled; the centres should be set but still slightly jiggly.",
      "Just before serving, sprinkle a thin, even layer of the remaining sugar over each and caramelise it with a kitchen torch.",
    ],
    tip: "The foil cover keeps condensation off the custards; they cook gently on LO without a water bath.",
    bg: {
      steps: [
        "Загрейте сметаната в тенджера, докато започне да се вдига пара. Разбийте жълтъците, 1/4 чаша от захарта и солта до побеляване, после бавно налейте горещата сметана, като разбивате, за да темперирате яйцата.",
        "Добавете ванилията, прецедете през ситно сито в кана и махнете пяната. Разпределете в 4 формички и покрийте всяка плътно с фолио.",
        "Налейте 1 1/2 чаши (360 мл) вода в тенджерата, поставете решетката (долно положение) и наредете формичките върху нея.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, изберете LO и задайте 8 минути. Натиснете „START/STOP“. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Извадете формичките, оставете да изстинат, после охладете поне 2 часа до пълно изстиване; средата трябва да е стегната, но още леко да трепери.",
        "Точно преди сервиране поръсете тънък равномерен слой от останалата захар и я карамелизирайте с кухненска горелка.",
      ],
      tip: "Фолиото пази кремовете от кондензат; те се готвят нежно на LO без водна баня.",
    },
  },
  {
    slug: "kabocha-no-nimono",
    minutes: 20,
    programs: ["pressure"],
    steps: [
      "Mix the dashi, mirin, soy sauce, sugar and salt in the pot. Place the kabocha chunks skin side down in a single layer.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 3 minutes, then release with VENT straight away.",
      "Open the lid and let the squash cool in the broth, uncovered, to room temperature: this resting is what lets it absorb the flavour.",
      "Serve warm or at room temperature, with a little of the broth spooned over.",
    ],
    tip: "Do not leave the squash under pressure longer than 3 minutes, or the chunks collapse.",
    bg: {
      steps: [
        "Смесете даши, мирин, соевия сос, захарта и солта в тенджерата. Наредете парчетата кабоча с кожата надолу в един слой.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 3 минути, после веднага освободете налягането с „VENT“.",
        "Отворете капака и оставете тиквата да изстине в бульона, открита, до стайна температура: тази почивка я оставя да поеме вкуса.",
        "Сервирайте топла или на стайна температура, с малко от бульона отгоре.",
      ],
      tip: "Не оставяйте тиквата под налягане повече от 3 минути, иначе парчетата се разпадат.",
    },
  },
];

saveVariants(variants);
