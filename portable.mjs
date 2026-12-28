import { readFile, readdir, writeFile } from 'node:fs/promises'

// The web build can fetch WebPs separately. For sharing as a single file,
// use the large WebPs for both source sizes without storing extra thumbnails.
const folder = 'dist/img'
const images = {}
for (const name of await readdir(folder)) {
  if (name.endsWith('.webp') && !name.endsWith('-sm.webp')) {
    const bytes = await readFile(folder + '/' + name)
    images[name.slice(0, -5)] = 'data:image/webp;base64,' + bytes.toString('base64')
  }
}
const dictionary = '<script id="apex-photos" type="application/json">' + JSON.stringify(images) + '</script>'
const favicon = 'data:image/svg+xml;base64,' + (await readFile('dist/apex.svg')).toString('base64')
const licenses = await readFile('dist/NOTICE.txt', 'utf8')
const source = await readFile('dist/index.html', 'utf8')
const portable = source
  .replace('./apex.svg', favicon)
  .replace(/\s*<meta property="og:image"[^>]+>/, '')
  .replace('<body>', '<body>\n    ' + dictionary)
  .replace('</body>', '<script type="text/plain" id="licenses">' + licenses + '</script>\n  </body>')
await writeFile('APEX.html', portable)
console.log('APEX.html · ' + Object.keys(images).length + ' фото')
