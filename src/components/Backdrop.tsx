import { useLayoutEffect } from 'react'

// Fundalul meniului public: textură neagră discretă (se repetă fără cusătură), pagodă cu soare roșu,
// crenguță de sakura și panou de scânduri. Totul e decor (aria-hidden), fix în spatele conținutului.
// Activează tema închisă (body.theme-dark) din ui/tokens.css; useLayoutEffect = fără licărire de temă deschisă.
export default function Backdrop() {
  useLayoutEffect(() => {
    document.body.classList.add('theme-dark')
    return () => document.body.classList.remove('theme-dark')
  }, [])
  return (
    <div className="backdrop" aria-hidden="true">
      <img className="bd-pagoda" src="/bg/pagoda-moon.svg" alt="" decoding="async" />
      <div className="bd-slats" />
      <img className="bd-sakura" src="/bg/sakura-branch.svg" alt="" decoding="async" />
      <div className="bd-vignette" />
    </div>
  )
}
