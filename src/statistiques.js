// Google Analytics et consentement.
// Tant que le visiteur n'a pas accepté, aucune requête n'est envoyée à Google.
const ID_MESURE = 'G-4596DBFLNH'
const CLE = 'consentement-statistiques'
const JOUR = 24 * 60 * 60 * 1000
const DUREE_CHOIX = 182 * JOUR // 6 mois, puis la question est reposée

const abonnes = new Set()
let choix = null

function lireChoix() {
  try {
    // Lien « Gérer les cookies » des pages Mentions légales et 404
    if (window.location.hash === '#gerer-cookies') {
      window.history.replaceState(null, '', '/')
      localStorage.removeItem(CLE)
      return 'aucun'
    }

    const { valeur, date } = JSON.parse(localStorage.getItem(CLE))
    if (['accepte', 'refuse'].includes(valeur) && Date.now() - date < DUREE_CHOIX) return valeur
  } catch {
    // Aucun choix enregistré, ou stockage indisponible
  }
  return 'aucun'
}

function changerChoix(valeur) {
  choix = valeur
  try {
    if (valeur === 'aucun') localStorage.removeItem(CLE)
    else localStorage.setItem(CLE, JSON.stringify({ valeur, date: Date.now() }))
  } catch {
    // Stockage indisponible : le choix vaut pour cette visite
  }
  abonnes.forEach((prevenir) => prevenir())
}

// Pour useSyncExternalStore
export const abonner = (prevenir) => {
  abonnes.add(prevenir)
  return () => abonnes.delete(prevenir)
}
export const choixActuel = () => (choix ??= lireChoix())
export const choixServeur = () => 'inconnu'

export const accepter = () => changerChoix('accepte')

export const refuser = () => changerChoix('refuse')

// Rouvre le bandeau. La mesure s'arrête en attendant le nouveau choix.
export const redemander = () => changerChoix('aucun')

function gtag() {
  window.dataLayer.push(arguments)
}

export function demarrer() {
  // Ne compte ni le développement ni les versions de test
  if (window.location.hostname !== 'manonfournier.com') return

  window[`ga-disable-${ID_MESURE}`] = false
  if (window.dataLayer) return

  window.dataLayer = []
  gtag('js', new Date())
  gtag('config', ID_MESURE, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID_MESURE}`
  document.head.append(script)
}

// Coupe la mesure et efface les cookies de Google Analytics
export function arreter() {
  window[`ga-disable-${ID_MESURE}`] = true
  for (const cookie of document.cookie.split('; ')) {
    const nom = cookie.split('=')[0]
    if (!nom.startsWith('_ga')) continue
    document.cookie = `${nom}=; max-age=0; path=/`
    document.cookie = `${nom}=; max-age=0; path=/; domain=.${window.location.hostname}`
  }
}
