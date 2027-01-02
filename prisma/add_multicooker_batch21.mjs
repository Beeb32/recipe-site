import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 21 (7 recipes): the film and series recipes of batches 48-49 that
// gain from the multicooker, all of them long braises or simmers. The chashu is pressure-cooked instead of braised for
// 2 h; the turkey legs are pressure-cooked and then crisped in the same basket with the air fryer lid; the porridge
// cooks under pressure with a natural release (it foams); the rabbit, lamb and chili are seared and pressure-cooked
// with less liquid than on the stove (nothing evaporates), the plums, beans and half the onions going in afterwards on
// SEAR/SAUTÉ; the gumbo roux is still stirred by hand on SEAR/SAUTÉ and only the simmering is shortened. Times are
// conventional estimates (the owner's guide has no cooking chart). Not covered on purpose: bakes (pie, tart, cakes,
// cannoli, waffles), quick pan dishes (eggs, toast, stir-fry, sandwiches, dalgona), the bento and the Italian beef
// (it should stay pink and be shaved thin, which pressure cooking would undo).
const variants = [
  {
    slug: "miso-chashu-ramen",
    minutes: 100,
    programs: ["sear", "pressure"],
    steps: [
      "Roll and tie the pork belly as in step 1 of the main recipe. Select SEAR/SAUTÉ at Hi 5 and brown the roll on all sides in the pot, 8-10 minutes.",
      "Add the soy sauce, sake, mirin, 2 tbsp of the sugar, 1 cup (250 ml) water, the sliced ginger and the green onion tops, and scrape the bottom of the pot clean. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 35 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Lift out the roll. Boil and peel the eggs on the stove and marinate them in 1/2 cup (120 ml) of the cooking liquid mixed with 1/2 cup water and the last 1 tbsp sugar, as in step 2 of the main recipe. Let the pork cool in the rest of the liquid, then chill, slice and sear it as in step 3.",
      "Broth: wash the pot, select SEAR/SAUTÉ at 3, heat the sesame oil and fry the ground pork, garlic and ginger for 3-4 minutes. Pour in the stock and heat until it just simmers, then turn down to 1. Stir in the miso dissolved in a ladle of broth and keep it hot, not boiling.",
      "Cook the noodles in a separate pot on the stove and build the bowls as in the main recipe.",
    ],
    tip: "Under pressure the chashu is tender in about 35 minutes instead of 2 hours, but a little softer and more crumbly: chill it well, ideally overnight, before slicing, so the slices hold together.",
    bg: {
      steps: [
        "Навийте и вържете свинската гърди както в стъпка 1 на основната рецепта. Изберете „SEAR/SAUTÉ“ на Hi 5 и запържете рулото от всички страни в тенджерата 8-10 минути.",
        "Добавете соевия сос, сакето, мирина, 2 с.л. от захарта, 250 мл вода, нарязания джинджифил и зелените части на лука и остържете дъното на тенджерата до чисто. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 35 минути. Оставете налягането да спадне само 15 минути, после завъртете клапана на „VENT“.",
        "Извадете рулото. Сварете и обелете яйцата на котлона и ги мариновайте в 120 мл от течността, смесени със 120 мл вода и последната 1 с.л. захар, както в стъпка 2 на основната рецепта. Оставете месото да изстине в останалата течност, после го охладете, нарежете и запечете както в стъпка 3.",
        "Бульон: измийте тенджерата, изберете „SEAR/SAUTÉ“ на 3, загрейте сусамовото олио и запържете каймата, чесъна и джинджифила 3-4 минути. Налейте бульона и го загрейте, докато едва заври, после намалете на 1. Вмесете мисото, разтворено в черпак бульон, и дръжте бульона горещ, но да не ври.",
        "Сварете нудлите в отделна тенджера на котлона и сглобете купите както в основната рецепта.",
      ],
      tip: "Под налягане чашуто омеква за около 35 минути вместо за 2 часа, но става малко по-меко и ронливо: охладете го добре, най-добре през нощта, преди да го режете, за да се държат резените.",
    },
  },
  {
    slug: "roasted-turkey-legs",
    minutes: 70,
    programs: ["pressure", "airfry"],
    steps: [
      "Dry-brine the drumsticks as in step 1 of the main recipe.",
      "Pour the stock and 1/2 cup (125 ml) water into the pot, put in the Cook & Crisp Basket and stand the drumsticks in it, thick end down. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 25 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Open the lid, pat the skin dry with paper towels and brush it all over with the melted butter. If the legs are standing, lay them down in the basket (2-3 at a time if they do not fit in one layer).",
      "Slide to AIR FRY/HOB and AIR FRY at 200°C for 12-15 minutes, turning them once, until the skin is deep brown and crisp and the meat by the bone reads 80-85°C. Rest for 5 minutes and eat them off the bone.",
    ],
    tip: "Pressure cooking makes the meat fall-off-the-bone tender in 25 minutes instead of 1 1/2 hours in the oven, and the air fryer lid crisps the skin in the same basket. The longer the dry brine, the crisper the skin.",
    bg: {
      steps: [
        "Осолете бутчетата на сухо както в стъпка 1 на основната рецепта.",
        "Налейте бульона и 125 мл вода в тенджерата, сложете кошницата Cook & Crisp и изправете бутчетата в нея с дебелия край надолу. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 25 минути. Оставете налягането да спадне само 10 минути, после завъртете клапана на „VENT“.",
        "Отворете капака, подсушете кожата с кухненска хартия и я намажете отвсякъде с разтопеното масло. Ако бутчетата стоят изправени, сложете ги легнали в кошницата (по 2-3, ако не се събират на един ред).",
        "Плъзгач на „AIR FRY/HOB“ и печете на „AIR FRY“ на 200°C 12-15 минути, като ги обърнете веднъж, докато кожата стане тъмнокафява и хрупкава, а месото до костта покаже 80-85°C. Оставете ги да починат 5 минути и ги яжте направо от кокала.",
      ],
      tip: "Под налягане месото става толкова крехко, че пада от костта, за 25 минути вместо за 1 1/2 часа във фурната, а капакът за еър фрайър запича кожата в същата кошница. Колкото по-дълго е сухото осоляване, толкова по-хрупкава е кожата.",
    },
  },
  {
    slug: "jigo-miso-rice-porridge",
    minutes: 50,
    programs: ["pressure"],
    steps: [
      "Rinse the rice until the water runs almost clear and put it in the pot with the water or dashi and the mushrooms. Stir once, so no rice sticks to the bottom.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 20 minutes. Let the pressure release naturally for at least 15 minutes before turning the valve to VENT: porridge foams and can spit through the valve if it is vented early.",
      "Open the lid and stir well: the grains will have burst into a creamy porridge. If it is too thin, select SEAR/SAUTÉ at 2 and stir for a few minutes; if too thick, stir in a little hot water.",
      "Turn the pot off. Stir in the miso dissolved in a ladle of porridge, then the greens, and let them wilt for a minute. Season and serve with green onion, as in the main recipe.",
    ],
    tip: "Keep at least 8 parts water to 1 part rice: the pot is not stirred under pressure, and thicker porridge catches on the bottom. Never quick-release.",
    bg: {
      steps: [
        "Измийте ориза, докато водата стане почти бистра, и го сложете в тенджерата с водата или дашито и гъбите. Разбъркайте веднъж, за да не залепне ориз за дъното.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 20 минути. Оставете налягането да спадне само поне 15 минути, преди да завъртите клапана на „VENT“: кашата се пени и може да пръска през клапана, ако се изпусне рано.",
        "Отворете капака и разбъркайте добре: зърната ще са се разпукали в кремообразна каша. Ако е твърде рядка, изберете „SEAR/SAUTÉ“ на 2 и бъркайте няколко минути; ако е твърде гъста, добавете малко гореща вода.",
        "Изключете уреда. Вмесете мисото, разтворено в черпак от кашата, после зеленината и я оставете да омекне минута. Овкусете и сервирайте със зелен лук, както в основната рецепта.",
      ],
      tip: "Дръжте поне 8 части вода на 1 част ориз: под налягане тенджерата не се бърка, а по-гъстата каша залепва за дъното. Никога не изпускайте парата веднага.",
    },
  },
  {
    slug: "rabbit-stew-with-herbs",
    minutes: 65,
    programs: ["sear", "pressure"],
    steps: [
      "Season and flour the rabbit as in step 1 of the main recipe. Select SEAR/SAUTÉ at Hi 5, cook the bacon in the oil for 4 minutes and lift it out, then brown the rabbit in 2 batches, about 4 minutes a side. Set aside.",
      "Turn down to 3, add the onions, carrots and parsnip and cook for 5 minutes, then the garlic for 1 minute. Pour in the cider and scrape the bottom of the pot completely clean.",
      "Put back the rabbit and bacon, add only 1 1/2 cups (375 ml) of the stock, the herbs and the potatoes on top. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 20 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Check that the rabbit reads at least 71°C. Remove the bay leaves and herb stalks; if the sauce is thin, select SEAR/SAUTÉ at 3 and simmer uncovered for 5 minutes. Season and finish with parsley.",
    ],
    tip: "Rabbit is very lean, so 20 minutes under pressure is enough; longer makes it dry and stringy. Use less stock than on the stove, because nothing evaporates under pressure.",
    bg: {
      steps: [
        "Подправете и овалайте заека в брашно както в стъпка 1 на основната рецепта. Изберете „SEAR/SAUTÉ“ на Hi 5, запържете бекона в олиото 4 минути и го извадете, после запържете заека на 2 пъти по около 4 минути от страна. Оставете настрана.",
        "Намалете на 3, добавете лука, морковите и пащърнака и задушете 5 минути, после чесъна за 1 минута. Налейте сайдера и остържете дъното на тенджерата напълно чисто.",
        "Върнете заека и бекона, добавете само 375 мл от бульона, билките и картофите отгоре. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 20 минути. Оставете налягането да спадне само 10 минути, после завъртете клапана на „VENT“.",
        "Проверете заекът да показва поне 71°C. Махнете дафиновите листа и стръковете билки; ако сосът е рядък, изберете „SEAR/SAUTÉ“ на 3 и варете без капак 5 минути. Овкусете и поръсете с магданоз.",
      ],
      tip: "Заешкото е много постно, затова 20 минути под налягане стигат; повече го правят сухо и жилаво. Слагайте по-малко бульон, отколкото на котлона, защото под налягане нищо не се изпарява.",
    },
  },
  {
    slug: "shrimp-gumbo",
    minutes: 80,
    programs: ["pressure", "sear"],
    steps: [
      "Shrimp stock: put the shells in the pot with 6 cups (1.5 l) water and the onion and celery ends. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 10 minutes, then turn the valve to VENT, strain the stock and wipe the pot dry.",
      "Select SEAR/SAUTÉ at Hi 5 and brown the sausage for 5 minutes; lift it out. Turn down to 3, add the oil and flour and stir constantly with a flat wooden spoon for 20-25 minutes, until the roux is the colour of milk chocolate.",
      "Add the onion, pepper and celery and cook for 8 minutes, stirring, then the garlic and spices for 1 minute. Stir in the tomatoes, then 5 cups (1.25 l) of the hot stock a ladle at a time, and scrape the bottom of the pot completely clean.",
      "Add the bay leaves, Worcestershire sauce, sausage and okra. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 10 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Select SEAR/SAUTÉ at 3, skim off the fat, add the shrimp and simmer for 4-5 minutes, just until pink. Finish with green onions and parsley and serve over rice.",
    ],
    tip: "The roux still needs 20-25 minutes of constant stirring: the pressure cooker only shortens the long simmer. Scrape the pot completely clean before pressure cooking, or the thick roux can scorch on the bottom.",
    bg: {
      steps: [
        "Бульон от скариди: сложете черупките в тенджерата с 1,5 л вода и крайчетата от лука и целината. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 10 минути, после завъртете клапана на „VENT“, прецедете бульона и подсушете тенджерата.",
        "Изберете „SEAR/SAUTÉ“ на Hi 5 и запържете наденицата 5 минути; извадете я. Намалете на 3, добавете олиото и брашното и бъркайте непрекъснато с плоска дървена лъжица 20-25 минути, докато запръжката стане с цвят на млечен шоколад.",
        "Добавете лука, чушката и целината и гответе 8 минути, като бъркате, после чесъна и подправките за 1 минута. Вмесете доматите, после 1,25 л от горещия бульон черпак по черпак и остържете дъното на тенджерата напълно чисто.",
        "Добавете дафиновите листа, соса уорчестър, наденицата и бамята. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 10 минути. Оставете налягането да спадне само 10 минути, после завъртете клапана на „VENT“.",
        "Изберете „SEAR/SAUTÉ“ на 3, оберете мазнината, добавете скаридите и варете 4-5 минути, само докато порозовеят. Добавете зеления лук и магданоза и сервирайте върху ориз.",
      ],
      tip: "Запръжката пак иска 20-25 минути непрекъснато бъркане: уредът съкращава само дългото къкрене. Остържете тенджерата напълно чисто преди готвенето под налягане, иначе гъстата запръжка може да загори по дъното.",
    },
  },
  {
    slug: "lamb-stew-with-dried-plums",
    minutes: 75,
    programs: ["sear", "pressure"],
    steps: [
      "Flour and season the lamb as in step 1 of the main recipe. Select SEAR/SAUTÉ at Hi 5, heat the oil and brown the lamb in 3 batches, about 5 minutes each. Set aside.",
      "Turn down to 3, add the onions and carrots and cook for 5 minutes, then the garlic, spices and tomato paste for 1 minute. Pour in the wine, let it bubble for 2 minutes and scrape the bottom of the pot completely clean.",
      "Put back the lamb with its juices, add only 2 cups (500 ml) of the stock, the bay leaves and thyme. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 30 minutes. Let the pressure release naturally for 15 minutes, then turn the valve to VENT.",
      "Select SEAR/SAUTÉ at 3, stir in the dried plums and simmer uncovered for 10 minutes, until the plums are soft and the sauce has thickened. Finish as in the main recipe.",
    ],
    tip: "The plums go in after the pressure cooking: under pressure they would fall apart completely and turn the whole sauce sweet. Stirred in at the end, they soften and still hold their shape.",
    bg: {
      steps: [
        "Овалайте в брашно и подправете агнешкото както в стъпка 1 на основната рецепта. Изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и запържете месото на 3 пъти по около 5 минути. Оставете го настрана.",
        "Намалете на 3, добавете лука и морковите и задушете 5 минути, после чесъна, подправките и доматеното пюре за 1 минута. Налейте виното, оставете да къкри 2 минути и остържете дъното на тенджерата напълно чисто.",
        "Върнете месото със соковете му, добавете само 500 мл от бульона, дафиновите листа и мащерката. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 30 минути. Оставете налягането да спадне само 15 минути, после завъртете клапана на „VENT“.",
        "Изберете „SEAR/SAUTÉ“ на 3, вмесете сушените сливи и варете без капак 10 минути, докато сливите омекнат, а сосът се сгъсти. Довършете както в основната рецепта.",
      ],
      tip: "Сливите се добавят след готвенето под налягане: под налягане биха се разпаднали напълно и целият сос би станал сладък. Добавени накрая, омекват и запазват формата си.",
    },
  },
  {
    slug: "kevins-famous-chili",
    minutes: 75,
    programs: ["sear", "pressure"],
    steps: [
      "Toast, soak and blend the ancho chiles as in step 1 of the main recipe.",
      "Select SEAR/SAUTÉ at Hi 5 and brown the beef in 2 batches, about 5 minutes each, breaking it up. Spoon off most of the fat, leaving about 2 tbsp.",
      "Add half of the onions, the pepper and the jalapeños and cook for 5 minutes, then the garlic, spices and tomato paste for 1-2 minutes. Stir in the ancho paste, only 1 bottle (330 ml) of the beer and the brown sugar, and scrape the bottom of the pot completely clean. Pour the crushed tomatoes on top and do not stir.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 20 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Select SEAR/SAUTÉ at 3, stir in the beans and the rest of the onions and simmer uncovered for 10 minutes, so the onions stay a little crunchy, Kevin's way. Season with salt and serve as in the main recipe.",
    ],
    tip: "Use only one bottle of beer under pressure, since nothing boils away, and leave the crushed tomatoes on top without stirring: thick tomato on the bottom of the pot is what scorches.",
    bg: {
      steps: [
        "Препечете, накиснете и пасирайте чушките анчо както в стъпка 1 на основната рецепта.",
        "Изберете „SEAR/SAUTÉ“ на Hi 5 и запържете каймата на 2 пъти по около 5 минути, като я разбивате. Отстранете с лъжица повечето мазнина, като оставите около 2 с.л.",
        "Добавете половината лук, чушката и халапеньото и гответе 5 минути, после чесъна, подправките и доматеното пюре за 1-2 минути. Вмесете пастата от анчо, само 1 бутилка (330 мл) от бирата и кафявата захар и остържете дъното на тенджерата напълно чисто. Изсипете смачканите домати отгоре и не разбърквайте.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 20 минути. Оставете налягането да спадне само 10 минути, после завъртете клапана на „VENT“.",
        "Изберете „SEAR/SAUTÉ“ на 3, вмесете боба и останалия лук и варете без капак 10 минути, така че лукът да остане леко хрупкав, по метода на Кевин. Посолете и сервирайте както в основната рецепта.",
      ],
      tip: "Под налягане слагайте само една бутилка бира, защото нищо не се изварява, и оставете доматите отгоре, без да бъркате: гъстият домат по дъното е това, което загаря.",
    },
  },
];

saveVariants(variants);
