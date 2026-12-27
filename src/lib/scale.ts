// Scales the amounts in an ingredient line ("1 1/2 cups flour", "2-3 с.л. олио", "1 lb (450 g) pork") to another
// number of servings. Self-contained (no imports) so it can be unit tested with plain Node.

const UNICODE_FRACTIONS: Record<string, number> = { "½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3, "⅛": 0.125 };

// Units whose number must not be scaled (a size, not an amount): "3 inch piece of ginger".
const DIMENSIONS = /^[\s-]*(inch|inches|in\b|cm|mm|см|мм|инч)/i;

// Measure words that may be followed by a bracketed metric amount: "1 lb (450 g)".
const MEASURES = new Set([
  "cup", "cups", "tbsp", "tsp", "lb", "lbs", "oz", "g", "kg", "ml", "l", "pound", "pounds", "ounce", "ounces",
  "чаша", "чаши", "с.л.", "ч.л.", "г", "кг", "мл", "л", "унция", "унции", "фунт", "фунта",
]);

// singular <-> plural of the first counted word after the amount ("1 cup" / "2 cups", "1 egg" / "3 eggs").
const FORMS: [string, string][] = [
  ["cup", "cups"], ["clove", "cloves"], ["slice", "slices"], ["can", "cans"], ["stalk", "stalks"], ["sprig", "sprigs"],
  ["bunch", "bunches"], ["pinch", "pinches"], ["head", "heads"], ["piece", "pieces"], ["stick", "sticks"], ["package", "packages"],
  ["handful", "handfuls"], ["dash", "dashes"], ["sheet", "sheets"], ["fillet", "fillets"], ["strip", "strips"], ["leaf", "leaves"],
  ["egg", "eggs"], ["yolk", "yolks"], ["onion", "onions"], ["tomato", "tomatoes"], ["potato", "potatoes"], ["carrot", "carrots"],
  ["banana", "bananas"], ["apple", "apples"], ["lemon", "lemons"], ["lime", "limes"], ["orange", "oranges"], ["pepper", "peppers"],
  ["shallot", "shallots"], ["tortilla", "tortillas"], ["bun", "buns"], ["roll", "rolls"], ["pita", "pitas"], ["sausage", "sausages"],
  ["breast", "breasts"], ["thigh", "thighs"], ["cucumber", "cucumbers"], ["avocado", "avocados"], ["chile", "chiles"], ["chili", "chilies"],
  ["mushroom", "mushrooms"], ["pear", "pears"], ["peach", "peaches"], ["bagel", "bagels"], ["wrap", "wraps"],
  ["чаша", "чаши"], ["скилидка", "скилидки"], ["резен", "резена"], ["връзка", "връзки"], ["стрък", "стръка"], ["щипка", "щипки"],
  ["консерва", "консерви"], ["глава", "глави"], ["парче", "парчета"], ["пръчка", "пръчки"], ["филе", "филета"], ["яйце", "яйца"],
  ["домат", "домата"], ["морков", "моркова"], ["картоф", "картофа"], ["патладжан", "патладжана"], ["краставица", "краставици"],
  ["ябълка", "ябълки"], ["лимон", "лимона"], ["чушка", "чушки"], ["банан", "банана"], ["гъба", "гъби"], ["лист", "листа"],
  ["шалот", "шалота"], ["тортила", "тортили"], ["кифла", "кифли"], ["наденица", "наденици"], ["бутче", "бутчета"], ["гърда", "гърди"],
];
// Measure-like words are always followed by the ingredient ("2 cups flour"); other counted words are only
// pluralised when they end the phrase ("3 tomatoes, diced") - not in "lime juice" or "egg yolk".
const UNIT_WORDS = new Set([
  "cup", "cups", "clove", "cloves", "slice", "slices", "can", "cans", "stalk", "stalks", "sprig", "sprigs", "bunch", "bunches",
  "pinch", "pinches", "head", "heads", "piece", "pieces", "stick", "sticks", "package", "packages", "handful", "handfuls",
  "dash", "dashes", "sheet", "sheets", "strip", "strips", "leaf", "leaves",
  "чаша", "чаши", "скилидка", "скилидки", "резен", "резена", "връзка", "връзки", "стрък", "стръка", "щипка", "щипки",
  "консерва", "консерви", "глава", "глави", "парче", "парчета", "пръчка", "пръчки", "лист", "листа",
]);
const LINKS = new Set(["of", "or", "and", "for", "with", "in", "to", "на", "или", "и", "за", "с"]);
const TO_PLURAL = new Map(FORMS);
const TO_SINGULAR = new Map(FORMS.map(([s, p]) => [p, s]));

const QTY = /^\s*(?:(\d+)\s+(\d+)\/(\d+)|(\d+)\/(\d+)|(\d+(?:[.,]\d+)?)|([½¼¾⅓⅔⅛]))/;
const RANGE_TAIL = /^\s*[-–]\s*(?:(\d+)\s+(\d+)\/(\d+)|(\d+)\/(\d+)|(\d+(?:[.,]\d+)?)|([½¼¾⅓⅔⅛]))/;

function value(m: RegExpMatchArray): number {
  if (m[1] !== undefined) return Number(m[1]) + Number(m[2]) / Number(m[3]);
  if (m[4] !== undefined) return Number(m[4]) / Number(m[5]);
  if (m[6] !== undefined) return Number(m[6].replace(",", "."));
  return UNICODE_FRACTIONS[m[7]];
}

/** A friendly number: whole numbers for big amounts, eighths and thirds for small ones ("1 1/2", "2/3"). */
export function formatAmount(v: number): string {
  if (v >= 100) return String(Math.round(v / 5) * 5);
  if (v >= 20) return String(Math.round(v));
  if (v >= 10) return String(Math.round(v * 2) / 2).replace(".5", " 1/2");
  v = Math.max(v, 0.125);
  const base = Math.floor(v);
  const rest = v - base;
  if (Math.abs(rest - 1 / 3) < 0.04) return base === 0 ? "1/3" : `${base} 1/3`;
  if (Math.abs(rest - 2 / 3) < 0.04) return base === 0 ? "2/3" : `${base} 2/3`;
  const eighths = Math.round(v * 8);
  const whole = Math.floor(eighths / 8);
  const frac = ["", "1/8", "1/4", "3/8", "1/2", "5/8", "3/4", "7/8"][eighths % 8];
  if (!frac) return String(whole);
  return whole === 0 ? frac : `${whole} ${frac}`;
}

function matchCase(from: string, to: string): string {
  return from[0] === from[0].toUpperCase() && from[0] !== from[0].toLowerCase() ? to[0].toUpperCase() + to.slice(1) : to;
}

/** Turns the first counted word after the amount into the singular or plural form that fits the new amount. */
function fixForm(input: string, plural: boolean): string {
  // skip a leading bracket such as the can size in "2 (14 oz) cans", then look at the first few words up to a comma
  const skip = (input.match(/^\s*\([^)]*\)/) ?? [""])[0].length;
  const rest = input.slice(skip);
  const out = (s: string) => input.slice(0, skip) + s;
  const head = rest.split(/[,(]/)[0];
  const words = head.split(/(\s+)/);
  let pos = 0;
  for (let i = 0; i < words.length && i < 7; i++) {
    const w = words[i];
    if (/^\s+$/.test(w) || w === "") {
      pos += w.length;
      continue;
    }
    const lower = w.toLowerCase();
    const nextWord = words.slice(i + 1).find((x) => !/^\s*$/.test(x));
    const ends = nextWord === undefined || LINKS.has(nextWord.toLowerCase());
    const next = plural ? TO_PLURAL.get(lower) : TO_SINGULAR.get(lower);
    if (next && !UNIT_WORDS.has(lower) && !ends) {
      pos += w.length; // a modifier such as "lime" in "lime juice": keep looking
      continue;
    }
    const known = TO_PLURAL.has(lower) || TO_SINGULAR.has(lower);
    if (next) return out(rest.slice(0, pos) + matchCase(w, next) + rest.slice(pos + w.length));
    if (known) return input; // already the right form
    pos += w.length;
  }
  return input;
}

/** What the amount counts: a measure ("unit"), whole things like eggs ("egg"), other countable things ("noun"), or nothing known. */
function countedKind(input: string): "unit" | "egg" | "noun" | null {
  const skip = (input.match(/^\s*\([^)]*\)/) ?? [""])[0].length;
  const words = input.slice(skip).split(/[,(]/)[0].split(/(\s+)/);
  for (let i = 0; i < words.length && i < 7; i++) {
    const w = words[i];
    if (/^\s*$/.test(w)) continue;
    const lower = w.toLowerCase();
    if (!TO_PLURAL.has(lower) && !TO_SINGULAR.has(lower)) continue;
    if (UNIT_WORDS.has(lower)) return "unit";
    const nextWord = words.slice(i + 1).find((x) => !/^\s*$/.test(x));
    if (nextWord !== undefined && !LINKS.has(nextWord.toLowerCase())) continue; // a modifier such as "lime" in "lime juice"
    return /^(egg|eggs|yolk|yolks|яйце|яйца)$/.test(lower) ? "egg" : "noun";
  }
  return null;
}

/** Eggs, onions and the like are not bought in eighths: round to whole eggs and halves of everything else. */
function roundCount(v: number, kind: "egg" | "noun"): number {
  return kind === "egg" ? Math.max(1, Math.round(v)) : Math.max(0.5, Math.round(v * 2 - 0.01) / 2);
}

/** Scales one ingredient line by `factor`. Lines without a leading amount ("Salt to taste") are returned unchanged. */
export function scaleLine(text: string, factor: number): string {
  if (!isFinite(factor) || factor <= 0 || Math.abs(factor - 1) < 1e-9) return text;
  const m = text.match(QTY);
  if (!m) return text;
  let rest = text.slice(m[0].length);
  if (DIMENSIONS.test(rest)) return text;
  const from = value(m);
  let fromTo: number | null = null;
  const rm = rest.match(RANGE_TAIL);
  if (rm) {
    fromTo = value(rm);
    rest = rest.slice(rm[0].length);
  }
  let scaled = from * factor;
  let scaledTo = fromTo !== null ? fromTo * factor : null;
  const kind = countedKind(rest);
  if (kind === "egg" || kind === "noun") {
    scaled = roundCount(scaled, kind);
    if (scaledTo !== null) scaledTo = roundCount(scaledTo, kind);
  }
  const lead = text.match(/^\s*/)![0];
  let out = lead + formatAmount(scaled) + (scaledTo !== null ? "-" + formatAmount(scaledTo) : "");

  // "1 lb (450 g) ..." - scale the bracketed metric amount too, but not a can size like "1 (14 oz) can".
  const unit = rest.match(/^\s*([A-Za-zА-Яа-я.]+)/);
  if (unit && MEASURES.has(unit[1].toLowerCase())) {
    rest = rest.replace(/\((\s*(?:about |around |около )?)(\d+(?:[.,]\d+)?)(\s*(?:g|kg|ml|l|oz|lb|г|кг|мл|л)(?![A-Za-zА-Яа-я]))/, (_all, pre, n, post) => {
      const v = Number(String(n).replace(",", ".")) * factor;
      return `(${pre}${v >= 100 ? Math.round(v / 5) * 5 : v >= 20 ? Math.round(v) : formatAmount(v)}${post}`;
    });
  }
  const top = scaledTo ?? scaled;
  rest = fixForm(rest, top > 1.0001);
  out += rest;
  return out;
}
