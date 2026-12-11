import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useKitchen } from '../../state/KitchenContext.jsx'
import { getDraggedIngredient } from '../../lib/dragIngredient.js'
import KitchenScene from './KitchenScene.jsx'
import KitchenIngredients from './KitchenIngredients.jsx'
import CookButton from './CookButton.jsx'

// The kitchen panel: it is the drop zone, and it puts the scene, ingredients and Cook button together.
export default function Kitchen() {
  const { ingredients, addIngredient, removeIngredient } = useKitchen()
  const [isDragOver, setIsDragOver] = useState(false)
  const navigate = useNavigate()

  function handleDragOver(event) {
    event.preventDefault() // this line is what allows dropping here
    setIsDragOver(true)
  }

  function handleDrop(event) {
    event.preventDefault()
    setIsDragOver(false)
    const name = getDraggedIngredient(event)
    if (name) addIngredient(name)
  }

  return (
    <section
      onDragOver={handleDragOver}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      className={`flex flex-col gap-4 rounded-2xl border-2 bg-cream p-5 transition-colors ${
        isDragOver ? 'border-green bg-green/10' : 'border-tan'
      }`}
    >
      <h2 className="text-lg font-bold">Your kitchen</h2>
      <KitchenScene />
      <div className="min-h-24 rounded-lg border-2 border-tan/60 p-3">
        <KitchenIngredients ingredients={ingredients} onRemove={removeIngredient} />
      </div>
      <CookButton count={ingredients.length} onCook={() => navigate('/results')} />
    </section>
  )
}
