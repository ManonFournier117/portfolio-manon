import { Section } from '../composants/Section'

export function Competences() {
  return (
    <>
      {/* Compétences */}
      <Section id="competences" className="competences">
        <div className="section-container">
          <span className="section-label">EXPERTISE</span>
          <h1 className="section-title">Compétences</h1>
          
          <div className="competences-block">
            {/* Soft Skills */}
            <div className="competences-category">
              <h2>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                Soft Skills
              </h2>
              <div className="tools-categories">
                <div className="tool-category">
                  <span className="tool-category-label">Collaboration</span>
                  <span className="tool-category-items">Facilitation d'équipe, leadership collaboratif, gestion des parties prenantes, communication claire (écrit et oral), écoute active</span>
                </div>
                <div className="tool-category">
                  <span className="tool-category-label">Vision et décision</span>
                  <span className="tool-category-items">Vision produit, pensée stratégique, esprit décisionnel, résolution de problèmes, capacité à gérer l'ambiguïté</span>
                </div>
                <div className="tool-category">
                  <span className="tool-category-label">Posture</span>
                  <span className="tool-category-items">Adaptabilité, gestion du changement, autonomie, curiosité, organisation, méthode, attitude positive</span>
                </div>
              </div>
            </div>

            {/* Hard Skills */}
            <div className="competences-category">
              <h2>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"/>
                  <polyline points="2 17 12 22 22 17"/>
                  <polyline points="2 12 12 17 22 12"/>
                </svg>
                Hard Skills
              </h2>
              <div className="tools-categories">
                <div className="tool-category">
                  <span className="tool-category-label">Pilotage SI et produit</span>
                  <span className="tool-category-items">Gestion de projet, recueil et cadrage des besoins, analyse fonctionnelle, analyse de données, user stories, priorisation, backlog, roadmap, OKR, KPI</span>
                </div>
                <div className="tool-category">
                  <span className="tool-category-label">Delivery</span>
                  <span className="tool-category-items">Planning de release, recette, mise en production, Scrum, Kanban</span>
                </div>
                <div className="tool-category">
                  <span className="tool-category-label">Transformation</span>
                  <span className="tool-category-items">Conduite du changement, stratégie de communication, animation d'ateliers, formation des utilisateurs, acculturation à l'IA</span>
                </div>
              </div>
            </div>

            {/* Outils */}
            <div className="competences-category">
              <h2>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                  <line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
                Outils
              </h2>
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
                  <span className="tool-category-items">Suite Adobe, Canva, Figma, WordPress, HTML</span>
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
            <h2 className="languages-title">Langues</h2>
            <div className="languages-grid">
              <div className="language-card">
                <span className="language-flag">🇫🇷</span>
                <h3>Français</h3>
                <p>Langue maternelle</p>
                <div className="language-bar">
                  <div className="language-progress" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div className="language-card">
                <span className="language-flag">🇬🇧</span>
                <h3>Anglais</h3>
                <p>Opérationnel</p>
                <div className="language-bar">
                  <div className="language-progress" style={{ width: '70%' }}></div>
                </div>
              </div>
              <div className="language-card">
                <span className="language-flag">🇪🇸</span>
                <h3>Espagnol</h3>
                <p>Débutant</p>
                <div className="language-bar">
                  <div className="language-progress" style={{ width: '25%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
