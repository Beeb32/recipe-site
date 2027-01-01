# Bulgarian addresses (/bg/...)

Goal: the Bulgarian version gets its own addresses (`howlish.com/bg/...`) so Google can show
Bulgarian titles and descriptions to people in Bulgaria. English addresses stay exactly as they are.

Work happens on the `bg-urls` branch. Nothing goes live until the owner says „качи“.

## How it works

- `src/proxy.ts`: a request for `/bg/...` is served by the same page as `/...`, with the
  language set to Bulgarian (request header `x-locale`). It also remembers the choice in the
  `locale` cookie.
- A visitor whose cookie says Bulgarian and who opens an English address is sent to the `/bg`
  address of the same page (GET only). Google has no cookie, so it always sees both versions.
- `getLocale()` reads the header first, then the cookie (API routes are not behind the proxy).
- Paths inside the code stay language-neutral (`/recipes/x`); `localePath(locale, path)` adds
  `/bg` where a link or redirect is made.

## Steps

- [x] 1. Addresses: proxy, `getLocale()`, `localePath()`, EN/BG toggle switches the address
- [x] 2. Links and redirects keep `/bg`: header, recipe cards, planner, recipe page, login/signup,
      comments, ratings, favorites, auth actions, password-reset email
- [x] 3. Google: canonical + hreflang (en, bg, x-default) per page, Bulgarian titles and
      descriptions, og:locale, `inLanguage` in the recipe JSON-LD, both versions in the sitemap,
      robots also blocks `/bg/login`, `/bg/signup`, `/bg/favorites`
- [ ] 4. Check and publish. Done 2027-01-01: EN/BG pages, head tags, sitemap (1658 URLs),
      EN/BG toggle, in-site navigation, production build, phone width. Shown to the owner.
      Still to do: „качи“ (merge bg-urls into main + push), a real login from a /bg page
      on the live site, then resubmit the sitemap in Search Console

## Notes

- Before this work, the working copy had unrelated uncommitted dish-art changes
  (`src/app/recipes/[slug]/page.tsx`, `DishIcon.tsx`, `DishMedia.tsx`, `src/app/art-lab/`,
  `src/components/dishArt/`, `prisma/add_nutrition_batch8.mjs`). They are not part of this work:
  commit only this work's changes.
