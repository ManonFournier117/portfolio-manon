// Écrit le contenu du site dans dist/index.html, pour qu'il soit lisible sans JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'

const racine = new URL('../', import.meta.url)
const fichierHtml = new URL('dist/index.html', racine)
const emplacement = '<div id="root"></div>'

const { render } = await import(new URL('dist-ssr/entry-server.js', racine))
const contenu = render()
const html = await readFile(fichierHtml, 'utf8')

if (!html.includes(emplacement)) {
  throw new Error(`Pré-rendu impossible : ${emplacement} est introuvable dans dist/index.html`)
}

await writeFile(fichierHtml, html.replace(emplacement, () => `<div id="root">${contenu}</div>`))
await rm(new URL('dist-ssr', racine), { recursive: true, force: true })

console.log(`✓ contenu pré-rendu dans dist/index.html (${Math.round(contenu.length / 1024)} Ko)`)
