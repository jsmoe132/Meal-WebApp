import { Routes, Route } from 'react-router'
import KitchenPage from './pages/KitchenPage.jsx'
import ResultsPage from './pages/ResultsPage.jsx'

// One screen = one page with its own URL. New screens get a new <Route> here.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<KitchenPage />} />
      <Route path="/results" element={<ResultsPage />} />
    </Routes>
  )
}
