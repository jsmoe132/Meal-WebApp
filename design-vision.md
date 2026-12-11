# Design vision — recipe app

Reference this file (alongside CLAUDE.md) whenever asking Claude Code to build or adjust anything visual. Sections marked _TBD_ or listed under "Open decisions" are mine to decide. Don't fill them in without asking.

## Core concept
A simple, cute recipe website built around a little 8-bit kitchen. Instead of filling out filters, the user "stocks" their kitchen by finding ingredients and dragging pixel-art versions of them in, then hits Cook to get recipes. It should feel playful and hands-on, not like a dashboard or a form.

## MVP scope
The goal of v1 is **one complete loop that works end to end and is live on the web**: stock the kitchen → Cook → recipes. The app opens straight into the kitchen; there is no separate cover screen. Everything else waits.

**In v1**
- Kitchen screen as the first thing you see: short greeting/headline at the top, 8-bit kitchen + ingredient search below
- Select ingredient → sprite spawns → drag (or tap) it into the kitchen → remove it again if needed
- Cook button → cooking animation → recipe results from the meal API
- Clicking a recipe: simplest option that works (see Open decisions)
- Friendly empty/error states
- Works on desktop and phone
- Deployed at a public URL

**Not in v1 (roadmap, in rough priority order)**
- Recipe detail page inside the app (if v1 links out)
- Ingredient-type tabs (Meat, Dairy, Fruits, etc.) next to the search bar
- "Missing ingredients" shopping list for a chosen recipe
- Save my kitchen between visits / favorite recipes
- Search recipes by name; browse by region (continent cards)
- Sounds and extra animation polish
- Pixel-art wall backdrop around the page: light wood planks in cozy brown and tan tones (v1 uses a plain beige background)
- Custom sprites for every ingredient (v1 uses a small set + placeholder)
- Grocery cart integration (e.g. Amazon Fresh or a deep link)

Rule for Claude Code: **do not build roadmap features or placeholder code for them in v1.** Just follow the "Built to grow" structure below so they're easy to add later.

## User flow (v1)
1. **Kitchen screen** (the app opens straight here, no cover screen):
   - **Top:** a short greeting/headline that tells the user what to do (e.g. "Stock your kitchen, then hit Cook").
   - **One side:** a mini 8-bit kitchen graphic.
   - **Other side:** an ingredient search bar.
2. User searches for an ingredient and selects it. A **pixel-art sprite of that ingredient spawns**.
3. User **drags the sprite into the kitchen**, where it stays.
4. When done adding ingredients, user clicks **Cook**.
5. A **cooking animation** plays.
6. A **list of recipes** loads, pulled from a meal API, based on the ingredients in the kitchen.

## Feature intent
- **Greeting/headline**: one short, friendly line at the top of the kitchen screen so a first-time visitor knows what to do. It should not push the kitchen down or compete with it.
- **8-bit kitchen**: the visual heart of the app. It should feel like a tiny cozy game scene, not a diagram. Ingredients dropped in should visibly appear and stay in the kitchen, so the user can see what they've collected.
- **Ingredient search**: fast and forgiving. Results should appear as you type and tolerate partial words ("tom" → tomato).
- **Ingredient spawn**: selecting an ingredient should feel like a little reward. The sprite pops in with a short animation, near the search side, ready to grab.
- **Drag into kitchen**: the core interaction. Dragging should feel smooth, and the kitchen should react when a sprite is dropped on it (highlight or bounce). If a sprite is dropped outside the kitchen, it returns to where it spawned.
- **Removing ingredients**: drag it out of the kitchen, or a small × on hover/tap.
- **Cook button**: lives with the kitchen and is clearly the "I'm done" action. Styled to match the 8-bit look. Disabled (greyed out) while the kitchen is empty.
- **Cooking animation**: the payoff moment, e.g. ingredients go into a pot and it bubbles/steams. It doubles as the loading screen: play for at least ~1.5–2s so it doesn't flash by, and keep looping if the API is slow.
- **Recipe results**: a list of recipe cards (photo, name, and how many of my kitchen ingredients it uses). Best matches first. Clear way back to the kitchen to adjust and cook again (kitchen keeps its ingredients).
- **Empty / error states**: if no recipes match, or the API fails, show a friendly 8-bit message (e.g. a sad little pot) with a button back to the kitchen. Never a blank screen.

## Style notes
- **Art style:** 8-bit / pixel art for the kitchen and ingredient sprites. Keep pixel art crisp (no blurry scaling: use `image-rendering: pixelated`).
- **Color palette:** beige, green, tan. _TBD: exact hex codes._
- **Fonts:** _TBD._ Option to consider: a pixel font for headings/buttons paired with a clean, readable font for body text.
- **Mood:** simple, cute, warm, delicious.
- **Inspiration:** PCPartPicker's incremental "build up your list" pattern (live feedback as you add pieces). Borrow the *pattern* (the kitchen fills up as you add ingredients), not its dark/tech look.

## Practical requirements
- **Touch devices:** drag-and-drop must also work on phones/tablets. Also support a tap fallback: tap an ingredient result to add it straight to the kitchen.
- **Sprites:** start with placeholder sprites for ~15–20 common ingredients. Ingredients without a sprite get a generic placeholder (e.g. a pixel-art bag or jar) so nothing breaks.
- **Meal API:** the API must work with *several* ingredients at once, since the kitchen holds many. Likely choice: TheMealDB. Its free tier only filters by one ingredient at a time (multi-ingredient filtering is a paid supporter feature). Free-tier approach: look up each kitchen ingredient separately, combine the results, and rank recipes by how many kitchen ingredients they match.
- **Ingredient names:** the search bar's ingredient list should come from the same API's ingredient list, so every ingredient the user can pick is one the API understands.

## Built to grow
How the code should be organized so roadmap features can be added without rewrites. (If CLAUDE.md already sets the tech stack, CLAUDE.md wins on stack choices.)

- **Stack (suggested):** React + TypeScript, built with Vite, deployed free on Vercel or Netlify. Widely used in industry, and each piece of the UI is its own reusable component.
- **One screen = one page component with its own URL** (e.g. `/` for the kitchen, `/results`). New screens like a recipe detail page or region browser become new pages, not edits to existing ones.
- **All API calls in one file** (e.g. `src/api/meals.ts`). The rest of the app never calls the API directly. Switching APIs or upgrading to a paid tier means changing only this file.
- **Kitchen ingredients stored in one place** (one shared state/store), not scattered across components. Future features like the shopping list or "save my kitchen" read from it.
- **Recipe matching/ranking is its own plain function**, separate from the UI, with a few simple tests. It's the core logic and the easiest part to test.
- **One sprite lookup** (ingredient name → sprite image, with placeholder fallback). Adding new art = adding an image file and one line.
- **Colors and fonts as CSS variables in one file**, so the palette can change in one place.
- **No backend in v1.** TheMealDB's free key isn't secret. If a later feature needs a secret key (paid API tier, grocery cart), add a small serverless function then. Never put secret keys in front-end code.
- **Git:** commit after every working step, so it's easy to undo a step that goes wrong.

## Open decisions
- Which meal API to use (TheMealDB free tier with the workaround above, its paid tier, or another API).
- What clicking a recipe card does in v1: link out to the recipe source/video (simplest), or a basic in-app detail page.
- Which side the kitchen goes on (left or right), and how it stacks on mobile.
- Greeting/headline text.
- Exact hex colors and fonts.

## v1 is done when
- The full loop works on desktop and phone, with no dead ends or blank screens.
- It's live at a public URL.
- The README has a short description, screenshots or a GIF, the tech stack, and the roadmap list above.

## How to use this with Claude Code
- Attach this file (and CLAUDE.md) as context for any prompt touching UI or UX.
- For visual features, ask Claude Code to describe its planned approach before building, and check it against this doc.
- Build in small steps: project setup + deploy an empty page → kitchen layout with greeting → search → sprite spawn → drag-and-drop → Cook button + API call → recipe results → cooking animation (last, once results actually load). Check each one in the browser and commit before moving on.
- When something doesn't match the vision, say specifically what's off (size, spacing, tone, motion) rather than "I don't like it". Update this file with the correction so the next prompt doesn't repeat the same drift.
