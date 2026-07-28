# Recipe Finder

A recipe discovery web app with an animated cover page, search, and (eventually) region- and ingredient-based browsing. Built as a portfolio project while learning to code with Claude Code — targeting Analyst, Product Manager, and Software Engineer roles.

## Features (MVP)
- Animated cover page with a centered "Build or Search Recipes" CTA
- Search recipes by name (powered by the free [TheMealDB](https://www.themealdb.com/api.php) API)
- Recipe detail view with full ingredient list and instructions

## Planned features (roadmap)
- Filter recipes by ingredient
- Ingredient tracking — mark what you already have on hand
- Auto-generated shopping list showing only the ingredients you're missing
- Filter recipes by region, starting as clickable continent cards and later upgrading to a world map

## Scope decisions
- Built the search loop first as a true MVP before layering in ingredient tracking or region filtering
- Dropped a real Amazon Fresh cart integration in favor of a shopping list / deep-link approach, since Amazon doesn't publicly expose a consumer cart API
- Starting the region filter as simple cards rather than an SVG map, since the map is the highest-effort, least-reusable piece of the app

## Tech stack
- React + Vite
- Tailwind CSS
- TheMealDB API for recipe data

## Getting started
```bash
git clone <repo-url>
cd recipe-app
npm install
npm run dev
```

## Learning goals
Built as a hands-on learning project with Claude Code, with a focus on understanding each piece of generated code — not just shipping features.
>>>>>>> cb8bd1843219185b61f146f12c38efd74b1bd232
