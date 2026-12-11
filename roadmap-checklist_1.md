# Roadmap checklist — recipe app project

## Phase 0 — setup
- [x] Initialize repo, first commit
- [x] Scaffold project (Vite + React + Tailwind)
- [ ] Build cover page with animation + centered CTA button

## Phase 1 — MVP (stop here if time-boxed, this alone is demo-able)
- [ ] Search input UI
- [ ] Wire search to TheMealDB `search.php?s=` endpoint
- [ ] Results list view
- [ ] Recipe detail page (ingredients + instructions)
- [ ] Polish: loading states, empty states, basic responsiveness

## Phase 2 — add-ons (only if time/motivation remain, build in this order)
- [ ] **Ingredient filter** — UI for browsing/searching ingredients, wired to `filter.php?i=`
- [ ] **Ingredient tracking** — let users mark ingredients they own, persist with local storage
- [ ] **Shopping list** — diff "ingredients I own" against a recipe's ingredient list, show what's missing (+ optional deep-links to Amazon search results per item)

## Phase 3 — region map (build last, hardest and least reusable piece)
- [ ] Start with clickable continent **cards** (not a real map) wired to `filter.php?a=`
- [ ] Only if time allows: upgrade cards to an actual clickable SVG world map
- [ ] Loading animation on region select
- [ ] Results view (reuses Phase 1 results/detail components)

## Cut list (things intentionally left out of v1)
- [ ] Real Amazon Fresh cart integration — no public API exists; shopping list / deep-links stand in for this
- [ ] Anything beyond a single-ingredient filter (multi-ingredient filtering isn't in the free API tier)
