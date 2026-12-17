# RecipeHub — Desktop Pug Prototype

A **desktop-first**, seven-screen interactive wireframe built directly from the supplied RecipeHub sketch. It uses one **Pug template per screen**, a **page stylesheet per screen**, shared layouts/includes, and small vanilla JavaScript modules. There is no framework and no backend.

## Screens and flows

| Screen | File | Interaction |
|---|---|---|
| Welcome / Sign In | `index.pug` | Get Started → Create Account; Sign In → Sign In; Browse → Home |
| Create Account | `sign-up.pug` | Validate name, email, matching password → Home |
| Sign In | `sign-in.pug` | Demo email/password → Home |
| Home | `home.pug` | Explore Recipes → Find a Recipe; Featured recipe → Details |
| Find a Recipe | `search-recipes.pug` | Search keywords, dietary preference and time → Matches; reset filters |
| Recipe Matches | `recipe-search-matches.pug` | Sort results; view or save recipe; Edit Filters → Search |
| Recipe Details | `recipe-details.pug` | Save Recipe; Add to Meal Plan via dialog; back to matches |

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

## GitHub Pages

The ZIP **already contains precompiled static HTML in `docs/`**, so you do not need Node.js to publish it.

1. Create a GitHub repository and upload the entire extracted project.
2. In **Settings → Pages**, choose **Deploy from a branch**.
3. Choose branch `main`, folder `/docs`, and save.
4. Open the GitHub Pages URL after deployment finishes.

If you change `.pug` source, run `npm run build` and commit the updated `docs/` output too.

## Structure

```text
src/
  pug/
    layouts/base.pug
    includes/navbar.pug
    includes/footer.pug
    pages/index.pug
    pages/sign-up.pug
    pages/sign-in.pug
    pages/home.pug
    pages/search-recipes.pug
    pages/recipe-search-matches.pug
    pages/recipe-details.pug
  css/
    base.css
    pages/<one stylesheet per page>.css
  js/
    common.js
    auth.js
    recipes.js
    search.js
    results.js
    details.js
scripts/build.js
docs/       # GitHub Pages output
```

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
