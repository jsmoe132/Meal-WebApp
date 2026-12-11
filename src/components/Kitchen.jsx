import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useKitchen } from '../kitchen/KitchenContext.jsx'

// A plain placeholder box. Each one gets swapped for pixel art later.
function Fixture({ label, className = '' }) {
  return (
    <div
      className={`flex items-center justify-center rounded-lg border-2 border-dashed border-tan bg-beige text-xs uppercase tracking-wide opacity-80 ${className}`}
    >
      {label}
    </div>
  )
}

export default function Kitchen() {
  const { ingredients, addIngredient, removeIngredient } = useKitchen()
  const [isDragOver, setIsDragOver] = useState(false)
  const navigate = useNavigate()

  function handleDrop(event) {
    event.preventDefault()
    setIsDragOver(false)
    const name = event.dataTransfer.getData('text/plain')
    if (name) addIngredient(name)
  }

  return (
    <section
      onDragOver={(event) => {
        event.preventDefault() // this line is what allows dropping here
        setIsDragOver(true)
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      className={`flex flex-col gap-4 rounded-2xl border-2 bg-cream p-5 transition-colors ${
        isDragOver ? 'border-green bg-green/10' : 'border-tan'
      }`}
    >
      <h2 className="text-lg font-bold">Your kitchen</h2>

      {/* Kitchen scene: placeholders for now */}
      <div className="grid grid-cols-4 gap-3">
        <Fixture label="Window" className="col-span-2 h-20" />
        <Fixture label="Fridge" className="col-span-1 row-span-2 col-start-4" />
        <Fixture label="Sink" className="h-20" />
        <Fixture label="Stove · pot (idle)" className="col-span-3 h-20" />
      </div>

      {/* Ingredients that have been dropped in */}
      <div className="min-h-24 rounded-lg border-2 border-tan/60 p-3">
        {ingredients.length === 0 ? (
          <p className="text-sm opacity-70">Drop ingredients here.</p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {ingredients.map((name) => (
              <li
                key={name}
                className="flex items-center gap-2 rounded-full bg-tan/40 py-1 pl-3 pr-1 text-sm"
              >
                {name}
                <button
                  type="button"
                  onClick={() => removeIngredient(name)}
                  aria-label={`Remove ${name}`}
                  className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-tan"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        type="button"
        disabled={ingredients.length === 0}
        onClick={() => navigate('/results')}
        className="self-center rounded-full bg-green px-8 py-3 font-semibold text-cream transition hover:bg-green-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Cook ({ingredients.length})
      </button>
    </section>
  )
}
