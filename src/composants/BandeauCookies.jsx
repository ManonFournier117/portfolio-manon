import { useEffect, useSyncExternalStore } from 'react'
import { abonner, accepter, arreter, choixActuel, choixServeur, demarrer, refuser } from '../statistiques'

export function BandeauCookies() {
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
