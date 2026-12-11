// ALL calls to the recipe API live in this file.
// The rest of the app never talks to TheMealDB directly,
// so switching APIs later means changing only this file.

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1' // "1" is TheMealDB's free public test key

// Every ingredient TheMealDB knows about, as a list of names.
export async function getAllIngredients() {
  const response = await fetch(`${BASE_URL}/list.php?i=list`)
  if (!response.ok) throw new Error('Could not load ingredients')
  const data = await response.json()
  return (data.meals || []).map((item) => item.strIngredient)
}

// Recipes that use ONE ingredient. (The free tier can only filter by one at a time.)
// Returns [{ id, name, image }]
export async function getRecipesByIngredient(ingredient) {
  const name = ingredient.trim().toLowerCase().replaceAll(' ', '_')
  const response = await fetch(`${BASE_URL}/filter.php?i=${encodeURIComponent(name)}`)
  if (!response.ok) throw new Error('Could not load recipes')
  const data = await response.json()
  if (!Array.isArray(data.meals)) return [] // the API sends null when nothing matches
  return data.meals.map((meal) => ({ id: meal.idMeal, name: meal.strMeal, image: meal.strMealThumb }))
}

// Link to a recipe's full page on TheMealDB website (v1 links out instead of a detail page).
export function recipeUrl(id) {
  return `https://www.themealdb.com/meal/${id}`
}
