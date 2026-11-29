import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 11 (4 recipes): xiaolongbao (pressure aspic + steamed dumplings),
// pelmeni (steamed instead of boiled), chicken ramen broth and Bulgarian fish soup (fish never under pressure). Same
// rules as before: at least 250 ml liquid, never past PRESSURE MAX, noodles cooked separately, steaming on the rack with
// 250 ml water, times are conventional estimates (the owner's guide has no cooking chart).
const variants = [
  {
    slug: "xiaolongbao",
    minutes: 70,
    programs: ["pressure", "steam"],
    steps: [
      "For the aspic, put the pork skin, 2 cups (480 ml) of water, the ginger slices and scallions in the pot. Close the lid, valve to SEAL, slider to PRESSURE, Hi, 40 minutes. Let the pressure release naturally for 10 minutes, then turn the valve to VENT.",
      "Strain the liquid into a container and refrigerate for several hours until it sets into a wobbly aspic, then dice it into small cubes.",
      "Mix the ground pork with the soy sauce, wine, sesame oil, sugar, ginger, white pepper and scallion and fold in the diced aspic. Make the dough, wrap and pleat the dumplings as in the main recipe.",
      "Pour 250 ml of water into the clean pot and put in the reversible rack. Line the rack with oiled parchment paper with a few holes poked in it and arrange the dumplings on it, not touching (use both tiers or cook in 2 batches).",
      "Close the lid, move the slider to AIR FRY/HOB, select STEAM and set 10 minutes. Press START/STOP. The aspic melts into hot soup inside each dumpling.",
      "Serve at once with black vinegar and julienned ginger, lifting each dumpling by its top knot.",
    ],
    tip: "Pressure turns 2-3 hours of simmering pork skin into 40 minutes. The aspic must be fully set and cold when you fold it into the filling.",
    bg: {
      steps: [
        "За желето сложете свинската кожа, 2 чаши (480 мл) вода, резените джинджифил и пресния лук в тенджерата. Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 40 минути. Оставете налягането да спадне естествено 10 минути, после завъртете клапана на „VENT“.",
        "Прецедете течността в съд и я охладете в хладилника за няколко часа, докато се стегне на трептящо желе, после го нарежете на малки кубчета.",
        "Смесете кайма със соевия сос, виното, сусамовото олио, захарта, джинджифила, белия пипер и пресния лук и добавете нарязаното желе. Направете тестото, напълнете и нагънете кнедлите както в основната рецепта.",
        "Налейте 250 мл вода в чистата тенджера и сложете решетката. Облицовайте решетката с намазана с олио хартия за печене с няколко дупки и наредете кнедлите отгоре, без да се докосват (използвайте и двата етажа или на 2 порции).",
        "Затворете капака, преместете плъзгача на „AIR FRY/HOB“, изберете „STEAM“ и задайте 10 минути. Натиснете „START/STOP“. Желето се топи в гореща супа вътре във всеки кнедъл.",
        "Сервирайте веднага с черен оцет и тънко нарязан джинджифил, като вдигате всеки кнедъл за горния възел.",
      ],
      tip: "Налягането превръща 2-3 часа варене на свинска кожа в 40 минути. Желето трябва да е напълно стегнато и студено, когато го добавяте към плънката.",
    },
  },
  {
    slug: "pelmeni",
    minutes: 25,
    programs: ["steam"],
    steps: [
      "Make the dough, the filling and the pelmeni as in the main recipe.",
      "Pour 250 ml of water into the pot, add the bay leaves and peppercorns and put in the reversible rack. Line the rack with oiled parchment paper with a few holes poked in it.",
      "Arrange the pelmeni on both tiers, not touching (cook frozen pelmeni the same way, with 5 minutes more).",
      "Close the lid, move the slider to AIR FRY/HOB, select STEAM and set 10 minutes. Press START/STOP. If the dough is still pale and firm, steam 5 minutes more.",
      "Serve at once with melted butter, a spoonful of sour cream, a sprinkle of vinegar and fresh dill.",
    ],
    tip: "Steamed pelmeni stay firmer and do not waterlog; cook in 2 batches if they will not fit without touching.",
    bg: {
      steps: [
        "Направете тестото, плънката и пелмените както в основната рецепта.",
        "Налейте 250 мл вода в тенджерата, добавете дафиновите листа и зърната пипер и сложете решетката. Облицовайте решетката с намазана с олио хартия за печене с няколко дупки.",
        "Наредете пелмените на двата етажа, без да се докосват (замразените се готвят по същия начин, с 5 минути повече).",
        "Затворете капака, преместете плъзгача на „AIR FRY/HOB“, изберете „STEAM“ и задайте 10 минути. Натиснете „START/STOP“. Ако тестото е още бледо и твърдо, варете на пара още 5 минути.",
        "Сервирайте веднага с разтопено масло, лъжица заквасена сметана, пръскане с оцет и пресен копър.",
      ],
      tip: "Пелмените на пара остават по-стегнати и не се напояват; гответе на 2 порции, ако не се побират без да се докосват.",
    },
  },
  {
    slug: "chicken-ramen",
    minutes: 40,
    programs: ["pressure"],
    steps: [
      "Soft-boil the eggs for 7 minutes on the hob, ice-bathe, peel, and marinate them in the soy sauce, mirin, sake and sugar as in the main recipe.",
      "Put the chicken broth (6 cups / 1.4 L, less than the original, since nothing evaporates under pressure), the chicken thighs, ginger, garlic and smashed white parts of the green onions in the pot.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 12 minutes. Let the pressure release naturally for 5 minutes, then turn the valve to VENT.",
      "Lift out the chicken and slice it. Strain the broth and stir in the remaining soy sauce and the sesame oil.",
      "Cook the noodles separately in boiling water. Divide among bowls, ladle over the hot broth and top with the chicken, a halved egg and the green onion.",
    ],
    tip: "The noodles are always cooked separately: noodles under pressure foam and can clog the valve.",
    bg: {
      steps: [
        "Сварете яйцата меко 7 минути на котлона, охладете в лед, обелете и ги мариновайте в соевия сос, мирин, саке и захарта както в основната рецепта.",
        "Сложете пилешкия бульон (6 чаши / 1,4 л, по-малко от оригинала, защото под налягане нищо не се изпарява), пилешките бутчета, джинджифила, чесъна и счупените бели части на зелените лукове в тенджерата.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 12 минути. Оставете налягането да спадне естествено 5 минути, после завъртете клапана на „VENT“.",
        "Извадете пилето и го нарежете. Прецедете бульона и добавете останалия соев сос и сусамовото олио.",
        "Сварете фидето отделно във вряща вода. Разпределете по купи, налейте горещия бульон и украсете с пилето, разполовено яйце и зелен лук.",
      ],
      tip: "Фидето винаги се вари отделно: фидето под налягане пени и може да запуши клапана.",
    },
  },
  {
    slug: "bulgarian-fish-soup",
    minutes: 35,
    programs: ["sear", "pressure"],
    steps: [
      "With the lid open, select SEAR/SAUTÉ at Hi 5, heat the oil and sear the fish pieces for about 30 seconds per side, just until the outside sets. Set aside on a plate.",
      "Select SEAR/SAUTÉ (level 4) and cook the onion, carrot and garlic for 4 minutes. Add the potatoes and 5 cups (1.2 L) of fish or vegetable broth. Press START/STOP.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 3 minutes, then release with VENT.",
      "Melt the butter in a small pan, stir in the paprika off the heat and whisk it into the soup.",
      "Add the seared fish, select SEAR/SAUTÉ (level 2), close the lid and simmer gently for 5-8 minutes until just cooked through. Stir in the lemon juice, season with salt and pepper and add the parsley.",
    ],
    tip: "Only the vegetables go under pressure: the fish goes in afterwards and simmers gently so it stays in pieces.",
    bg: {
      steps: [
        "С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5, загрейте олиото и запечете парчетата риба по около 30 секунди от всяка страна, само докато външната част се стегне. Оставете настрана в чиния.",
        "Изберете „SEAR/SAUTÉ“ (ниво 4) и задушете лука, моркова и чесъна 4 минути. Добавете картофите и 5 чаши (1,2 л) рибен или зеленчуков бульон. Натиснете „START/STOP“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 3 минути, после освободете налягането с „VENT“.",
        "Разтопете маслото в малък тиган, добавете червения пипер при изключено нагряване и го разбийте в супата.",
        "Добавете запечената риба, изберете „SEAR/SAUTÉ“ (ниво 2), затворете капака и варете леко 5-8 минути, докато току-що се сготви. Добавете лимоновия сок, овкусете със сол и пипер и добавете магданоза.",
      ],
      tip: "Само зеленчуците влизат под налягане: рибата се добавя след това и къкри леко, за да остане на парчета.",
    },
  },
];

saveVariants(variants);
