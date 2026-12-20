import { useEffect, useRef, useState } from 'react'
import { recommandations } from '../recommandations'

export function CarrouselRecommandations() {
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
