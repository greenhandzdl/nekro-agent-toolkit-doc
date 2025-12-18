#!/usr/bin/env node
import fs from 'fs'
import path from 'path'

const distIndex = path.resolve(process.cwd(), 'docs/.vitepress/dist/index.html')
if (!fs.existsSync(distIndex)) {
  console.error('dist index.html not found')
  process.exit(2)
}

const html = fs.readFileSync(distIndex, 'utf8')

const hasSiteData = /window\.__VP_SITE_DATA__/.test(html)
const hasHashMap = /window\.__VP_HASH_MAP__/.test(html)

if (!hasSiteData || !hasHashMap) {
  console.error('Missing __VP data in index.html')
  process.exit(3)
}

// Ensure the inline __VP script appears before the app module script
const injectionPos = html.search(/window\.__VP_SITE_DATA__/)
const modulePos = html.search(/<script[^>]*type=["']module["'][^>]*src=["'][^"']*app\.[^"']*\.js["']/i)
if (injectionPos === -1 || modulePos === -1 || injectionPos > modulePos) {
  console.error('__VP injection is not before module script')
  process.exit(4)
}

console.log('OK: __VP injection present and before module script')
process.exit(0)
