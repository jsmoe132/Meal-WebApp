import { useEffect, useState } from 'react'
import { getAllIngredients } from '../api/meals.js'

// Loads every ingredient name from the API once.
// Returns { names, status } where status is 'loading' | 'done' | 'error'.
export function useIngredientList() {
  const [names, setNames] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false
    getAllIngredients()
      .then((list) => {
        if (cancelled) return
        setNames(list)
        setStatus('done')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  return { names, status }
}
