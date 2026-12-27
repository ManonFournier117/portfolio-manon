import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './style.css'
import App from './App.jsx'

// Anciens liens du site (manonfournier.com/#formation, etc.)
const anciennesSections = {
  '#experiences': '#parcours',
  '#formation': '#diplomes',
}
const nouvelleSection = anciennesSections[window.location.hash]
if (nouvelleSection) window.history.replaceState(null, '', nouvelleSection)

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// En production, le HTML est déjà pré-rendu (scripts/prerender.js).
// En développement, #root est vide.
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
