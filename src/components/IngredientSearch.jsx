import { useEffect, useState } from 'react'
import { getAllIngredients } from '../api/meals.js'
import { useKitchen } from '../kitchen/KitchenContext.jsx'

export default function IngredientSearch() {
  const { ingredients: inKitchen, addIngredient } = useKitchen()
  const [allIngredients, setAllIngredients] = useState([])
  const [loadError, setLoadError] = useState(false)
  const [query, setQuery] = useState('')
  const [spawned, setSpawned] = useState([]) // picked, waiting to be dragged into the kitchen

  // Load the API's ingredient list once, when this panel first appears.
  useEffect(() => {
    getAllIngredients()
      .then(setAllIngredients)
      .catch(() => setLoadError(true))
  }, [])

  // Partial, case-insensitive match: "tom" finds "Tomatoes".
  const matches =
    query.trim() === ''
      ? []
      : allIngredients
          .filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()))
          .slice(0, 8)

  function pick(name) {
    if (!spawned.includes(name)) setSpawned([...spawned, name])
    setQuery('')
  }

  // Once something is in the kitchen, it leaves the "ready to drag" tray.
  const waiting = spawned.filter((name) => !inKitchen.includes(name))

  return (
    <section className="flex flex-col gap-4 rounded-2xl border-2 border-tan bg-cream p-5">
      <h2 className="text-lg font-bold">Find ingredients</h2>

      <div className="relative">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="🔍 Search, e.g. tomato"
          className="w-full rounded-lg border-2 border-tan bg-beige px-3 py-2 outline-none focus:border-green"
        />
        {matches.length > 0 && (
          <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border-2 border-tan bg-cream shadow-lg">
            {matches.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => pick(name)}
                  className="w-full px-3 py-2 text-left hover:bg-tan/40"
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
        )}
        {query.trim() !== '' && matches.length === 0 && allIngredients.length > 0 && (
          <p className="mt-2 text-sm opacity-70">No ingredient called “{query}”.</p>
        )}
        {loadError && (
          <p className="mt-2 text-sm text-red-700">Couldn’t load ingredients. Check your internet and refresh.</p>
        )}
      </div>

      <div>
        <p className="text-sm opacity-80">Drag into the kitchen (or tap to add):</p>
        {waiting.length === 0 ? (
          <p className="mt-2 text-sm opacity-60">Pick an ingredient above and it appears here.</p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-2">
            {waiting.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  draggable
                  onDragStart={(event) => event.dataTransfer.setData('text/plain', name)}
                  onClick={() => addIngredient(name)}
                  className="cursor-grab rounded-lg border-2 border-tan bg-beige px-3 py-2 text-sm shadow-sm active:cursor-grabbing"
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
