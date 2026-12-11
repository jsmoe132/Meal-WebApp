// Finds ingredient names that contain what the user typed.
// Partial and case-insensitive: "tom" finds "Tomatoes". Returns at most `limit` names.
export function searchIngredients(allNames, query, limit = 8) {
  const text = query.trim().toLowerCase()
  if (text === '') return []
  return allNames.filter((name) => name.toLowerCase().includes(text)).slice(0, limit)
}
