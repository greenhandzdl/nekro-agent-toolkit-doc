#!/usr/bin/env node
import fs from 'fs'
import path from 'path'

const distIndex = path.resolve(process.cwd(), 'docs/.vitepress/dist/index.html')

if (!fs.existsSync(distIndex)) {
  console.error('dist index.html not found:', distIndex)
  process.exit(2)
}

let html = fs.readFileSync(distIndex, 'utf8')

// If __VP_SITE_DATA already in head before module script, nothing to do
if (/<script[^>]*id=["']?vp-site-data["']?/.test(html)) {
  console.log('vp-site-data already present; no change')
  process.exit(0)
}

// Try to find the injected window.__VP_* script at end of body
const injectionMatch = html.match(/<script>\s*window\.__VP_HASH_MAP__=[\s\S]*?<\/script>\s*</)
if (!injectionMatch) {
  console.warn('No window.__VP_* inline injection found; nothing to move')
  process.exit(0)
}

const injection = injectionMatch[0].replace(/\s*<\/$/, '</')

// Remove it from current location
html = html.replace(injection, '')

// Insert into head before first module script or before </head>
const headInsertPoint = html.search(/<script[^>]*type=["']module["'][^>]*src=/i)
if (headInsertPoint !== -1) {
  // find the start of that script tag
  const before = html.slice(0, headInsertPoint)
  const after = html.slice(headInsertPoint)
  html = before + injection + '\n' + after
} else {
  html = html.replace('</head>', injection + '\n</head>')
}

fs.writeFileSync(distIndex, html, 'utf8')
console.log('Moved vp-site-data injection into <head> of', distIndex)
