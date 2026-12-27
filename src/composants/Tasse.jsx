// La tasse de café, fil rouge du site. fumee : ajoute la vapeur.
export function Tasse({ fumee = false }) {
  return (
    <svg viewBox="0 0 200 210" width="100%">
      {fumee && (
        <g className="steam" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round">
          <path d="M70 48c-14-16 12-24 0-42" />
          <path d="M108 48c-14-16 12-24 0-42" />
        </g>
      )}
      <path d="M146 92h14a30 30 0 0 1 0 62h-16" fill="none" stroke="#1d1420" strokeWidth="20" />
      <path d="M146 92h14a30 30 0 0 1 0 62h-16" fill="none" stroke="#fff" strokeWidth="9" />
      <path d="M28 70h122v92a36 36 0 0 1-36 36H64a36 36 0 0 1-36-36Z" fill="#fff" stroke="#1d1420" strokeWidth="6" />
      <path d="M42 78v80a26 26 0 0 0 10 22" fill="none" stroke="#e3dbe6" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="89" cy="70" rx="61" ry="15" fill="#fff" stroke="#1d1420" strokeWidth="6" />
      <ellipse cx="89" cy="72" rx="51" ry="10" fill="#7a432a" />
      <path d="M89 156c-34-22-20-44-6-40 4 1 6 6 6 6s2-5 6-6c14-4 28 18-6 40Z" fill="#f4583a" />
    </svg>
  )
}
