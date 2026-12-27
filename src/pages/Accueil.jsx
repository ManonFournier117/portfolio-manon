import { useEffect } from 'react'
import logoEllesBougent from '../assets/logos-site/elles-bougent.webp'
import logoEpitech from '../assets/logos-site/epitech.webp'
import photoManon from '../assets/photo-manon.webp'
import { BoutonsContact } from '../composants/BoutonsContact'
import { CarrouselRecommandations } from '../composants/CarrouselRecommandations'
import { CarteHexagonale } from '../composants/CarteHexagonale'
import { Histoire } from '../composants/Histoire'
import { Tasse } from '../composants/Tasse'
import { certifications, competences, formations } from '../contenu'

export function Accueil() {
  // Arrivée par un lien direct (manonfournier.com/#contact, etc.) :
  // on se replace une fois les polices chargées et la frise mesurée.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.fonts.ready.then(() => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView()))
  }, [])

  return (
    <>
      <Histoire />
      <section id="now" className="band">
        <div>
          <img src={photoManon} width="800" height="800" alt="Portrait de Manon Fournier" />
          <div>
            <h2>Aujourd'hui, référente applicatif chez Cofidis Group</h2>
            <p>
              Je relie la vision stratégique, les contraintes techniques et la réalité du terrain pour que les outils livrés
              soient réellement adoptés.
            </p>
          </div>
        </div>
      </section>

      {/* Diplômes et certifications */}

      <section id="diplomes" className="band">
        <div className="in">
          <h2>Deux masters, et l'envie d'apprendre</h2>
          <div className="ms">
            <div>
              <img src={logoEpitech} alt="Epitech" />
              <h3>Master of Science, Strategic Project Management &amp; Entrepreneurship</h3>
              <span className="tag">En cours, 2025 à 2027</span>
            </div>
            <div>
              <b>RNCP niveau 7, Epitech Lille</b>
              <p>
                Pilotage stratégique de projets, conduite du changement, product management et delivery, data science, business
                intelligence, IA et automatisation, UX/UI, finance, droit des affaires et négociation.
              </p>
            </div>
          </div>
          <div className="dip">
            {formations.map((f) => (
              <div key={f.titre}>
                <img src={f.logo} alt={f.ecole} />
                <h3>{f.titre}</h3>
                <p>{f.detail}</p>
                <p>{f.dates}</p>
              </div>
            ))}
          </div>
          <div id="cert">
            <h3>Certifications</h3>
            <ul>
              {certifications.map((c) => (
                <li key={c.titre}>
                  <b>{c.titre}</b>
                  {c.organisme}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Compétences */}

      <section id="competences" className="band">
        <div className="in">
          <h2>Ce que je mets sur la table</h2>
          <div className="sk">
            {competences.map((c) => (
              <div className={c.couleur} key={c.titre}>
                <h3>{c.titre}</h3>
                {c.groupes.map((g) => (
                  <div key={g.titre}>
                    <h4>{g.titre}</h4>
                    <div className="pile">
                      {g.liste.map((x) => (
                        <span key={x}>{x}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projet Hexavax */}

      <section id="projet" className="band">
        <div className="in">
          <div>
            <h2>Hexavax, prévoir les besoins en vaccins</h2>
            <span className="big">2e sur 850</span>
            <b>2e de France au concours</b>
            <p>
              Une plateforme de prédiction des besoins vaccinaux, avec un dossier réalisé pour la Présidence de la République.
              Elle fait gagner 4 à 6 semaines de réactivité grâce à une carte interactive et à cinq campagnes analysées.
            </p>
            <p>
              <a className="btn" href="https://www.youtube.com/watch?v=Sn1Yg1jge-U" target="_blank" rel="noopener noreferrer">
                Voir la démo vidéo
              </a>
            </p>
          </div>
          <figure>
            <CarteHexagonale />
            <figcaption>Illustration interactive, pas de vraies données. Passez dessus.</figcaption>
          </figure>
        </div>
      </section>

      {/* Bénévolat */}

      <section id="benevolat" className="band">
        <div className="in">
          <img src={logoEllesBougent} alt="Elles bougent" />
          <div>
            <h2>Côté bénévolat</h2>
            <p>
              <b>Marraine de l'association Elles bougent, depuis 2026</b>
            </p>
            <p>Je témoigne auprès de collégiennes pour promouvoir les métiers techniques et scientifiques.</p>
          </div>
        </div>
      </section>

      {/* Recommandations */}

      <section id="avis" className="band">
        <div className="in">
          <p className="sur">Recommandations</p>
          <h2>Nous avons collaboré ensemble</h2>
          <CarrouselRecommandations />
        </div>
      </section>

      {/* Contact */}

      <section id="contact" className="band">
        <div className="in">
          <div>
            <h2>On en parle autour d'un café&nbsp;?</h2>
            <p>Un projet, une opportunité ou juste envie d'échanger.</p>
          </div>
          <div id="mug2" aria-hidden="true">
            <Tasse fumee />
          </div>
          <BoutonsContact />
        </div>
      </section>
    </>
  )
}
