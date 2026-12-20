import { Section } from '../composants/Section'
import logoVaat from '../assets/logos/vaat.webp'
import logoArtapisserie from '../assets/logos/artapisserie.webp'
import logoLeroyMerlin from '../assets/logos/leroy-merlin.webp'
import logoAdeo from '../assets/logos/adeo.webp'
import logoEasypanel from '../assets/logos/easypanel.webp'
import logoIveco from '../assets/logos/iveco.webp'
import logoCofidis from '../assets/logos/cofidis.webp'
import logoEpitech from '../assets/logos/epitech.webp'
import logoLaCapsule from '../assets/logos/la-capsule.webp'
import logoEfficom from '../assets/logos/efficom.webp'

export function Parcours() {
  return (
    <>
      {/* Expériences */}
      <Section id="experiences" className="experiences">
        <div className="section-container">
          <span className="section-label">PARCOURS</span>
          <h1 className="section-title">Parcours professionnel</h1>
          
          <div className="timeline">
            {/* Cofidis Group - Référente applicatif */}
            <div className="timeline-item current">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <img src={logoCofidis} alt="Logo Cofidis Group" width="200" height="200" loading="lazy" className="timeline-logo" />
                  <div className="timeline-info">
                    <h2>Référente applicatif</h2>
                    <p className="timeline-company">Cofidis Group, Villeneuve-d'Ascq</p>
                    <p className="timeline-date">09/2026 – actuel</p>
                    <span className="timeline-badge">4 mois</span>
                  </div>
                </div>
                <ul className="timeline-details">
                  <li><strong>Gestion de portefeuille applicatif :</strong> pilotage des évolutions d'applicatifs majeurs et multi-entités, à l'interface entre MOA et MOE</li>
                  <li><strong>Analyse et cadrage des besoins :</strong> recueil et qualification des demandes de la MOA, rédaction des expressions de besoins, cadrage avec les équipes techniques jusqu'au lancement des évolutions</li>
                  <li><strong>Gouvernance et priorisation :</strong> planification des releases, priorisation avec la MOA (réglementaire, projets stratégiques), arbitrage des urgences</li>
                  <li><strong>Pilotage et qualité :</strong> validation des spécifications fonctionnelles, suivi des recettes, des tests de non-régression et des mises en production, alerte en cas de dérive</li>
                  <li><strong>Communication :</strong> opérationnelle avec les interlocuteurs directs, stratégique auprès des décideurs (roadmap, macro-planning, valorisation)</li>
                </ul>
              </div>
            </div>

            {/* VAAT - Cheffe de projet informatique */}
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <img src={logoVaat} alt="Logo Maison VAAT & Boulet" width="240" height="88" loading="lazy" className="timeline-logo" />
                  <div className="timeline-info">
                    <h2>Cheffe de projet informatique</h2>
                    <p className="timeline-company">Maison VAAT &amp; Boulet, Bondues</p>
                    <p className="timeline-date">01/2026 – 09/2026</p>
                    <span className="timeline-badge">9 mois</span>
                  </div>
                </div>
                <ul className="timeline-details">
                  <li><strong>ERP et transformation digitale :</strong> pilotage du déploiement de l'ERP Odoo pour les deux entités, analyse des besoins métiers, spécifications, suivi du paramétrage</li>
                  <li><strong>E-commerce :</strong> gestion du projet de création du site</li>
                  <li><strong>Change management et communication interne :</strong> création de formations et animation de la communication pour favoriser l'adoption des outils IT</li>
                  <li><strong>Stratégie IA :</strong> plan de déploiement de l'IA présenté à la direction</li>
                </ul>
              </div>
            </div>

            {/* Artapisserie - Product Owner */}
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <img src={logoArtapisserie} alt="Logo Artapisserie" width="237" height="240" loading="lazy" className="timeline-logo" />
                  <div className="timeline-info">
                    <h2>Product Owner</h2>
                    <p className="timeline-company">Artapisserie, Lezennes</p>
                    <p className="timeline-date">09/2025 – 01/2026</p>
                    <span className="timeline-badge">5 mois</span>
                  </div>
                </div>
                <ul className="timeline-details">
                  <li><strong>Stratégie produit et performance :</strong> roadmap alignée aux OKR de l'entreprise, optimisation du site e-commerce et des outils internes</li>
                  <li><strong>Découverte et backlog :</strong> recueil, priorisation et formalisation des besoins métiers (user stories, ateliers, analyse des irritants)</li>
                  <li><strong>Gestion agile et delivery :</strong> rituels, sprints, vélocité et livrables, interface entre métiers, terrain et développeurs</li>
                  <li><strong>Acculturation et change management :</strong> canaux internes, acculturation à l'agilité, programme de formation à l'IA et adoption des usages</li>
                </ul>
              </div>
            </div>

            {/* Leroy Merlin - Responsable communication */}
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <img src={logoLeroyMerlin} alt="Logo Leroy Merlin" width="240" height="144" loading="lazy" className="timeline-logo" />
                  <div className="timeline-info">
                    <h2>Responsable communication</h2>
                    <p className="timeline-company">Leroy Merlin France, Lezennes</p>
                    <p className="timeline-date">10/2021 – 08/2025</p>
                    <span className="timeline-badge">3 ans et 11 mois</span>
                  </div>
                </div>
                <ul className="timeline-details">
                  <li><strong>Stratégie et conseil :</strong> communication interne, institutionnelle et lobbying, conseil auprès des managers et du Comex</li>
                  <li><strong>Production et éditorial :</strong> plan de communication, production éditoriale, création visuelle multicanale</li>
                  <li><strong>Canaux et animation :</strong> animation des canaux internes, événements jusqu'à 800 personnes en présentiel et en digital</li>
                  <li><strong>Analyse et management :</strong> enquêtes collaborateurs, écoute terrain, management d'un alternant</li>
                </ul>
              </div>
            </div>

            {/* Leroy Merlin - Chargée de communication interne */}
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <img src={logoLeroyMerlin} alt="Logo Leroy Merlin" width="240" height="144" loading="lazy" className="timeline-logo" />
                  <div className="timeline-info">
                    <h2>Chargée de communication interne</h2>
                    <p className="timeline-company">Leroy Merlin France, Lezennes</p>
                    <p className="timeline-date">09/2020 – 10/2021</p>
                    <span className="timeline-badge">1 an et 2 mois</span>
                  </div>
                </div>
                <ul className="timeline-details">
                  <li><strong>Projet de transformation :</strong> stratégie de communication et change management pour la transformation d'une direction financière</li>
                  <li><strong>Canaux et événementiel :</strong> pilotage des canaux internes, kick-offs, séminaires et workshops jusqu'à 200 personnes</li>
                  <li><strong>Production de contenus :</strong> éditorial et supports print, web et vidéo</li>
                  <li><strong>Vision et déploiement :</strong> prise de parole, appropriation, planning de déploiement</li>
                </ul>
              </div>
            </div>

            {/* ADEO - Chargée de communication interne */}
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <img src={logoAdeo} alt="Logo Adeo" width="240" height="124" loading="lazy" className="timeline-logo" />
                  <div className="timeline-info">
                    <h2>Chargée de communication interne</h2>
                    <p className="timeline-company">Adeo, Lezennes</p>
                    <p className="timeline-date">09/2018 – 09/2020</p>
                    <span className="timeline-badge">2 ans et 1 mois</span>
                  </div>
                </div>
                <ul className="timeline-details">
                  <li><strong>Stratégie de transformation :</strong> communication alignée aux objectifs</li>
                  <li><strong>Change management :</strong> appui au déploiement de l'ERP Oracle</li>
                  <li><strong>Événementiel majeur :</strong> kick-offs et séminaires jusqu'à 2 000 personnes</li>
                  <li><strong>Production de contenus :</strong> éditorial en français et en anglais, print, web et vidéo</li>
                </ul>
              </div>
            </div>

            {/* EasyPanel - Chargée de communication 360° */}
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <img src={logoEasypanel} alt="Logo EasyPanel" width="240" height="38" loading="lazy" className="timeline-logo" />
                  <div className="timeline-info">
                    <h2>Chargée de communication 360°</h2>
                    <p className="timeline-company">EasyPanel, Marcq-en-Barœul</p>
                    <p className="timeline-date">09/2017 – 09/2018</p>
                    <span className="timeline-badge">1 an et 1 mois</span>
                  </div>
                </div>
                <ul className="timeline-details">
                  <li><strong>Communication interne :</strong> pilotage et diffusion cohérente des informations</li>
                  <li><strong>Communication externe :</strong> réseaux sociaux et campagnes e-mailing</li>
                  <li><strong>Études qualitatives :</strong> appui aux études et coordination des panélistes</li>
                </ul>
              </div>
            </div>

            {/* IVECO - Assistante communication et marketing */}
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <img src={logoIveco} alt="Logo Iveco" width="240" height="39" loading="lazy" className="timeline-logo" />
                  <div className="timeline-info">
                    <h2>Assistante communication et marketing</h2>
                    <p className="timeline-company">Iveco, Lesquin</p>
                    <p className="timeline-date">09/2015 – 09/2017</p>
                    <span className="timeline-badge">2 ans et 1 mois</span>
                  </div>
                </div>
                <ul className="timeline-details">
                  <li><strong>Communication interne :</strong> développement et pilotage</li>
                  <li><strong>Contenus et intranet :</strong> éditorial, animation de l'intranet, supports visuels</li>
                  <li><strong>Événementiel :</strong> événements clients, coordination des événements internes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Formation */}
      <Section id="formation" className="formation">
        <div className="section-container">
          <span className="section-label">FORMATIONS</span>
          <h2 className="section-title">Parcours académique</h2>
          
          <div className="formation-grid">
            {/* Epitech */}
            <div className="formation-card featured">
              <div className="formation-card-header">
                <img src={logoEpitech} alt="Logo Epitech" width="240" height="58" loading="lazy" className="formation-logo" />
                <span className="formation-badge">En cours</span>
              </div>
              <h3>Master of Science</h3>
              <h4>MBA Strategic Project Management &amp; Entrepreneurship, RNCP niveau 7</h4>
              <p className="formation-school">Pilotage stratégique de projets, management et conduite du changement, product management et product delivery, business model et projet entrepreneurial, data science, business intelligence, IA et machine learning, automatisation, conception UX/UI, finance pour manager, droit des affaires et négociation.</p>
              <p className="formation-school">Epitech Lille</p>
              <p className="formation-date">09/2025 – 09/2027</p>
            </div>

            {/* La Capsule */}
            <div className="formation-card">
              <div className="formation-card-header">
                <img src={logoLaCapsule} alt="Logo La Capsule" width="240" height="237" loading="lazy" className="formation-logo" />
              </div>
              <h3>Cloud &amp; DevOps Engineer</h3>
              <h4>400 heures, formation intensive</h4>
              <p className="formation-school">Automatisation du déploiement d'infrastructures dans le cloud, administration système et réseau, scripts, pipelines de mise en production (CI/CD), conteneurs, gestion de versions, bases de données, bases de la programmation, sécurité, supervision des services, projets en équipe.</p>
              <p className="formation-school">La Capsule</p>
              <p className="formation-date">03/2025 – 06/2025</p>
            </div>

            {/* EFFICOM Master */}
            <div className="formation-card">
              <div className="formation-card-header">
                <img src={logoEfficom} alt="Logo Efficom" width="240" height="69" loading="lazy" className="formation-logo" />
              </div>
              <h3>Master Marketing et communication</h3>
              <h4>RNCP niveau 7</h4>
              <p className="formation-school">Management stratégique et audit, stratégie de marque et communication marketing, marque employeur, stratégie multicanale, data marketing, web analytics et CRM, stratégie digitale (SEO, SEA, social media, e-commerce), management de projet agile et d'équipes projet, business plan, management de la performance.</p>
              <p className="formation-school">Efficom Lille</p>
              <p className="formation-date">2018 – 2020</p>
            </div>

            {/* EFFICOM Bachelor */}
            <div className="formation-card">
              <div className="formation-card-header">
                <img src={logoEfficom} alt="Logo Efficom" width="240" height="69" loading="lazy" className="formation-logo" />
              </div>
              <h3>Bachelor</h3>
              <h4>RNCP 6 - Communication Marketing</h4>
              <p className="formation-school">Analyse de marché & audit marketing, stratégie de marque & plan de communication, marketing digital (UX/UI, CMS, social media, trafic, e-mailing), droit & gestion commerciale, gestion de projet (Agile, budget, risques), outils professionnels (créativité, présentation, storytelling), anglais professionnel.</p>
              <p className="formation-school">EFFICOM</p>
              <p className="formation-date">2017 - 2018</p>
            </div>

            {/* EFFICOM BTS */}
            <div className="formation-card">
              <div className="formation-card-header">
                <img src={logoEfficom} alt="Logo Efficom" width="240" height="69" loading="lazy" className="formation-logo" />
              </div>
              <h3>BTS</h3>
              <h4>Négociation relation client</h4>
              <p className="formation-school">Techniques de prospection, vente et négociation, gestion du point de vente, marketing fondamental et événementiel, communication digitale et de marque, animation de communautés, culture e-commerce, gestion de projet (méthodo, budget, clients/fournisseurs), prise de parole, communication interpersonnelle, anglais professionnel.</p>
              <p className="formation-school">EFFICOM</p>
              <p className="formation-date">2015 - 2017</p>
            </div>
          </div>

          {/* Certifications */}
          <div className="certifications">
            <h3 className="certifications-title">Certifications</h3>
            <div className="certifications-grid">
              <div className="certification-item featured">
                <span className="certification-icon">🎓</span>
                <div>
                  <h4>Professional Scrum Product Owner I (PSPO I)</h4>
                  <p>Scrum.org • 06/2025 • certificat n° 1228873</p>
                </div>
              </div>
              <div className="certification-item">
                <span className="certification-icon">🌍</span>
                <div>
                  <h4>Anglais professionnel</h4>
                  <p>Loquendi • 06/2025</p>
                </div>
              </div>
              <div className="certification-item">
                <span className="certification-icon">🤝</span>
                <div>
                  <h4>La communication inclusive</h4>
                  <p>AlterNego • 01/2025</p>
                </div>
              </div>
              <div className="certification-item">
                <span className="certification-icon">🤖</span>
                <div>
                  <h4>L'intelligence artificielle au service des métiers de la communication</h4>
                  <p>Cegos • 12/2024</p>
                </div>
              </div>
              <div className="certification-item">
                <span className="certification-icon">💬</span>
                <div>
                  <h4>Questionner pour mieux impacter</h4>
                  <p>Les coachs au pull jaune • 11/2024</p>
                </div>
              </div>
              <div className="certification-item">
                <span className="certification-icon">🧠</span>
                <div>
                  <h4>Développer son intelligence émotionnelle</h4>
                  <p>Symbos • 06/2024</p>
                </div>
              </div>
              <div className="certification-item">
                <span className="certification-icon">👥</span>
                <div>
                  <h4>Animer en situation non hiérarchique</h4>
                  <p>Némemjumé • 06/2023</p>
                </div>
              </div>
              <div className="certification-item">
                <span className="certification-icon">🌐</span>
                <div>
                  <h4>Créer et animer un réseau de communicants</h4>
                  <p>Afci • 05/2023</p>
                </div>
              </div>
              <div className="certification-item">
                <span className="certification-icon">🏥</span>
                <div>
                  <h4>Sauveteur secouriste du travail</h4>
                  <p>INRS • 03/2023</p>
                </div>
              </div>
              <div className="certification-item">
                <span className="certification-icon">🎯</span>
                <div>
                  <h4>Mener les entretiens de développement</h4>
                  <p>Amplitude • 02/2023</p>
                </div>
              </div>
              <div className="certification-item">
                <span className="certification-icon">✍️</span>
                <div>
                  <h4>Écriture journalistique</h4>
                  <p>SKOLAE Formation • 09/2022</p>
                </div>
              </div>
              <div className="certification-item">
                <span className="certification-icon">🎨</span>
                <div>
                  <h4>Facilitation graphique</h4>
                  <p>L'e-maginarium • 06/2022</p>
                </div>
              </div>
              <div className="certification-item">
                <span className="certification-icon">💪</span>
                <div>
                  <h4>S'affirmer dans sa communication</h4>
                  <p>PROconseils • 05/2022</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
