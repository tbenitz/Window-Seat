const { buildSync } = require('esbuild')
const fs = require('node:fs')
buildSync({
  entryPoints: ['src/main.js'],
  bundle: true,
  loader: { '.glb': 'dataurl', '.jpg': 'dataurl' },
  minify: true,
  legalComments: 'inline',
  target: 'chrome106',
  outfile: 'assets/journey.js',
})
const read = (p) => fs.readFileSync(p, 'utf8')
const standalone = read('index.html')
  .replace(
    '<link rel="stylesheet" href="assets/window.css">',
    () => '<style>' + read('assets/window.css') + '</style>',
  )
  .replaceAll(
    'assets/mark.svg',
    'data:image/svg+xml;base64,' + Buffer.from(read('assets/mark.svg')).toString('base64'),
  )
  .replace(
    '<script src="assets/journey.js"></script>',
    () => '<script>' + read('assets/journey.js').replace(/<\/script/gi, '<\\/script') + '</script>',
  )
fs.writeFileSync(
  'Window-Seat-Offline.html',
  '<!--\n' + read('vendor/THREE-LICENSE.txt') + '-->\n' + standalone,
)
