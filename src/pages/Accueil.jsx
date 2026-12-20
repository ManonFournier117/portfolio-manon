import { CarrouselRecommandations } from '../composants/CarrouselRecommandations'
import { Section } from '../composants/Section'
import photoManon from '../assets/photo-manon.webp'
import logoEpitech from '../assets/logos/epitech.webp'

export function Accueil() {
  return (
    <>
      {/* À propos - Section principale */}
      <Section id="about" className="about-hero">
        <div className="section-container">
          <div className="about-hero-grid">
            {/* Colonne gauche - Photo */}
            <div className="about-hero-image">
              <div className="about-image-wrapper">
                <img src={photoManon} alt="Portrait de Manon Fournier" width="800" height="800" fetchPriority="high" />
                <div className="about-image-decoration"></div>
              </div>
            </div>

            {/* Colonne droite - Contenu */}
            <div className="about-hero-content">
              <span className="hero-badge">💼 Référente applicatif chez Cofidis Group</span>
              <span className="section-label">À PROPOS</span>
              <h1 className="hero-title">
                Transformation &amp; pilotage de projets SI <span className="hero-sep">|</span> <span className="highlight">Communication stratégique et conduite du changement</span>
              </h1>
              
              <div className="about-text">
                <p className="about-intro">
                  Dix ans d'expérience au cœur des transformations d'entreprise : d'abord en communication et conduite du changement chez ADEO et Leroy Merlin, aujourd'hui en pilotage de systèmes d'information chez Cofidis Group. Je relie la vision stratégique, les contraintes techniques et la réalité du terrain pour que les outils livrés soient réellement adoptés.
                </p>
              </div>

              {/* Bloc Epitech */}
              <div className="hero-current">
                <img src={logoEpitech} alt="Logo Epitech" width="240" height="58" className="hero-school-logo" />
                <div className="hero-current-text">
                  <span className="hero-current-label">MBA en cours</span>
                  <span className="hero-current-title">Strategic Project Management & Entrepreneurship</span>
                  <span className="hero-current-school">Epitech Lille • 09/2025 - En cours</span>
                </div>
              </div>

              {/* Boutons CTA */}
              <div className="hero-cta">
                <a href="/contact" className="btn btn-primary">Me contacter</a>
                <a href="/parcours" className="btn btn-secondary">Voir mon parcours</a>
                <a href="/CV-Manon-Fournier.pdf" download className="btn btn-secondary">Télécharger mon CV</a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Recommandations */}
      <Section id="recommandations" className="recommandations">
        <div className="section-container">
          <span className="section-label">RECOMMANDATIONS</span>
          <h2 className="section-title">Nous avons collaboré ensemble</h2>
          <CarrouselRecommandations />
        </div>
      </Section>
    </>
  )
}
