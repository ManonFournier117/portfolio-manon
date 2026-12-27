import { BandeauCookies } from './composants/BandeauCookies'
import { Accueil } from './pages/Accueil'
import { redemander } from './statistiques'

function App() {
  return (
    <>
      <header>
        <b>Manon Fournier</b>
        <nav aria-label="Navigation principale">
          <a href="#parcours">Parcours</a>
          <a href="#diplomes">Diplômes</a>
          <a href="#competences">Compétences</a>
          <a href="#projet">Projet</a>
        </nav>
        <a className="btn o" href="/CV-Manon-Fournier.pdf" target="_blank" rel="noopener noreferrer">Mon CV</a>
        <a className="btn" href="#contact">Contact</a>
      </header>

      <main>
        <Accueil />
      </main>

      <footer>
        <span>© 2026 Manon Fournier</span>
        <span>Rangé avec soin et beaucoup de café</span>
        <span>Wambrechies (59), permis B, véhiculée</span>
        <a href="/mentions-legales">Mentions légales</a>
        <button type="button" onClick={redemander}>Gérer les cookies</button>
      </footer>

      <BandeauCookies />
    </>
  )
}

export default App
