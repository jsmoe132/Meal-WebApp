/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'

// The ONE place that remembers which ingredients are in the kitchen.
// Any component can read or change it with useKitchen().
const KitchenContext = createContext(null)

export function KitchenProvider({ children }) {
  const [ingredients, setIngredients] = useState([]) // e.g. ["Chicken", "Garlic"]

  function addIngredient(name) {
    setIngredients((current) => (current.includes(name) ? current : [...current, name]))
  }

  function removeIngredient(name) {
    setIngredients((current) => current.filter((item) => item !== name))
  }

  return (
    <KitchenContext.Provider value={{ ingredients, addIngredient, removeIngredient }}>
      {children}
    </KitchenContext.Provider>
  )
}

export function useKitchen() {
  return useContext(KitchenContext)
}
