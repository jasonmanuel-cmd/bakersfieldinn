import React from 'react'
import { renderToString } from 'react-dom/server'
import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const page = await readFile('dist/index.html', 'utf8')
  const mount = '<div id="root"></div>'
  if (!page.includes(mount)) throw new Error('Missing root mount point in built HTML')
  const rendered = renderToString(React.createElement(App))
  await writeFile('dist/index.html', page.replace(mount, `<div id="root">${rendered}</div>`))
  process.stdout.write('Prerendered visible page content for crawlers and no-JavaScript readers.\n')
} finally {
  await server.close()
}
