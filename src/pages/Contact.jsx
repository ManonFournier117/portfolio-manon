import { useState } from 'react'
import { Section } from '../composants/Section'

export function Contact() {
  const [emailCopie, setEmailCopie] = useState(false)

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

  return (
    <>
      {/* Contact */}
      <Section id="contact" className="contact">
        <div className="section-container">
          <span className="section-label">CONTACT</span>
          <h1 className="section-title">Échangeons !</h1>
          <p className="contact-intro">Vous avez un projet, une opportunité ou simplement envie d'échanger ? N'hésitez pas à me contacter.</p>
          
          <div className="contact-grid">
            <a href="mailto:manon.fournier59@gmail.com" className="contact-card">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h2>Email</h2>
              <p>manon.fournier59@gmail.com</p>
            </a>

            <a href="tel:+33660177007" className="contact-card">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <h2>Téléphone</h2>
              <p>06 60 17 70 07</p>
            </a>

            <a href="https://www.linkedin.com/in/manon-fournier1/" target="_blank" rel="noopener noreferrer" className="contact-card">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <h2>LinkedIn</h2>
              <p>manon-fournier1</p>
            </a>

            <div className="contact-card location">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h2>Localisation</h2>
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
      </Section>
    </>
  )
}
