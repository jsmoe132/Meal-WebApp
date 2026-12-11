import RecipeCard from './RecipeCard.jsx'

// A grid of recipe cards, in the order given (best matches first).
export default function RecipeList({ recipes, kitchenCount }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <RecipeCard recipe={recipe} kitchenCount={kitchenCount} />
        </li>
      ))}
    </ul>
  )
}
