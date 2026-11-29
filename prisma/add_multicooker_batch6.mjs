import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 6 (10 recipes): Chinese, Cuban, Mexican, Croatian, Ethiopian,
// Persian, Brazilian and Colombian braises and stews. Same rules as before: at least 250 ml liquid, never past
// PRESSURE MAX, no rice/pasta/gnocchi under pressure, delicate fish never under pressure, thickeners and sweet or
// thick sauces added after pressure, times are conventional Hi-pressure estimates.
const variants = [
  {
    slug: "lu-rou-fan",
    minutes: 50,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4) and melt the sugar in the dry pot, swirling, for 4-5 minutes until a light amber caramel. Watch it closely, as it burns fast.",
      "Add the pork belly cubes and stir to coat and brown lightly for 3 minutes. Add the fried shallots and garlic for 1 minute.",
      "Stir in the soy sauces and Shaoxing wine, then add the star anise, cinnamon, 1 cup (240 ml) of water (half the original, since nothing evaporates under pressure) and the peeled eggs. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 15 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "If the sauce is thin, select SEAR/SAUTÉ (level 4) and simmer uncovered for 5-10 minutes. Spoon the pork, a halved egg and plenty of sauce over hot rice.",
    ],
    tip: "Never leave the caramel unattended, and do not run the empty pot for more than 10 minutes in total.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4) и разтопете захарта в сухата тенджера, като въртите, 4-5 минути до светъл кехлибарен карамел. Наблюдавайте внимателно, защото загаря бързо.",
        "Добавете кубчетата свински корем и разбърквайте, за да се покрият и леко да се запекат, 3 минути. Добавете пърженото шалот и чесъна за 1 минута.",
        "Добавете соевите сосове и вината Шаошин, после звездния анасон, канелата, 1 чаша (240 мл) вода (половината от оригинала, защото под налягане нищо не се изпарява) и обелените яйца. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 15 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Ако соса е рядък, изберете „SEAR/SAUTÉ“ (ниво 4) и варете без капак 5-10 минути. Сипете месото, разполовено яйце и обилно сос върху горещ ориз.",
      ],
      tip: "Никога не оставяйте карамела без надзор и не нагрявайте празната тенджера повече от 10 минути общо.",
    },
  },
  {
    slug: "lions-head-meatballs",
    minutes: 40,
    programs: ["sear", "pressure"],
    steps: [
      "Chop and mix the meatball ingredients as in the main recipe and form 4 large, loosely packed meatballs.",
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and sear the meatballs for 2 minutes per side until lightly browned. Remove them.",
      "Line the bottom of the pot with napa cabbage leaves (they protect the base from scorching), set the meatballs on top and tuck more cabbage around and over them.",
      "Pour in the chicken broth. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 12 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Carefully lift the meatballs and cabbage into a serving bowl. If you like, select SEAR/SAUTÉ (level 4) and reduce the broth for 5 minutes, then pour it back over. Serve with rice.",
    ],
    tip: "The cabbage leaves form a bed under the meatballs so nothing touches the base of the pot.",
    bg: {
      steps: [
        "Нарежете и смесете съставките за кюфтетата както в основната рецепта и оформете 4 големи, леко набити кюфтета.",
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и запечете кюфтетата по 2 минути от всяка страна до леко зачервяване. Извадете ги.",
        "Облицовайте дъното на тенджерата със зелеви листа от китайско зеле (предпазват дъното от загаряне), поставете кюфтетата отгоре и наредете още листа около и върху тях.",
        "Налейте пилешкия бульон. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 12 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Внимателно прехвърлете кюфтетата и зелето в купа за сервиране. По желание изберете „SEAR/SAUTÉ“ (ниво 4) и свийте бульона 5 минути, после го излейте обратно. Сервирайте с ориз.",
      ],
      tip: "Зелевите листа правят легло под кюфтетата, така че нищо не докосва дъното на тенджерата.",
    },
  },
  {
    slug: "ropa-vieja",
    minutes: 90,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4), heat the olive oil and cook the onion and peppers for 5 minutes. Add the garlic and tomato paste for 2 minutes. Pour in the wine and scrape the bottom clean.",
      "Add the beef broth, cumin and bay leaves, then the flank steak cut into 3-4 large pieces. Pour the crushed tomatoes over the top and do not stir. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 40 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Lift out the beef and shred it with two forks into long strands. Return it to the sauce and stir.",
      "Select SEAR/SAUTÉ (level 2), add the olives, capers and vinegar, and simmer for 10 minutes. Serve with white rice and black beans.",
    ],
    tip: "The beef cooks in the sauce instead of being boiled separately first, which saves a whole step.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте зехтина и задушете лука и чушките 5 минути. Добавете чесъна и доматеното пюре за 2 минути. Налейте виното и изстържете дъното.",
        "Добавете телешкия бульон, кимиона и дафиновите листа, после телешкия филет, нарязан на 3-4 големи парчета. Излейте счупените домати отгоре и не разбърквайте. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 40 минути. Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“.",
        "Извадете месото и го разкъсайте с две вилици на дълги нишки. Върнете го в соса и разбъркайте.",
        "Изберете „SEAR/SAUTÉ“ (ниво 2), добавете маслините, каперсите и оцета и варете 10 минути. Сервирайте с бял ориз и черен боб.",
      ],
      tip: "Месото се готви в соса, вместо първо да се вари отделно, което спестява цяла стъпка.",
    },
  },
  {
    slug: "cochinita-pibil",
    minutes: 95,
    programs: ["pressure"],
    steps: [
      "Blend the marinade ingredients and marinate the pork as in the main recipe (at least 4 hours, ideally overnight).",
      "Toast the banana leaves for 30 seconds per side in a dry hot skillet until pliable. Line the pot with them, letting the edges hang over the sides.",
      "Add the marinated pork with all its marinade (the citrus juice is the cooking liquid), fold the leaves over to enclose it, and trim any leaves that stop the lid from closing. Stay below the PRESSURE MAX line.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 50 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Meanwhile, mix the sliced red onion, lime juice and salt and let it pickle for at least 30 minutes.",
      "Unwrap the pork and shred it in its juices. Serve on warm tortillas with the pickled onion.",
    ],
    tip: "The banana leaves are optional if you cannot find them: line the pot with foil instead, though you lose a little aroma.",
    bg: {
      steps: [
        "Пасирайте съставките за марината и мариновайте свинското както в основната рецепта (поне 4 часа, най-добре за една нощ).",
        "Препечете бананените листа по 30 секунди от всяка страна в сух горещ тиган, докато омекнат. Облицовайте тенджерата с тях, като краищата висят отвън.",
        "Добавете мариновеното свинско с цялата марината (цитрусовият сок е течността за готвене), сгънете листата върху него и отрежете листа, които пречат на капака да се затвори. Стойте под линията „PRESSURE MAX“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 50 минути. Оставете налягането да спадне естествено 15 минути, после завъртете клапана на „VENT“.",
        "Междувременно смесете нарязания червен лук, сока от лайм и солта и оставете да се маринова поне 30 минути.",
        "Развийте месото и го разкъсайте в соковете му. Сервирайте върху топли тортили с маринования лук.",
      ],
      tip: "Бананените листа не са задължителни, ако не можете да ги намерите: облицовайте тенджерата с фолио, макар да губите малко аромат.",
    },
  },
  {
    slug: "pasticada",
    minutes: 130,
    programs: ["sear", "pressure"],
    steps: [
      "Lard the beef with the garlic and bacon and marinate it in the vinegar overnight, as in the main recipe. Cut it into 2 pieces so it fits the pot. Pat dry.",
      "With the lid open, select SEAR/SAUTÉ at Hi 5, add a spoonful of oil and sear the beef for 3-4 minutes per side. Set aside. Add the onions and carrots for 5 minutes, then the tomato paste for 2 minutes.",
      "Pour in the red wine and dessert wine, scrape the bottom, and add the prunes, nutmeg, bay leaves, cloves, salt, pepper and 1/2 cup (120 ml) of water. Return the beef. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 70 minutes. Let the pressure release naturally for 20 minutes, then turn the valve to VENT.",
      "Lift out the beef and rest it. Blend the sauce smooth with an immersion blender (keep it off the non-stick surface), or strain it, and adjust the seasoning.",
      "Slice the beef and serve with the sauce over freshly cooked gnocchi (cooked separately, never in the pot under pressure).",
    ],
    tip: "The 3-3 1/2 hour braise becomes about 70 minutes under pressure, with the same melting, tender result.",
    bg: {
      steps: [
        "Нашпиговайте месото с чесъна и бекона и го мариновайте в оцета за една нощ, както в основната рецепта. Нарежете го на 2 парчета, за да се побере в тенджерата. Подсушете.",
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, добавете лъжица олио и запечете месото по 3-4 минути от всяка страна. Оставете настрана. Добавете лука и морковите за 5 минути, после доматеното пюре за 2 минути.",
        "Налейте червеното и десертното вино, изстържете дъното и добавете сливите, индийското орехче, дафиновите листа, карамфила, солта, пипера и 1/2 чаша (120 мл) вода. Върнете месото. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 70 минути. Оставете налягането да спадне естествено 20 минути, после завъртете клапана на „VENT“.",
        "Извадете месото и го оставете да почине. Пасирайте соса до гладко с потопяем пасатор (пазете го от незалепващата повърхност) или го прецедете и поправете подправките.",
        "Нарежете месото и сервирайте със соса върху току-що сварени ньоки (варени отделно, никога в тенджерата под налягане).",
      ],
      tip: "Готвенето за 3-3 1/2 часа става около 70 минути под налягане, със същия мек, разтапящ се резултат.",
    },
  },
  {
    slug: "doro-wat",
    minutes: 55,
    programs: ["sear", "pressure"],
    steps: [
      "Rub the chicken with the lemon juice and a pinch of salt and let it rest 15-20 minutes.",
      "With the lid open, select SEAR/SAUTÉ (level 3) and cook the chopped onions in the dry pot for 10-12 minutes, stirring often, until they have released their moisture. Add the niter kibbeh for a few minutes, then the berbere, garlic and ginger until fragrant.",
      "Add 1 1/4 cups (300 ml) of chicken stock and scrape the bottom clean. Add the chicken pieces. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 10 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Score the hard-boiled eggs, add them to the pot, select SEAR/SAUTÉ (level 3) and simmer uncovered for 10 minutes until the sauce is thick and deep red. Season with salt and serve with injera or rice.",
    ],
    tip: "The onions are cooked down first with no fat, as in the original, so they melt into the sauce.",
    bg: {
      steps: [
        "Натрийте пилето с лимоновия сок и щипка сол и оставете да почине 15-20 минути.",
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 3) и гответе нарязания лук в сухата тенджера 10-12 минути, като бъркате често, докато пусне течността си. Добавете нитер кибето за няколко минути, после берберето, чесъна и джинджифила, докато замирише.",
        "Добавете 1 1/4 чаши (300 мл) пилешки бульон и изстържете дъното. Добавете парчетата пиле. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 10 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Направете прорези по сварените яйца, добавете ги в тенджерата, изберете „SEAR/SAUTÉ“ (ниво 3) и варете без капак 10 минути, докато соса стане гъст и тъмночервен. Овкусете със сол и сервирайте с инджера или ориз.",
      ],
      tip: "Лукът първо се готви без мазнина, както в оригинала, така че се стопява в соса.",
    },
  },
  {
    slug: "ghormeh-sabzi",
    minutes: 85,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 4), heat 1/4 cup of oil and cook the onions for 10-12 minutes until golden. Add the turmeric for 1 minute, then the meat for 3 minutes.",
      "Add 3 cups (720 ml) of water (less than the original, since nothing evaporates under pressure), 1 tsp salt and the pepper. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 25 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Meanwhile, wash, dry and finely chop the herbs and fry them in a skillet on the hob in 3-4 tbsp of oil over medium-low heat for 15 minutes, until dark and fragrant.",
      "Stir the fried herbs, the pierced dried limes and the drained kidney beans into the pot. Select SEAR/SAUTÉ (level 2), close the lid and simmer for 25 minutes until the oil rises to the surface.",
      "Season, add a little lime juice if you want more sourness, and serve over steamed basmati rice (cooked separately).",
    ],
    tip: "The herbs are fried separately, as in the original, because that is where the deep green flavour comes from; the beans are added after the pressure stage.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 4), загрейте 1/4 чаша олио и задушете лука 10-12 минути до златисто. Добавете куркумата за 1 минута, после месото за 3 минути.",
        "Добавете 3 чаши (720 мл) вода (по-малко от оригинала, защото под налягане нищо не се изпарява), 1 ч.л. сол и пипера. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 25 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Междувременно измийте, подсушете и ситно нарежете билките и ги запържете в тиган на котлона в 3-4 с.л. олио на слаб до среден огън 15 минути, докато станат тъмни и ароматни.",
        "Добавете запържените билки, убодените сушени лаймове и отцедения червен боб в тенджерата. Изберете „SEAR/SAUTÉ“ (ниво 2), затворете капака и варете 25 минути, докато олиото излезе на повърхността.",
        "Овкусете, добавете малко сок от лайм, ако искате повече киселинка, и сервирайте върху ориз басмати на пара (сварен отделно).",
      ],
      tip: "Билките се пържат отделно, както в оригинала, защото оттам идва дълбокият зелен вкус; бобът се добавя след етапа под налягане.",
    },
  },
  {
    slug: "fesenjan",
    minutes: 65,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ (level 3) and toast the walnuts in the dry pot for 8 minutes, stirring, until golden and fragrant. Let them cool, then grind them finely in a food processor.",
      "Select SEAR/SAUTÉ (level 4), heat the oil and cook the onion for 4 minutes, then brown the chicken lightly for 3 minutes.",
      "Add 2 cups (480 ml) of water (half the original, since nothing evaporates under pressure), scrape the bottom clean, and stir in the ground walnuts. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 15 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Stir in the pomegranate molasses, sugar, turmeric, cinnamon, salt and pepper. Select SEAR/SAUTÉ (level 3) and simmer uncovered, stirring often, for 15 minutes until thick and dark.",
      "Adjust the sweet-sour balance with more molasses or sugar and serve over rice with pomegranate seeds.",
    ],
    tip: "The sweet molasses goes in after the pressure stage so it cannot scorch on the base.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 3) и препечете орехите в сухата тенджера 8 минути, като бъркате, докато станат златисти и ароматни. Оставете да изстинат, после ги смелете ситно в кухненски робот.",
        "Изберете „SEAR/SAUTÉ“ (ниво 4), загрейте олиото и задушете лука 4 минути, после запечете леко пилето за 3 минути.",
        "Добавете 2 чаши (480 мл) вода (половината от оригинала, защото под налягане нищо не се изпарява), изстържете дъното и разбъркайте смелените орехи. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 15 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Добавете наровата меласа, захарта, куркумата, канелата, солта и пипера. Изберете „SEAR/SAUTÉ“ (ниво 3) и варете без капак, като бъркате често, 15 минути, докато стане гъст и тъмен.",
        "Поправете баланса сладко-кисело с още меласа или захар и сервирайте върху ориз с зърна от нар.",
      ],
      tip: "Сладкият меласа влиза след етапа под налягане, за да не загори по дъното.",
    },
  },
  {
    slug: "moqueca",
    minutes: 30,
    programs: ["sear"],
    steps: [
      "Toss the fish with the lime juice and a pinch of salt and marinate for 15 minutes.",
      "With the lid open, select SEAR/SAUTÉ (level 3), heat the dendê oil and cook the onion and bell peppers for 4 minutes until just softened.",
      "Layer the sliced tomatoes and garlic over the peppers and pour in the coconut milk. Lower to SEAR/SAUTÉ (level 2) and bring to a gentle simmer.",
      "Nestle the fish into the broth, close the lid and cook for 6-8 minutes without stirring much, until the fish is opaque and flakes easily.",
      "Press START/STOP, stir in the cilantro and chili if using, and adjust the salt. Serve with rice and farofa.",
    ],
    tip: "Delicate fish never goes under pressure: it turns to mush, so this is a gentle SEAR/SAUTÉ simmer in the Ninja pot.",
    bg: {
      steps: [
        "Смесете рибата със сока от лайм и щипка сол и мариновайте 15 минути.",
        "С отворен капак изберете „SEAR/SAUTÉ“ (ниво 3), загрейте палмовото олио и задушете лука и чушките 4 минути, докато току-що омекнат.",
        "Наредете нарязаните домати и чесъна върху чушките и налейте кокосовото мляко. Намалете на „SEAR/SAUTÉ“ (ниво 2) и доведете до леко къкрене.",
        "Наредете рибата в бульона, затворете капака и гответе 6-8 минути, без да бъркате много, докато рибата стане непрозрачна и се разпада лесно.",
        "Натиснете „START/STOP“, добавете кориандъра и чушката, ако използвате, и поправете солта. Сервирайте с ориз и фароша.",
      ],
      tip: "Нежната риба никога не влиза под налягане: става на каша, затова това е леко къкрене със „SEAR/SAUTÉ“ в тенджерата на Ninja.",
    },
  },
  {
    slug: "sancocho-de-gallina",
    minutes: 55,
    programs: ["sear", "pressure"],
    steps: [
      "Season the chicken with salt, pepper and oregano. With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and brown the chicken in 2 batches. Add the onion and garlic for 3 minutes.",
      "Add 6 cups (1.4 L) of water or stock (less than the original, since nothing evaporates under pressure) and the yuca and sweet potato. Do not fill past the PRESSURE MAX line. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 12 minutes, then release with VENT.",
      "Add the squash, plantains, corn and the whole jalapeño. Close, SEAL, PRESSURE Hi for 4 minutes, then release with VENT.",
      "Remove the jalapeño once it has given a mild heat, season with salt and rest briefly while it thickens. Serve in deep bowls with rice, cilantro, lime and avocado.",
    ],
    tip: "The longer-cooking roots go in first and the squash and plantains in a second short stage so they stay in chunks.",
    bg: {
      steps: [
        "Овкусете пилето със сол, пипер и риган. С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и запечете пилето на 2 порции. Добавете лука и чесъна за 3 минути.",
        "Добавете 6 чаши (1,4 л) вода или бульон (по-малко от оригинала, защото под налягане нищо не се изпарява), юката и сладкия картоф. Не пълнете над линията „PRESSURE MAX“. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 12 минути, после освободете налягането с „VENT“.",
        "Добавете тиквата, зелените банани, царевицата и цялата лютива чушка. Затворете, „SEAL“, „PRESSURE“ Hi за 4 минути, после освободете налягането с „VENT“.",
        "Извадете чушката, когато даде лека лютивина, овкусете със сол и оставете да постои, докато се сгъсти. Сервирайте в дълбоки купи с ориз, кориандър, лайм и авокадо.",
      ],
      tip: "По-бавно сварящите се корени влизат първи, а тиквата и бананите във втори кратък етап, за да останат на парчета.",
    },
  },
];

saveVariants(variants);
