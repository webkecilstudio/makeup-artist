import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// URL absolut situs (diisi otomatis oleh CI/CD GitHub Actions lewat env SITE_URL).
// Saat build lokal tanpa SITE_URL, dipakai localhost agar tag OG tetap valid.
const siteUrl = (process.env.SITE_URL || 'http://localhost:5173/').replace(/\/?$/, '/')

function seoFiles(): Plugin {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`
  const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}sitemap.xml
`
  return {
    name: 'seo-files',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', siteUrl)
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
    },
  }
}

// base './' agar hasil build aman dibuka dari subfolder repo GitHub Pages
// (mis. namakamu.github.io/nama-repo/) maupun hosting statis biasa.
export default defineConfig({
  plugins: [react(), seoFiles()],
  base: './',
})
