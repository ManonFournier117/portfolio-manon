import { useState, useEffect, useRef, useSyncExternalStore } from 'react'
import './App.css'
import { recommandations } from './recommandations'
import { abonner, accepter, arreter, choixActuel, choixServeur, demarrer, redemander, refuser } from './statistiques'

// Import photo
import photoManon from './assets/photo-manon.webp'

// Import aperçu vidéo
import apercuHexavax from './assets/video-hexavax.webp'

// Import logos entreprises
import logoVaat from './assets/logos/vaat.webp'
import logoArtapisserie from './assets/logos/artapisserie.webp'
import logoLeroyMerlin from './assets/logos/leroy-merlin.webp'
import logoAdeo from './assets/logos/adeo.webp'
import logoEasypanel from './assets/logos/easypanel.webp'
import logoIveco from './assets/logos/iveco.webp'
import logoCofidis from './assets/logos/cofidis.webp'

// Import logos formations
import logoEpitech from './assets/logos/epitech.webp'
import logoLaCapsule from './assets/logos/la-capsule.webp'
import logoEfficom from './assets/logos/efficom.webp'

// Import logo Présidence
import logoPresidence from './assets/logos/presidence.webp'

// Import logo bénévolat
import logoEllesBougent from './assets/logos/elles-bougent.webp'

function CarrouselRecommandations() {
  const pisteRef = useRef(null)
  const [auDebut, setAuDebut] = useState(true)
  const [aLaFin, setALaFin] = useState(false)

  useEffect(() => {
    const piste = pisteRef.current
    const majFleches = () => {
      setAuDebut(piste.scrollLeft <= 2)
      setALaFin(piste.scrollLeft + piste.clientWidth >= piste.scrollWidth - 2)
    }

    const observer = new ResizeObserver(majFleches)
    observer.observe(piste)
    piste.addEventListener('scroll', majFleches, { passive: true })

    return () => {
      observer.disconnect()
      piste.removeEventListener('scroll', majFleches)
    }
  }, [])

  // Avance (1) ou recule (-1) d'une carte
  const defiler = (sens) => {
    const piste = pisteRef.current
    const [premiere, deuxieme] = piste.children
    if (!deuxieme) return
    const pas = deuxieme.offsetLeft - premiere.offsetLeft
    const reduireAnimations = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    piste.scrollTo({
      left: (Math.round(piste.scrollLeft / pas) + sens) * pas,
      behavior: reduireAnimations ? 'auto' : 'smooth',
    })
  }

  const handleKeyDown = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    defiler(e.key === 'ArrowRight' ? 1 : -1)
  }

  return (
    <div className="reco-carrousel" role="group" aria-label="Carrousel de recommandations" onKeyDown={handleKeyDown}>
      <ul className="reco-piste" ref={pisteRef} tabIndex={0} aria-label="Recommandations">
        {recommandations.map(({ prenom, role, annee, langue, citation }) => (
          <li className="reco-carte" key={prenom}>
            <span className="reco-initiale" aria-hidden="true">{prenom[0]}</span>
            <h3>{prenom}</h3>
            <p className="reco-role">{role} • {annee}</p>
            <blockquote lang={langue}>{citation}</blockquote>
          </li>
        ))}
      </ul>
      <div className="reco-fleches">
        <button type="button" className="reco-fleche" aria-label="Recommandation précédente" aria-disabled={auDebut} onClick={() => defiler(-1)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <button type="button" className="reco-fleche" aria-label="Recommandation suivante" aria-disabled={aLaFin} onClick={() => defiler(1)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

// YouTube n'est contacté qu'après le clic : aucun cookie n'est déposé avant
function VideoHexavax() {
  const [lancee, setLancee] = useState(false)

  if (lancee) {
    return (
      <iframe
        ref={(iframe) => iframe?.focus()}
        src="https://www.youtube-nocookie.com/embed/Sn1Yg1jge-U?autoplay=1"
        title="Démo HEXAVAX"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    )
  }

  return (
    <button type="button" className="video-apercu" onClick={() => setLancee(true)}>
      <img src={apercuHexavax} alt="" width="1088" height="612" loading="lazy" />
      <span className="video-lecture">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <polygon points="6 3 21 12 6 21"/>
        </svg>
        Lire la vidéo
      </span>
      <span className="video-mention">En lançant la vidéo, vous acceptez que YouTube dépose des cookies.</span>
    </button>
  )
}

function BandeauCookies() {
  const choix = useSyncExternalStore(abonner, choixActuel, choixServeur)

  useEffect(() => {
    if (choix === 'accepte') demarrer()
    else if (choix !== 'inconnu') arreter() // refus, retrait ou accord expiré
  }, [choix])

  if (choix !== 'aucun') return null

  return (
    <div className="bandeau-cookies" role="region" aria-label="Gestion des cookies">
      <p>
        Avec votre accord, ce site utilise Google Analytics pour mesurer sa fréquentation. Vous pouvez changer d'avis à tout moment en bas de page. <a href="/mentions-legales">En savoir plus</a>
      </p>
      <div className="bandeau-boutons">
        <button type="button" className="btn btn-secondary" onClick={refuser}>Refuser</button>
        <button type="button" className="btn btn-secondary" onClick={accepter}>Accepter</button>
      </div>
    </div>
  )
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const [isVisible, setIsVisible] = useState({})
  const [animationsPretes, setAnimationsPretes] = useState(false)
  const [emailCopie, setEmailCopie] = useState(false)

  // Scroll animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
          }
        })
        // Les sections hors écran ne sont masquées qu'une fois l'animation prête à les révéler
        setAnimationsPretes(true)
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  // Active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      let current = 'about'
      
      sections.forEach((section) => {
        const sectionTop = section.offsetTop
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id')
        }
      })
      
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Le lien mailto ne fait rien sans logiciel de messagerie configuré :
  // on copie aussi l'adresse pour que le bouton soit toujours utile.
  const copierEmail = async () => {
    try {
      await navigator.clipboard.writeText('manon.fournier59@gmail.com')
      setEmailCopie(true)
      setTimeout(() => setEmailCopie(false), 4000)
    } catch {
      // Copie refusée par le navigateur : le lien mailto reste actif
    }
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className={`app ${animationsPretes ? 'animations-pretes' : ''}`}>
      {/* Navigation */}
      <header>
      <nav className="navbar" aria-label="Navigation principale">
        <div className="nav-container">
          <a href="#about" className="nav-logo" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>
            Manon Fournier <span className="nav-logo-subtitle">Transformation &amp; pilotage de projets SI</span>
          </a>
          
          <button type="button" className="nav-toggle" aria-label="Menu" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
          </button>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>À propos</a></li>
            <li><a href="#experiences" className={activeSection === 'experiences' ? 'active' : ''} onClick={(e) => { e.preventDefault(); scrollToSection('experiences') }}>Expériences</a></li>
            <li><a href="#formation" className={activeSection === 'formation' ? 'active' : ''} onClick={(e) => { e.preventDefault(); scrollToSection('formation') }}>Formations</a></li>
            <li><a href="#competences" className={activeSection === 'competences' ? 'active' : ''} onClick={(e) => { e.preventDefault(); scrollToSection('competences') }}>Compétences</a></li>
            <li><a href="#projet" className={activeSection === 'projet' ? 'active' : ''} onClick={(e) => { e.preventDefault(); scrollToSection('projet') }}>Projet</a></li>
            <li><a href="#benevolat" className={activeSection === 'benevolat' ? 'active' : ''} onClick={(e) => { e.preventDefault(); scrollToSection('benevolat') }}>Bénévolat</a></li>
            <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Contact</a></li>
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

      {/* À propos - Section principale */}
      <section id="about" className={`about-hero ${isVisible.about ? 'visible' : ''}`}>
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
                <p>
                  <strong>En bref :</strong> Manon Fournier est référente applicatif chez Cofidis Group, près de Lille. Elle a dix ans d'expérience en transformation : communication et conduite du changement chez Adeo et Leroy Merlin, puis pilotage de projets SI. Elle a participé au déploiement de deux ERP, Oracle chez Adeo et Odoo chez Maison VAAT &amp; Boulet. Elle est certifiée Professional Scrum Product Owner I (PSPO I).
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
                <a href="#contact" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Me contacter</a>
                <a href="#experiences" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); scrollToSection('experiences') }}>Voir mon parcours</a>
                <a href="/CV-Manon-Fournier.pdf" download className="btn btn-secondary">Télécharger mon CV</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expériences */}
      <section id="experiences" className={`experiences ${isVisible.experiences ? 'visible' : ''}`}>
        <div className="section-container">
          <span className="section-label">PARCOURS</span>
          <h2 className="section-title">Parcours professionnel</h2>
          
          <div className="timeline">
            {/* Cofidis Group - Référente applicatif */}
            <div className="timeline-item current">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <img src={logoCofidis} alt="Logo Cofidis Group" width="200" height="200" loading="lazy" className="timeline-logo" />
                  <div className="timeline-info">
                    <h3>Référente applicatif</h3>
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
                    <h3>Cheffe de projet informatique</h3>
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
                    <h3>Product Owner</h3>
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
                    <h3>Responsable communication</h3>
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
                    <h3>Chargée de communication interne</h3>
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
                    <h3>Chargée de communication interne</h3>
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
                    <h3>Chargée de communication 360°</h3>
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
                    <h3>Assistante communication et marketing</h3>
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
      </section>

      {/* Formation */}
      <section id="formation" className={`formation ${isVisible.formation ? 'visible' : ''}`}>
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
      </section>

      {/* Compétences */}
      <section id="competences" className={`competences ${isVisible.competences ? 'visible' : ''}`}>
        <div className="section-container">
          <span className="section-label">EXPERTISE</span>
          <h2 className="section-title">Compétences</h2>
          
          <div className="competences-block">
            {/* Soft Skills */}
            <div className="competences-category">
              <h3>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                Soft Skills
              </h3>
              <div className="skills-tags">
                <span className="skill-tag">Collaboration & facilitation d'équipe</span>
                <span className="skill-tag">Leadership collaboratif</span>
                <span className="skill-tag">Gestion des parties prenantes</span>
                <span className="skill-tag">Esprit décisionnel</span>
                <span className="skill-tag">Vision produit & pensée stratégique</span>
                <span className="skill-tag">Capacité à gérer l’ambiguïté</span>
                <span className="skill-tag">Communication claire (écrit/oral)</span>
                <span className="skill-tag">Adaptabilité & gestion du changement</span>
                <span className="skill-tag">Résolution de problèmes</span>
                <span className="skill-tag">Autonomie & curiosité</span>
                <span className="skill-tag">Organisation & méthode</span>
                <span className="skill-tag">Écoute active</span>
                <span className="skill-tag">Attitude positive</span>
              </div>
            </div>

            {/* Hard Skills */}
            <div className="competences-category">
              <h3>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"/>
                  <polyline points="2 17 12 22 22 17"/>
                  <polyline points="2 12 12 17 22 12"/>
                </svg>
                Hard Skills
              </h3>
              <div className="tools-categories">
                <div className="tool-category">
                  <span className="tool-category-label">Pilotage SI et produit</span>
                  <span className="tool-category-items">gestion de projet, recueil et cadrage des besoins, analyse fonctionnelle, analyse de données, user stories, priorisation, backlog, roadmap, OKR, KPI</span>
                </div>
                <div className="tool-category">
                  <span className="tool-category-label">Delivery</span>
                  <span className="tool-category-items">planning de release, recette, mise en production, Scrum, Kanban</span>
                </div>
                <div className="tool-category">
                  <span className="tool-category-label">Transformation</span>
                  <span className="tool-category-items">conduite du changement, stratégie de communication, animation d'ateliers, formation des utilisateurs, acculturation à l'IA</span>
                </div>
              </div>
            </div>

            {/* Outils */}
            <div className="competences-category">
              <h3>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                  <line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
                Outils
              </h3>
              <div className="tools-categories">
                <div className="tool-category">
                  <span className="tool-category-label">Gestion de projet</span>
                  <span className="tool-category-items">Jira, Asana, Trello, Notion, Miro</span>
                </div>
                <div className="tool-category">
                  <span className="tool-category-label">Bureautique</span>
                  <span className="tool-category-items">Microsoft 365 (Excel, PowerPoint, Word), SharePoint, Google Workspace</span>
                </div>
                <div className="tool-category">
                  <span className="tool-category-label">Analyse de données</span>
                  <span className="tool-category-items">Python, Google Colab, Power BI, Looker Studio, Google Analytics</span>
                </div>
                <div className="tool-category">
                  <span className="tool-category-label">Création et web</span>
                  <span className="tool-category-items">suite Adobe, Canva, Figma, WordPress, HTML</span>
                </div>
                <div className="tool-category">
                  <span className="tool-category-label">IA</span>
                  <span className="tool-category-items">Claude, ChatGPT, Gemini, Mistral, n8n, Antigravity</span>
                </div>
                <div className="tool-category">
                  <span className="tool-category-label">SI et tech</span>
                  <span className="tool-category-items">Odoo, GitLab, GitHub</span>
                </div>
              </div>
            </div>
          </div>

          {/* Langues */}
          <div className="languages">
            <h3 className="languages-title">Langues</h3>
            <div className="languages-grid">
              <div className="language-card">
                <span className="language-flag">🇫🇷</span>
                <h4>Français</h4>
                <p>Langue maternelle</p>
                <div className="language-bar">
                  <div className="language-progress" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div className="language-card">
                <span className="language-flag">🇬🇧</span>
                <h4>Anglais</h4>
                <p>Opérationnel</p>
                <div className="language-bar">
                  <div className="language-progress" style={{ width: '70%' }}></div>
                </div>
              </div>
              <div className="language-card">
                <span className="language-flag">🇪🇸</span>
                <h4>Espagnol</h4>
                <p>Débutant</p>
                <div className="language-bar">
                  <div className="language-progress" style={{ width: '25%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projet HEXAVAX */}
      <section id="projet" className={`projet ${isVisible.projet ? 'visible' : ''}`}>
        <div className="section-container">
          <span className="section-label">PROJET PHARE</span>
          <h2 className="section-title">HEXAVAX</h2>

          <div className="projet-card">
            <div className="projet-video">
              <VideoHexavax />
            </div>

            <div className="projet-body">
              <div className="projet-header">
                <img src={logoPresidence} alt="Logo Présidence de la République" width="240" height="240" loading="lazy" className="projet-logo" />
                <div>
                  <h3>2e de France sur 850 au concours</h3>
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
      </section>

      {/* Bénévolat */}
      <section id="benevolat" className={`benevolat ${isVisible.benevolat ? 'visible' : ''}`}>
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
      </section>

      {/* Recommandations */}
      <section id="recommandations" className={`recommandations ${isVisible.recommandations ? 'visible' : ''}`}>
        <div className="section-container">
          <span className="section-label">RECOMMANDATIONS</span>
          <h2 className="section-title">Nous avons collaboré ensemble</h2>
          <CarrouselRecommandations />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={`contact ${isVisible.contact ? 'visible' : ''}`}>
        <div className="section-container">
          <span className="section-label">CONTACT</span>
          <h2 className="section-title">Échangeons !</h2>
          <p className="contact-intro">Vous avez un projet, une opportunité ou simplement envie d'échanger ? N'hésitez pas à me contacter.</p>
          
          <div className="contact-grid">
            <a href="mailto:manon.fournier59@gmail.com" className="contact-card">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h3>Email</h3>
              <p>manon.fournier59@gmail.com</p>
            </a>

            <a href="tel:+33660177007" className="contact-card">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <h3>Téléphone</h3>
              <p>06 60 17 70 07</p>
            </a>

            <a href="https://www.linkedin.com/in/manon-fournier1/" target="_blank" rel="noopener noreferrer" className="contact-card">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <h3>LinkedIn</h3>
              <p>manon-fournier1</p>
            </a>

            <div className="contact-card location">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h3>Localisation</h3>
              <p>Wambrechies (59)</p>
              <span className="contact-extra">Permis B • Véhiculée</span>
            </div>
          </div>

          <div className="contact-cta">
            <a href="mailto:manon.fournier59@gmail.com" className="btn btn-primary btn-large" onClick={copierEmail}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
              <span aria-live="polite">{emailCopie ? 'Adresse e-mail copiée !' : 'Envoyer un message'}</span>
            </a>
            <a href="/CV-Manon-Fournier.pdf" download className="btn btn-secondary btn-large">Télécharger mon CV</a>
          </div>
        </div>
      </section>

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
