/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'

// The ONE place that remembers which ingredients are in the kitchen.
// Any component can read or change it with useKitchen().
// Future features (shopping list, "save my kitchen") read from here too.
const KitchenContext = createContext(null)

export function KitchenProvider({ children }) {
  const [ingredients, setIngredients] = useState([]) // e.g. ["Chicken", "Garlic"]

  function addIngredient(name) {
    setIngredients((current) => (current.includes(name) ? current : [...current, name]))
  }

  function removeIngredient(name) {
    setIngredients((current) => current.filter((item) => item !== name))
  }

  const value = { ingredients, addIngredient, removeIngredient }
  return <KitchenContext.Provider value={value}>{children}</KitchenContext.Provider>
}

export function useKitchen() {
  const context = useContext(KitchenContext)
  if (!context) throw new Error('useKitchen must be used inside <KitchenProvider>')
  return context
}
