import { useEffect, useState } from 'react'
import { getRecipesByIngredient } from '../api/meals.js'
import { rankRecipes } from '../lib/rankRecipes.js'

// Given the kitchen ingredients, fetches and ranks matching recipes.
// Returns { recipes, status } where status is 'loading' | 'done' | 'error'.
export function useRecipeResults(ingredients) {
  const [recipes, setRecipes] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    if (ingredients.length === 0) return
    let cancelled = false // ignore answers that arrive after the user left the page

    // Free tier: one request per ingredient, then combine and rank.
    Promise.all(ingredients.map((name) => getRecipesByIngredient(name)))
      .then((lists) => {
        if (cancelled) return
        const byIngredient = Object.fromEntries(ingredients.map((name, i) => [name, lists[i]]))
        setRecipes(rankRecipes(byIngredient))
        setStatus('done')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [ingredients])

  return { recipes, status }
}
