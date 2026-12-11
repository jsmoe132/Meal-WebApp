// Core logic, kept separate from the screens so it's easy to test.
//
// Input: one list of recipes per kitchen ingredient, e.g.
//   { Chicken: [{id:'1', name:'Curry'}, ...], Garlic: [{id:'1', ...}, {id:'2', ...}] }
// Output: every recipe once, with which kitchen ingredients it uses, best matches first:
//   [{ id:'1', name:'Curry', matched:['Chicken','Garlic'] }, { id:'2', ..., matched:['Garlic'] }]
//
// (If this were SQL, it's like: GROUP BY recipe, COUNT(ingredient), ORDER BY count DESC.)
export function rankRecipes(recipesByIngredient) {
  const byId = new Map()

  for (const [ingredient, recipes] of Object.entries(recipesByIngredient)) {
    for (const recipe of recipes) {
      if (!byId.has(recipe.id)) byId.set(recipe.id, { ...recipe, matched: [] })
      byId.get(recipe.id).matched.push(ingredient)
    }
  }

  return [...byId.values()].sort(
    (a, b) => b.matched.length - a.matched.length || a.name.localeCompare(b.name),
  )
}
