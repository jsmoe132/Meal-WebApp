import { setDraggedIngredient } from '../../lib/dragIngredient.js'

// Picked ingredients waiting to go into the kitchen. Drag one in, or tap it (phones).
export default function IngredientTray({ names, onAdd }) {
  return (
    <div>
      <p className="text-sm opacity-80">Drag into the kitchen (or tap to add):</p>
      {names.length === 0 ? (
        <p className="mt-2 text-sm opacity-60">Pick an ingredient above and it appears here.</p>
      ) : (
        <ul className="mt-2 flex flex-wrap gap-2">
          {names.map((name) => (
            <li key={name}>
              <button
                type="button"
                draggable
                onDragStart={(event) => setDraggedIngredient(event, name)}
                onClick={() => onAdd(name)}
                className="cursor-grab rounded-lg border-2 border-tan bg-beige px-3 py-2 text-sm shadow-sm active:cursor-grabbing"
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
