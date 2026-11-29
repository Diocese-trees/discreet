import '@fontsource/bebas-neue/400.css'
import '@fontsource/special-elite/400.css'
import '@fontsource/pinyon-script/400.css'
import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/400-italic.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/600-italic.css'
import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import App from './App'

// Hash routing for static hosting (file:// and GitHub Pages) so deep links survive a refresh.
const Router =
  window.location.protocol === 'file:' || import.meta.env.VITE_ROUTER === 'hash'
    ? HashRouter
    : BrowserRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>
)