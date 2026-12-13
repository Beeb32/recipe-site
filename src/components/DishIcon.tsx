// A line drawing for each kind of dish. Recipes are stored with an emoji (Recipe.imageEmoji);
// it only picks the drawing here and is never shown itself.

const ART = {
  pot: <><path d="M12 26h40v18c0 6-4 10-10 10H22c-6 0-10-4-10-10Z" /><path d="M8 26h48M12 33H6M52 33h6M26 19c-2-3 2-5 0-9M38 19c-2-3 2-5 0-9" /></>,
  bowl: <><path d="M8 33h48c0 13-10 21-24 21S8 46 8 33Z" /><path d="M13 33c2-9 10-12 15-8 3-7 14-6 15 1 5-2 8 2 8 7M24 17c-2-3 2-5 0-9M38 17c-2-3 2-5 0-9" /></>,
  noodles: <><path d="M8 32h48c0 13-10 22-24 22S8 45 8 32ZM22 58h20" /><path d="M17 32c0-9 5-9 5-18M27 32c0-9 5-9 5-18M37 32c0-9 5-9 5-18M36 14 60 8M38 20l20-4" /></>,
  pasta: <><circle cx="32" cy="33" r="25" /><path d="M21 33c0-7 6-12 13-11s11 8 8 14-12 8-15 3 0-11 6-11 8 6 3 9-7-1-4-3" /></>,
  poultry: <><path d="M41 9c10 0 16 8 14 17-2 10-13 15-22 12l-8 8-7-7 8-8c-3-10 4-22 15-22Z" /><path d="m18 39-6 6c-6-2-8 6-2 8-1 6 7 8 8 2l7-9" /></>,
  salad: <><path d="M8 34h48c0 12-10 20-24 20S8 46 8 34Z" /><path d="M19 34c-6-10 1-20 11-16 0 8-3 13-8 16M34 34c-2-12 8-22 20-18-1 10-8 17-16 18M31 34c0-7 2-13 6-17" /></>,
  meat: <><path d="M14 22c8-10 26-12 36-2s6 26-8 30c-9 3-12-4-20-4-12 0-16-14-8-24Z" /><circle cx="38" cy="30" r="7" /></>,
  fish: <><path d="M7 32c8-12 20-17 30-14 7 2 11 8 12 14-1 6-5 12-12 14-10 3-22-2-30-14Z" /><path d="m49 32 9-11v22ZM28 22c4 6 4 14 0 20" /><circle cx="19" cy="29" r="1.6" /></>,
  shrimp: <><path d="M47 17c-18-7-36 4-34 21 1 9 10 15 21 13l-3-8c-6 1-10-2-10-7 0-8 12-14 25-9Z" /><path d="M47 17c6 2 8 6 6 11h-7M34 51l9 3M34 51l3 8M50 14l6-7" /><circle cx="44" cy="22" r="1.4" /></>,
  vegetable: <><path d="M23 28c4-5 14-5 17 1 2 5-6 17-23 27-2 1-4-1-3-3 3-12 5-20 9-25Z" /><path d="M38 26c-1-8 4-14 10-15M39 28c5-6 12-7 17-4M25 40l7 3M20 47l5 2" /></>,
  cheese: <><path d="M8 30 44 14c8 3 12 9 12 16ZM8 30h48v20H8Z" /><circle cx="20" cy="40" r="3.5" /><circle cx="37" cy="44" r="2.5" /><circle cx="46" cy="37" r="3" /></>,
  sandwich: <><path d="M10 29c0-10 10-16 22-16s22 6 22 16ZM10 44h44c0 5-3 8-7 8H17c-4 0-7-3-7-8Z" /><path d="M8 36c5 4 9-3 16 0s11 3 16 0 11 2 16 0" /></>,
  taco: <><path d="M8 48c0-16 11-27 24-27s24 11 24 27Z" /><path d="M14 33c-1-5 4-8 7-5 1-6 9-8 11-3 3-5 11-4 11 2 4-3 9 1 7 6" /></>,
  bread: <><path d="M8 30c0-8 10-14 24-14s24 6 24 14c0 4-2 6-5 7v11H13V37c-3-1-5-3-5-7Z" /><path d="m22 24 4 8M31 22l4 9M40 24l3 7" /></>,
  dumpling: <><path d="M8 44c2-16 13-26 24-26s22 10 24 26c-12 7-36 7-48 0Z" /><path d="M20 28c2 3 2 6 1 8M28 22c2 4 2 8 1 11M37 22c-1 4-1 8 0 11M45 28c-2 3-2 6-1 8" /></>,
  pan: <><circle cx="26" cy="36" r="18" /><circle cx="26" cy="36" r="12" /><path d="m39 24 18-15M20 34c3-5 9-4 10 0M23 41c3 2 7 1 9-2" /></>,
  pancakes: <><ellipse cx="32" cy="24" rx="22" ry="7" /><path d="M10 24v9c0 4 10 7 22 7s22-3 22-7v-9M10 33v9c0 4 10 7 22 7s22-3 22-7v-9M27 21h10v6H27Z" /></>,
  cake: <><path d="M10 31 44 17l10 14v21H10ZM10 31h44M10 42h44" /><circle cx="43" cy="12" r="3" /></>,
  dessert: <><path d="M19 44 23 20c1-3 17-3 18 0l4 24" /><path d="M23 21c3 4 4 9 6 4s4 3 6 0 4-1 6-3" /><ellipse cx="32" cy="47" rx="24" ry="6" /><circle cx="32" cy="13" r="3" /></>,
  skewer: <><circle cx="22" cy="42" r="7" /><circle cx="32" cy="32" r="7" /><circle cx="42" cy="22" r="7" /><path d="m8 56 9-9M47 17l9-9" /></>,
  fruit: <><path d="M32 21c8-7 22-1 20 14-2 12-10 22-20 17-10 5-18-5-20-17-2-15 12-21 20-14Z" /><path d="M32 21c0-6 2-10 6-12M36 13c4-4 9-3 10-1-2 4-7 5-10 1" /></>,
  drink: <><path d="M16 20h32l-4 34H20ZM18 32h28M33 20l6-13h9" /></>,
  pizza: <><path d="M32 56 10 18c13-9 31-9 44 0ZM13 23c12-7 26-7 38 0" /><circle cx="27" cy="32" r="3" /><circle cx="39" cy="34" r="3" /><circle cx="32" cy="43" r="3" /></>,
};

const EMOJI: Record<keyof typeof ART, string> = {
  pot: "🍲🥘🫙",
  bowl: "🍚🍛🍙🍱🥣",
  noodles: "🍜🍥",
  pasta: "🍝",
  poultry: "🍗🦆🐣",
  salad: "🥗🥬🥦🌿🥒🥑",
  meat: "🍖🥩🥓🐖",
  fish: "🐟🐠🍣",
  shrimp: "🍤🦞🦀🦪🐙",
  vegetable: "🥔🍠🥕🧅🧄🍄🎃🍆🍅🫑🌶🌽🫘🥜",
  cheese: "🧀",
  sandwich: "🥪🍔🌭🥙🥯",
  taco: "🌮🌯🫓",
  bread: "🍞🥖🥐🥨",
  dumpling: "🥟",
  pan: "🍳🥚",
  pancakes: "🥞🧇",
  cake: "🥧🍰🧁",
  dessert: "🍮🍦🍩🍪🍫🍬🍡🍯",
  skewer: "🍢🧆",
  fruit: "🍓🍎🍌🍋🥭🍉🍒🍇🥥",
  drink: "🥤🍹🍷☕🍵🥛🧊",
  pizza: "🍕",
};

const KIND = new Map<string, keyof typeof ART>();
for (const [kind, list] of Object.entries(EMOJI) as [keyof typeof ART, string][]) {
  for (const emoji of list) KIND.set(emoji, kind);
}

// Kinds that come from an ingredient emoji (a lemon, a coconut, a chicken leg) rather than a dish.
const INGREDIENT_KINDS = new Set<keyof typeof ART>(["fruit", "vegetable", "poultry", "meat", "fish", "shrimp", "cheese"]);
const SOUP = /(^|-)(soup|chowder|broth|borscht|chorba)(-|$)/;

function kindFor(emoji: string, slug: string, tags: string[]): keyof typeof ART {
  // The first code point, without the invisible "show as emoji" mark some carry.
  const kind = KIND.get(Array.from(emoji)[0] ?? "") ?? "pot";
  if (!INGREDIENT_KINDS.has(kind)) return kind;
  if (tags.includes("soup") || SOUP.test(slug)) return "pot";
  if (tags.includes("salad")) return "salad";
  // A lunch or dinner marked with a lemon or coconut is a cooked dish, not fruit.
  if (kind === "fruit" && !tags.includes("dessert") && (tags.includes("lunch") || tags.includes("dinner"))) return "pot";
  return kind;
}

export function DishIcon({
  emoji,
  slug = "",
  tags = [],
  className = "",
}: {
  emoji: string;
  slug?: string;
  tags?: string[];
  className?: string;
}) {
  const kind = kindFor(emoji, slug, tags);
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.3"
      className={`flex-none ${className}`}
    >
      {ART[kind]}
    </svg>
  );
}
