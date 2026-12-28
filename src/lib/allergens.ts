// Finds the 14 main EU allergens in a recipe from its ingredient lines. Pure logic (no imports), so plain Node can test it.
//
// This is an automatic reading of the ingredient list, NOT a clinical or laboratory result. It cannot know which brands
// are used, what a ready-made product contains, or about cross-contamination. "contains" = named in an ingredient;
// "maybe" = common in ready-made products used for that ingredient (stock cubes, curry paste, chocolate, ...).

export const ALLERGENS = [
  "gluten",
  "crustaceans",
  "eggs",
  "fish",
  "peanuts",
  "soy",
  "milk",
  "nuts",
  "celery",
  "mustard",
  "sesame",
  "sulphites",
  "lupin",
  "molluscs",
] as const;
export type Allergen = (typeof ALLERGENS)[number];

export type AllergenReport = { contains: Allergen[]; maybe: Allergen[] };

// strip = phrases removed from the line before looking (they look like the allergen but are not: "coconut milk", "oyster mushrooms")
type Rule = { contains: RegExp; maybe?: RegExp; strip?: RegExp };

const RULES: Record<Allergen, Rule> = {
  gluten: {
    contains:
      /\b(wheat|flour|pasta|spaghetti|macaroni|penne|fettuccine|linguine|lasagn[ae]|tagliatelle|rigatoni|fusilli|orzo|ziti|rotini|farfalle|bucatini|pappardelle|capellini|tortellini|ravioli|cannelloni|manicotti|gnocchi|vermicelli|angel hair|noodles?|ramen|udon|couscous|bulgur|barley|rye|semolina|farro|freekeh|spelt|kamut|einkorn|triticale|seitan|matzo|matzah|bread|breadcrumbs?|crumbs?|panko|baguette|ciabatta|brioche|focaccia|toast|buns?|rolls?|bagels?|pita|naan|chapati|roti|tortillas?|wraps?|crackers?|biscuits?|cookies?|graham|croutons?|stuffing|dough|pastry|phyllo|filo|crusts?|wontons?|gyoza|dumpling (wrappers?|skins?)|lumpia|beer|ale|lager|stout|oats?|oatmeal|granola|muesli|cornflakes|soy sauce|teriyaki|hoisin|malt|ladyfingers?|savoiardi|pretzels?|pizza (dough|crust|base))\b/,
    maybe: /\b(soba|sausages?|hot dogs?|meatballs?|bratwurst|stock cubes?|bouillon|miso|worcestershire)\b/,
    strip:
      /\b(gluten[- ]free|rice (noodles?|flour|paper|vermicelli|wrappers?|crackers?|cakes?)|corn (tortillas?|flour|bread)|cornflour|corn ?starch|almond flour|coconut flour|chickpea flour|gram flour|besan|potato (starch|flour)|tapioca flour|glass noodles|cellophane noodles|bean thread noodles|mung bean noodles|konjac noodles|shirataki|ginger ale|root beer|ginger beer|(lettuce|collard|cabbage|seaweed|nori) wraps?|pasta sauce|plastic wrap|sushi roll|toasted|roll(ed)? up|rolling)\b/,
  },
  crustaceans: {
    contains: /\b(shrimps?|prawns?|crabs?|crabmeat|lobsters?|crayfish|crawfish|langoustines?|scampi|krill|shrimp paste|belacan|balachan|shellfish|prawn crackers?)\b/,
    maybe: /\b(thai (red |green |yellow )?curry paste|red curry paste|green curry paste|tom yum|pad thai|kimchi|seafood|paella|jambalaya|gumbo|xo sauce|bouillabaisse|fish stock)\b/,
  },
  eggs: {
    contains: /\b(eggs?|egg yolks?|egg whites?|mayonnaise|mayo|aioli|meringue|hollandaise|bearnaise|eggnog|tamago|albumen)\b/,
    maybe: /\b(caesar dressing|tartar sauce|ranch|marshmallows?|ladyfingers?|savoiardi|brioche|challah)\b/,
    strip: /\b(eggplants?|egg[- ]free|egg replacer|flax egg|chia egg|vegan mayo(nnaise)?|egg roll)\b/,
  },
  fish: {
    contains:
      /\b(fish|salmon|tuna|cod|haddock|pollock|hake|halibut|trout|tilapia|mackerel|sardines?|anchov(y|ies)|herring|sea bass|bass|snapper|mahi[- ]mahi|swordfish|carp|eel|unagi|bonito|katsuobushi|surimi|kamaboko|fish sauce|worcestershire|roe|caviar|saltfish|bacalao|plaice|monkfish|catfish|grouper|pike|perch|sprats?|whitebait|bream|pangasius|pilchards?|nam pla|colatura|sole fillets?)\b/,
    maybe: /\b(dashi|caesar dressing|kimchi|thai (red |green |yellow )?curry paste|red curry paste|green curry paste|tom yum|pad thai|xo sauce|bouillabaisse|paella)\b/,
    strip: /\b(fish[- ]free|vegan fish sauce|vegetarian fish sauce)\b/,
  },
  peanuts: {
    contains: /\b(peanuts?|groundnuts?|peanut butter|peanut oil|satay|arachis)\b/,
    maybe: /\b(mixed nuts|trail mix|nut butter|pad thai|granola|nut mix)\b/,
  },
  soy: {
    contains:
      /\b(soy|soya|soja|soybeans?|edamame|tofu|tempeh|miso|natto|tamari|shoyu|teriyaki|hoisin|doenjang|yuba|kinako|black bean sauce|fermented black beans?|douchi|tvp|textured vegetable protein)\b/,
    maybe: /\b(gochujang|doubanjiang|chunjang|ssamjang|bean paste|worcestershire|stock cubes?|bouillon|chocolate|margarine|instant ramen|ramen)\b/,
  },
  milk: {
    contains:
      /\b(milk|butter|buttermilk|cream|half[- ]and[- ]half|cheese|cheddar|mozzarella|parmesan|parmigiano|pecorino|gruyere|feta|halloumi|ricotta|mascarpone|paneer|yogh?urt|kefir|ghee|whey|custard|casein|brie|camembert|gouda|emmental|provolone|gorgonzola|manchego|quark|skyr|labneh|creme fraiche|ice cream|condensed milk|dulce de leche|sirene|kashkaval|kiselo mlyako|bryndza|queso|fontina|burrata|raclette)\b/,
    maybe: /\b(margarine|chocolate|milk chocolate|brioche|naan|croissants?|puff pastry|challah)\b/,
    strip:
      /\b((coconut|almond|oat|soy|soya|rice|cashew|hazelnut|nut|plant[- ]based|dairy[- ]free|vegan) (milk|cream|butter|cheese|yogh?urt|yoghurt)|(peanut|almond|cashew|nut|seed|sunflower|sunflower seed|cocoa|shea|apple|pumpkin|cookie) butter|butter ?(beans?|lettuce|cup squash)|butternut|cream of (tartar|coconut)|coconut cream|cocoa butter|ice cream cone)\b/,
  },
  nuts: {
    contains:
      /\b(almonds?|walnuts?|cashews?|pecans?|pistachios?|hazelnuts?|filberts?|macadamias?|brazil nuts?|pine nuts?|pinenuts?|pignoli|nuts|marzipan|praline|nutella|amaretti|amaretto|frangipane|gianduja|nut butter|baklava|frangelico|orgeat)\b/,
    maybe: /\b(pesto|granola|muesli|mole|romesco|dukkah|korma|nougat|trail mix|mixed nuts|energy bars?)\b/,
    strip: /\b(water chestnuts?|chestnut mushrooms?|nutritional yeast|peanuts?)\b/,
  },
  celery: {
    contains: /\b(celery|celeriac|celery salt|celery seed|celery root)\b/,
    maybe: /\b(stock cubes?|bouillon|cajun seasoning|old bay|poultry seasoning|mirepoix|soup mix|bloody mary)\b/,
  },
  mustard: {
    contains: /\b(mustard|dijon|piccalilli)\b/,
    maybe:
      /\b(mayonnaise|mayo|dressing|vinaigrette|barbecue sauce|bbq sauce|curry powder|curry paste|worcestershire|relish|pickles?|pickled|sausages?|hot dogs?|tartar sauce|hollandaise|chutney)\b/,
    strip: /\bmustard greens?\b/,
  },
  sesame: {
    contains: /\b(sesame|tahini|tahina|gomashio|gomasio|benne)\b/,
    maybe: /\b(hummus|za'?atar|dukkah|halva|halvah|everything bagel|falafel)\b/,
    strip: /\bsunflower (seed )?(tahini|butter)\b/,
  },
  sulphites: {
    contains: /\b(sulph?ites?|sulfur dioxide|sulphured)\b/,
    maybe:
      /\b(wine|sherry|marsala|vermouth|champagne|prosecco|port|balsamic|wine vinegar|dried apricots?|raisins?|sultanas?|currants|dried fruit|dried figs?|maraschino)\b/,
  },
  lupin: {
    contains: /\blupin(e|i)?\b/,
  },
  molluscs: {
    contains: /\b(clams?|mussels?|oysters?|squid|calamari|octopus|cuttlefish|scallops?|snails?|escargots?|whelks?|abalone|conch|oyster sauce)\b/,
    maybe: /\b(seafood|paella|bouillabaisse|jambalaya|gumbo|xo sauce|cioppino|fish stock)\b/,
    strip: /\b(oyster mushrooms?|king oyster|(vegetarian|vegan|mushroom) oyster sauce|oyster crackers?)\b/,
  },
};

// Where a line starts to offer an alternative or an extra ("3 tbsp oil or ghee", "(or fish sauce ...)"): what is named only
// after it is not certainly in the dish, so it counts as "maybe" instead of "contains".
const ALTERNATIVE = /\s\(?or\s|\(optional|,\s*optional|\boptional\b|\btraditionally\b|\bif you like\b|\bfor a more\b/;

/** Reads the allergens of a recipe from its ingredient lines (`text` as written, `name` the canonical ingredient name; English). */
export function detectAllergens(lines: { text: string; name: string }[]): AllergenReport {
  const contains = new Set<Allergen>();
  const maybe = new Set<Allergen>();
  for (const line of lines) {
    const text = line.text.toLowerCase();
    const cut = text.search(ALTERNATIVE);
    const main = `${line.name.toLowerCase()} | ${cut >= 0 ? text.slice(0, cut) : text}`;
    const alternative = cut >= 0 ? text.slice(cut) : "";
    for (const a of ALLERGENS) {
      const rule = RULES[a];
      const clean = (str: string) => (rule.strip ? str.replace(new RegExp(rule.strip.source, "g"), " ") : str);
      const m = clean(main);
      if (rule.contains.test(m)) contains.add(a);
      else if (rule.maybe?.test(m)) maybe.add(a);
      else if (alternative) {
        const alt = clean(alternative);
        if (rule.contains.test(alt) || rule.maybe?.test(alt)) maybe.add(a);
      }
    }
  }
  return {
    contains: ALLERGENS.filter((a) => contains.has(a)),
    maybe: ALLERGENS.filter((a) => maybe.has(a) && !contains.has(a)),
  };
}
