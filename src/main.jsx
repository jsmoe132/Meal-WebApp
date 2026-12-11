import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import { KitchenProvider } from './state/KitchenContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter lets each screen have its own URL (/ and /results) */}
    <BrowserRouter>
      {/* KitchenProvider holds the kitchen ingredients so every page can read them */}
      <KitchenProvider>
        <App />
      </KitchenProvider>
    </BrowserRouter>
  </StrictMode>,
)
