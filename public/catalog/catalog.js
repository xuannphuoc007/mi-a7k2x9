/*
 * Crypto explainer catalogue: one shared "Other coins" menu linking every site in this repo, laid out like a rack of
 * magazine covers (a real screenshot of each site's cover, its metaphor title and a short intro).
 * Add <script src="/mi-a7k2x9/catalog/catalog.js" defer></script> to a page and a "Coin khác" button appears;
 * on the catalogue page itself (an element with id="catalog-hub") it renders the full newsstand.
 * Cover images live in covers/ (960×600 JPEG). Fonts are self-hosted in fonts/ under private family names.
 *
 * Admin settings come from config.json (edited from /admin/): per-coin state (show | hidden = left out of the menu
 * but the page still opens | closed = the page shows a "temporarily hidden" screen), which version to show, order,
 * a "New" badge, text overrides, the featured issue on the hub and a site-wide notice. No visits are counted.
 * On the admin page (an element with id="catalog-admin") nothing is mounted; the data is exposed as window.CATALOG.
 *
 * Two sections, always both on screen (no tabs, readers rarely clicked the second one): "Coin" (one explainer per coin)
 * and "Sự kiện lớn" / "Big events" (stories about one event, e.g. Mt. Gox), shown as a dark timeline band by year.
 * Each entry's kind ('coin' by default, or 'event') decides its section; issue numbers count within a section.
 */
(function () {
  if (window.__cryptoCatalog) return
  window.__cryptoCatalog = true

  var script = document.currentScript || document.querySelector('script[src*="catalog/catalog.js"]')
  var HERE = new URL('.', script ? script.src : location.href) // …/catalog/
  var ROOT = new URL('..', HERE) // …/mi-a7k2x9/
  var img = function (f) { return new URL('img/' + f, HERE).href }
  var here = function (f) { return new URL(f, HERE).href }

  var COINS = [
    { id: 'btc', cover: here('covers/btc.jpg'), name: 'Bitcoin', sym: 'BTC', logo: img('btc.svg'), color: '#f7931a',
      tag: { vi: 'Vàng kỹ thuật số', en: 'The Digital Gold' },
      intro: { vi: 'Lịch sử Bitcoin qua từng sự kiện lớn, từ khủng hoảng 2008 tới hôm nay.', en: 'The events that shaped Bitcoin, from the 2008 crisis to today.' },
      versions: [{ path: 'btc/', label: { vi: 'Lịch sử Bitcoin', en: 'Bitcoin history' } }] },
    { id: 'eth', cover: here('covers/eth.jpg'), name: 'Ethereum', sym: 'ETH', logo: img('eth.svg'), color: '#627eea',
      tag: { vi: 'Máy tính thế giới', en: 'The World Computer' },
      intro: { vi: 'Ethereum cho người mới: hợp đồng thông minh, phí gas, staking, DeFi và kinh tế của ETH.', en: 'Ethereum for beginners: smart contracts, gas, staking, DeFi and the economics of ETH.' },
      versions: [{ path: 'eth/', label: { vi: 'Câu chuyện Ethereum', en: 'The Ethereum story' } }] },
    { id: 'bnb', cover: here('covers/bnb.jpg'), name: 'BNB & Binance', sym: 'BNB', logo: img('bnb.png'), color: '#f0b90b',
      tag: { vi: 'Đế chế sàn giao dịch', en: 'The Exchange Empire' },
      intro: { vi: 'Sàn Binance hoạt động ra sao, BNB dùng để làm gì, cùng các vụ kiện, lệnh ân xá và rủi ro.', en: 'How Binance works, what BNB does, and the lawsuits, pardon and risks.' },
      versions: [{ path: 'bnb/', label: { vi: 'Câu chuyện BNB', en: 'The BNB story' } }] },
    { id: 'sol', cover: here('covers/sol.jpg'), name: 'Solana', sym: 'SOL', logo: img('sol.png'), color: '#9945ff',
      tag: { vi: 'Con tàu ánh sáng', en: 'The Ship of Light' },
      intro: { vi: 'Solana nhanh nhờ đâu, những lần sập mạng, cú FTX, đợt meme coin và cái giá phải trả.', en: 'Why Solana is fast, its outages, the FTX crash, the meme-coin wave and the trade-offs.' },
      versions: [{ path: 'sol/', label: { vi: 'Câu chuyện Solana', en: 'The Solana story' } }],
      also: ['sol-v2/', 'sol-v3/'] },
    { id: 'xrp', cover: here('covers/xrp.jpg'), name: 'XRP', sym: 'XRP', logo: null, color: '#23292f',
      tag: { vi: 'Giải phẫu XRP', en: 'Anatomy of XRP' },
      intro: { vi: 'XRP và XRP Ledger: chuyển tiền xuyên biên giới, ký quỹ của Ripple và vụ kiện SEC.', en: 'XRP and the XRP Ledger: cross-border payments, Ripple’s escrow and the SEC case.' },
      versions: [{ path: 'xrp/', label: { vi: 'Giải phẫu XRP', en: 'Anatomy of XRP' } }] },
    { id: 'usdt', cover: here('covers/usdt.jpg'), name: 'Tether', sym: 'USDT', logo: img('usdt.png'), color: '#26a17b',
      tag: { vi: 'Két sắt số', en: 'The Digital Vault' },
      intro: { vi: 'Đô la số không cần ngân hàng: USDT được in và đốt ra sao, két dự trữ, những năm bị nghi ngờ, USDT ở Việt Nam.', en: 'A dollar without a bank: how USDT is minted and burned, the vault, the years of doubt, USDT in Vietnam.' },
      versions: [{ path: 'usdt/', label: { vi: 'Két sắt số', en: 'The Digital Vault' } }] },
    { id: 'usdc', cover: here('covers/usdc.jpg'), name: 'USD Coin', sym: 'USDC', logo: img('usdc.png'), color: '#2775ca',
      tag: { vi: 'Hành trình của đồng đô la số', en: 'The Journey of a Digital Dollar' },
      intro: { vi: 'Circle in và đốt USDC thế nào, tiền dự trữ nằm đâu, ai hưởng lãi, cú sốc ngân hàng 2023.', en: 'How Circle mints and burns USDC, where the reserves sit, who keeps the interest, the 2023 bank scare.' },
      versions: [{ path: 'usdc-v2/', label: { vi: 'Câu chuyện USDC', en: 'The USDC story' } }],
      also: ['usdc/'] },
    { id: 'link', cover: here('covers/link.jpg'), name: 'Chainlink', sym: 'LINK', logo: img('link.png'), color: '#375bd2',
      tag: { vi: 'Mắt xích còn thiếu', en: 'The Missing Link' },
      intro: { vi: 'Chainlink đưa dữ liệu thật như giá vào blockchain ra sao, và token LINK dùng để làm gì.', en: 'How Chainlink brings real-world data like prices onto blockchains, and what the LINK token does.' },
      versions: [{ path: 'link-v3/', label: { vi: 'Câu chuyện Chainlink', en: 'The Chainlink story' } }],
      also: ['link/', 'link-v2/'] },
    { id: 'tron', cover: here('covers/tron.jpg'), name: 'TRON', sym: 'TRX', logo: img('trx.svg'), color: '#ef0027',
      tag: { vi: 'Con đường của đô la số', en: 'The Dollar Road' },
      intro: { vi: 'Vì sao phần lớn USDT chạy trên TRON: gửi tiền, băng thông và năng lượng, khoá TRX, 27 người tạo khối, Justin Sun và rủi ro.', en: 'Why so much USDT runs on TRON: sending money, bandwidth and energy, staking TRX, the 27 block producers, Justin Sun and the risks.' },
      versions: [{ path: 'tron/', label: { vi: 'Câu chuyện TRON', en: 'The TRON story' } }] },
    { id: 'hype', cover: here('covers/hype.jpg'), name: 'Hyperliquid', sym: 'HYPE', logo: img('hype.svg'), color: '#0b3d35',
      tag: { vi: 'Sợi dây & vách đá', en: 'The Rope & the Cliff' },
      intro: { vi: 'Mạng riêng sinh ra để làm sàn: cược bằng tiền vay, so với Binance, đội 11 người, quỹ HLP, đêm 10/10, đồng HYPE và rủi ro.', en: 'A network built to be an exchange: borrowed-money bets, versus Binance, the 11-person team, the HLP fund, 10 Oct, the HYPE coin and the risks.' },
      versions: [{ path: 'hyperliquid/', label: { vi: 'Câu chuyện Hyperliquid', en: 'The Hyperliquid story' } }] },
    { id: 'sui', cover: here('covers/sui.jpg'), name: 'Sui', sym: 'SUI', logo: img('sui.svg'), color: '#4da2ff',
      tag: { vi: 'Giọt nước', en: 'The Water Network' },
      intro: { vi: 'Mạng tiền của những người rời dự án Libra: mỗi khoản tiền chảy dòng riêng, đăng nhập bằng email, vụ đóng băng Cetus, hai lần ngừng mạng, đồng SUI và rủi ro.', en: 'The money network from ex-Libra engineers: every amount flows in its own stream, email sign-in, the Cetus freeze, two outages, the SUI coin and the risks.' },
      versions: [{ path: 'sui/', label: { vi: 'Câu chuyện Sui', en: 'The Sui story' } }] },
    { id: 'near', cover: here('covers/near.jpg'), name: 'NEAR Protocol', sym: 'NEAR', logo: img('near.png'), color: '#00ec97',
      tag: { vi: 'Phong bì lương', en: 'The Pay Envelope' },
      intro: { vi: 'Đồng coin sinh ra vì không trả được lương: gửi tiền bằng tên, chốt trong 1 giây, quầy chuyển tiền giữa 35 mạng, trợ lý AI tự trả tiền, vụ mất 3,8 triệu USD và rủi ro.', en: 'The coin born from a payroll problem: send by name, final in a second, a counter across 35 networks, AI assistants that pay, the $3.8M hack and the risks.' },
      versions: [{ path: 'near/', label: { vi: 'Câu chuyện NEAR', en: 'The NEAR story' } }] },
    { id: 'ton', cover: here('covers/ton.jpg'), name: 'TON & Gram', sym: 'GRAM', logo: img('ton.png'), color: '#0088cc',
      tag: { vi: 'Tiền đi bằng tin nhắn', en: 'Money by Message' },
      intro: { vi: 'Mạng tiền nằm ngay trong Telegram: ứng dụng nhỏ, game bấm nhận thưởng, hai kiểu ví, dòng ghi chú khi nạp sàn, đổi tên Toncoin thành Gram, Durov và rủi ro.', en: 'The money network inside Telegram: mini apps, tap games, two kinds of wallet, the exchange memo, Toncoin renamed Gram, Durov and the risks.' },
      versions: [{ path: 'ton/', label: { vi: 'Câu chuyện TON', en: 'The TON story' } }] },
    { id: 'mtgox', kind: 'event', cover: here('covers/mtgox.jpg'), name: 'Mt. Gox', sym: '2014', logo: img('mtgox.png'), wide: true, color: '#f39a1e',
      tag: { vi: 'Két thủng', en: 'The Leaking Vault' },
      intro: { vi: 'Sàn Bitcoin lớn nhất thế giới bị rút trộm suốt gần 3 năm mà không ai hay: 850.000 BTC biến mất, 200.000 BTC tìm lại, phiên toà, cáo buộc của Mỹ và hơn 12 năm chờ trả tiền.', en: 'The biggest Bitcoin exchange was drained for nearly three years unnoticed: 850,000 BTC gone, 200,000 found, the trial, the US charges and 12+ years of waiting to be repaid.' },
      versions: [{ path: 'mtgox/', label: { vi: 'Vụ sụp đổ Mt. Gox', en: 'The Mt. Gox Collapse' } }] },
    { id: 'luna', kind: 'event', cover: here('covers/luna.jpg'), name: 'Terra / Luna', sym: '2022', logo: img('luna.png'), color: '#172852',
      tag: { vi: 'Cái bập bênh gãy đôi', en: 'The Seesaw That Snapped' },
      intro: { vi: 'Đồng UST hứa luôn bằng 1 đô mà không giữ đô thật, được đỡ bằng đồng LUNA: lãi 19,5%, tuần sụp đổ tháng 5/2022, 40 tỷ đô bốc hơi, chuỗi domino, Do Kwon bỏ trốn và án 15 năm.', en: 'UST promised $1 without holding real dollars, propped up by LUNA: the 19.5% interest, the May 2022 crash, $40 billion gone, the dominoes, Do Kwon on the run and his 15-year sentence.' },
      versions: [{ path: 'luna/', label: { vi: 'Terra / Luna', en: 'Terra / Luna' } }] },
    { id: 'ftx', kind: 'event', cover: here('covers/ftx.jpg'), name: 'FTX', sym: '2022', logo: img('ftx.png'), wide: true, color: '#02a6c2',
      tag: { vi: 'Cửa sau', en: 'The Back Door' },
      intro: { vi: 'Sàn lớn thứ hai thế giới và quỹ Alameda chung một chủ: ống ngầm 8 tỷ đô tiền khách, đồng FTT tự in, 9 ngày sụp đổ tháng 11/2022, án 25 năm cho SBF và 5 đợt trả tiền "120% mà vẫn thiệt".', en: 'The world\'s second-biggest exchange and Alameda under one owner: an $8 billion back door for customer money, the self-printed FTT, nine days in November 2022, SBF\'s 25 years and the "120% but still short" payouts.' },
      versions: [{ path: 'ftx/', label: { vi: 'Vụ sụp đổ FTX', en: 'The FTX Collapse' } }] },
    { id: 'bybit', kind: 'event', cover: here('covers/bybit.jpg'), name: 'Bybit', sym: '2025', logo: img('bybit.png'), wide: true, color: '#f7a600',
      tag: { vi: 'Màn hình nói dối', en: 'The Lying Screen' },
      intro: { vi: 'Vụ trộm tiền số lớn nhất lịch sử: một tệp tải về, một trang web bị cài mã độc, ba người ký thấy đúng mà ký sai, 1,5 tỷ USD ETH mất trong vài phút, 72 giờ sàn không đóng cửa và 10 ngày hacker Triều Tiên rửa tiền.', en: 'The largest crypto theft on record: one download, a tampered website, three signers who saw the right order and signed the wrong one, $1.5 billion of ETH gone in minutes, 72 hours with the doors open and ten days of North Korean laundering.' },
      versions: [{ path: 'bybit/', label: { vi: 'Vụ hack Bybit 2025', en: 'The 2025 Bybit Hack' } }] },
    { id: 'binance-hack', kind: 'event', cover: here('covers/binance-hack.jpg'), name: 'Binance', sym: '2026', logo: img('binance.png'), color: '#f0b90b',
      tag: { vi: 'Phi vụ trong bóng tối', en: 'The Heist in the Dark' },
      intro: { vi: 'Vụ trộm tiền số lớn nhất lịch sử: bộ cài bị đánh tráo, buổi phỏng vấn xin việc giả, trợ lý AI nội bộ thành lối đi, máy ký làm theo lệnh kẻ trộm, khoảng 6,3 tỷ USD qua 10 cánh cửa trong một đêm, lưới chặn 2,85 tỷ và cuộc truy tìm hacker Triều Tiên.', en: 'The largest crypto theft on record: a swapped installer, a fake job interview, an internal AI tool turned corridor, a signing machine that obeyed the thieves, about $6.3 billion through ten doors in one night, $2.85 billion caught in the nets and the hunt for North Korean hackers.' },
      versions: [{ path: 'binance-hack/', label: { vi: 'Vụ hack Binance 2026', en: 'The 2026 Binance Hack' } }] },
  ]
  COINS.forEach(function (c) { if (c.kind !== 'event') c.kind = 'coin' })

  var TABS = [
    { id: 'coin', vi: 'Coin', en: 'Coins' },
    { id: 'event', vi: 'Sự kiện lớn', en: 'Big events' },
  ]

  var DEFAULT_ORDER = COINS.map(function (c) { return c.id })
  var CFG = null
  var LIST = COINS // coins shown in the menu, after the admin settings are applied

  /** apply config.json: state, chosen version, badge, text overrides, order */
  function applyConfig(cfg) {
    CFG = cfg || {}
    var cc = CFG.coins || {}
    COINS.forEach(function (c) {
      var o = cc[c.id] || {}
      c.state = o.state === 'hidden' || o.state === 'closed' ? o.state : 'show'
      var all = c.versions.map(function (v) { return v.path }).concat(c.also || [])
      c.main = o.version && all.indexOf(o.version) >= 0 ? o.version : c.versions[c.versions.length - 1].path
      c.badge = o.badge === 'new' ? 'new' : ''
      c.tagX = o.tag && (o.tag.vi || o.tag.en) ? o.tag : null
      c.introX = o.intro && (o.intro.vi || o.intro.en) ? o.intro : null
    })
    var order = (CFG.order || []).filter(function (id) { return DEFAULT_ORDER.indexOf(id) >= 0 })
    DEFAULT_ORDER.forEach(function (id) { if (order.indexOf(id) < 0) order.push(id) })
    var byId = {}
    COINS.forEach(function (c) { byId[c.id] = c })
    LIST = order.map(function (id) { return byId[id] }).filter(function (c) { return c.state === 'show' })
  }
  applyConfig(null)

  function loadConfig() {
    var bust = Math.floor(Date.now() / 60000) // at most one minute stale on our side (Pages may cache up to 10 min)
    return fetch(here('config.json?v=' + bust), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null })
      .catch(function () { return null })
  }

  var T = {
    btn: { vi: 'Bài khác', en: 'More stories' },
    btnEv: { vi: 'Bài khác', en: 'More stories' },
    subEv: { vi: 'Những biến cố lớn của thị trường crypto, kể lại dạng cuộn cho người mới.', en: 'The big events of the crypto market, told as scroll-through stories for beginners.' },
    empty: { vi: 'Chưa có bài nào trong mục này.', en: 'No stories in this section yet.' },
    kicker: { vi: 'Thư viện crypto', en: 'Crypto library' },
    title: { vi: 'Chọn một câu chuyện', en: 'Pick a story' },
    sub: { vi: 'Mỗi coin là một bài giải thích dạng cuộn, viết cho người mới.', en: 'Each coin is a scroll-through explainer written for beginners.' },
    issues: { vi: 'số', en: 'issues' },
    issue: { vi: 'Số', en: 'No.' },
    here: { vi: 'Đang xem', en: 'Reading' },
    read: { vi: 'Đọc', en: 'Read' },
    readNow: { vi: 'Đọc ngay →', en: 'Read now →' },
    newest: { vi: 'Số mới nhất', en: 'Latest issue' },
    featured: { vi: 'Số nổi bật', en: 'Featured issue' },
    allIssues: { vi: 'Tất cả các số', en: 'All issues' },
    all: { vi: 'Xem cả thư viện →', en: 'See the whole library →' },
    close: { vi: 'Đóng', en: 'Close' },
    note: { vi: 'Nội dung giáo dục, không phải lời khuyên đầu tư.', en: 'Educational content, not investment advice.' },
    isNew: { vi: 'Mới', en: 'New' },
    closedK: { vi: 'Tạm ẩn', en: 'Temporarily hidden' },
    closedT: { vi: 'Bài này đang tạm ẩn để cập nhật.', en: 'This story is hidden for now while it is updated.' },
    closedP: { vi: 'Bạn có thể đọc các bài khác trong thư viện trong lúc chờ.', en: 'You can read the other stories in the library meanwhile.' },
    dismiss: { vi: 'Ẩn thông báo', en: 'Dismiss' },
    sub2: { vi: 'Hai loại bài: tìm hiểu từng đồng coin, và kể lại những vụ sụp đổ, vụ hack lớn. Tất cả viết cho người mới.', en: 'Two kinds of story: one explainer per coin, and the big collapses and hacks retold. All written for beginners.' },
    coinsK: { vi: 'Từng đồng coin', en: 'One coin at a time' },
    coinsD: { vi: 'Mỗi bài trả lời: coin này là gì, dùng để làm gì, ai đứng sau và rủi ro ở đâu.', en: 'Each answers: what the coin is, what it is for, who is behind it and where the risks are.' },
    eventsK: { vi: 'Sự kiện lớn', en: 'Big events' },
    eventsD: { vi: 'Những vụ sụp đổ và vụ hack chấn động thị trường, kể lại từng bước như một vụ án.', en: 'The collapses and hacks that shook the market, retold step by step like a case file.' },
    seeCoins: { vi: 'Xem {n} bài coin ↓', en: 'See {n} coin stories ↓' },
    seeEvents: { vi: 'Xem {n} sự kiện ↓', en: 'See {n} big events ↓' },
    timeline: { vi: 'Dòng thời gian', en: 'Timeline' },
    swipe: { vi: 'Vuốt ngang để xem hết →', en: 'Swipe for more →' },
    hubSub: { vi: 'Các bài giải thích crypto dạng cuộn cho người mới: mỗi coin, mỗi sự kiện lớn là một câu chuyện với hình ảnh riêng.', en: 'Scroll-through crypto explainers for beginners: one story and one look for each coin and each big event.' },
  }

  var FONTS = ["@font-face{font-family:'CatSerif';font-style:normal;font-weight:800;font-display:swap;src:url(FONTS/fraunces-vietnamese-800-normal.woff2) format('woff2');unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}", "@font-face{font-family:'CatSerif';font-style:normal;font-weight:800;font-display:swap;src:url(FONTS/fraunces-latin-ext-800-normal.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}", "@font-face{font-family:'CatSerif';font-style:normal;font-weight:800;font-display:swap;src:url(FONTS/fraunces-latin-800-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}", "@font-face{font-family:'CatSans';font-style:normal;font-weight:500;font-display:swap;src:url(FONTS/be-vietnam-pro-vietnamese-500-normal.woff2) format('woff2');unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}", "@font-face{font-family:'CatSans';font-style:normal;font-weight:500;font-display:swap;src:url(FONTS/be-vietnam-pro-latin-ext-500-normal.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}", "@font-face{font-family:'CatSans';font-style:normal;font-weight:500;font-display:swap;src:url(FONTS/be-vietnam-pro-latin-500-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}", "@font-face{font-family:'CatSans';font-style:normal;font-weight:700;font-display:swap;src:url(FONTS/be-vietnam-pro-vietnamese-700-normal.woff2) format('woff2');unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}", "@font-face{font-family:'CatSans';font-style:normal;font-weight:700;font-display:swap;src:url(FONTS/be-vietnam-pro-latin-ext-700-normal.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}", "@font-face{font-family:'CatSans';font-style:normal;font-weight:700;font-display:swap;src:url(FONTS/be-vietnam-pro-latin-700-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}", "@font-face{font-family:'CatSans';font-style:normal;font-weight:800;font-display:swap;src:url(FONTS/be-vietnam-pro-vietnamese-800-normal.woff2) format('woff2');unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}", "@font-face{font-family:'CatSans';font-style:normal;font-weight:800;font-display:swap;src:url(FONTS/be-vietnam-pro-latin-ext-800-normal.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}", "@font-face{font-family:'CatSans';font-style:normal;font-weight:800;font-display:swap;src:url(FONTS/be-vietnam-pro-latin-800-normal.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}"]
  function loadFonts() {
    if (document.getElementById('catalog-fonts')) return
    var st = document.createElement('style')
    st.id = 'catalog-fonts'
    st.textContent = FONTS.join('').replace(/FONTS\//g, here('fonts/'))
    document.head.appendChild(st)
  }

  var LKEY = 'catalog-lang'
  var lang = (document.documentElement.lang || '').slice(0, 2) === 'en' ? 'en' : 'vi'
  try { var saved = localStorage.getItem(LKEY); if (saved === 'en' || saved === 'vi') lang = saved } catch (e) {}
  var tr = function (o) { return o[lang] }
  var pad = function (n) { return (n < 10 ? '0' : '') + n }

  // Which site/version is this page?
  var rel = location.pathname.slice(new URL(ROOT).pathname.length)
  var curPath = (rel.split('/')[0] || '') + '/'
  var curCoin = null
  COINS.forEach(function (c) { c.versions.concat((c.also || []).map(function (p) { return { path: p } })).forEach(function (v) { if (v.path === curPath) curCoin = c.id }) })

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch] }) }
  var mainHref = function (c) { return new URL(c.main, ROOT).href }
  var tagOf = function (c) { return (c.tagX && c.tagX[lang]) || tr(c.tag) }
  var introOf = function (c) { return (c.introX && c.introX[lang]) || tr(c.intro) }
  var issueNo = function (c) { return COINS.filter(function (x) { return x.kind === c.kind }).indexOf(c) + 1 }
  var tabName = function (id) { var t = TABS.filter(function (x) { return x.id === id })[0]; return t ? t[lang] : '' }
  var inTab = function (id) { return LIST.filter(function (c) { return c.kind === id }) }
  /** the tab strip; counts show how many stories each tab holds */
  function tabsHTML(active, cls) {
    return '<div class="' + cls + '" role="tablist">' + TABS.map(function (t) {
      return '<button role="tab" data-tab="' + t.id + '" aria-selected="' + (t.id === active) + '" class="' + (t.id === active ? 'on' : '') + '">' + esc(t[lang]) + ' <b>' + inTab(t.id).length + '</b></button>'
    }).join('') + '</div>'
  }

  /** events in date order (the year is in sym), coins in menu order */
  var eventsByYear = function () {
    return inTab('event').map(function (c, i) { return [parseInt(c.sym, 10) || 0, i, c] }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1] }).map(function (x) { return x[2] })
  }
  var fill = function (o, n) { return tr(o).replace('{n}', n) }

  /** the big-events section: a dark band, one column per story, with the year on a timeline above each cover */
  function bandHTML(id) {
    var ev = eventsByYear()
    if (!ev.length) return ''
    var last = null
    return '<section class="band"' + (id ? ' id="' + id + '"' : '') + '>' +
      '<div class="bhd"><div><div class="bk">' + esc(tr(T.eventsK)) + ' <span>' + ev.length + '</span></div><p>' + esc(tr(T.eventsD)) + '</p></div><div class="bt">' + esc(tr(T.timeline)) + ' ' + esc(ev[0].sym) + ' → ' + esc(ev[ev.length - 1].sym) + '<span class="sw">' + esc(tr(T.swipe)) + '</span></div></div>' +
      '<div class="tl">' + ev.map(function (c) {
        var y = c.sym === last ? '' : c.sym
        last = c.sym
        return '<div class="ti"><div class="yr"><b>' + esc(y) + '</b></div>' + coverHTML(c, false) + '</div>'
      }).join('') + '</div></section>'
  }

  /** a small fan of three covers */
  var fanHTML = function (list) { return '<span class="fan" aria-hidden="true">' + list.slice(0, 3).map(function (c) { return '<img src="' + c.cover + '" alt="">' }).join('') + '</span>' }

  /** the two doors at the top of the library: coins, big events */
  function doorsHTML() {
    var co = inTab('coin')
    var ev = eventsByYear()
    return '<nav class="doors" aria-label="' + esc(tr(T.kicker)) + '">' +
      '<a class="door" href="#coin">' + fanHTML(co) + '<span class="dk">' + esc(tr(T.coinsK)) + ' <b>' + co.length + '</b></span><span class="dd">' + esc(tr(T.coinsD)) + '</span><span class="dl">' + co.map(function (c) { return esc(c.sym) }).join(' · ') + '</span><span class="dg">' + esc(fill(T.seeCoins, co.length)) + '</span></a>' +
      '<a class="door dark" href="#su-kien">' + fanHTML(ev.slice().reverse()) + '<span class="dk">' + esc(tr(T.eventsK)) + ' <b>' + ev.length + '</b></span><span class="dd">' + esc(tr(T.eventsD)) + '</span><span class="dl">' + ev.map(function (c) { return esc(c.name) + ' ' + esc(c.sym) }).join(' · ') + '</span><span class="dg">' + esc(fill(T.seeEvents, ev.length)) + '</span></a>' +
    '</nav>'
  }

  function logoHTML(c, size) {
    if (c.logo && c.wide) return '<img class="lg wide" src="' + c.logo + '" alt="" height="' + size + '" style="height:' + size + 'px;width:auto">'
    if (c.logo) return '<img class="lg" src="' + c.logo + '" alt="" width="' + size + '" height="' + size + '">'
    return '<span class="lg txt" style="width:' + size + 'px;height:' + size + 'px;background:' + c.color + '">' + esc(c.sym) + '</span>'
  }

  /** one magazine cover: screenshot, issue number, logo + name, metaphor title, intro */
  function coverHTML(c, big) {
    var on = c.id === curCoin
    return '<a class="cv' + (on ? ' on' : '') + (big ? ' big' : '') + '" data-id="' + c.id + '" href="' + mainHref(c) + '" style="--c:' + c.color + '"' + (on ? ' aria-current="page"' : '') + '>' +
      '<span class="shot"><img src="' + c.cover + '" alt="" loading="lazy" width="960" height="600">' +
        '<span class="no">' + esc(tr(T.issue)) + ' ' + pad(issueNo(c)) + '</span>' +
        (on ? '<span class="here">' + esc(tr(T.here)) + '</span>' : c.badge === 'new' ? '<span class="here nw">' + esc(tr(T.isNew)) + '</span>' : '') +
      '</span>' +
      '<span class="meta"><span class="who">' + logoHTML(c, big ? 30 : 22) + '<span>' + esc(c.name) + ' <i>' + esc(c.sym) + '</i></span></span>' +
        '<span class="mt">' + esc(tagOf(c)) + '</span>' +
        '<span class="in">' + esc(introOf(c)) + '</span>' +
        (big ? '<span class="go">' + esc(tr(T.readNow)) + '</span>' : '') +
      '</span></a>'
  }

  var CARD_CSS = [
    '.cv{display:flex;flex-direction:column;gap:10px;text-decoration:none;color:#16181d;border-radius:4px;outline-offset:4px}',
    '.shot{position:relative;display:block;aspect-ratio:16/10;overflow:hidden;background:#e9e3d6;border:1px solid rgba(22,24,29,.14);box-shadow:0 1px 0 rgba(22,24,29,.06),0 14px 28px -16px rgba(40,30,10,.45);transition:transform .2s ease,box-shadow .2s ease}',
    '.shot img{display:block;width:100%;height:100%;object-fit:cover}',
    '.shot:after{content:"";position:absolute;left:0;right:0;bottom:0;height:5px;background:var(--c)}',
    '.cv:hover .shot,.cv:focus-visible .shot{transform:translateY(-4px) rotate(-.4deg);box-shadow:0 1px 0 rgba(22,24,29,.06),0 22px 34px -16px rgba(40,30,10,.55)}',
    '.no{position:absolute;right:8px;top:8px;background:#16181d;color:#fff;font:800 11px/1 CatSans,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:5px 7px}',
    '.here{position:absolute;left:0;top:12px;background:var(--c);color:#fff;font:800 11px/1 CatSans,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;padding:6px 10px 6px 8px;text-shadow:0 1px 1px rgba(0,0,0,.35)}',
    '.cv.on .shot{outline:3px solid var(--c);outline-offset:3px}',
    '.here.nw{background:#16181d;color:#fff;text-shadow:none}.here.nw:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#00ec97;margin-right:6px;vertical-align:1px}',
    '.meta{display:flex;flex-direction:column;gap:4px}',
    '.who{display:flex;align-items:center;gap:8px;font:700 13px/1.2 CatSans,system-ui,sans-serif;color:#4a4d55}',
    '.who i{font-style:normal;color:#8a8d95}',
    '.lg{border-radius:50%;object-fit:contain;flex:none;background:#fff}',
    '.lg.wide{border-radius:0;background:transparent}',
    '.lg.txt{display:grid;place-items:center;color:#fff;font:800 9px/1 CatSans,system-ui,sans-serif}',
    '.mt{font:800 21px/1.1 CatSerif,Georgia,"Times New Roman",serif;letter-spacing:-.01em;color:#16181d}',
    '.in{font:500 13.5px/1.45 CatSans,system-ui,sans-serif;color:#3d4048;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    '.vers{display:flex;flex-wrap:wrap;gap:6px;margin-top:-2px}.vers a{font:700 12px/1 CatSans,system-ui,sans-serif;color:#16181d;border:1px solid rgba(22,24,29,.25);padding:6px 8px;text-decoration:none}',
    '.cv.big{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:clamp(18px,3vw,40px);align-items:center}',
    '.cv.big .mt{font-size:clamp(30px,4vw,54px);line-height:1.02}',
    '.cv.big .in{font-size:clamp(15px,1.3vw,18px);-webkit-line-clamp:5}',
    '.cv.big .who{font-size:15px}',
    '.go{margin-top:10px;align-self:flex-start;background:#16181d;color:#fff;font:800 14px/1 CatSans,system-ui,sans-serif;padding:12px 16px}',
    '.cv.big:hover .go{background:var(--c)}',
    '@media (max-width:720px){.cv.big{grid-template-columns:1fr}}',
  ].join('')

  var BAND_CSS = [
    '.band{background:#16130f;color:#f4ecdd;background-image:radial-gradient(rgba(255,240,210,.05) 1px,transparent 1.2px);background-size:8px 8px}',
    '.bhd{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap}',
    '.bk{font:800 clamp(24px,3vw,34px)/1.05 CatSerif,Georgia,serif;letter-spacing:-.01em;color:#fff}',
    '.bk span{display:inline-block;vertical-align:middle;margin-left:6px;background:#e0322c;color:#fff;font:800 13px/1 CatSans,system-ui,sans-serif;padding:5px 7px}',
    '.bhd p{margin:8px 0 0;font:500 15px/1.5 CatSans,system-ui,sans-serif;color:#d7cbb6;max-width:52ch}',
    '.bt{font:800 11.5px/1 CatSans,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#e3b25a}.bt .sw{display:none;margin-top:8px;letter-spacing:.04em;text-transform:none;font-size:13px;color:#d7cbb6}',
    '.tl{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(196px,1fr);gap:20px;overflow-x:auto;padding:4px 2px 18px;scroll-snap-type:x mandatory}',
    '.ti{scroll-snap-align:start;position:relative}',
    '.yr{position:relative;height:40px;margin-bottom:10px;border-bottom:2px solid rgba(244,236,221,.25)}',
    '.ti:not(:last-child) .yr{margin-right:-20px}',
    '@media (max-width:900px){.bt .sw{display:block}}',
    '.yr b{position:absolute;left:0;bottom:-1px;transform:translateY(50%);background:#e3b25a;color:#16130f;font:800 13px/1 CatSans,system-ui,sans-serif;padding:5px 8px;letter-spacing:.04em}',
    '.yr b:empty{display:none}',
    '.band .cv{color:#f4ecdd}.band .mt{color:#fff}.band .in{color:#cdbfa8}.band .who{color:#e2d6c2}.band .who i{color:#a8997f}',
    '.band .shot{border-color:rgba(255,255,255,.12);box-shadow:0 14px 28px -14px rgba(0,0,0,.8)}',
    '.band .no{background:#e0322c}',
    '.band .lg{background:#fff}.band .lg.wide{background:#fff;padding:2px 4px;border-radius:2px}',
  ].join('')

  var HUB_CSS = [
    '.doors{display:grid;grid-template-columns:1fr 1fr;gap:clamp(14px,2vw,24px);padding:clamp(20px,3vw,32px) 0;border-bottom:1px solid rgba(22,24,29,.2)}',
    '.door{position:relative;display:flex;flex-direction:column;gap:8px;padding:22px 22px 20px;min-height:250px;text-decoration:none;color:#16181d;background:#fffaf0;border:2px solid #16181d;box-shadow:6px 6px 0 #16181d;transition:transform .15s,box-shadow .15s}',
    '.door:hover,.door:focus-visible{transform:translate(-2px,-2px);box-shadow:8px 8px 0 #16181d}',
    '.door.dark{background:#16130f;color:#f4ecdd;border-color:#16130f;box-shadow:6px 6px 0 #e0322c}.door.dark:hover{box-shadow:8px 8px 0 #e0322c}',
    '.fan{position:relative;display:block;height:92px;margin-bottom:6px}',
    '.fan img{position:absolute;top:6px;width:132px;height:82px;object-fit:cover;border:2px solid #fff;box-shadow:0 6px 14px rgba(0,0,0,.3)}',
    '.fan img:nth-child(1){left:0;transform:rotate(-6deg)}.fan img:nth-child(2){left:78px;transform:rotate(2deg);z-index:1}.fan img:nth-child(3){left:156px;transform:rotate(7deg)}',
    '.dk{font:800 clamp(28px,3.4vw,44px)/1 CatSerif,Georgia,serif;letter-spacing:-.015em}',
    '.dk b{display:inline-block;vertical-align:middle;margin-left:6px;background:#16181d;color:#fff;font:800 14px/1 CatSans,system-ui,sans-serif;padding:5px 7px}.dark .dk b{background:#e0322c}',
    '.dd{font:500 clamp(15px,1.3vw,17px)/1.45 CatSans,system-ui,sans-serif;color:#3d4048;max-width:44ch}.dark .dd{color:#d7cbb6}',
    '.dl{font:700 12.5px/1.5 CatSans,system-ui,sans-serif;color:#7a5a1e;letter-spacing:.02em}.dark .dl{color:#e3b25a}',
    '.dg{margin-top:auto;align-self:flex-start;font:800 14px/1 CatSans,system-ui,sans-serif;background:#16181d;color:#fff;padding:11px 14px}.dark .dg{background:#e0322c}',
    '.bleed{margin:0 calc(-1 * clamp(16px,4vw,40px))}',
    '.hubband{padding:clamp(26px,4vw,44px) clamp(16px,4vw,40px) clamp(16px,2vw,24px);scroll-margin-top:10px}',
    '.hubband .tl{grid-auto-columns:minmax(200px,1fr);gap:22px}.hubband .ti:not(:last-child) .yr{margin-right:-22px}',
    '.sec2{display:flex;align-items:center;gap:10px;margin:0;padding-top:clamp(26px,4vw,44px);font:800 clamp(26px,3vw,36px)/1.05 CatSerif,Georgia,serif;letter-spacing:-.01em}',
    '.sec2 span{background:#16181d;color:#fff;font:800 13px/1 CatSans,system-ui,sans-serif;padding:5px 7px}',
    '.sd{margin:8px 0 22px;font:500 15.5px/1.5 CatSans,system-ui,sans-serif;color:#3d4048;max-width:60ch}',
    '#coin{scroll-margin-top:10px}',
    '@media (max-width:720px){.doors{grid-template-columns:1fr}.door{min-height:0}.fan img{width:104px;height:65px}.fan img:nth-child(2){left:62px}.fan img:nth-child(3){left:124px}.fan{height:78px}.hubband .tl{grid-auto-columns:minmax(200px,78%)}}',
  ].join('')

  var TOAST_CSS = [
    '.toast{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:2147483000;display:flex;gap:12px;align-items:flex-start;max-width:min(560px,calc(100vw - 120px));padding:12px 14px;background:#fffdf6;color:#16181d;border:2px solid #16181d;box-shadow:0 10px 30px rgba(10,12,20,.25);font:600 14px/1.45 CatSans,system-ui,sans-serif}',
    '.toast.warn{background:#fff3df;border-color:#9a6500}.toast b{display:block;font-weight:800;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#7a5a1e;margin-bottom:2px}',
    '.toast button{flex:none;border:1.5px solid #16181d;background:transparent;width:30px;height:30px;cursor:pointer;font:700 14px/1 CatSans,system-ui,sans-serif;color:#16181d}',
  ].join('')

  var CSS = [
    ':host{all:initial}',
    '*{box-sizing:border-box}',
    '.fab{position:fixed;left:16px;bottom:16px;z-index:2147483000;display:flex;align-items:center;gap:10px;padding:7px 14px 7px 8px;border:0;border-radius:10px;background:#16181d;color:#fff;font:800 14px/1 CatSans,system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(10,12,20,.28)}',
    '.fab:hover{background:#2a2d35}',
    '.mini{position:relative;width:62px;height:30px;flex:none}',
    '.mini img{position:absolute;top:2px;width:40px;height:25px;object-fit:cover;border:1.5px solid #fff;box-shadow:0 2px 5px rgba(0,0,0,.35)}',
    '.mini img:nth-child(1){left:0;transform:rotate(-8deg)}.mini img:nth-child(2){left:11px;transform:rotate(-1deg)}.mini img:nth-child(3){left:22px;transform:rotate(7deg)}',
    '.fab:focus-visible,.x:focus-visible,.lang button:focus-visible,.cv:focus-visible,.all:focus-visible{outline:2px solid #3b82f6;outline-offset:2px}',
    '.shade{position:fixed;inset:0;z-index:2147483001;background:rgba(12,14,20,.45);opacity:0;pointer-events:none;transition:opacity .2s}',
    '.panel{position:fixed;top:0;left:0;bottom:0;z-index:2147483002;width:min(780px,100vw);background:#f6f1e7;color:#16181d;transform:translateX(-102%);transition:transform .28s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;box-shadow:10px 0 40px rgba(10,12,20,.3)}',
    '.open .shade{opacity:1;pointer-events:auto}.open .panel{transform:none}',
    '.top{display:flex;align-items:flex-start;gap:12px;padding:20px 22px 16px;border-bottom:3px double #16181d}',
    '.k{font:800 11.5px/1 CatSans,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#7a5a1e}',
    '.top h2{margin:8px 0 0;font:800 clamp(26px,4vw,36px)/1.02 CatSerif,Georgia,serif;letter-spacing:-.015em}',
    '.top p{margin:8px 0 0;font:500 14px/1.45 CatSans,system-ui,sans-serif;color:#4a4d55;max-width:44ch}',
    '.ctl{margin-left:auto;display:flex;gap:8px;align-items:center;flex:none}',
    '.lang{display:flex;border:1.5px solid #16181d}.lang button{border:0;background:transparent;padding:6px 9px;font:800 12px/1 CatSans,system-ui,sans-serif;cursor:pointer;color:#16181d}.lang button.on{background:#16181d;color:#fff}',
    '.x{width:38px;height:38px;border:1.5px solid #16181d;background:transparent;font:700 18px/1 CatSans,system-ui,sans-serif;cursor:pointer;color:#16181d}',
    '.none{grid-column:1/-1;font:500 15px/1.5 CatSans,system-ui,sans-serif;color:#5c5f67}',
    '.scroll{overflow-y:auto;flex:1}',
    '.jump{display:flex;gap:8px;padding:12px 22px;border-bottom:1px solid rgba(22,24,29,.18);flex:none;flex-wrap:wrap}',
    '.jump a{display:inline-flex;align-items:center;gap:6px;text-decoration:none;font:800 13.5px/1 CatSans,system-ui,sans-serif;color:#16181d;border:1.5px solid #16181d;padding:8px 10px}',
    '.jump a.ev{background:#16130f;color:#fff;border-color:#16130f}.jump a b{background:rgba(22,24,29,.12);padding:3px 5px;font-size:11.5px}.jump a.ev b{background:#e0322c;color:#fff}',
    '.sh{padding:22px 22px 0}.sh .bk{font:800 24px/1.05 CatSerif,Georgia,serif;color:#16181d}.sh .bk span{display:inline-block;vertical-align:middle;margin-left:6px;background:#16181d;color:#fff;font:800 12px/1 CatSans,system-ui,sans-serif;padding:4px 6px}.sh p{margin:6px 0 0;font:500 14px/1.45 CatSans,system-ui,sans-serif;color:#4a4d55}',
    '.list{padding:18px 22px 26px;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(220px,100%),1fr));gap:26px 20px;align-content:start}',
    '.panel .band{padding:22px 22px 8px}.panel .tl{grid-auto-columns:minmax(190px,1fr)}.panel .bk{font-size:26px}.panel .bt .sw{display:block}',
    BAND_CSS,
    '.lbl b{margin-left:6px;background:#e0322c;padding:3px 5px;font-size:11px}',
    '.foot{padding:14px 22px 18px;border-top:1px solid rgba(22,24,29,.15)}',
    '.all{display:block;text-align:center;padding:13px;background:#16181d;color:#fff;text-decoration:none;font:800 14px/1 CatSans,system-ui,sans-serif}',
    '.all:hover{background:#2a2d35}',
    CARD_CSS,
    TOAST_CSS,
    '.closed{position:fixed;inset:0;z-index:2147482999;background:#f6f1e7;overflow-y:auto;color:#16181d}',
    '.closed .in2{max-width:1000px;margin:0 auto;padding:clamp(28px,6vw,70px) 22px 90px}',
    '.closed h1{margin:10px 0 0;font:800 clamp(34px,6vw,64px)/1.02 CatSerif,Georgia,serif;letter-spacing:-.02em}',
    '.closed p{margin:12px 0 26px;font:500 17px/1.5 CatSans,system-ui,sans-serif;color:#3d4048}',
    '.closed .list{padding:0;overflow:visible}',
    '@media (max-width:640px){.jump{padding:10px 12px}.sh{padding:18px 16px 0}.panel .band{padding:18px 16px 6px}.panel .tl{grid-auto-columns:minmax(160px,72%)}.toast{left:10px;bottom:62px;right:10px;transform:none;max-width:none;bottom:10px;padding:10px}.fab{left:10px;bottom:10px;padding:5px 10px 5px 6px;font-size:13px;gap:6px}.mini{width:52px}.mini img{width:34px;height:22px}.mini img:nth-child(2){left:9px}.mini img:nth-child(3){left:18px}.list{padding:14px 16px 22px;grid-template-columns:1fr 1fr;gap:20px 14px}.mt{font-size:17px}.in{display:none}.top{padding:16px}}',
    '@media (prefers-reduced-motion:reduce){.panel,.shade,.shot{transition:none}}',
  ].join('')

  function mountWidget() {
    loadFonts()
    var host = document.createElement('div')
    host.id = 'crypto-catalog'
    document.body.appendChild(host)
    var root = host.attachShadow({ mode: 'open' })
    var wrap = document.createElement('div')
    root.innerHTML = '<style>' + CSS + '</style>'
    root.appendChild(wrap)
    var opened = false
    var me = null
    COINS.forEach(function (c) { if (c.id === curCoin) me = c })
    var evFirst = !!(me && me.kind === 'event')

    function render() {
      var others = LIST.filter(function (c) { return c.id !== curCoin })
      var co = inTab('coin')
      var ev = inTab('event')
      // the thumbnails on the button mix both kinds, so it is clear there is more than coins
      var pick = ev.filter(function (c) { return c.id !== curCoin }).slice(-2).concat(co.filter(function (c) { return c.id !== curCoin }).slice(-1))
      var mini = pick.map(function (c) { return '<img src="' + c.cover + '" alt="">' }).join('')
      var coinsSec = '<section id="cc-coin"><div class="sh"><div class="bk">' + esc(tr(T.coinsK)) + ' <span>' + co.length + '</span></div><p>' + esc(tr(T.coinsD)) + '</p></div>' +
        '<div class="list">' + (co.length ? co.map(function (c) { return '<div>' + coverHTML(c, false) + '</div>' }).join('') : '<p class="none">' + esc(tr(T.empty)) + '</p>') + '</div></section>'
      var evSec = bandHTML('cc-event')
      wrap.className = opened ? 'open' : ''
      wrap.innerHTML =
        '<button class="fab" aria-haspopup="dialog" aria-expanded="' + opened + '"><span class="mini" aria-hidden="true">' + mini + '</span><span class="lbl">' + esc(tr(T.btn)) + '<b>' + others.length + '</b></span></button>' +
        '<div class="shade"></div>' +
        '<aside class="panel" role="dialog" aria-modal="true" aria-label="' + esc(tr(T.kicker)) + '"' + (opened ? '' : ' inert') + '>' +
          '<div class="top"><div><div class="k">' + esc(tr(T.kicker)) + ' · ' + LIST.length + ' ' + esc(tr(T.issues)) + '</div><h2>' + esc(tr(T.title)) + '</h2><p>' + esc(tr(T.sub2)) + '</p></div>' +
          '<div class="ctl"><div class="lang" role="group" aria-label="Language"><button data-l="vi" class="' + (lang === 'vi' ? 'on' : '') + '">VI</button><button data-l="en" class="' + (lang === 'en' ? 'on' : '') + '">EN</button></div>' +
          '<button class="x" aria-label="' + esc(tr(T.close)) + '">✕</button></div></div>' +
          '<div class="jump"><a href="#cc-coin" data-go="cc-coin">' + esc(tr(T.coinsK)) + ' <b>' + co.length + '</b></a><a class="ev" href="#cc-event" data-go="cc-event">' + esc(tr(T.eventsK)) + ' <b>' + ev.length + '</b></a></div>' +
          '<div class="scroll">' + evSec + coinsSec + '</div>' +
          '<div class="foot"><a class="all" href="' + HERE.href + '">' + esc(tr(T.all)) + '</a></div>' +
        '</aside>'
      wrap.querySelector('.fab').onclick = function () { set(true) }
      wrap.querySelector('.shade').onclick = function () { set(false) }
      wrap.querySelector('.x').onclick = function () { set(false) }
      wrap.querySelectorAll('[data-go]').forEach(function (a) {
        a.onclick = function (e) { e.preventDefault(); var t = wrap.querySelector('#' + a.getAttribute('data-go')); if (t) t.scrollIntoView({ block: 'start', behavior: 'smooth' }) }
      })
      wrap.querySelectorAll('.lang button').forEach(function (b) {
        b.onclick = function () { lang = b.getAttribute('data-l'); try { localStorage.setItem(LKEY, lang) } catch (e) {} render(); var f = wrap.querySelector('.lang button.on'); if (f) f.focus() }
      })
      // keep the list at the top (the events band comes first); only slide the timeline to the story being read
      if (opened && evFirst) { var cur = wrap.querySelector('.band .cv.on'); var tl = wrap.querySelector('.band .tl'); if (cur && tl) tl.scrollLeft = Math.max(0, cur.parentNode.offsetLeft - tl.offsetLeft - 20) }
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
    var cur = null
    COINS.forEach(function (c) { if (c.id === curCoin) cur = c })
    if (cur && cur.state === 'closed') showClosed(root)
    showNotice(root)
  }

  /** a closed story: cover the page with a calm "temporarily hidden" screen that links to the other issues */
  function showClosed(root) {
    var box = document.createElement('div')
    box.className = 'closed'
    box.setAttribute('role', 'dialog')
    box.setAttribute('aria-modal', 'true')
    box.innerHTML = '<div class="in2"><div class="k">' + esc(tr(T.kicker)) + ' · ' + esc(tr(T.closedK)) + '</div><h1>' + esc(tr(T.closedT)) + '</h1><p>' + esc(tr(T.closedP)) + '</p>' +
      '<div class="list">' + LIST.filter(function (c) { return c.id !== curCoin }).map(function (c) { return '<div>' + coverHTML(c, false) + '</div>' }).join('') + '</div>' +
      '<p><a class="all" href="' + HERE.href + '">' + esc(tr(T.all)) + '</a></p></div>'
    root.appendChild(box)
    document.documentElement.style.overflow = 'hidden'
  }

  /** site-wide notice set from the admin page; each text can be dismissed once per browser */
  function showNotice(root) {
    var n = CFG && CFG.notice
    if (!n || !n.on) return
    var text = n[lang] || n.vi || n.en
    if (!text) return
    if (n.until && new Date().toISOString().slice(0, 10) > n.until) return
    var key = 'catalog-notice-' + String(text).length + '-' + String(text).slice(0, 24)
    try { if (localStorage.getItem(key)) return } catch (e) {}
    var t = document.createElement('div')
    t.className = 'toast' + (n.kind === 'warn' ? ' warn' : '')
    t.setAttribute('role', 'status')
    t.innerHTML = '<div><b>' + esc(tr(T.kicker)) + '</b>' + esc(text) + '</div><button aria-label="' + esc(tr(T.dismiss)) + '">✕</button>'
    t.querySelector('button').onclick = function () { try { localStorage.setItem(key, '1') } catch (e) {} t.remove() }
    root.appendChild(t)
  }

  function mountHub(el) {
    loadFonts()
    var style = document.createElement('style')
    document.head.appendChild(style)
    style.textContent = CARD_CSS + TOAST_CSS + BAND_CSS + HUB_CSS
    var first = true
    function render() {
      document.documentElement.lang = lang
      var co = inTab('coin')
      var feat = LIST.filter(function (c) { return CFG && c.id === CFG.featured })[0] || LIST[LIST.length - 1]
      el.innerHTML =
        doorsHTML() +
        (feat ? '<section class="feat"><div class="lbl">' + esc(tr(CFG && CFG.featured === feat.id ? T.featured : T.newest)) + '</div>' + coverHTML(feat, true) + '</section>' : '') +
        '<div class="bleed">' + bandHTML('su-kien').replace('<section class="band"', '<section class="band hubband"') + '</div>' +
        '<section id="coin"><h2 class="sec2">' + esc(tr(T.coinsK)) + ' <span>' + co.length + '</span></h2><p class="sd">' + esc(tr(T.coinsD)) + '</p>' +
        '<div class="grid">' + (co.length ? co.map(function (c) { return '<div>' + coverHTML(c, false) + '</div>' }).join('') : '<p>' + esc(tr(T.empty)) + '</p>') + '</div></section>'
      document.querySelectorAll('[data-hub-lang]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-hub-lang') === lang) })
      document.querySelectorAll('[data-t]').forEach(function (n) { var k = n.getAttribute('data-t'); if (T[k]) n.textContent = tr(T[k]) })
      document.title = tr(T.kicker) + ' — ' + (lang === 'vi' ? 'các bài giải thích' : 'explainers')
      // old links to the events tab (#su-kien, #events) now land on the events band
      if (first && /^#(events?|su-kien)/.test(location.hash)) { var t = document.getElementById('su-kien'); if (t) setTimeout(function () { t.scrollIntoView({ block: 'start' }) }, 50) }
      first = false
    }
    document.querySelectorAll('[data-hub-lang]').forEach(function (b) {
      b.addEventListener('click', function () { lang = b.getAttribute('data-hub-lang'); try { localStorage.setItem(LKEY, lang) } catch (e) {} render() })
    })
    render()
    showNotice(document.body)
  }

  function start() {
    if (document.getElementById('catalog-admin')) return // the admin page reads window.CATALOG itself
    loadConfig().then(function (cfg) {
      applyConfig(cfg)
      var hub = document.getElementById('catalog-hub')
      if (hub) mountHub(hub)
      else mountWidget()
    })
  }
  window.CATALOG = { coins: COINS, tabs: TABS, root: ROOT.href, here: HERE.href, applyConfig: applyConfig, loadFonts: loadFonts }
  // Wait for the page (and its React hydration) to settle before adding anything to <body>.
  function later() { setTimeout(start, 400) }
  if (document.readyState === 'complete') later()
  else window.addEventListener('load', later)
})()
