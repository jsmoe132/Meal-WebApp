import { useState } from 'react'
import { useKitchen } from '../../state/KitchenContext.jsx'
import { useIngredientList } from '../../hooks/useIngredientList.js'
import Panel from '../ui/Panel.jsx'
import SearchBox from './SearchBox.jsx'
import IngredientTray from './IngredientTray.jsx'

// The right-hand panel: puts the search box and the "ready to drag" tray together.
export default function IngredientSearch() {
  const { ingredients: inKitchen, addIngredient } = useKitchen()
  const { names, status } = useIngredientList()
  const [picked, setPicked] = useState([])

  function handlePick(name) {
    setPicked((current) => (current.includes(name) ? current : [...current, name]))
  }

  // Once something is in the kitchen, it leaves the tray.
  const waiting = picked.filter((name) => !inKitchen.includes(name))

  return (
    <Panel className="flex flex-col gap-4">
      <h2 className="text-lg font-bold">Find ingredients</h2>
      <SearchBox allNames={names} onPick={handlePick} />
      {status === 'error' && (
        <p className="text-sm text-red-700">Couldn’t load ingredients. Check your internet and refresh.</p>
      )}
      <IngredientTray names={waiting} onAdd={addIngredient} />
    </Panel>
  )
}
