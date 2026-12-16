import { useLayoutEffect } from 'react'

// Fundalul aplicației: textură neagră discretă (se repetă fără cusătură), panou de scânduri în stânga și vignetă.
// Varianta completă (meniul public) adaugă pagoda cu luna roșie și crenguța de sakura.
// `minimal` = doar structura neagră + scândurile din stânga: admin și pagini de eroare, fără desene.
// Activează tema închisă (body.theme-dark) din ui/tokens.css; useLayoutEffect = fără licărire de temă deschisă.
export default function Backdrop({ minimal = false }: { minimal?: boolean }) {
  useLayoutEffect(() => {
    const cl = document.body.classList
    cl.add('theme-dark')
    if (minimal) cl.add('bd-minimal')
    return () => { cl.remove('theme-dark'); cl.remove('bd-minimal') }
  }, [minimal])
  return (
    <div className="backdrop" aria-hidden="true">
      {!minimal && <img className="bd-pagoda" src="/bg/pagoda-moon.svg" alt="" decoding="async" />}
      <div className="bd-slats" />
      {!minimal && <img className="bd-sakura" src="/bg/sakura-branch.svg" alt="" decoding="async" />}
      <div className="bd-vignette" />
    </div>
  )
}
