import { recipeUrl } from '../../api/meals.js'

// One recipe: photo, name, and which of your kitchen ingredients it uses.
export default function RecipeCard({ recipe, kitchenCount }) {
  return (
    <a
      href={recipeUrl(recipe.id)}
      target="_blank"
      rel="noreferrer"
      className="block overflow-hidden rounded-2xl border-2 border-tan bg-cream transition hover:-translate-y-1 hover:border-green"
    >
      <img src={recipe.image} alt="" className="aspect-video w-full object-cover" />
      <div className="p-4">
        <h3 className="font-semibold">{recipe.name}</h3>
        <p className="mt-1 text-sm opacity-80">
          Uses {recipe.matched.length} of your {kitchenCount}: {recipe.matched.join(', ')}
        </p>
      </div>
    </a>
  )
}
