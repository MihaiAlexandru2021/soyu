import { useEffect } from 'react'

// Fundalul meniului public: textură neagră discretă (se repetă fără cusătură), pagodă cu soare roșu,
// crenguță de sakura și panou de scânduri. Totul e decor (aria-hidden), fix în spatele conținutului.
export default function Backdrop() {
  useEffect(() => {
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
