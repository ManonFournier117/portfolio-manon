import { useState } from 'react'

const EMAIL = 'manon.fournier59@gmail.com'

export function BoutonsContact() {
  const [message, setMessage] = useState('Copier mon adresse e-mail')

  // Le lien mailto ne fait rien sans logiciel de messagerie configuré :
  // ce bouton copie l'adresse pour qu'elle soit toujours utilisable.
  const copier = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setMessage('Adresse copiée\u00a0!')
    } catch {
      setMessage(EMAIL)
    }
    setTimeout(() => setMessage('Copier mon adresse e-mail'), 3000)
  }

  return (
    <div className="tout">
      <ul className="ct">
        <li>
          <a href="tel:+33660177007">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>
              <b>Appeler</b>
              <small>06 60 17 70 07</small>
            </span>
          </a>
        </li>
        <li>
          <a href="sms:+33660177007">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 4H3v13h5v4l5-4h8Z" />
              <path d="M8 9h8M8 13h5" />
            </svg>
            <span>
              <b>Envoyer un SMS</b>
              <small>06 60 17 70 07</small>
            </span>
          </a>
        </li>
        <li>
          <a href="https://wa.me/33660177007" target="_blank" rel="noopener noreferrer">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 21l1.7-5A9 9 0 1 1 8 19.300Z" />
              <g transform="translate(7 7) scale(.42)">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                  fill="currentColor"
                />
              </g>
            </svg>
            <span>
              <b>WhatsApp</b>
              <small>Discuter en direct</small>
            </span>
          </a>
        </li>
        <li>
          <a href="mailto:manon.fournier59@gmail.com">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 4h20v16H2Z" />
              <path d="M22 6 12 13 2 6" />
            </svg>
            <span>
              <b>E-mail</b>
              <small>manon.fournier59@gmail.com</small>
            </span>
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/manon-fournier1/" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            <span>
              <b>LinkedIn</b>
              <small>manon-fournier1</small>
            </span>
          </a>
        </li>
        <li>
          <a href="/CV-Manon-Fournier.pdf" target="_blank" rel="noopener noreferrer">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
            </svg>
            <span>
              <b>Mon CV</b>
              <small>Version PDF</small>
            </span>
          </a>
        </li>
      </ul>
      <div className="row">
        <button className="btn" type="button" onClick={copier}>
          <span aria-live="polite">{message}</span>
        </button>
        <a className="btn o" href="#parcours">
          Revoir mon parcours
        </a>
      </div>
    </div>
  )
}
