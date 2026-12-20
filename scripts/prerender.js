// Écrit une page HTML complète par adresse du site, lisible sans JavaScript.
// La liste des pages, leurs titres et leurs descriptions sont dans src/plan-du-site.js.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const SITE = 'https://manonfournier.com'
const racine = new URL('../', import.meta.url)
const dist = new URL('dist/', racine)

const { pages, render } = await import(new URL('dist-ssr/entry-server.js', racine))
const modele = await readFile(new URL('index.html', dist), 'utf8')

const echapper = (texte) => texte.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

// Remplace un passage du modèle, et bloque le build s'il est introuvable
function remplacer(html, motif, texte) {
  if (!motif.test(html)) throw new Error(`Pré-rendu impossible : ${motif} est introuvable dans index.html`)
  return html.replace(motif, () => texte)
}

const balise = (attribut, nom, contenu) => [
  new RegExp(`<meta ${attribut}="${nom}" content="[^"]*" />`),
  `<meta ${attribut}="${nom}" content="${contenu}" />`,
]

for (const page of pages) {
  const titre = echapper(page.titre)
  const description = echapper(page.description)
  const adresse = SITE + page.chemin

  let html = modele
  html = remplacer(html, /<title>[^<]*<\/title>/, `<title>${titre}</title>`)
  html = remplacer(html, ...balise('name', 'description', description))
  html = remplacer(html, ...balise('property', 'og:title', titre))
  html = remplacer(html, ...balise('property', 'og:description', description))
  html = remplacer(html, ...balise('property', 'og:url', adresse))
  html = remplacer(html, ...balise('name', 'twitter:title', titre))
  html = remplacer(html, ...balise('name', 'twitter:description', description))
  html = remplacer(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${adresse}" />`)
  html = remplacer(html, /<div id="root"><\/div>/, `<div id="root">${render(page.chemin)}</div>`)

  // Le profil complet n'est décrit que sur l'accueil
  if (page.chemin !== '/') {
    html = remplacer(html, /\s*<!-- Schema\.org[^>]*-->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
  }

  const dossier = new URL(`.${page.chemin.replace(/\/?$/, '/')}`, dist)
  await mkdir(dossier, { recursive: true })
  await writeFile(new URL('index.html', dossier), html)
  console.log(`✓ ${page.chemin} (${Math.round(html.length / 1024)} Ko)`)
}

await rm(new URL('dist-ssr', racine), { recursive: true, force: true })
