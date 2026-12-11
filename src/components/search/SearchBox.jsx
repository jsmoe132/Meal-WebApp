import { useState } from 'react'
import { searchIngredients } from '../../lib/searchIngredients.js'

// Text box with a dropdown of matching ingredient names. Calls onPick(name) when one is chosen.
export default function SearchBox({ allNames, onPick }) {
  const [query, setQuery] = useState('')
  const matches = searchIngredients(allNames, query)
  const showNoMatch = query.trim() !== '' && matches.length === 0 && allNames.length > 0

  function pick(name) {
    onPick(name)
    setQuery('')
  }

  return (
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
              <button type="button" onClick={() => pick(name)} className="w-full px-3 py-2 text-left hover:bg-tan/40">
                {name}
              </button>
            </li>
          ))}
        </ul>
      )}
      {showNoMatch && <p className="mt-2 text-sm opacity-70">No ingredient called “{query}”.</p>}
    </div>
  )
}
