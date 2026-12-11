// The ingredients currently in the kitchen, each with a remove (×) button.
export default function KitchenIngredients({ ingredients, onRemove }) {
  if (ingredients.length === 0) {
    return <p className="text-sm opacity-70">Drop ingredients here.</p>
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {ingredients.map((name) => (
        <li key={name} className="flex items-center gap-2 rounded-full bg-tan/40 py-1 pl-3 pr-1 text-sm">
          {name}
          <button
            type="button"
            onClick={() => onRemove(name)}
            aria-label={`Remove ${name}`}
            className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-tan"
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  )
}
