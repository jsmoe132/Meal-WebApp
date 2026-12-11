import { Link } from 'react-router'
import { useKitchen } from '../state/KitchenContext.jsx'
import { useRecipeResults } from '../hooks/useRecipeResults.js'
import RecipeList from '../components/results/RecipeList.jsx'
import StatusMessage from '../components/ui/StatusMessage.jsx'

// URL "/results": recipes for what's in the kitchen, best matches first.
export default function ResultsPage() {
  const { ingredients } = useKitchen()
  const { recipes, status } = useRecipeResults(ingredients)

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 p-4 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Recipes for your kitchen</h1>
        <Link to="/" className="rounded-full border-2 border-tan bg-cream px-5 py-2 hover:border-green">
          ← Back to kitchen
        </Link>
      </div>
      <ResultsContent ingredients={ingredients} recipes={recipes} status={status} />
    </main>
  )
}

// Picks which state to show: empty kitchen, cooking, error, no matches, or the list.
function ResultsContent({ ingredients, recipes, status }) {
  if (ingredients.length === 0) return <StatusMessage emoji="🧺">Your kitchen is empty. Add some ingredients first.</StatusMessage>
  if (status === 'loading') return <StatusMessage emoji="🍲">Cooking… (the cooking animation goes here later)</StatusMessage>
  if (status === 'error') return <StatusMessage emoji="😢">Something went wrong getting recipes. Check your internet and try again.</StatusMessage>
  if (recipes.length === 0) return <StatusMessage emoji="😢">No recipes use these ingredients. Try swapping one out.</StatusMessage>
  return <RecipeList recipes={recipes} kitchenCount={ingredients.length} />
}
