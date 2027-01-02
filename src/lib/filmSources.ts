import type { Locale } from "@/lib/locale";

// Recipes from the "movies" collection and the film, series, game, comic or book each one comes from.
// A recipe listed here gets a small label on its picture (card and recipe page) naming its source.

export type FilmKind = "film" | "series" | "anime" | "game" | "comic" | "book";

export type FilmSource = { kind: FilmKind; en: string; bg: string };

export const FILM_SOURCES: Record<string, FilmSource> = {
  "spongebob-style-burger": { kind: "series", en: "SpongeBob SquarePants", bg: "Спондж Боб" },
  "pink-frosted-sprinkle-donuts": { kind: "series", en: "The Simpsons", bg: "Семейство Симпсън" },
  "confit-byaldi": { kind: "film", en: "Ratatouille", bg: "Рататуй" },
  "spaghetti-and-meatballs": { kind: "film", en: "Lady and the Tramp", bg: "Дамата и скитника" },
  "new-orleans-beignets": { kind: "film", en: "The Princess and the Frog", bg: "Принцесата и жабокът" },
  "secret-ingredient-noodle-soup": { kind: "film", en: "Kung Fu Panda", bg: "Кунг-фу панда" },
  "arepas-con-queso": { kind: "film", en: "Encanto", bg: "Енканто" },
  "trenette-al-pesto": { kind: "film", en: "Luca", bg: "Лука" },
  "seville-orange-marmalade": { kind: "film", en: "Paddington", bg: "Падингтън" },
  "roast-wild-boar": { kind: "comic", en: "Asterix", bg: "Астерикс" },
  // Part 2: anime and Studio Ghibli
  "miso-chashu-ramen": { kind: "anime", en: "Naruto", bg: "Наруто" },
  "roasted-turkey-legs": { kind: "anime", en: "One Piece", bg: "Ван Пийс" },
  "howls-bacon-and-eggs": { kind: "film", en: "Howl's Moving Castle", bg: "Подвижният замък на Хоул" },
  "herring-and-pumpkin-pie": { kind: "film", en: "Kiki's Delivery Service", bg: "Службата за доставки на Кики" },
  "laputa-toast": { kind: "film", en: "Castle in the Sky", bg: "Лапута: Замъкът в небето" },
  "satsuki-bento": { kind: "film", en: "My Neighbor Totoro", bg: "Моят съсед Тоторо" },
  "jigo-miso-rice-porridge": { kind: "film", en: "Princess Mononoke", bg: "Принцеса Мононоке" },
  "bell-peppers-and-beef": { kind: "anime", en: "Cowboy Bebop", bg: "Каубой Бибоп" },
  // Part 3: films and series
  "treacle-tart": { kind: "film", en: "Harry Potter", bg: "Хари Потър" },
  "rabbit-stew-with-herbs": { kind: "film", en: "The Lord of the Rings", bg: "Властелинът на пръстените" },
  "bruce-bogtrotter-chocolate-cake": { kind: "film", en: "Matilda", bg: "Матилда" },
  "sicilian-cannoli": { kind: "film", en: "The Godfather", bg: "Кръстникът" },
  "shrimp-gumbo": { kind: "film", en: "Forrest Gump", bg: "Форест Гъмп" },
  "lamb-stew-with-dried-plums": { kind: "book", en: "The Hunger Games", bg: "Игрите на глада" },
  "chicago-italian-beef": { kind: "series", en: "The Bear", bg: "The Bear" },
  "sansa-lemon-cakes": { kind: "series", en: "Game of Thrones", bg: "Игра на тронове" },
  "moist-maker-sandwich": { kind: "series", en: "Friends", bg: "Приятели" },
  "kevins-famous-chili": { kind: "series", en: "The Office", bg: "Офисът" },
  "triple-decker-waffle-tower": { kind: "series", en: "Stranger Things", bg: "Странни неща" },
  "dalgona-candy": { kind: "series", en: "Squid Game", bg: "Игра на калмари" },
};

const KIND_LABEL: Record<Locale, Record<FilmKind, string>> = {
  en: { film: "From the film", series: "From the series", anime: "From the anime", game: "From the game", comic: "From the comic", book: "From the book" },
  bg: { film: "От филма", series: "От сериала", anime: "От анимето", game: "От играта", comic: "От комикса", book: "От книгата" },
};

export function filmSource(slug: string, locale: Locale) {
  const source = FILM_SOURCES[slug];
  if (!source) return null;
  return { kind: source.kind, title: source[locale], label: KIND_LABEL[locale][source.kind] };
}
