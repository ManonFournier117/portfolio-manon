import { Section } from '../composants/Section'
import { VideoHexavax } from '../composants/VideoHexavax'
import logoPresidence from '../assets/logos/presidence.webp'
import logoEllesBougent from '../assets/logos/elles-bougent.webp'

export function Projets() {
  return (
    <>
      {/* Projet HEXAVAX */}
      <Section id="projet" className="projet">
        <div className="section-container">
          <span className="section-label">PROJET PHARE</span>
          <h1 className="section-title">HEXAVAX</h1>

          <div className="projet-card">
            <div className="projet-video">
              <VideoHexavax />
            </div>

            <div className="projet-body">
              <div className="projet-header">
                <img src={logoPresidence} alt="Logo Présidence de la République" width="240" height="240" loading="lazy" className="projet-logo" />
                <div>
                  <h2>2e de France sur 850 au concours</h2>
                  <p className="projet-tagline">Plateforme de prédiction des besoins vaccinaux, dossier réalisé pour la Présidence de la République</p>
                </div>
              </div>

              <div className="projet-stats">
                <span>⚡ <strong>4 à 6 semaines</strong> de réactivité gagnées</span>
              </div>

              <ul className="projet-features">
                <li><strong>Vision synthétique</strong> de 5 campagnes vaccinales (tendances, urgences, couverture)</li>
                <li><strong>Prédictions XGBoost</strong> optimisées pour les données saisonnières</li>
                <li><strong>Carte interactive</strong> multi-échelles avec calques d'analyse, slider temporel et export CSV</li>
              </ul>

              <div className="projet-tags">
                <span>Anticipation</span>
                <span>Priorisation</span>
                <span>Aide</span>
                <span>Identification</span>
                <span>Duplication</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Bénévolat */}
      <Section id="benevolat" className="benevolat">
        <div className="section-container">
          <span className="section-label">ENGAGEMENT</span>
          <h2 className="section-title">Bénévolat</h2>

          <div className="benevolat-card">
            <img src={logoEllesBougent} alt="Logo Elles bougent" width="350" height="200" loading="lazy" className="benevolat-logo" />
            <div className="benevolat-body">
              <h3>Marraine, association Elles bougent</h3>
              <p className="benevolat-mission">
                Depuis 2026. Témoignages auprès de collégiennes pour promouvoir les métiers techniques et scientifiques
              </p>
              <div className="projet-tags">
                <span>Mixité</span>
                <span>Tech & ingénierie</span>
                <span>Égalité des chances</span>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
