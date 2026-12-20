import { createHash } from 'node:crypto'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const distDir = fileURLToPath(new URL('../dist', import.meta.url))
const indexPath = join(distDir, 'index.html')

const routes = [
  'app/anzan',
  'app/anzan/privacy',
  'app/anzan/support',
  'app/catchnote/privacy',
  'app/crossline/privacy',
  'app/laborform/privacy',
  'app/laborform/support',
  'app/idphoto/privacy',
  'app/idphoto/support',
  'app/promptvault/privacy',
  'app/promptvault/support',
  'app/geckonote/privacy',
  'app/geckonote/support',
  'app/receiptcsv/privacy',
  'app/receiptcsv/support',
  'app/billform/privacy',
  'app/billform/support',
  'app/inkframe/privacy',
  'app/inkframe/support',
  'app/qrbrand/privacy',
  'app/qrbrand/support',
  'app/subsledger/privacy',
  'app/subsledger/support',
  'app/pressuretrack/privacy',
  'app/pressuretrack/support',
  'app/wattcalc/privacy',
  'app/wattcalc/support',
  'app/loanplan/privacy',
  'app/loanplan/support',
  'app/lanbeam',
  'app/lanbeam/privacy',
  'app/lanbeam/support',
  'app/minesweeper/privacy',
  'app/minesweeper/support',
  'app/minesweeper/share',
  'app/light-window/privacy',
  'app/light-window/support',
  'app/parcelfit/privacy',
  'app/parcelfit/support',
  'app/weightgraph/privacy',
  'app/weightgraph/support',
  'app/ledboard/privacy',
  'app/ledboard/support',
  'app/roomfit/privacy',
  'app/roomfit/support',
  'app/sealpad/privacy',
  'app/sealpad/support',
  'app/keepfew/privacy',
  'app/keepfew/support',
  'app/cleantuner/privacy',
  'app/cleantuner/support',
  'app/offmemo/privacy',
  'app/offmemo/support',
  'app/linelens/privacy',
  'app/linelens/support',
  'app/cutplan/privacy',
  'app/cutplan/support',
  'app/decibellab/privacy',
  'app/decibellab/support',
  'app/ringcut/privacy',
  'app/ringcut/support',
  'app/bakescale/privacy',
  'app/bakescale/support',
  'app/landplot/privacy',
  'app/landplot/support',
  'app/readaloud/privacy',
  'app/readaloud/support',
  'app/pulsetabata/privacy',
  'app/pulsetabata/support',
  'app/riseproof/privacy',
  'app/riseproof/support',
  'app/roamphrase/privacy',
  'app/roamphrase/support',
  'app/duskmix/privacy',
  'app/duskmix/support',
  'app/retaindeck/privacy',
  'app/retaindeck/support',
  'app/splitband/privacy',
  'app/splitband/support',
  'app/payloadlab/privacy',
  'app/payloadlab/support',
  'app/pourdial/privacy',
  'app/pourdial/support',
  'app/sizebridge/privacy',
  'app/sizebridge/support',
  'app/barload/privacy',
  'app/barload/support',
  'app/balancelift/privacy',
  'app/balancelift/support',
  'app/sunarc/privacy',
  'app/sunarc/support',
  'app/stitchgauge/privacy',
  'app/stitchgauge/support',
  'app/chordatlas/privacy',
  'app/chordatlas/support',
  'app/quotefolio/privacy',
  'app/quotefolio/support',
  'app/subnetcraft/privacy',
  'app/subnetcraft/support',
  'app/packledger/privacy',
  'app/packledger/support',
  'app/tempogrid/privacy',
  'app/tempogrid/support',
  'app/margindesk/privacy',
  'app/margindesk/support',
  'app/jetshift/privacy',
  'app/jetshift/support',
  'app/chromaspec/privacy',
  'app/chromaspec/support',
  'app/fermentlog/privacy',
  'app/fermentlog/support',
  'app/velodial/privacy',
  'app/velodial/support',
  'app/siteproof/privacy',
  'app/siteproof/support',
  'app/shipcheck/privacy',
  'app/shipcheck/support',
  'app/shiftloom/privacy',
  'app/shiftloom/support',
  'app/unitcart/privacy',
  'app/unitcart/support',
  'app/gradecraft/privacy',
  'app/gradecraft/support',
  'app/trailpace/privacy',
  'app/trailpace/support',
  'app/pagepace/privacy',
  'app/pagepace/support',
  'app/atmogauge/privacy',
  'app/atmogauge/support',
  'app/scoretable/privacy',
  'app/scoretable/support',
  'app/tracepane/privacy',
  'app/tracepane/support',
  'app/modutile/privacy',
  'app/modutile/support',
  'app/lunediary/privacy',
  'app/lunediary/support',
  'app/evenfare/privacy',
  'app/evenfare/support',
  'app/todaklog/privacy',
  'app/todaklog/support',
  'app/jasocount/privacy',
  'app/jasocount/support',
  'app/harutimes/privacy',
  'app/harutimes/support',
  'app/starmap/privacy',
  'app/starmap/support',
  'app/resumesheet/privacy',
  'app/resumesheet/support',
  'app/badasseugi/privacy',
  'app/badasseugi/support',
  'app/zipopen/privacy',
  'app/zipopen/support',
  'app/harukanji/privacy',
  'app/harukanji/support',
  'app/glowup75/privacy',
  'app/glowup75/support',
  'app/hairprint/privacy',
  'app/hairprint/support',
  'app/chatbook/privacy',
  'app/chatbook/support',
  'app/odolog/privacy',
  'app/odolog/support',
  'app/swingframe/privacy',
  'app/swingframe/support',
  'app/solifelt/privacy',
  'app/solifelt/support',
  'app/haruhangul',
  'app/haruhangul/privacy',
  'app/haruhangul/support',
  'app/pdfpack/privacy',
  'app/pdfpack/support',
  'app/nuihako/privacy',
  'app/nuihako/support',
  'app/vidslim/privacy',
  'app/vidslim/support',
  'app/rollmeter/privacy',
  'app/rollmeter/support',
  'app/blurshield/privacy',
  'app/blurshield/support',
  'app/panshelf/privacy',
  'app/panshelf/support',
  'app/seamlong/privacy',
  'app/seamlong/support',
  'app/leaflux/privacy',
  'app/leaflux/support',
  'app/stillfast/privacy',
  'app/stillfast/support',
  'app/tallytray/privacy',
  'app/tallytray/support',
  'app/shield',
  'app/shield/privacy',
  'app/shield/support',
  'app/pawrota/support',
  'app/pawrota/privacy',
  'app/entryloom/support',
  'app/cagegrid/privacy',
  'app/cagegrid/support',
  'app/lunadial/privacy',
  'app/lunadial/support',
  'app/solguard/privacy',
  'app/solguard/support',
  'app/entryloom/privacy',
  'app/cardgrove/privacy',
  'app/cardgrove/support',
  'app/spanmark/privacy',
  'app/spanmark/support',
  'tools/app-icon-generator',
  'tools/qr-code-generator',
  'tools/icon-resizer',
  'tools/feature-graphic-resizer',
]

// Link previews (KakaoTalk, iMessage) read static HTML only, so shared routes
// get their own Open Graph tags instead of the generic CMORE ones.
const siteUrl = 'https://cmore-team.github.io'
const meta = {
  'app/minesweeper/share': {
    title: '지뢰찾기 클래식 | 내 기록에 도전해 보세요',
    description: '친구가 지뢰찾기 클래식을 클리어했어요. 너도 해볼래?',
    image: `${siteUrl}/app/minesweeper/share/og.png`,
  },
  'app/haruhangul': {
    title: 'HaruHangul — Master Korean Hangul in 90 Seconds a Day',
    description: 'Read, assemble 2D syllable blocks (ㅎ+ㅏ+ㄴ→한), hear native audio, and trace all 40 Korean letters until Romanization disappears. Zero ads, 100% on-device.',
    image: `${siteUrl}/app/haruhangul/og.png`,
    appStoreId: '6844860173',
  },
  'app/shield': {
    title: 'Shield — Deep Focus App Blocker for iPhone',
    description: '120Hz OLED liquid focus bar, native Apple FamilyControls blocking, Strict & Mac-Only lock, Dynamic Island Live Activity, Pen 2 E2EE Mac QR relay, and OLED Focus Proof card. Zero accounts, 100% on-device.',
    image: `${siteUrl}/app/shield/og.png`,
    appStoreId: '6845894674',
  },
}

function withMeta(html, route, { title, description, image, appStoreId }) {
  const url = `${siteUrl}/${route}/`
  let extraTags = `<meta property="og:image" content="${image}" />\n    <meta name="twitter:image" content="${image}" />`
  if (appStoreId) {
    extraTags += `\n    <meta name="apple-itunes-app" content="app-id=${appStoreId}" />`
  }
  const replaced = html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${description}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${description}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta name="twitter:card" content=")[^"]*/, '$1summary_large_image')
    .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*/, `$1${description}`)
    .replace('<meta property="og:site_name"', `${extraTags}\n    <meta property="og:site_name"`)
  if (!replaced.includes(image) || !replaced.includes(url)) {
    throw new Error(`Open Graph injection failed for ${route}`)
  }
  return replaced
}

const guides = JSON.parse(readFileSync(new URL('../src/pages/app/field-guides/guides.json', import.meta.url), 'utf8'))
const indexHtml = readFileSync(indexPath, 'utf8')
for (const route of routes) {
  const routeDir = join(distDir, route)
  mkdirSync(routeDir, { recursive: true })
  const [prefix, slug, page] = route.split('/')
  if (prefix === 'app' && ['privacy', 'support'].includes(page) && guides[slug]?._iosforge) {
    const { _iosforge, ...guide } = guides[slug]
    const digest = createHash('sha256').update(JSON.stringify(guide)).digest('hex')
    if (digest !== _iosforge) throw new Error(`Update ${slug} through iosforge`)
    const marker = `<meta name="iosforge-guide" content="${slug}/${page}/${digest}">`
    writeFileSync(join(routeDir, 'index.html'), indexHtml.replace('</head>', marker + '</head>'))
  } else if (meta[route]) {
    writeFileSync(join(routeDir, 'index.html'), withMeta(indexHtml, route, meta[route]))
  } else {
    copyFileSync(indexPath, join(routeDir, 'index.html'))
  }
}
