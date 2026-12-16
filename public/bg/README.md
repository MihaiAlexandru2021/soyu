# Fundal meniu (tema SOYU)

| Fișier | Rol |
|---|---|
| `texture.webp` | Textură neagră discretă 768×768, **se repetă fără cusătură** pe orice axă (fundal fix în CSS). ~12 KB. |
| `pagoda-moon.svg` | Pagodă neagră cu soare roșu (gradient `#b21418` → `#5b0d0b`) în spate. |
| `sakura-branch.svg` | Crenguță de sakura (38 flori). Poate fi oglindită cu `transform: scaleX(-1)`. |
| scânduri de lemn | Nu e fișier: CSS pur în `.bd-slats` (`src/styles.css`), ajustabil. |

Paletă (eșantionată din posterele SOYU): fundal `#0a0605`, crem `#f2dcc1`, auriu-roz `#d5b191` / `#bd9879`, roșu `#9b2527` / `#b21418`, lemn `#3e0d08` → `#98492d`.
Fonturi (self-hosted, `src/fonts.ts`): Forum (titluri), Jost (interfață), Cormorant Garamond (descrieri), Marck Script (accent). Toate cu chirilic și latin extins.
Componenta: `src/components/Backdrop.tsx` (se folosește doar pe meniul public; adminul rămâne deschis).
