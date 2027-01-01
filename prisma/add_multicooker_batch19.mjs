import { saveVariants } from "./multicooker-lib.mjs";

// Ninja Foodi MAX SmartLid (OL650) versions, batch 19 (2 recipes): the beef bone broth of batch 45 and the tonkotsu
// broth of batch 46. Tonkotsu: half amounts, blanched on the stove, 2 h under PRESSURE, then a 30-40 min hard boil with
// the lid open, because nothing bubbles under pressure and only the hard boil makes it milky. Beef broth: the full recipe
// (2.5 kg of bones and 4 L of water) would go above the PRESSURE MAX line of the 7.5 L pot, so this version uses half of
// every ingredient. The bones are still roasted in the oven first. Under PRESSURE the vegetables can go in from the start,
// since they are strained out. The pressure is released naturally all the way, so the hot, fatty broth cannot spurt
// through the valve. Times are conventional estimates (the owner's guide has no cooking chart).
const variants = [
  {
    slug: "beef-bone-broth",
    minutes: 240,
    programs: ["pressure"],
    steps: [
      "Use half of every ingredient (1.25 kg of bones, 1 onion, 1 carrot, 1 celery stalk, half a head of garlic, 1 bay leaf), so the pot stays below the PRESSURE MAX line. Roast the bones in the oven as in step 1 of the main recipe.",
      "Put the bones in the pot with the juices scraped from the tray, the vinegar, the vegetables, bay leaf, peppercorns and parsley stems. Add cold water to just cover the bones, about 2 L, without going above the PRESSURE MAX line.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 2 hours. Let the pressure release naturally all the way (about 30 minutes) before you turn the valve to VENT.",
      "Strain, cool fast and lift off the fat as in the main recipe. You get about 1.25 L.",
    ],
    tip: "Under pressure the bones give up their gelatin in 2 hours instead of half a day, and the broth stays clear because it never boils. Fill the pot only up to the PRESSURE MAX line, which is why the amounts are halved, and let the pressure drop on its own so the hot broth does not spurt.",
    bg: {
      steps: [
        "Използвайте половината от всички продукти (1,25 кг кокали, 1 глава лук, 1 морков, 1 стрък целина, половин глава чесън, 1 дафинов лист), за да не надвишите линията „PRESSURE MAX“. Запечете костите във фурната както в стъпка 1 на основната рецепта.",
        "Сложете костите в тенджерата заедно със соковете, изстъргани от тавата, оцета, зеленчуците, дафиновия лист, черния пипер на зърна и дръжките от магданоз. Налейте студена вода колкото да покрие костите, около 2 л, без да надвишавате линията „PRESSURE MAX“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 2 часа. Оставете налягането да спадне естествено докрай (около 30 минути), преди да завъртите клапана на „VENT“.",
        "Прецедете, охладете бързо и махнете мазнината както в основната рецепта. Получават се около 1,25 л.",
      ],
      tip: "Под налягане костите отдават желатина си за 2 часа вместо за половин ден, а бульонът остава бистър, защото никога не кипи. Пълнете тенджерата само до линията „PRESSURE MAX“, затова количествата са наполовина, и оставете налягането да спадне само, за да не изпръска горещият бульон.",
    },
  },
  {
    slug: "tonkotsu-broth",
    minutes: 240,
    programs: ["pressure", "sear"],
    steps: [
      "Use half of every ingredient (750 g trotters, 750 g leg bones, 100 g back fat), so the pot stays below the PRESSURE MAX line. Blanch and scrub the bones as in steps 1-2 of the main recipe, in a large pot on the stove.",
      "Put the clean bones and the back fat in the Ninja pot and add cold water to cover them, about 2.5 L, without going above the PRESSURE MAX line.",
      "Close the lid, valve to SEAL, slider to PRESSURE, Hi, 2 hours. Let the pressure release naturally all the way (about 30 minutes), then turn the valve to VENT.",
      "Lift out the back fat. With the lid open, select SEAR/SAUTÉ at Hi 5 and boil the broth hard for 30-40 minutes, stirring now and then, until it turns milky and opaque. Add the charred aromatics for this stage if you like.",
      "Strain, chop the back fat very finely and whisk or blend it in, as in the main recipe. You get about 1.25 L.",
    ],
    tip: "Pressure pulls the gelatin and marrow out of the bones in 2 hours, but the pot does not bubble under pressure, so the broth comes out clear. The hard boil with the lid open at the end is what turns it milky. Let the pressure drop on its own: hot fatty broth spurts if the valve is opened early.",
    bg: {
      steps: [
        "Използвайте половината от всички продукти (750 г крачета, 750 г кокали, 100 г сланина), за да не надвишите линията „PRESSURE MAX“. Бланширайте и почистете костите както в стъпки 1-2 на основната рецепта, в голяма тенджера на котлона.",
        "Сложете чистите кости и сланината в тенджерата на Ninja и налейте студена вода колкото да ги покрие, около 2,5 л, без да надвишавате линията „PRESSURE MAX“.",
        "Затворете капака, клапан на „SEAL“, плъзгач на „PRESSURE“, Hi, 2 часа. Оставете налягането да спадне естествено докрай (около 30 минути), после завъртете клапана на „VENT“.",
        "Извадете сланината. С отворен капак изберете „SEAR/SAUTÉ“ на Hi 5 и варете бульона на силно кипене 30-40 минути, като разбърквате от време на време, докато стане млечен и непрозрачен. Ако искате, добавете опърлените ароматни продукти на този етап.",
        "Прецедете, нарежете сланината много ситно и я разбийте или пасирайте в бульона, както в основната рецепта. Получават се около 1,25 л.",
      ],
      tip: "Налягането извлича желатина и мозъка от костите за 2 часа, но под налягане бульонът не ври бурно и остава бистър. Силното кипене с отворен капак накрая е това, което го прави млечен. Оставете налягането да спадне само: горещият мазен бульон пръска, ако клапанът се отвори рано.",
    },
  },
];

saveVariants(variants);
