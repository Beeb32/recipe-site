// Estimates how many grams one serving of a recipe weighs, from its ingredient list. Pure logic, no server code.
//
// There is no weight in the database, so this adds up the ingredients (cups, spoons and whole items are turned
// into grams with typical densities / piece weights) and divides by the servings. Like the calories it is an
// ESTIMATE, good to roughly 20 %, so the UI must show it as approximate ("≈ 350 g").

// (relative with the extension, so plain Node can run the tests on this file)
import { parseLine } from "./shopping.ts";

export type WeightLine = { text: string; name: string };

// ---- grams per US cup, by ingredient (tbsp = cup / 16, tsp = cup / 48). First match wins. ----
const CUP_GRAMS: [RegExp, number][] = [
  // fats, oils, syrups
  [/\b(oil|ghee|lard|shortening|schmaltz|chicken fat)\b/, 215],
  [/\b(peanut butter|nut butter|tahini|almond butter)\b/, 250],
  [/\bbutter\b(?! ?(beans?|milk))/, 227],
  [/\b(honey|molasses|maple syrup|corn syrup|golden syrup|agave|syrup|maltose|jam|jelly|marmalade|glaze)\b/, 335],
  [/\b(mayonnaise|mayo|hummus|pate)\b/, 225],
  // sugars, flours, starches
  [/\b(powdered sugar|icing sugar|confectioners)/, 120],
  [/\b(brown sugar|palm sugar|jaggery)\b/, 200],
  [/\b(sugar|caster)\b/, 200],
  [/\b(cornstarch|corn starch|potato starch|tapioca|arrowroot|custard powder)\b/, 130],
  [/\b(cocoa|cacao)\b/, 90],
  [/\b(bread ?crumbs?|panko|croutons?|crackers?|graham|cornflakes|matzo meal|tenkasu|bread)\b/, 60],
  [/\b(flour|semolina|cornmeal|polenta|masa|gram flour|besan|rice flour)\b/, 125],
  [/\b(oats|oatmeal|rolled oats|granola|muesli|popcorn)\b/, 90],
  // grains, legumes (dry)
  [/\b(rice|quinoa|couscous|bulgur|barley|millet|farro|freekeh|orzo|lentils?|split peas?|chickpeas?|beans?|dal|dhal)\b/, 190],
  [/\b(noodles?|pasta|macaroni|spaghetti|vermicelli)\b/, 100],
  // dairy and sauces
  [/\b(milk|buttermilk|cream|half and half|kefir|coconut milk|coconut cream|evaporated milk|crema)\b/, 245],
  [/\b(yogurt|yoghurt|sour cream|creme fraiche|labneh|ricotta|cottage cheese|mascarpone|cream cheese|skyr|kashk)\b/, 245],
  [/\b(cheese|parmesan|parmigiano|pecorino|cheddar|mozzarella|gruyere|feta|halloumi|sirene|kashkaval|paneer)\b/, 115],
  [/\b(ketchup|salsa|dressing|pesto|harissa|chutney|relish|barbecue sauce|bbq sauce|hot sauce|tamarind|gochujang|doubanjiang|chunjang|miso|paste|tare|kecap manis)\b/, 260],
  [/\b(broth|stock|bouillon|dashi|water|wine|sake|sherry|mirin|beer|juice|vinegar|soy sauce|fish sauce|worcestershire|sauce|tea|coffee|liquid|rum|brandy|whisky|vodka|cider|passata|puree|ice)\b/, 245],
  // nuts, seeds, dried fruit, chips
  [/\b(walnuts?|pecans?|almonds?|cashews?|peanuts?|pistachios?|hazelnuts?|nuts?|pine nuts?|seeds?|sesame|coconut|flakes)\b/, 135],
  [/\b(raisins?|sultanas?|cranberries|prunes|dried|dates|currants|chocolate|chips|cocoa nibs|barberries|marshmallows)\b/, 150],
  [/\b(olives?|capers|pickles?|kimchi|sauerkraut|bamboo shoots|artichoke hearts)\b/, 150],
  // leaves, herbs, vegetables
  [/\b(spinach|arugula|rocket|lettuce|kale|basil|cilantro|coriander leaves|parsley|mint|spearmint|dill|chives|herbs?|greens|sprouts?|escarole|sorrel|guascas)\b/, 40],
  [/\b(cabbage|coleslaw)\b/, 90],
  [/\b(onions?|scallions?|shallots?|leeks?|celery|carrots?|peppers?|cucumbers?|tomato(es)?|zucchini|mushrooms?|cauliflower|broccoli|corn|peas|potato(es)?|squash|pumpkin|eggplant|vegetables?|beets?|radish(es)?|apples?|pears?|pineapple|mango|fruit|berries|strawberr\w*|blueberr\w*|grapes|cherries|green papaya|lemongrass)\b/, 150],
  [/\b(chicken|beef|pork|ham|crab|meat|turkey|lamb|shrimp|tofu|fish|corned beef|char siu)\b/, 140],
  // dry spices and flavourings
  [/\b(salt)\b/, 290],
  [/\b(baking soda|baking powder|yeast|gelatin|cream of tartar|rennet)\b/, 210],
  [/\b(zest|seasoning|rub|spice|powder|paprika|cumin|turmeric|cinnamon|nutmeg|mace|pepper|peppercorns|oregano|thyme|rosemary|sage|masala|chili|chilli|cayenne|coriander|cardamom|clove|allspice|saffron|sumac|za'?atar|mustard|extract|vanilla|togarashi|ginger|garlic|curry|chubritsa|savory|fenugreek|cloves|berbere|baharat|ras el hanout|asafoetida|amchur|kasuri methi|kasoori methi|gochugaru|aonori|beni shoga)\b/, 120],
];
const DEFAULT_CUP_GRAMS = 160;

// ---- grams per piece, for amounts counted in whole things ("2 eggs", "1 onion"). First match wins. ----
const PIECE_GRAMS: [RegExp, number][] = [
  [/\begg yolks?\b/, 18],
  [/\begg whites?\b/, 33],
  [/\beggs?\b/, 50],
  [/\b(bay leaf|bay leaves|curry leaves|kaffir lime leaves|banana leaves|star anise|cardamom|allspice|cloves?|peppercorns?|cinnamon sticks?|dried chil\w+|chil\w+ dried|nori|seaweed|vanilla (bean|pod)|kombu|pandan leaves)\b/, 1],
  [/\b(thai chil\w+|bird'?s? eye|scotch bonnet|habanero|serrano|jalapen\w+|chil(i|ies|e|es)|chilli|cayenne|dried red chili)\b/, 12],
  [/\b(spring onions?|green onions?|scallions?)\b/, 15],
  [/\bshallots?\b/, 40],
  [/\b(onions?)\b/, 150],
  [/\bgarlic\b/, 40],
  [/\b(sweet potato(es)?|yams?|taro)\b/, 200],
  [/\bpotato(es)?\b/, 170],
  [/\btomato(es)?\b/, 120],
  [/\bcarrots?\b/, 70],
  [/\bcucumbers?\b/, 300],
  [/\b(bell|red|green|yellow|orange|sweet) peppers?|peppers?\b/, 150],
  [/\b(celery|lemongrass|galangal)\b/, 40],
  [/\bginger\b/, 30],
  [/\blemons?\b/, 60],
  [/\blimes?\b/, 45],
  [/\boranges?\b/, 140],
  [/\b(eggplants?|aubergines?)\b/, 300],
  [/\b(zucchinis?|courgettes?)\b/, 200],
  [/\bavocados?\b/, 200],
  [/\bbananas?\b/, 120],
  [/\b(apples?|pears?)\b/, 180],
  [/\bleeks?\b/, 150],
  [/\b(butternut squash|kabocha|pumpkin)\b/, 900],
  [/\b(cauliflower|cabbage|lettuce|broccoli)\b/, 500],
  [/\bcorn\b/, 150],
  [/\bcorn tortillas?\b/, 25],
  [/\b(flour tortillas?|tortillas?|wraps?|pita|flatbread|naan|chapati|roti|mandarin pancakes)\b/, 60],
  [/\b(hamburger buns?|buns?|rolls?|bagels?|english muffins?|biscuits?)\b/, 70],
  [/\b(baguette|bread|loaf)\b/, 250],
  [/\bpizza dough\b/, 450],
  [/\b(pie crust|puff pastry|pastry|dough|graham cracker (pie )?crust)\b/, 300],
  [/\b(shrimp|prawns?)\b/, 15],
  [/\bchicken thighs?\b/, 130],
  [/\bchicken breasts?\b/, 200],
  [/\b(steaks?|sirloin|ribeye)\b/, 280],
  [/\b(pork chops?|veal|salmon|tilapia|white fish|fish)\b/, 170],
  [/\b(sausages?|hot dogs?|frankfurters?|bratwurst)\b/, 90],
  [/\b(tofu|aburaage|fish cakes?)\b/, 120],
  [/\bmushrooms?\b/, 20],
  [/\b(dates?|olives?|jujubes?|prunes?)\b/, 8],
  [/\b(plantains?|mango(es)?|papaya)\b/, 250],
  [/\b(daikon|radish(es)?|horseradish)\b/, 120],
  [/\b(beets?|turnips?|parsnips?)\b/, 120],
  [/\b(ladyfinger|ladyfingers)\b/, 10],
  [/\b(falafel)\b/, 30],
  [/\b(dumpling|wonton|gyoza|lumpia|spring roll|rice paper) ?(wrappers?)?\b/, 8],
  [/\b(pickles?)\b/, 60],
  [/\b(parmesan)\b/, 40],
  [/\b(ginseng)\b/, 20],
];
const DEFAULT_PIECE_GRAMS = 60;

// ---- counted things named by a word in the line ("4 lettuce leaves", "1 broccoli head", "4 salmon fillets") ----
// Tested on "<ingredient name> <the line without its amount>". First match wins; every part must match.
const all = (...parts: RegExp[]) => (s: string) => parts.every((p) => p.test(s));
const WORD_GRAMS: [RegExp | ((s: string) => boolean), number][] = [
  [all(/\bwhole\b/, /\bduck\b/), 2200],
  [all(/\bwhole\b/, /\b(chicken|hen)\b/), 1500],
  [all(/\bwhole\b/, /\b(turkey)\b/), 5000],
  [all(/\bwhole\b/, /\b(carp|fish|trout|sea bass|snapper|mackerel)\b/), 1200],
  [all(/\bleaves?\b/, /\b(lettuce|romaine|iceberg|gem)\b/), 10],
  [all(/\bleaves?\b/, /\b(cabbage|collard|chard|kale)\b/), 25],
  [all(/\bleaves?\b/, /\bgrape\b/), 5],
  [all(/\bleaves?\b/, /\bpandan\b/), 3],
  [/\bleaves?\b/, 0.5],
  [all(/\bheads?\b/, /\bcauliflower\b/), 600],
  [all(/\bheads?\b/, /\bbroccoli\b/), 350],
  [all(/\bheads?\b/, /\bcabbage\b/), 900],
  [all(/\bheads?\b/, /\b(lettuce|romaine)\b/), 300],
  [all(/\bheads?\b/, /\bgarlic\b/), 45],
  [/\bheads?\b/, 300],
  [/\bears?\b/, 150],
  [all(/\bfillets?\b/, /\banchov\w+\b/), 4],
  [all(/\bfillets?\b/, /\b(eel|unagi)\b/), 140],
  [/\bfillets?\b/, 160],
  [/\bracks?\b/, 700],
  [/\bquarters?\b/, 250],
  [all(/\blegs?\b/, /\b(duck|chicken|turkey)\b/), 220],
  [/\bshanks?\b/, 400],
  [/\b(steaks?)\b/, 280],
  [/\b(cutlets?|chops?|loin)\b/, 170],
  [/\bcubes?\b/, 5],
  [/\bpackets?\b/, 7],
  [all(/\btea\b/, /\bbags?\b/), 2],
  [all(/\b(lasagna|lasagne)\b/, /\b(noodles?|sheets?)\b/), 15],
  [all(/\bsheets?\b/, /\b(nori|seaweed)\b/), 3],
  [all(/\bsheets?\b/, /\b(pastry|dough|filo|phyllo)\b/), 250],
  [/\bsheets?\b/, 20],
  [/\bwrappers?\b/, 8],
  [/\b(servings?|portions?)\b/, 150],
  [all(/\b(packs?|packages?)\b/, /\b(ramen|ramyeon|noodles?)\b/), 85],
  [/\binstant ramen\b/, 85],
  [/\bjars?\b/, 500],
  [/\b(boxes|box)\b/, 200],
  [/\bbags?\b/, 400],
  [/\b(packs?|packages?)\b/, 200],
  [/\bstrips?\b/, 20],
  [/\b(loaf|loaves)\b/, 450],
  [/\bgallons?\b/, 3900],
  [/\bquarts?\b/, 960],
  [/\bpints?\b/, 480],
  [/\bpieces?\b/, 30],
];

// ---- other units ----
const CLOVE_GRAMS = 3; // a garlic clove
const CAN_GRAMS: [RegExp, number][] = [
  [/\b(tuna|salmon|sardines?|anchov\w+|clams?)\b/, 140],
  [/\b(condensed milk|evaporated milk)\b/, 395],
  [/\b(coconut (milk|cream))\b/, 400],
];
const DEFAULT_CAN_GRAMS = 400;
const OZ = 28.35;
const LB = 453.6;
const CUP_ML = 240;

function lookup<T>(table: [RegExp, T][], name: string): T | undefined {
  for (const [re, v] of table) if (re.test(name)) return v;
  return undefined;
}

/** Grams per cup / per piece for an ingredient name, or undefined when the tables have no entry (the default is used). */
export const cupGramsFor = (name: string): number | undefined => lookup(CUP_GRAMS, name.toLowerCase());
export const pieceGramsFor = (name: string): number | undefined => lookup(PIECE_GRAMS, name.toLowerCase());

const bunchGrams = (name: string) =>
  /\b(kale|spinach|chard|collard|greens|bok choy|pak choi|watercress)\b/.test(name) ? 250
  : /\b(scallions?|green onions?|spring onions?|leeks?|asparagus|radish(es)?|beets?)\b/.test(name) ? 120
  : /\b(cilantro|parsley|dill|mint|basil|chives|herbs?|coriander|thyme|rosemary|sorrel)\b/.test(name) ? 40
  : 80;

const stickGrams = (name: string) => (/\b(butter|margarine)\b/.test(name) ? 113 : /\bcinnamon\b/.test(name) ? 3 : 10);
const sliceGrams = (name: string) =>
  /\b(bread|toast|brioche|baguette)\b/.test(name) ? 35
  : /\b(bacon|pancetta|prosciutto|ham)\b/.test(name) ? 20
  : /\b(cheese|cheddar|mozzarella|provolone|swiss)\b/.test(name) ? 22
  : /\b(lemon|lime)\b/.test(name) ? 6
  : /\b(ginger)\b/.test(name) ? 3
  : 25;

// Lines that are mostly NOT in the finished dish: oil for frying, greasing a pan, dusting a board.
const LEFTOVER = /\b(for (deep[- ]?|shallow[- ]?)?fry(ing)?|to fry|for greasing|to grease|for the pan|for brushing|to brush|for dusting|for rolling|for oiling|for the grill|for coating the pan|for the water|for boiling|for the cooking water)\b/i;

const WEIGHT_UNIT_GRAMS: Record<string, number> = {
  lb: LB, lbs: LB, pound: LB, pounds: LB, oz: OZ, ounce: OZ, ounces: OZ, g: 1, gram: 1, grams: 1, kg: 1000,
};
const num = (s: string) => Number(s.replace(",", "."));

// A weight in brackets: "(about 4 lb)", "(6 oz each)", "(5-6 oz / 150g each)". `each` = it is the weight of ONE piece.
function bracketWeight(rest: string): { grams: number; each: boolean; leading: boolean } | null {
  const m = rest.match(/\(\s*(?:about |around |approximately |approx\.? )?(\d+(?:[.,]\d+)?)(?:\s*(?:-|–|to)\s*(\d+(?:[.,]\d+)?))?\s*-?\s*(lb|lbs|pounds?|oz|ounces?|g|grams?|kg)\b([^)]*)\)/i);
  if (!m) return null;
  const a = num(m[1]);
  const avg = m[2] ? (a + num(m[2])) / 2 : a;
  return { grams: avg * WEIGHT_UNIT_GRAMS[m[3].toLowerCase()], each: /\beach\b/i.test(m[4]), leading: rest.trim().startsWith("(") };
}

/** Grams of one ingredient line (0 for "salt to taste" and other lines without an amount). */
export function lineGrams(text: string, name: string): number {
  const p = parseLine(text);
  if (p.value === null) return 0;
  const n = name.toLowerCase();
  let g: number;
  switch (p.unit) {
    case "g": g = p.value; break;
    case "kg": g = p.value * 1000; break;
    case "lb": g = p.value * LB; break;
    case "oz": g = p.value * OZ; break;
    case "ml": g = p.value * (lookup(CUP_GRAMS, n) ?? DEFAULT_CUP_GRAMS) / CUP_ML; break;
    case "l": g = p.value * 1000 * (lookup(CUP_GRAMS, n) ?? DEFAULT_CUP_GRAMS) / CUP_ML; break;
    case "cup": g = p.value * (lookup(CUP_GRAMS, n) ?? DEFAULT_CUP_GRAMS); break;
    case "tbsp": g = (p.value * (lookup(CUP_GRAMS, n) ?? DEFAULT_CUP_GRAMS)) / 16; break;
    case "tsp": g = (p.value * (lookup(CUP_GRAMS, n) ?? DEFAULT_CUP_GRAMS)) / 48; break;
    case "clove": g = p.value * (/\bgarlic\b/.test(n) ? CLOVE_GRAMS : 0.5); break;
    case "pinch": g = p.value * 0.4; break;
    case "sprig": g = p.value * 1; break;
    case "stalk": g = p.value * (/\blemongrass\b/.test(n) ? 20 : 40); break;
    case "stick": g = p.value * stickGrams(n); break;
    case "slice": g = p.value * sliceGrams(n); break;
    case "inch": g = p.value * (/\bginger\b/.test(n) ? 8 : 6); break;
    case "cm": g = p.value * 3; break;
    case "bunch": {
      const b = bracketWeight(p.rest);
      g = b ? (b.each ? p.value * b.grams : b.grams) : p.value * bunchGrams(n);
      break;
    }
    case "can": {
      const b = bracketWeight(p.rest);
      g = p.value * (b ? b.grams : (lookup(CAN_GRAMS, n) ?? DEFAULT_CAN_GRAMS));
      break;
    }
    default: {
      // counted whole things
      const rest = p.rest.toLowerCase();
      const dash = rest.match(/^-\s*(inch|inches|cm|centimeters?)\b/); // "2-inch piece ginger" is a length, not 2 pieces
      const b = bracketWeight(rest);
      if (dash) {
        g = p.value * (/^c/.test(dash[1]) ? 3 : /\bginger\b/.test(n) ? 8 : 6);
      } else if (b) {
        // "1 (14 oz) can tomatoes" / "4 (8 oz) packages cream cheese": per piece; "1 whole chicken (about 4 lb)": the total
        g = b.each || b.leading ? p.value * b.grams : b.grams;
      } else {
        const clause = rest.split(/[,(]/)[0];
        const s = `${n} ${clause}`;
        let each = WORD_GRAMS.find(([test]) => (typeof test === "function" ? test(s) : test.test(s)))?.[1] ?? lookup(PIECE_GRAMS, n) ?? DEFAULT_PIECE_GRAMS;
        if (/\b(large|big|jumbo)\b/.test(clause)) each *= 1.25;
        else if (/\b(small|mini)\b/.test(clause)) each *= 0.75;
        g = p.value * each;
      }
    }
  }
  if (LEFTOVER.test(text)) g *= 0.2;
  return g;
}

const MIN_SOUP_GRAMS = 250;

const DRY_PASTA = /\b(noodles?|pasta|macaroni|spaghetti|vermicelli|fettuccine|linguine|penne|rigatoni|fusilli|orzo|lasagna sheets?|tagliatelle|udon|soba|ramen)\b/;
const DRY_GRAIN = /\b(rice|quinoa|couscous|bulgur|barley|millet|farro|freekeh|polenta)\b/;
const DRY_PULSE = /\b(lentils?|split peas?|chickpeas?|beans?|dal|dhal)\b/;
const COOKED = /\b(cooked|canned|tinned|boiled|leftover|drained|rinsed|precooked|fresh|frozen|servings?|portions?)\b/i;
const LIQUID = /\b(water|broth|stock|bouillon|dashi|milk|coconut milk|wine|juice|passata|crushed tomatoes|tomato(es)? (puree|sauce))\b/;

/**
 * Grams of one serving, rounded (to 5 g under 100 g, else 10 g), or null when the recipe has no usable amounts.
 * `isSoup` says the dish is mostly cooking liquid (noodles and grains are cooked in it, so they absorb less extra water).
 */
export function estimateServingGrams(lines: WeightLine[], servings: number, isSoup = false): number | null {
  const parsed = lines.map((l) => ({ ...l, g: lineGrams(l.text, l.name), name: l.name.toLowerCase() }));
  let total = parsed.reduce((sum, l) => sum + l.g, 0);
  const liquid = parsed.filter((l) => LIQUID.test(l.name)).reduce((sum, l) => sum + l.g, 0);
  // Dry pasta, grains and pulses take up water that no ingredient line lists.
  for (const l of parsed) {
    if (l.g <= 0 || COOKED.test(l.text)) continue;
    if (DRY_PASTA.test(l.name)) total += l.g * (isSoup ? 0.4 : 1.2);
    else if (DRY_GRAIN.test(l.name)) total += Math.max(0, l.g * 1.8 - liquid * 0.8);
    else if (DRY_PULSE.test(l.name) && /\b(dried|dry|soaked|overnight)\b/i.test(l.text)) total += l.g * 1.0;
  }
  if (!(total > 0)) return null;
  let grams = total / Math.max(1, servings);
  // A soup is served in a bowl: recipes that leave the cooking water out of the list would otherwise come out far too light.
  if (isSoup) grams = Math.max(grams, MIN_SOUP_GRAMS);
  return grams < 100 ? Math.max(5, Math.round(grams / 5) * 5) : Math.round(grams / 10) * 10;
}
