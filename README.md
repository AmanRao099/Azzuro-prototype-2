# Azzurro landing page, prototype 2

One static Next.js page for all four hotels. It sends guests to the chosen hotel's live room list with their dates
filled in. Ad links can choose the hotel: `?location=darling-harbour`, `central-sydney`, `potts-point` or `olympic`. It ships no React to the
browser: the questions are plain `<details>` elements, plus one small inline script for dates and campaign tags.

```bash
npm install
npm run dev
npm run build && npm start
```

- `src/lib/content.ts`: prices, hotels, facts, questions, rooms
- `src/styles/site.css`: all styling, inlined into the page
- `src/lib/client.js`: the only browser script. The security policy allows it by fingerprint, so any other script,
  such as Tag Manager, needs a change in `next.config.ts`
- `npm run images`: rebuilds `public/photos` from `src/assets`

The page uses the Pages Router because its `unstable_runtimeJS: false` option is what removes React from the browser.
Next marks it unstable, so check for `<script src` in the built page after upgrading Next.
