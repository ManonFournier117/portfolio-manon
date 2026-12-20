import { useEffect, useRef, useState } from 'react'

// Section qui apparaît au défilement. Elle reste visible tant que JavaScript
// n'est pas prêt à la révéler, et si JavaScript ne se charge pas.
export function Section({ id, className, children }) {
  const ref = useRef(null)
  const [masquee, setMasquee] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setMasquee(!entry.isIntersecting)
        if (entry.isIntersecting) observer.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px' }
    )
    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id={id} className={masquee ? `${className} masquee` : className}>
      {children}
    </section>
  )
}
