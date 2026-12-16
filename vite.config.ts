import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// SEO static: adresa publică a site-ului (SOYU_PUBLIC_SITE_URL, ex. https://exemplu.md, fără "/" la final) se
// injectează la build în index.html (în locul __SITE_URL__) și în robots.txt / sitemap.xml generate.
// Dacă lipsește, se scot etichetele care cer URL absolut (canonical, og:url, og:image, ...) și nu se generează sitemap.
function seo(): Plugin {
  let site = ''
  return {
    name: 'soyu-seo',
    configResolved(c) {
      site = (loadEnv(c.mode, c.root, 'SOYU_PUBLIC_').SOYU_PUBLIC_SITE_URL ?? '').trim().replace(/\/+$/, '')
      if (!site) console.warn('[soyu-seo] SOYU_PUBLIC_SITE_URL lipsește: canonical/og:url/og:image/sitemap sunt omise.')
    },
    transformIndexHtml(html) {
      if (site) return html.replaceAll('__SITE_URL__', site)
      return html
        .split('\n')
        .filter((l) => !l.includes('__SITE_URL__'))
        .join('\n')
        .replace(/,\s*\n(\s*)\}/g, '\n$1}') // JSON-LD: virgulă rămasă după ultima cheie scoasă
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', 'Disallow: /admin', ...(site ? ['', `Sitemap: ${site}/sitemap.xml`] : [])].join('\n') + '\n'
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (site) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>\n</urlset>\n`,
        })
      }
    },
  }
}

// Doar variabilele cu prefixul SOYU_PUBLIC_ ajung în browser. NU adăuga prefix gol: ar expune orice secret din mediu.
export default defineConfig({ plugins: [react(), seo()], envPrefix: 'SOYU_PUBLIC_' })
