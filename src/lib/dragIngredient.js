// The one place that decides how an ingredient travels during drag-and-drop.
// The dragged item calls setDraggedIngredient; the drop zone calls getDraggedIngredient.
const DRAG_TYPE = 'text/plain'

export function setDraggedIngredient(event, name) {
  event.dataTransfer.setData(DRAG_TYPE, name)
}

export function getDraggedIngredient(event) {
  return event.dataTransfer.getData(DRAG_TYPE)
}
