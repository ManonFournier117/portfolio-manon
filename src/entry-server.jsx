import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { pages } from './plan-du-site'

// Utilisé uniquement au moment du build par scripts/prerender.js
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
