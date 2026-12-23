// Latin subsets only, the site is set entirely in Basic Latin and the
// latin-ext files roughly double font transfer on slow connections.
import '@fontsource/bebas-neue/latin-400.css'
import '@fontsource/special-elite/latin-400.css'
import '@fontsource/pinyon-script/latin-400.css'
import '@fontsource/ibm-plex-serif/latin-400.css'
import '@fontsource/ibm-plex-serif/latin-400-italic.css'
import '@fontsource/ibm-plex-serif/latin-600.css'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-500.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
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