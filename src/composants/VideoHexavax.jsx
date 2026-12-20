import { useState } from 'react'
import apercuHexavax from '../assets/video-hexavax.webp'

// YouTube n'est contacté qu'après le clic : aucun cookie n'est déposé avant
export function VideoHexavax() {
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
