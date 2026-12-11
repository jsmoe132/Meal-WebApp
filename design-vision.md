# Design vision — recipe app

Reference this file (alongside CLAUDE.md) whenever asking Claude Code to build or adjust anything visual. Fill in the blank sections yourself — they're placeholders for decisions only you can make.

## Core concept
A recipe discovery app that feels inviting and food-forward, not like a generic dashboard or form. The user is guided, not dumped into a wall of options.

## User flow (established)
1. Animated cover page → centered CTA: "Build or Search Recipes"
2. Choose a mode: search by name, filter by region, or filter by ingredients
3. Recipe results → recipe detail → (later) shopping list of missing ingredients

## Feature intent
- **Cover page** — first impression, should feel polished and a little delightful, not static. Animation should feel intentional, not distracting.
- **Region mode** — starts as clickable continent cards (not a full map yet). Should feel lightweight and fast, not like filling out a form.
- **Search mode** — the core, most-used path. Should feel instant and forgiving (results as you type, not just on submit — if that's in scope).
- **Ingredient filter** — tabs by type (Meat, Dairy, Fruits, etc.) plus a search box. Should feel like sorting through a pantry, not a spreadsheet.
- **Ingredient tracking / shopping list** — utility-first. Clarity matters more than polish here — the user needs to trust the missing-ingredients list is accurate.

## Style notes (fill in)
- Color palette: Beige, Green, Tan.  
- Fonts: _TBD_
- Overall mood in 3 words: Soft, Warm, Simple, Delicious. 
- Inspiration references: PCPartPicker's incremental "build up your list" UI pattern (live feedback as you add components) — borrow the *pattern*, not the literal dark/tech aesthetic

## How to use this with Claude Code
- Attach this file (and CLAUDE.md) as context for any prompt touching UI or UX
- For visual features, ask Claude Code to describe its planned approach before building, and check it against this doc
- When something doesn't match the vision, say specifically what's off (size, spacing, tone, motion) rather than "I don't like it" — update this file with the correction so the next prompt doesn't repeat the same drift