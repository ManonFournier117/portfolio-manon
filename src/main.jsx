import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Anciens liens du site en une seule page (manonfournier.com/#formation, etc.)
const anciennesSections = {
  '#experiences': '/parcours',
  '#formation': '/parcours#formation',
  '#competences': '/competences',
  '#projet': '/projets',
  '#benevolat': '/projets#benevolat',
  '#contact': '/contact',
}

const chemin = window.location.pathname.replace(/\/$/, '') || '/'
const nouvelleAdresse = chemin === '/' && anciennesSections[window.location.hash]

if (nouvelleAdresse) {
  window.location.replace(nouvelleAdresse)
} else {
  const root = document.getElementById('root')
  const app = (
    <StrictMode>
      <App chemin={chemin} />
    </StrictMode>
  )

  // En production, le HTML est déjà pré-rendu (scripts/prerender.js).
  // En développement, #root est vide.
  if (root.firstElementChild) {
    hydrateRoot(root, app)
  } else {
    createRoot(root).render(app)
  }
}
