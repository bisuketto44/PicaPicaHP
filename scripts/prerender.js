// ビルドの仕上げ。各ページを一度表示させて、本文入りのHTML(docs/store1.html など)を書き出す。
// 検索エンジンがページごとの内容・タイトル・紹介文を読めるようにするためのもの
require = require('esm')(module)
const fs = require('fs')
const path = require('path')
const { JSDOM, ResourceLoader, VirtualConsole } = require('jsdom')
const { routes } = require('../src/router')
const { siteUrl, pageTitle } = require('../src/site')

const docs = path.join(__dirname, '..', 'docs')
const template = fs.readFileSync(path.join(docs, 'index.html'), 'utf8')
const home = siteUrl + '/'

const address = (postalCode, streetAddress) => ({
  '@type': 'PostalAddress',
  postalCode,
  addressCountry: 'JP',
  addressRegion: '大阪府',
  addressLocality: '八尾市',
  streetAddress,
})

// 検索エンジン向けの店舗情報(構造化データ)。住所や電話が変わったらここも直す
const org = {
  '@type': 'NGO',
  '@id': home + '#org',
  name: '社会福祉法人ゆるり福祉会',
  url: home,
  telephone: '+81-72-997-7475',
  foundingDate: '2006-03',
  address: address('581-0043', '空港1-146-2'),
}
const stores = {
  1: {
    '@type': ['CafeOrCoffeeShop', 'Bakery'],
    '@id': home + 'store1#store',
    name: 'カフェ＆ベーカリー Pica Pica 空港店',
    url: home + 'store1',
    image: home + 'ogp-1.jpg',
    telephone: '+81-72-997-7475',
    email: 'pica2@eco.ocn.ne.jp',
    address: address('581-0043', '空港1-146-2'),
    hasMenu: home + 'store1_menu',
    sameAs: [
      'https://www.instagram.com/picapica7475/',
      'https://www.facebook.com/picapicasagyousyo/',
    ],
    parentOrganization: org,
  },
  2: {
    '@type': 'CafeOrCoffeeShop',
    '@id': home + 'store2#store',
    name: 'cafe rest pica pica 市役所店',
    url: home + 'store2',
    image: home + 'ogp-2.jpg',
    telephone: '+81-72-999-9922',
    email: 'pica3@able.ocn.ne.jp',
    address: address('581-0003', '本町1丁目1番1号 八尾市役所地下1階'),
    hasMenu: home + 'store2_menu',
    sameAs: [
      'https://www.instagram.com/cafe__pica_pica/',
      'https://www.facebook.com/picapicasiyakusyoten/',
    ],
    parentOrganization: org,
  },
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function head(route) {
  const url = siteUrl + route.path
  const title = esc(pageTitle(route.meta))
  const description = esc(route.meta.description)
  const graph =
    route.path === '/'
      ? [{ '@type': 'WebSite', name: 'Pica Pica', alternateName: 'Pica Pica ゆるり福祉会', url: home }, org, stores[1], stores[2]]
      : [stores[route.meta.store]]
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${url}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Pica Pica ゆるり福祉会">',
    '<meta property="og:locale" content="ja_JP">',
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:image" content="${home}ogp-${route.meta.store || 1}.jpg">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<script type="application/ld+json">${json.replace(/</g, '\\u003c')}</script>`,
  ].join('')
}

// サイト内のファイルは docs から読み、外部(地図・フォント)は読みに行かない
class LocalFiles extends ResourceLoader {
  fetch(url) {
    if (!url.startsWith(home)) return null
    return fs.promises.readFile(path.join(docs, decodeURIComponent(new URL(url).pathname)))
  }
}

const styles = (document) =>
  [...document.querySelectorAll('link[rel=stylesheet]')]
    .map((l) => l.getAttribute('href'))
    .filter((href) => !/^https?:/.test(href))

async function render(route) {
  const { window } = new JSDOM(template, {
    url: siteUrl + route.path,
    runScripts: 'dangerously',
    resources: new LocalFiles(),
    pretendToBeVisual: true,
    virtualConsole: new VirtualConsole().on('jsdomError', (e) => {
      if (!/Not implemented/.test(e.message)) console.warn(route.path, e.message)
    }),
  })
  const { document } = window
  const first = styles(document)
  const limit = Date.now() + 20000
  while (!document.querySelector('.app main h1')) {
    if (Date.now() > limit) throw new Error(`${route.path} を書き出せませんでした`)
    await new Promise((r) => setTimeout(r, 50))
  }
  const body = document.querySelector('.app').outerHTML
  const css = styles(document).filter((href) => !first.includes(href))
  window.close()

  const html = template
    .replace(/<title>[^]*?<\/title>/, () => head(route))
    // ページ用のCSSは共通CSSより後に読む(順番が変わると見た目が変わる)
    .replace('</head>', () => css.map((href) => `<link rel="stylesheet" href="${href}">`).join('') + '</head>')
    .replace(/<div id="?app"?><\/div>/, () => `<div id="app">${body}</div>`)
  if (!html.includes(body) || !html.includes('rel="canonical"')) {
    throw new Error('public/index.html の <title> か <div id="app"> が見つかりません')
  }
  return html
}

async function main() {
  for (const route of routes) {
    const html = await render(route)
    const file = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`
    fs.writeFileSync(path.join(docs, file), html)
    console.log('書き出し', file, Math.round(html.length / 1024) + 'KB')
  }
  fs.writeFileSync(path.join(docs, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${home}sitemap.xml\n`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
