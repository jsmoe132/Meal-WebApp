# How the code is organized

Each file has one job. To add a feature, you usually add a new file instead of editing a big one.

```
src/
  main.jsx            Starts the app. Wraps it in the router (page URLs) and the kitchen state.
  App.jsx             The list of pages and their URLs. New screen = new <Route> here.
  index.css           Colors and fonts, defined once. Change a hex code here and every screen updates.

  pages/              One file per screen (URL).
    KitchenPage.jsx     "/"         Banner + kitchen + search, laid out.
    ResultsPage.jsx     "/results"  Recipes for what's in the kitchen.

  components/         Pieces of screens, grouped by feature. They show things; they don't fetch data.
    banner/             Greeting and quick-add ideas.
    kitchen/            Kitchen.jsx (drop zone) = KitchenScene + KitchenIngredients + CookButton.
    search/             IngredientSearch.jsx = SearchBox (typing + dropdown) + IngredientTray (drag/tap).
    results/            RecipeList.jsx = a grid of RecipeCard.jsx.
    ui/                 Shared building blocks: Panel (the cream box), StatusMessage (loading/empty/error).

  state/
    KitchenContext.jsx  The ONE place that stores which ingredients are in the kitchen.

  hooks/              Data loading, kept out of the components.
    useIngredientList.js   Loads every ingredient name once.
    useRecipeResults.js    Fetches recipes for the kitchen ingredients and ranks them.

  api/
    meals.js          The ONLY file that talks to TheMealDB. Switching APIs = change only this file.

  lib/                Plain logic with no screen code. Each has a test next to it (npm test).
    rankRecipes.js      Combine per-ingredient results and sort best matches first (like SQL GROUP BY + COUNT).
    searchIngredients.js  Partial, case-insensitive ingredient matching ("tom" finds "Tomatoes").
    dragIngredient.js   How an ingredient's name travels during drag-and-drop.

  data/
    starterIdeas.js   The quick-add ingredient list in the banner.
```

## How data flows

1. `useIngredientList` → `api/meals.js` loads ingredient names → `SearchBox` filters them with `searchIngredients`.
2. Picking a name puts it in the `IngredientTray`. Dragging or tapping it calls `addIngredient` in `KitchenContext`.
3. **Cook** goes to `/results`. `useRecipeResults` asks the API once per ingredient, then `rankRecipes` combines and sorts.
4. `ResultsPage` shows a `StatusMessage` (empty, cooking, error, no matches) or the `RecipeList`.

## Where a new feature goes

- **New screen** (recipe detail, region browser): a file in `pages/` + one `<Route>` in `App.jsx`.
- **New API call** (search by name, by region): a function in `api/meals.js`, used through a hook in `hooks/`.
- **New logic** (missing-ingredients list): a function in `lib/` with a test, using the kitchen from `KitchenContext`.
- **Pixel art**: replace the placeholder boxes in `components/kitchen/KitchenScene.jsx`.

## Commands

- `npm run dev`: run it locally at http://localhost:5173
- `npm test`: run the logic tests in `lib/`
- `npm run lint`: check the code for common mistakes
