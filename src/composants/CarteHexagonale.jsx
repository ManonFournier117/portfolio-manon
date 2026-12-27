import { useState } from 'react'

const N = 5
const R = 29
const cellules = []
for (let q = -N + 1; q < N; q++) {
  for (let r = -N + 1; r < N; r++) {
    if (Math.abs(q + r) < N) cellules.push([260 + R * 1.5 * q, 240 + R * Math.sqrt(3) * (r + q / 2)])
  }
}

const contour = ([x, y]) =>
  'M' +
  [0, 1, 2, 3, 4, 5]
    .map((k) => `${(x + 26 * Math.cos((k * Math.PI) / 3)).toFixed(1)} ${(y + 26 * Math.sin((k * Math.PI) / 3)).toFixed(1)}`)
    .join('L') +
  'Z'

const couleur = (d) => (d < 45 ? '#fff' : d < 95 ? '#ffd23f' : d < 150 ? '#ffb3cf' : '#1d1420')

// Illustration du projet Hexavax : les cellules s'allument autour du pointeur
export function CarteHexagonale() {
  const [[x, y], setCentre] = useState([300, 170])
  const suivre = (e) => {
    const cadre = e.currentTarget.getBoundingClientRect()
    setCentre([((e.clientX - cadre.left) * 520) / cadre.width, ((e.clientY - cadre.top) * 480) / cadre.height])
  }

  return (
    <svg
      id="hex"
      viewBox="0 0 520 480"
      role="img"
      aria-label="Carte hexagonale stylisée dont les cellules s'allument"
      onPointerMove={suivre}
    >
      {cellules.map((c) => (
        <path key={c.join()} d={contour(c)} fill={couleur(Math.hypot(c[0] - x, c[1] - y))} />
      ))}
    </svg>
  )
}
