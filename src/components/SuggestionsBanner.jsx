import { useKitchen } from '../kitchen/KitchenContext.jsx'

// Top banner from the sketch: a greeting plus quick ideas to get started.
const STARTER_IDEAS = ['Chicken', 'Garlic', 'Onion', 'Rice', 'Eggs', 'Tomatoes']

export default function SuggestionsBanner() {
  const { addIngredient } = useKitchen()

  return (
    <section className="rounded-2xl border-2 border-tan bg-cream p-5">
      <h1 className="text-2xl font-bold">Stock your kitchen, then hit Cook</h1>
      <p className="mt-1 text-sm opacity-80">
        Search for ingredients on the right and drag them into the kitchen. Not sure where to start?
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {STARTER_IDEAS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => addIngredient(name)}
            className="rounded-full border-2 border-tan bg-beige px-3 py-1 text-sm hover:border-green"
          >
            + {name}
          </button>
        ))}
      </div>
    </section>
  )
}
