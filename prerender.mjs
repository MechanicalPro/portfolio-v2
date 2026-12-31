import { build } from 'vite'
import { readdir, readFile, writeFile } from 'node:fs/promises'
process.env.NODE_ENV = 'production'

const isGitHubPages = process.env.GITHUB_ACTIONS === 'true' || process.env.GITHUB_CDN === '1'
if (isGitHubPages) {
  process.env.GITHUB_CDN = '1'
}

const { createElement } = await import('react')
const { renderToString } = await import('react-dom/server')

await build({
  build: {
    ssr: 'src/App.tsx',
    outDir: '.prerender',
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: 'portfolio.mjs' } },
  },
})
const { default: App } = await import('./.prerender/portfolio.mjs')
let html = await readFile('dist/index.html', 'utf8')
let markup = renderToString(createElement(App))

if (isGitHubPages) {
  const CDN = 'https://zex666.cloud'
  // Early image fallback listener before body parses (keeps v2 JS/CSS/SVG same-origin, shared media on EdgeOne)
  html = html.replace(
    '</head>',
    `<script>window.addEventListener('error',function(e){var t=e&&e.target;if(t&&t.tagName==='IMG'&&t.src&&t.src.indexOf('${CDN}/assets/')===0){window.__CDN_BROKEN__=true;t.src='./assets/'+t.src.slice('${CDN}/assets/'.length)}},true);</script></head>`
  )
  markup = markup.replace(
    /<link rel="preload" as="image" href="\.\/assets\/([^"]+\.(?:webp|png|jpe?g))"/gi,
    `<link rel="preload" as="image" href="${CDN}/assets/$1"`
  )

  const modelDir = 'dist/assets/models'
  for (const name of await readdir(modelDir)) {
    if (!name.endsWith('.html')) continue
    const filePath = `${modelDir}/${name}`
    const modelHtml = await readFile(filePath, 'utf8')
    await writeFile(
      filePath,
      modelHtml.replace(
        '<script src="./three.min.js"></script>',
        `<script src="${CDN}/assets/models/three.min.js"></script><script>window.THREE||document.write('<script src="./three.min.js"><\\/script>');</script>`
      )
    )
  }
}

await writeFile(
  'dist/index.html',
  html.replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>')
)
