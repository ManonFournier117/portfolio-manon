// Animation de l'accueil : le bazar se range, puis devient la frise du parcours.
// Tout dépend d'une seule valeur, p, qui va de 0 (haut de page) à 1 (dernier poste) :
//   0 à 0.08    le bazar
//   0.08 à 0.3  les papiers se rangent dans les trois colonnes
//   0.46 à 0.62 ils deviennent les barres de la frise
//   0.62 à 1    un poste après l'autre
import { experiences as J, papiers as D } from './contenu'

// Vitesse : A = nombre d'écrans à faire défiler pour ranger le bazar,
// B = part d'écran par poste (augmenter B pour laisser plus de temps de lecture).
// Si A ou B change, adapter la hauteur de #story dans style.css : (A + 8 x B + 1) x 100, en svh.
const A = 3.2,
  B = 0.38
const P0 = 0.62,
  PS = (1 - P0) / J.length
const T0 = 2015,
  T1 = 2027.2 // années de début et de fin de la frise
const col = { yel: [255, 210, 63], pink: [255, 179, 207], sky: [169, 220, 245], w: [255, 255, 255], red: [244, 88, 58] }

// B A Z A R ? devient C L A I R .   [lettre, rang dans BAZAR ?, rang dans CLAIR.]
export const lettres = [
  ['B', 0, -1],
  ['A', 1, 2],
  ['Z', 2, -1],
  ['A', 3, -1],
  ['R', 4, 4],
  ['?', 5, -1],
  ['C', -1, 0],
  ['L', -1, 1],
  ['I', -1, 3],
  ['.', -1, 5],
]
const L = lettres

const cl = (x) => (x < 0 ? 0 : x > 1 ? 1 : x),
  seg = (p, a, b) => cl((p - a) / (b - a)),
  es = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  mix = (a, b, t) => a + (b - a) * t,
  rgb = (a, b, t) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], t)))})`
const setO = (el, o) => {
  el.style.opacity = o
  el.style.visibility = o < 0.01 ? 'hidden' : 'visible'
}

// Démarre l'animation dans la section donnée et renvoie de quoi l'arrêter
export function demarrerHistoire(section) {
  const $ = (x) => (x === '#story' ? section : section.querySelector(x)),
    $$ = (x) => [...section.querySelectorAll(x)]
  const arret = new AbortController(),
    { signal } = arret
  const still = matchMedia('(prefers-reduced-motion:reduce)')
  const C = $$('.card').map((el) => ({ el, a: el.children[0], b: el.children[1], ox: 0, oy: 0 }))
  const Le = $$('.l'),
    cols = $$('.col'),
    Jb = $$('.job'),
    Rw = $$('#rows button')
  $('#stage').classList.add('pret')
  let W,
    H,
    g,
    xs = [{}, {}],
    tw = [1, 1],
    cur = 0,
    raf = 0,
    mx = -1e4,
    my = -1e4
  function measure() {
    W = $('#stage').clientWidth
    H = $('#stage').clientHeight
    g = Math.max(innerWidth * 0.05, 16)
    ;[1, 2].forEach((k, w) => {
      let x = 0
      L.map((l, i) => [l[k], i])
        .filter((q) => q[0] >= 0)
        .sort((a, b) => a[0] - b[0])
        .forEach((q) => {
          xs[w][q[1]] = x
          x += Le[q[1]].offsetWidth + 2
        })
      tw[w] = x
    })
    $('#parcours').style.top = H * (A + 0.1) + 64 + 'px'
    draw(cur)
  }
  function draw(p) {
    const wide = Math.min(W - 2 * g, 1240),
      x0 = (W - wide) / 2
    $('#stage').style.background = rgb(col.red, col.w, es(seg(p, 0.12, 0.28)))
    // mot
    const s0 = Math.min((W - 2 * g) / tw[0], (H * 0.42) / 100),
      s1 = Math.min((W - 2 * g - 16) / (tw[1] + 92), (H * 0.15) / 100),
      m1 = Math.max(40, 90 * s1),
      wx1 = (W - tw[1] * s1 - 16 - m1) / 2,
      wy1 = 74
    L.forEach((l, i) => {
      const t = es(seg(p, 0.07 + i * 0.008, 0.22 + i * 0.008)),
        el = Le[i]
      let x, y, r, s
      const ax = (W - tw[0] * s0) / 2 + xs[0][i] * s0,
        ay = H * 0.46 - 50 * s0,
        bx = wx1 + xs[1][i] * s1,
        wob = [-5, 4, -3, 6, -4, 7][l[1]] || 0
      if (l[1] >= 0 && l[2] >= 0) {
        x = mix(ax, bx, t)
        y = mix(ay, wy1, t)
        r = wob * (1 - t)
        s = mix(s0, s1, t)
      } else if (l[1] >= 0) {
        x = ax
        y = ay + t * H * 1.1
        r = wob + t * 70 * (i % 2 ? 1 : -1)
        s = s0
      } else {
        x = bx
        y = mix(-H * 0.5, wy1, t)
        r = (1 - t) * -40
        s = s1
      }
      el.style.transform = `translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`
      setO(el, 1 - seg(p, 0.46, 0.51))
    })
    // colonnes
    const gap = Math.max(8, W * 0.018),
      kw = Math.min(wide, 980),
      kx = (W - kw) / 2,
      cw = (kw - 2 * gap) / 3,
      hy = wy1 + 100 * s1 + 16,
      top = hy + 44,
      ch = Math.min(92, (H - top - 20) / 4 - 8)
    cols.forEach((e, i) => {
      e.style.width = cw + 'px'
      e.style.transform = `translate(${kx + i * (cw + gap)}px,${hy}px)`
      setO(e, seg(p, 0.24, 0.3) * (1 - seg(p, 0.46, 0.5)))
    })
    // frise
    const X = (y) => x0 + (wide * (y - T0)) / (T1 - T0),
      ry = W < 760 ? 138 : Math.max(126, H * 0.17),
      rh = Math.min(36, H * 0.041),
      rowY = (i) => ry + rh * (i + 0.5),
      py = ry + 8 * rh + 34,
      act = Math.max(0, Math.min(7, Math.floor((p - P0) / PS))),
      vis = seg(p, 0.55, 0.61)
    const ax = $('#axis')
    setO(ax, vis)
    ax.style.top = ry + 'px'
    ax.style.bottom = H - py + 8 + 'px'
    for (const i of ax.children) {
      i.style.left = X(+i.dataset.y) + 'px'
      i.style.paddingTop = 8 * rh + 3 + 'px'
      if (i.dataset.y === '2027') {
        i.style.textIndent = '-38px'
        i.style.fontSize = W < 760 ? 0 : ''
      }
    }
    const rd = $('#road')
    rd.style.top = '76px'
    setO(rd, vis)
    setO($('#rows'), vis)
    Rw.forEach((e, i) => {
      const lf = J[i].debut > 2020
      e.style.cssText =
        `top:${ry + i * rh}px;height:${rh}px;` + (lf ? `right:${W - X(J[i].debut) + 8}px` : `left:${X(J[i].fin) + 8}px`)
      e.classList.toggle('on', i === act)
      e.setAttribute('aria-current', i === act)
    })
    const jb = $('#jobs')
    jb.style.cssText = `left:${x0}px;width:${wide}px;top:${py}px;height:${Math.min(330, H - py - 20)}px`
    setO(jb, vis)
    Jb.forEach((e, i) => e.classList.toggle('on', i === act && vis > 0))
    // papiers
    const nw = Math.max(104, Math.min(178, W * 0.165))
    C.forEach((c, i) => {
      const d = D[i],
        k = i >> 2,
        n = i % 4,
        t = es(seg(p, 0.05 + i * 0.007, 0.2 + i * 0.007)),
        u = es(seg(p, 0.46 + i * 0.005, 0.58 + i * 0.005)),
        j = J[i]
      const w0 = nw,
        h0 = d.type ? nw * 0.66 : nw * 0.86
      if (p < 0.08) {
        const dx = d.x * W - mx,
          dy = d.y * H - my,
          q = Math.hypot(dx, dy) || 1,
          f = Math.max(0, 1 - q / 230) * 95
        c.ox += ((dx / q) * f - c.ox) * 0.16
        c.oy += ((dy / q) * f - c.oy) * 0.16
      } else {
        c.ox *= 0.8
        c.oy *= 0.8
      }
      let x = mix(d.x * W + c.ox, kx + k * (cw + gap) + cw / 2, t) + Math.sin(t * Math.PI) * (i % 2 ? 1 : -1) * W * 0.12,
        y = mix(d.y * H + c.oy, top + n * (ch + 8) + ch / 2, t),
        w = mix(w0, cw, t),
        h = mix(h0, ch, t),
        r = mix(d.angle + c.ox * 0.12, 0, t) + Math.sin(t * Math.PI) * (i % 2 ? 180 : -180) * 0.25,
        o = 1,
        B = ['yel', 'pink', 'sky'][k],
        bg = rgb(col[d.couleur], col[B], t)
      if (u > 0) {
        if (j) {
          const a = X(j.debut),
            b = X(j.fin)
          x = mix(x, (a + b) / 2, u)
          y = mix(y, rowY(i), u)
          w = mix(w, Math.max(8, b - a), u)
          h = mix(h, rh * 0.68, u)
          bg = rgb(col[B], j.domaine === 'tech' ? col.red : col.yel, u)
          o = mix(1, i === act ? 1 : 0.4, vis)
        } else {
          y += u * H * 0.4
          o = 1 - u
        }
      }
      const e = c.el.style
      e.width = w + 'px'
      e.height = h + 'px'
      e.background = bg
      e.zIndex = i % 5
      e.boxShadow = u > 0.5 ? 'none' : ''
      e.transform = `translate(${x - w / 2}px,${y - h / 2}px) rotate(${r}deg)`
      setO(c.el, o)
      c.a.style.opacity = 1 - seg(t, 0.45, 0.65)
      c.b.style.opacity = seg(t, 0.65, 0.9) * (1 - seg(u, 0, 0.25))
    })
    // tasse
    const m = es(seg(p, 0.1, 0.27)),
      v = es(seg(p, 0.46, 0.6)),
      ms = mix(Math.max(84, Math.min(170, W * 0.15)), mix(m1, Math.min(rh * 2.9, W * 0.13), v), m),
      M = $('#mug'),
      S = $('#spill')
    const mx0 = W * 0.7,
      my0 = H * 0.56,
      mx1 = wx1 + tw[1] * s1 + 16,
      my1 = wy1 - 4
    M.style.width = ms + 'px'
    M.style.left = 0
    M.style.top = 0
    M.style.zIndex = 8
    M.style.transform = `translate(${mix(mix(mx0, mx1, m), x0 + 8, v)}px,${mix(mix(my0, my1, m) - Math.sin(m * Math.PI) * 60, rowY(6.4) - ms * 0.62, v)}px) rotate(${-104 * (1 - m)}deg)`
    setO(M, 1)
    S.style.width = ms * 1.7 + 'px'
    S.style.left = mx0 - ms * 1.15 + 'px'
    S.style.top = my0 + ms * 0.55 + 'px'
    S.style.transform = `scale(${1 - seg(p, 0.06, 0.16)})`
    setO($('#intro'), 1 - seg(p, 0.04, 0.09))
    $('#intro').style.zIndex = 9
  }
  function target() {
    const d = -$('#story').getBoundingClientRect().top / H
    let p = d < A ? Math.max(0, (d / A) * P0) : Math.min(1, P0 + ((d - A) / B) * PS)
    if (still.matches && p < P0) p = p < 0.15 ? 0 : p < 0.46 ? 0.4 : P0
    return p
  }
  function allerJob(i) {
    scrollTo({ top: $('#story').offsetTop + H * (A + B * (i + 0.5)), behavior: still.matches ? 'auto' : 'smooth' })
  }
  Rw.forEach((e, i) => e.addEventListener('click', () => allerJob(i), { signal }))
  function tick() {
    const t = target(),
      d = t - cur
    cur = still.matches || Math.abs(d) < 0.0003 ? t : cur + d * 0.14
    draw(cur)
    raf = cur !== t || (cur < 0.08 && !still.matches && mx > -1e4) ? requestAnimationFrame(tick) : 0
  }
  const go = () => {
    if (!raf) raf = requestAnimationFrame(tick)
  }
  addEventListener('scroll', go, { passive: true, signal })
  $('#stage').addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'mouse' && !still.matches) {
        mx = e.clientX
        my = e.clientY - $('#stage').getBoundingClientRect().top
        go()
      }
    },
    { signal },
  )
  const ro = new ResizeObserver(() => {
    measure()
    go()
  })
  ro.observe($('#stage'))
  document.fonts.ready.then(() => {
    if (!signal.aborted) {
      measure()
      go()
    }
  })

  return () => {
    arret.abort()
    ro.disconnect()
    cancelAnimationFrame(raf)
    $('#stage').classList.remove('pret')
  }
}
