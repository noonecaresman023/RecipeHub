# RecipeHub — Desktop Pug Prototype

The account forms are **demonstration-only**, not real authentication. Saved recipes, simulated account name, and meal plans are stored only in the visitor's browser via `localStorage`.

## Local development

Install Node.js 18+ and then run in the project root:

```bash
npm install
npm run build
npx serve docs
```

Open the localhost URL printed by `serve` (often `http://localhost:3000`).

For automatic rebuilding while you edit Pug/CSS/JS, run `npm run dev` in another terminal. Keep the local web server running and refresh your browser after edits.

## Palette

- Background `#FFFAEF`
- Navbar `#FFFDF7`
- Deep green `#34554C`
- Coral buttons `#E86B52`
- Mint buttons `#8FC6AB`
- Warm yellow `#F4DDA7`
- Image placeholders `#DADAD8`

Font: Inter, falling back to system sans-serif.

**Note:** `docs/` is the compiled deployable website. Edit `src/` for the project source, and never maintain HTML under `docs/` by hand.
