import React from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const output = resolve('dist/index.html')
const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

let markup
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  markup = renderToString(React.createElement(App))
} finally {
  await server.close()
}

const rawSite = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VITE_VERCEL_PROJECT_PRODUCTION_URL
let siteUrl
if (rawSite) {
  const parsed = new URL(rawSite.startsWith('http') ? rawSite : `https://${rawSite}`)
  if (parsed.protocol !== 'https:') throw new Error('SITE_URL harus menggunakan HTTPS')
  siteUrl = `${parsed.origin}/`
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Fadhlika Ardiansyah',
  description: 'Teknisi kelistrikan pemula dari Serang, Banten, dengan pelatihan kendali motor industri di BBPVP Serang dan minat pada infrastruktur EV charging.',
  homeLocation: { '@type': 'Place', name: 'Serang, Banten, Indonesia' },
  alumniOf: { '@type': 'EducationalOrganization', name: 'SMAN 1 Kota Serang' },
  knowsAbout: ['Keselamatan kerja kelistrikan (K3)', 'Pengukuran listrik', 'Kontrol motor industri', 'Infrastruktur EV charging'],
  sameAs: [
    'https://www.instagram.com/fadliash_/',
    'https://www.linkedin.com/in/fadhlika-ardiansyah-9a88b9326/',
  ],
  ...(siteUrl ? { url: siteUrl, image: `${siteUrl}images/profile-1.jpg` } : {}),
}

const head = [
  `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
]

if (siteUrl) {
  head.push(`<link rel="canonical" href="${siteUrl}" />`)
  head.push(`<meta property="og:url" content="${siteUrl}" />`)
  head.push(`<meta property="og:image" content="${siteUrl}images/profile-1.jpg" />`)
  head.push(`<meta name="twitter:image" content="${siteUrl}images/profile-1.jpg" />`)
}
if ((process.env.VERCEL_ENV || process.env.VITE_VERCEL_ENV) === 'preview') {
  head.push('<meta name="robots" content="noindex, nofollow" />')
}

let html = await readFile(output, 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('Root React tidak ditemukan di HTML build')
html = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
html = html.replace('</head>', `${head.join('\n    ')}\n  </head>`)
await writeFile(output, html)

const robots = ['User-agent: *', 'Allow: /', ...(siteUrl ? [`Sitemap: ${siteUrl}sitemap.xml`] : []), ''].join('\n')
await writeFile(resolve('dist/robots.txt'), robots)
if (siteUrl) {
  await writeFile(resolve('dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}</loc></url></urlset>\n`)
}

console.log(`HTML prarender selesai${siteUrl ? ` untuk ${siteUrl}` : ' (URL produksi belum tersedia)'}`)
