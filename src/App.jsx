import { useState } from 'react'
import './App.css'
import { BandeauCookies } from './composants/BandeauCookies'
import { Accueil } from './pages/Accueil'
import { Competences } from './pages/Competences'
import { Contact } from './pages/Contact'
import { Parcours } from './pages/Parcours'
import { Projets } from './pages/Projets'
import { pages } from './plan-du-site'
import { redemander } from './statistiques'

const contenus = {
  '/': Accueil,
  '/parcours': Parcours,
  '/competences': Competences,
  '/projets': Projets,
  '/contact': Contact,
}

function App({ chemin }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const Page = contenus[chemin] ?? Accueil

  return (
    <div className="app">
      {/* Navigation */}
      <header>
      <nav className="navbar" aria-label="Navigation principale">
        <div className="nav-container">
          <a href="/" className="nav-logo">
            Manon Fournier <span className="nav-logo-subtitle">Transformation &amp; pilotage de projets SI</span>
          </a>

          <button type="button" className="nav-toggle" aria-label="Menu" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
          </button>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            {pages.map((page) => (
              <li key={page.chemin}>
                <a href={page.chemin} className={page.chemin === chemin ? 'active' : undefined} aria-current={page.chemin === chemin ? 'page' : undefined}>{page.menu}</a>
              </li>
            ))}
            <li>
              <a href="https://www.linkedin.com/in/manon-fournier1/" target="_blank" rel="noopener noreferrer" className="nav-linkedin" aria-label="Profil LinkedIn de Manon Fournier">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </nav>
      </header>

      <main>
        <Page />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <p>© 2026 Manon Fournier • Fait avec 🖤 et beaucoup de café</p>
          <p><a href="/mentions-legales">Mentions légales</a> • <button type="button" className="lien-cookies" onClick={redemander}>Gérer les cookies</button></p>
        </div>
      </footer>

      <BandeauCookies />
    </div>
  )
}

export default App
