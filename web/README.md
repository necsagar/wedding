# Website

The public website for the Nepal destination wedding business. Built with Next.js and TypeScript.
The requirements are in the project's "Website and app requirements" document; this folder currently holds the home page, the packages page and a page for each of the 15 packages.

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
npm run lint
npm run build          # production build
npm run preview:bundle # static copy in /preview that opens from any address
```

## Where things are

| Path | What it holds |
|---|---|
| `src/content/site.ts` | Every word, price and photo slot on the home page. Change copy here, not in the layout. |
| `src/content/packages.ts` | The five kinds of place and every package: price, itinerary, what is included, practical notes and questions. Add a package here and its page is made for you. |
| `src/app/page.tsx` | The home page sections, in order. |
| `src/app/packages/page.tsx` | The packages page: each kind of place with its packages. |
| `src/app/packages/[slug]/page.tsx` | The page for one package. |
| `scripts/make-preview.mjs` | Joins every page into one file for the shareable preview. |
| `src/app/globals.css` | Design tokens (colours, type, spacing) and all styles. |
| `src/components/Scene.tsx` | Our own mountain artwork, shown in a photo slot until a licensed photograph is added. |
| `src/components/Photo.tsx` | Shows the photograph for a slot, or the artwork when there is none. |
| `public/photos/` | Licensed photographs. See `public/photos/CREDITS.md`. |

## Adding a photograph

1. Put the file in `public/photos/`.
2. Add its source, author and licence to `public/photos/CREDITS.md`.
3. Set `src` (for example `/photos/ghandruk-dawn.jpg`) and `credit` on the matching entry in `photos` in `src/content/site.ts`.

Only our own or licensed photographs are used, and nothing is taken from any other wedding company's site.

## Working name

"Lagan" is a working name until the domain and trademark checks are done. It is set once, in `brand` in `src/content/site.ts`.
