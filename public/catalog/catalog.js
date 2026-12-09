/*
 * Crypto explainer catalogue — one shared menu linking every site in this repo.
 * Add <script src="/mi-a7k2x9/catalog/catalog.js" defer></script> to a page and a
 * "Coin khác" button appears; it opens a panel listing every coin and version.
 * On the catalogue page itself (an element with id="catalog-hub") it renders the full grid.
 */
(function () {
  if (window.__cryptoCatalog) return
  window.__cryptoCatalog = true

  var script = document.currentScript || document.querySelector('script[src*="catalog/catalog.js"]')
  var HERE = new URL('.', script ? script.src : location.href) // …/catalog/
  var ROOT = new URL('..', HERE) // …/mi-a7k2x9/
  var img = function (f) { return new URL('img/' + f, HERE).href }

  var COINS = [
    { id: 'btc', name: 'Bitcoin', sym: 'BTC', logo: img('btc.svg'), color: '#f7931a',
      tag: { vi: 'Vàng kỹ thuật số', en: 'The Digital Gold' },
      intro: { vi: 'Lịch sử Bitcoin qua từng sự kiện lớn, từ khủng hoảng 2008 tới hôm nay.', en: 'The events that shaped Bitcoin, from the 2008 crisis to today.' },
      versions: [{ path: 'btc/', label: { vi: 'Lịch sử Bitcoin', en: 'Bitcoin history' } }] },
    { id: 'eth', name: 'Ethereum', sym: 'ETH', logo: img('eth.svg'), color: '#627eea',
      tag: { vi: 'Máy tính thế giới', en: 'The World Computer' },
      intro: { vi: 'Ethereum cho người mới: hợp đồng thông minh, phí gas, staking, DeFi và kinh tế của ETH.', en: 'Ethereum for beginners: smart contracts, gas, staking, DeFi and the economics of ETH.' },
      versions: [{ path: 'eth/', label: { vi: 'Câu chuyện Ethereum', en: 'The Ethereum story' } }] },
    { id: 'bnb', name: 'BNB & Binance', sym: 'BNB', logo: img('bnb.png'), color: '#f0b90b',
      tag: { vi: 'Đế chế sàn giao dịch', en: 'The Exchange Empire' },
      intro: { vi: 'Sàn Binance hoạt động ra sao, BNB dùng để làm gì, cùng các vụ kiện, lệnh ân xá và rủi ro.', en: 'How Binance works, what BNB does, and the lawsuits, pardon and risks.' },
      versions: [{ path: 'bnb/', label: { vi: 'Câu chuyện BNB', en: 'The BNB story' } }] },
    { id: 'sol', name: 'Solana', sym: 'SOL', logo: img('sol.png'), color: '#9945ff',
      tag: { vi: 'Con tàu ánh sáng', en: 'The Ship of Light' },
      intro: { vi: 'Solana nhanh nhờ đâu, những lần sập mạng, cú FTX, đợt meme coin và cái giá phải trả.', en: 'Why Solana is fast, its outages, the FTX crash, the meme-coin wave and the trade-offs.' },
      versions: [{ path: 'sol/', label: { vi: 'Câu chuyện Solana', en: 'The Solana story' } }],
      also: ['sol-v2/', 'sol-v3/'] },
    { id: 'xrp', name: 'XRP', sym: 'XRP', logo: null, color: '#23292f',
      tag: { vi: 'Giải phẫu XRP', en: 'Anatomy of XRP' },
      intro: { vi: 'XRP và XRP Ledger: chuyển tiền xuyên biên giới, ký quỹ của Ripple và vụ kiện SEC.', en: 'XRP and the XRP Ledger: cross-border payments, Ripple’s escrow and the SEC case.' },
      versions: [{ path: 'xrp/', label: { vi: 'Giải phẫu XRP', en: 'Anatomy of XRP' } }] },
    { id: 'usdt', name: 'Tether', sym: 'USDT', logo: img('usdt.png'), color: '#26a17b',
      tag: { vi: 'Két sắt số', en: 'The Digital Vault' },
      intro: { vi: 'Đô la số không cần ngân hàng: USDT được in và đốt ra sao, két dự trữ, những năm bị nghi ngờ, USDT ở Việt Nam.', en: 'A dollar without a bank: how USDT is minted and burned, the vault, the years of doubt, USDT in Vietnam.' },
      versions: [{ path: 'usdt/', label: { vi: 'Két sắt số', en: 'The Digital Vault' } }] },
    { id: 'usdc', name: 'USD Coin', sym: 'USDC', logo: img('usdc.png'), color: '#2775ca',
      tag: { vi: 'Hành trình của đồng đô la số', en: 'The Journey of a Digital Dollar' },
      intro: { vi: 'Circle in và đốt USDC thế nào, tiền dự trữ nằm đâu, ai hưởng lãi, cú sốc ngân hàng 2023.', en: 'How Circle mints and burns USDC, where the reserves sit, who keeps the interest, the 2023 bank scare.' },
      versions: [{ path: 'usdc-v2/', label: { vi: 'Câu chuyện USDC', en: 'The USDC story' } }],
      also: ['usdc/'] },
    { id: 'link', name: 'Chainlink', sym: 'LINK', logo: img('link.png'), color: '#375bd2',
      tag: { vi: 'Mắt xích còn thiếu', en: 'The Missing Link' },
      intro: { vi: 'Chainlink đưa dữ liệu thật như giá vào blockchain ra sao, và token LINK dùng để làm gì.', en: 'How Chainlink brings real-world data like prices onto blockchains, and what the LINK token does.' },
      versions: [{ path: 'link-v3/', label: { vi: 'Câu chuyện Chainlink', en: 'The Chainlink story' } }],
      also: ['link/', 'link-v2/'] },
    { id: 'tron', name: 'TRON', sym: 'TRX', logo: img('trx.svg'), color: '#ef0027',
      tag: { vi: 'Con đường của đô la số', en: 'The Dollar Road' },
      intro: { vi: 'Vì sao phần lớn USDT chạy trên TRON: gửi tiền, băng thông và năng lượng, khoá TRX, 27 người tạo khối, Justin Sun và rủi ro.', en: 'Why so much USDT runs on TRON: sending money, bandwidth and energy, staking TRX, the 27 block producers, Justin Sun and the risks.' },
      versions: [{ path: 'tron/', label: { vi: 'Câu chuyện TRON', en: 'The TRON story' } }] },
    { id: 'hype', name: 'Hyperliquid', sym: 'HYPE', logo: img('hype.svg'), color: '#0b3d35',
      tag: { vi: 'Sợi dây & vách đá', en: 'The Rope & the Cliff' },
      intro: { vi: 'Mạng riêng sinh ra để làm sàn: cược bằng tiền vay, so với Binance, đội 11 người, quỹ HLP, đêm 10/10, đồng HYPE và rủi ro.', en: 'A network built to be an exchange: borrowed-money bets, versus Binance, the 11-person team, the HLP fund, 10 Oct, the HYPE coin and the risks.' },
      versions: [{ path: 'hyperliquid/', label: { vi: 'Câu chuyện Hyperliquid', en: 'The Hyperliquid story' } }] },
    { id: 'sui', name: 'Sui', sym: 'SUI', logo: img('sui.svg'), color: '#4da2ff',
      tag: { vi: 'Giọt nước', en: 'The Water Network' },
      intro: { vi: 'Mạng tiền của những người rời dự án Libra: mỗi khoản tiền chảy dòng riêng, đăng nhập bằng email, vụ đóng băng Cetus, hai lần ngừng mạng, đồng SUI và rủi ro.', en: 'The money network from ex-Libra engineers: every amount flows in its own stream, email sign-in, the Cetus freeze, two outages, the SUI coin and the risks.' },
      versions: [{ path: 'sui/', label: { vi: 'Câu chuyện Sui', en: 'The Sui story' } }] },
    { id: 'near', name: 'NEAR Protocol', sym: 'NEAR', logo: img('near.png'), color: '#00ec97',
      tag: { vi: 'Phong bì lương', en: 'The Pay Envelope' },
      intro: { vi: 'Đồng coin sinh ra vì không trả được lương: gửi tiền bằng tên, chốt trong 1 giây, quầy chuyển tiền giữa 35 mạng, trợ lý AI tự trả tiền, vụ mất 3,8 triệu USD và rủi ro.', en: 'The coin born from a payroll problem: send by name, final in a second, a counter across 35 networks, AI assistants that pay, the $3.8M hack and the risks.' },
      versions: [{ path: 'near/', label: { vi: 'Câu chuyện NEAR', en: 'The NEAR story' } }] },
  ]

  var T = {
    btn: { vi: 'Coin khác', en: 'Other coins' },
    title: { vi: 'Thư viện crypto', en: 'Crypto library' },
    sub: { vi: 'Chọn một coin để xem bài giải thích.', en: 'Pick a coin to open its explainer.' },
    here: { vi: 'Đang xem', en: 'Viewing' },
    all: { vi: 'Mở trang tổng hợp →', en: 'Open the overview page →' },
    close: { vi: 'Đóng', en: 'Close' },
    versions: { vi: 'bản', en: 'versions' },
  }

  var LKEY = 'catalog-lang'
  var lang = 'vi'
  try { lang = localStorage.getItem(LKEY) === 'en' ? 'en' : 'vi' } catch (e) {}
  var tr = function (o) { return o[lang] }

  // Which site/version is this page?
  var rel = location.pathname.slice(new URL(ROOT).pathname.length)
  var curPath = (rel.split('/')[0] || '') + '/'
  var curCoin = null
  COINS.forEach(function (c) { c.versions.concat((c.also || []).map(function (p) { return { path: p } })).forEach(function (v) { if (v.path === curPath) curCoin = c.id }) })

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch] }) }

  function logoHTML(c, size) {
    if (c.logo) return '<img class="logo" src="' + c.logo + '" alt="" width="' + size + '" height="' + size + '">'
    return '<span class="logo txt" style="width:' + size + 'px;height:' + size + 'px;background:' + c.color + '">' + esc(c.sym) + '</span>'
  }

  function cardHTML(c) {
    var chips = c.versions.map(function (v) {
      var on = v.path === curPath
      return '<a class="chip' + (on ? ' on' : '') + '" href="' + new URL(v.path, ROOT).href + '"' + (on ? ' aria-current="page"' : '') + '>' +
        esc(tr(v.label)) + (on ? ' <b>· ' + esc(tr(T.here)) + '</b>' : '') + '</a>'
    }).join('')
    var main = new URL(c.versions[c.versions.length - 1].path, ROOT).href
    return '<article class="card' + (c.id === curCoin ? ' cur' : '') + '" style="--c:' + c.color + '">' +
      '<a class="head" href="' + main + '">' + logoHTML(c, 44) +
      '<span class="nm"><b>' + esc(c.name) + ' <i>' + esc(c.sym) + '</i></b><span class="tag">' + esc(tr(c.tag)) + '</span></span></a>' +
      '<p class="intro">' + esc(tr(c.intro)) + '</p>' +
      '<div class="chips">' + chips + '</div></article>'
  }

  var CSS = [
    ':host{all:initial}',
    '*{box-sizing:border-box;font-family:"Be Vietnam Pro",system-ui,-apple-system,"Segoe UI",sans-serif}',
    '.fab{position:fixed;left:16px;bottom:16px;z-index:2147483000;display:flex;align-items:center;gap:8px;padding:8px 14px 8px 8px;border-radius:999px;border:1px solid #e3e6ec;background:#fff;color:#1d2433;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 6px 22px rgba(20,30,60,.18)}',
    '.fab:hover{border-color:#9aa6bd}.fab:focus-visible,.chip:focus-visible,.x:focus-visible,.lang button:focus-visible,.head:focus-visible,.all:focus-visible{outline:2px solid #2a6df4;outline-offset:2px}',
    '.stack{display:flex}.stack img,.stack .txt{width:24px;height:24px;border-radius:50%;margin-left:-7px;border:2px solid #fff;background:#fff;object-fit:contain}.stack>*:first-child{margin-left:0}',
    '.shade{position:fixed;inset:0;z-index:2147483001;background:rgba(15,20,35,.35);opacity:0;pointer-events:none;transition:opacity .2s}',
    '.panel{position:fixed;top:0;left:0;bottom:0;z-index:2147483002;width:min(420px,94vw);background:#f7f8fb;color:#1d2433;transform:translateX(-102%);transition:transform .25s ease;display:flex;flex-direction:column;box-shadow:8px 0 30px rgba(20,30,60,.2)}',
    '.open .shade{opacity:1;pointer-events:auto}.open .panel{transform:none}',
    '.top{display:flex;align-items:flex-start;gap:10px;padding:18px 18px 10px;border-bottom:1px solid #e3e6ec;background:#fff}',
    '.top h2{margin:0;font-size:20px;font-weight:800}.top p{margin:4px 0 0;font-size:13px;color:#5b6578;line-height:1.45}',
    '.x{margin-left:auto;flex:none;width:36px;height:36px;border-radius:10px;border:1px solid #e3e6ec;background:#fff;font-size:18px;cursor:pointer;color:#1d2433}',
    '.lang{display:flex;border:1px solid #e3e6ec;border-radius:8px;overflow:hidden;flex:none;margin-top:4px}.lang button{border:0;background:#fff;padding:4px 8px;font-size:12px;font-weight:800;cursor:pointer;color:#5b6578}.lang button.on{background:#1d2433;color:#fff}',
    '.list{overflow-y:auto;padding:14px;display:grid;gap:12px}',
    '.card{background:#fff;border:1px solid #e3e6ec;border-left:4px solid var(--c);border-radius:14px;padding:12px 14px}',
    '.card.cur{box-shadow:0 0 0 2px var(--c)}',
    '.head{display:flex;gap:12px;align-items:center;text-decoration:none;color:inherit}',
    '.logo{width:44px;height:44px;border-radius:50%;object-fit:contain;flex:none;background:#fff}',
    '.logo.txt{display:grid;place-items:center;color:#fff;font-size:11px;font-weight:800;letter-spacing:.02em}',
    '.nm{display:flex;flex-direction:column}.nm b{font-size:16px}.nm i{font-style:normal;color:#8a93a6;font-weight:700;font-size:12px}.tag{font-size:13px;color:var(--c);font-weight:700;filter:brightness(.85)}',
    '.intro{margin:8px 0 10px;font-size:13.5px;line-height:1.5;color:#3d4659}',
    '.chips{display:flex;flex-wrap:wrap;gap:6px}',
    '.chip{display:inline-block;padding:6px 10px;border-radius:999px;border:1px solid #d5dae3;background:#fff;color:#1d2433;text-decoration:none;font-size:13px;font-weight:600}',
    '.chip:hover{border-color:var(--c)}.chip.on{background:var(--c);border-color:var(--c);color:#fff}.chip.on b{font-weight:800}',
    '.foot{padding:12px 18px 18px;border-top:1px solid #e3e6ec;background:#fff}',
    '.all{display:block;text-align:center;padding:10px;border-radius:10px;background:#1d2433;color:#fff;text-decoration:none;font-weight:700;font-size:14px}',
    '@media (max-width:640px){.fab{left:10px;bottom:10px;padding:6px 10px 6px 6px;font-size:13px}.fab .lbl{display:none}.fab .stack img,.fab .stack .txt{width:22px;height:22px}}',
    '@media (prefers-reduced-motion:reduce){.panel,.shade{transition:none}}',
  ].join('')

  function mountWidget() {
    var host = document.createElement('div')
    host.id = 'crypto-catalog'
    document.body.appendChild(host)
    var root = host.attachShadow({ mode: 'open' })
    var wrap = document.createElement('div')
    root.innerHTML = '<style>' + CSS + '</style>'
    root.appendChild(wrap)
    var opened = false
    var lastFocus = null

    function render() {
      var stack = COINS.filter(function (c) { return c.id !== curCoin }).slice(0, 3).map(function (c) { return logoHTML(c, 24) }).join('')
      wrap.className = opened ? 'open' : ''
      wrap.innerHTML =
        '<button class="fab" aria-haspopup="dialog" aria-expanded="' + opened + '"><span class="stack" aria-hidden="true">' + stack + '</span><span class="lbl">' + esc(tr(T.btn)) + '</span></button>' +
        '<div class="shade"></div>' +
        '<aside class="panel" role="dialog" aria-modal="true" aria-label="' + esc(tr(T.title)) + '"' + (opened ? '' : ' inert') + '>' +
          '<div class="top"><div><h2>' + esc(tr(T.title)) + '</h2><p>' + esc(tr(T.sub)) + '</p></div>' +
          '<div class="lang" role="group" aria-label="Language"><button data-l="vi" class="' + (lang === 'vi' ? 'on' : '') + '">VI</button><button data-l="en" class="' + (lang === 'en' ? 'on' : '') + '">EN</button></div>' +
          '<button class="x" aria-label="' + esc(tr(T.close)) + '">✕</button></div>' +
          '<div class="list">' + COINS.map(cardHTML).join('') + '</div>' +
          '<div class="foot"><a class="all" href="' + HERE.href + '">' + esc(tr(T.all)) + '</a></div>' +
        '</aside>'
      wrap.querySelector('.fab').onclick = function () { lastFocus = document.activeElement; set(true) }
      wrap.querySelector('.shade').onclick = function () { set(false) }
      wrap.querySelector('.x').onclick = function () { set(false) }
      wrap.querySelectorAll('.lang button').forEach(function (b) {
        b.onclick = function () { lang = b.getAttribute('data-l'); try { localStorage.setItem(LKEY, lang) } catch (e) {} render(); var f = wrap.querySelector('.lang button.on'); if (f) f.focus() }
      })
    }
    function set(v) {
      opened = v
      render()
      if (v) { var x = wrap.querySelector('.x'); if (x) x.focus() }
      else { var f = wrap.querySelector('.fab'); if (f) f.focus() }
    }
    document.addEventListener('keydown', function (e) {
      if (opened && e.key === 'Escape') { e.stopPropagation(); set(false) }
    }, true)
    render()
  }

  function mountHub(el) {
    var style = document.createElement('style')
    style.textContent = CSS.replace(':host{all:initial}', '').replace(/\.fab[^}]*}/g, '')
    document.head.appendChild(style)
    function render() {
      el.innerHTML = '<div class="list hub">' + COINS.map(cardHTML).join('') + '</div>'
      document.querySelectorAll('[data-hub-lang]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-hub-lang') === lang) })
      document.querySelectorAll('[data-t]').forEach(function (n) { var k = n.getAttribute('data-t'); if (n.dataset[lang]) n.textContent = n.dataset[lang]; else if (T[k]) n.textContent = tr(T[k]) })
    }
    document.querySelectorAll('[data-hub-lang]').forEach(function (b) {
      b.addEventListener('click', function () { lang = b.getAttribute('data-hub-lang'); try { localStorage.setItem(LKEY, lang) } catch (e) {} render() })
    })
    render()
  }

  function start() {
    var hub = document.getElementById('catalog-hub')
    if (hub) mountHub(hub)
    else mountWidget()
  }
  // Wait for the page (and its React hydration) to settle before adding anything to <body>.
  function later() { setTimeout(start, 400) }
  if (document.readyState === 'complete') later()
  else window.addEventListener('load', later)
})()
