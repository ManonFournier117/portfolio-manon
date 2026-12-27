import { useEffect, useRef } from 'react'
import { demarrerHistoire, lettres } from '../animation-histoire'
import { experiences, papiers } from '../contenu'
import { Tasse } from './Tasse'

const annees = [2015, 2017, 2019, 2021, 2023, 2025, 2027]

// Le bazar, son rangement et la frise. Les positions sont calculées
// au défilement par animation-histoire.js.
export function Histoire() {
  const ref = useRef(null)
  useEffect(() => demarrerHistoire(ref.current), [])

  return (
    <section id="story" ref={ref} aria-label="Du bazar au clair">
      <div id="stage">
        {/* En premier dans le code : c'est le titre principal de la page */}
        <div id="intro">
          <h1>Je pilote des projets SI et j'embarque les équipes avec.</h1>
          <p>Outils boudés, mails dans tous les sens, planning v12. Descendez, je range.</p>
        </div>
        <div id="axis" aria-hidden="true">
          {annees.map((a) => (
            <i key={a} data-y={a}>
              {a}
            </i>
          ))}
        </div>
        <div id="word" aria-hidden="true">
          {lettres.map(([lettre], i) => (
            <span className="l" key={i}>
              {lettre}
            </span>
          ))}
        </div>
        <div id="spill" aria-hidden="true">
          <svg viewBox="0 0 200 90" width="100%">
            <path d="M12 48C8 22 48 26 70 18s52-20 78-6 50 14 44 40-40 16-62 26-52 12-72 0S16 70 12 48Z" fill="#5a2f1c" />
            <path d="M40 42c16-10 40-8 56-14" stroke="#8d5636" strokeWidth="5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <div id="cards" aria-hidden="true">
          {papiers.map((p) => (
            <div className={`card ${p.type}`} key={p.clair}>
              <span className="a">{p.brouillon}</span>
              <span className="b">{p.clair}</span>
            </div>
          ))}
        </div>
        <div className="col" aria-hidden="true">
          Écouter
        </div>
        <div className="col" aria-hidden="true">
          Trancher
        </div>
        <div className="col" aria-hidden="true">
          Livrer
        </div>
        <div className="cap" id="road">
          <h2>De la com à la tech, sans perdre le fil</h2>
        </div>
        <div id="mug" aria-hidden="true">
          <Tasse />
        </div>
        <nav id="rows" aria-label="Mes expériences">
          {experiences.map((e) => (
            <button type="button" key={e.debut}>
              {e.entreprise}
            </button>
          ))}
        </nav>
        <div id="jobs">
          {experiences.map((e) => (
            <article className={e.domaine === 'tech' ? 'job tech' : 'job'} key={e.debut}>
              <div>
                <img src={e.logo} alt="" />
                <h3>{e.poste}</h3>
                <p>
                  {e.entreprise}, {e.dates}
                </p>
              </div>
              <ul>
                {e.missions.map((mission) => (
                  <li key={mission}>{mission}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
      <span id="parcours"></span>
    </section>
  )
}
