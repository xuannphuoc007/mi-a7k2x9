/*
 * Crypto explainer catalogue: one shared "More stories" menu linking every site in this repo, laid out as a plain list:
 * one row per story (logo tile in the story's colour, name + symbol or year, metaphor title, one line of intro).
 * Add <script src="/mi-a7k2x9/catalog/catalog.js" defer></script> to a page and a "Coin khác" button appears;
 * on the catalogue page itself (an element with id="catalog-hub") it renders the full newsstand.
 * Cover screenshots in covers/ (960×600 JPEG) are used by the admin page only. Fonts are self-hosted in fonts/.
 *
 * Admin settings come from config.json (edited from /admin/): per-coin state (show | hidden = left out of the menu
 * but the page still opens | closed = the page shows a "temporarily hidden" screen), which version to show, order,
 * a "New" badge, text overrides, the featured issue on the hub and a site-wide notice. No visits are counted.
 * On the admin page (an element with id="catalog-admin") nothing is mounted; the data is exposed as window.CATALOG.
 *
 * Two sections, always both on screen (no tabs, readers rarely clicked the second one): "Coin" (one explainer per coin)
 * and "Sự kiện lớn" / "Big events" (stories about one event, e.g. Mt. Gox, listed by year). Side by side on wide
 * screens, stacked on phones with a small jump line. Each entry's kind ('coin' by default, or 'event') decides its section.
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
      intro: { vi: 'Sàn Bitcoin lớn nhất thời đó bị trộm dần suốt nhiều năm rồi phá sản năm 2014. Nhiều khách đến nay vẫn đang chờ được trả tiền.', en: 'The biggest Bitcoin exchange of its day was robbed for years and went bust in 2014. Many customers are still waiting to be repaid.' },
      versions: [{ path: 'mtgox/', label: { vi: 'Vụ sụp đổ Mt. Gox', en: 'The Mt. Gox Collapse' } }] },
    { id: 'luna', kind: 'event', cover: here('covers/luna.jpg'), name: 'Terra / Luna', sym: '2022', logo: img('luna.png'), color: '#172852',
      tag: { vi: 'Cái bập bênh gãy đôi', en: 'The Seesaw That Snapped' },
      intro: { vi: 'Một đồng “đô la số” không có đô la thật đứng sau. Tháng 5/2022 nó sụp đổ, khoảng 40 tỷ USD bốc hơi trong vài ngày.', en: 'A “digital dollar” with no real dollars behind it. It collapsed in May 2022 and about $40 billion vanished within days.' },
      versions: [{ path: 'luna/', label: { vi: 'Terra / Luna', en: 'Terra / Luna' } }] },
    { id: 'ftx', kind: 'event', cover: here('covers/ftx.jpg'), name: 'FTX', sym: '2022', logo: img('ftx.png'), wide: true, color: '#02a6c2',
      tag: { vi: 'Cửa sau', en: 'The Back Door' },
      intro: { vi: 'Sàn lớn thứ hai thế giới lén lấy tiền của khách để dùng riêng. Bị lộ, sàn sụp trong 9 ngày, chủ sàn lĩnh 25 năm tù.', en: 'The world’s second-biggest exchange secretly used its customers’ money. Once found out it fell in nine days, and its founder got 25 years.' },
      versions: [{ path: 'ftx/', label: { vi: 'Vụ sụp đổ FTX', en: 'The FTX Collapse' } }] },
    { id: 'bybit', kind: 'event', cover: here('covers/bybit.jpg'), name: 'Bybit', sym: '2025', logo: img('bybit.png'), wide: true, color: '#f7a600',
      tag: { vi: 'Màn hình nói dối', en: 'The Lying Screen' },
      intro: { vi: 'Tin tặc Triều Tiên lừa người của sàn Bybit ký nhầm một lệnh chuyển tiền và lấy mất 1,5 tỷ USD chỉ trong vài phút.', en: 'North Korean hackers tricked Bybit’s staff into signing the wrong transfer and took $1.5 billion in a few minutes.' },
      versions: [{ path: 'bybit/', label: { vi: 'Vụ hack Bybit 2025', en: 'The 2025 Bybit Hack' } }] },
    { id: 'binance-hack', kind: 'event', cover: here('covers/binance-hack.jpg'), name: 'Binance', sym: '2026', logo: img('binance.png'), color: '#f0b90b',
      tag: { vi: 'Phi vụ trong bóng tối', en: 'The Heist in the Dark' },
      intro: { vi: 'Kẻ trộm lẻn vào Binance, sàn lớn nhất thế giới, lấy khoảng 6,3 tỷ USD chỉ trong một đêm. Khoảng 2,85 tỷ USD đã bị chặn lại.', en: 'Thieves got inside Binance, the world’s biggest exchange, and took about $6.3 billion in one night. About $2.85 billion was stopped.' },
      versions: [{ path: 'binance-hack/', label: { vi: 'Vụ hack Binance 2026', en: 'The 2026 Binance Hack' } }] },
    { id: 'stablecoin-storms', kind: 'event', cover: here('covers/stablecoin-storms.jpg'), name: 'Tether & Circle', sym: '2018–2026', logo: img('stablecoin-storms.png'), wide: true, color: '#1f66b8',
      tag: { vi: 'Bản tin bão', en: 'The Storm Report' },
      intro: { vi: 'Hai đồng đô la số lớn nhất, USDT và USDC, đi qua 8 cơn bão: rớt giá, lỗ hổng 850 triệu, án phạt, ngân hàng sập và những lần khoá tiền hàng tỷ USD.', en: 'The two biggest digital dollars, USDT and USDC, through eight storms: price dips, an $850m hole, fines, a bank collapse and multi-billion-dollar freezes.' },
      versions: [{ path: 'stablecoin-storms/', label: { vi: 'Bản tin bão Tether & Circle', en: 'The Tether & Circle Storm Report' } }] },
      { id: 'trump', kind: 'event', cover: here('covers/trump.jpg'), name: 'Donald Trump & Crypto', sym: '2025–2026', logo: img('trump.png'), color: '#d4af37',
      tag: { vi: 'Nhà cái luôn thắng', en: 'The House Always Wins' },
      intro: { vi: 'Memecoin $TRUMP và $MELANIA, 4,3 tỷ USD tiền lỗ, bữa tối VIP, những bài đăng làm chao đảo thị trường, sheikh UAE mua 49%, vòng tròn Binance–USD1 và cú úp bô bằng bàn phím của Elon.', en: 'The $TRUMP and $MELANIA coins, $4.3bn of losses, VIP dinners, market-moving posts, a UAE sheikh\u2019s 49%, the Binance–USD1 loop and Elon\u2019s keyboard dumps.' },
      versions: [{ path: 'trump/', label: { vi: 'Nhà cái luôn thắng', en: 'The House Always Wins' } }] },
    { id: 'quantum', kind: 'event', cover: here('covers/quantum.jpg'), name: 'Kháng lượng tử & AI', sym: '2019–2035', logo: img('quantum.svg'), wide: true, color: '#e0322c',
      tag: { vi: 'Hai làn chạy', en: 'Two Lanes Running' },
      intro: { vi: 'Máy lượng tử phá chữ ký chứ không phá việc đào, 96 ô nhớ đang có so với 1.200 ô cần có, AI kéo đích lại gần, 6,9 triệu BTC đang hở khoá — và những vụ mất tiền do AI đang xảy ra ngay bây giờ.', en: 'Quantum breaks signatures, not mining; 96 usable cells against the 1,200 needed; AI drags the finish line closer; 6.9m BTC exposed — and the AI-driven thefts happening right now.' },
      versions: [{ path: 'quantum/', label: { vi: 'Hai làn chạy', en: 'Two Lanes Running' } }] },
    { id: 'strategy', kind: 'event', cover: here('covers/strategy.jpg'), name: 'Strategy (MicroStrategy)', sym: '2020–2028', logo: img('strategy.png'), wide: true, color: '#fa660f',
      tag: { vi: 'Canh bạc 855.000 bitcoin', en: 'The 855,000-Bitcoin Bet' },
      intro: { vi: 'Công ty ôm 4% số bitcoin của thế giới. Vì sao nó từng mạnh đến vậy, và nó có thể phá sản bằng cách nào?', en: 'The company that holds 4% of all bitcoin. Why it became so strong, and how it could go bankrupt.' },
      versions: [{ path: 'strategy/', label: { vi: 'Canh bạc 855.000 bitcoin', en: 'The 855,000-Bitcoin Bet' } }] },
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
    issues: { vi: 'bài', en: 'stories' },
    issue: { vi: 'Số', en: 'No.' },
    here: { vi: 'Đang xem', en: 'Reading' },
    read: { vi: 'Đọc', en: 'Read' },
    readNow: { vi: 'Đọc ngay →', en: 'Read now →' },
    newest: { vi: 'Số mới nhất', en: 'Latest issue' },
    featured: { vi: 'Nổi bật', en: 'Featured' },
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
    coinsD: { vi: 'Mỗi đồng coin là gì, dùng làm gì, rủi ro ở đâu.', en: 'What each coin is, what it is for, where the risks are.' },
    eventsK: { vi: 'Sự kiện lớn', en: 'Big events' },
    eventsD: { vi: 'Những vụ sụp đổ, vụ hack lớn, kể lại từng bước.', en: 'The big collapses and hacks, retold step by step.' },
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
    var tabName = function (id) { var t = TABS.filter(function (x) { return x.id === id })[0]; return t ? t[lang] : '' }
  var inTab = function (id) { return LIST.filter(function (c) { return c.kind === id }) }
  /** events in date order (the year is in sym), coins in menu order */
  var eventsByYear = function () {
    return inTab('event').map(function (c, i) { return [parseInt(c.sym, 10) || 0, i, c] }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1] }).map(function (x) { return x[2] })
  }

  function logoHTML(c) {
    if (c.logo && c.wide) return '<img class="lg wide" src="' + c.logo + '" alt="">'
    if (c.logo) return '<img class="lg" src="' + c.logo + '" alt="">'
    return '<span class="lg txt" style="background:' + c.color + '">' + esc(c.sym) + '</span>'
  }

  /** one story = one row: logo tile in the coin's colour, name + year/symbol, metaphor title, one line of intro */
  function rowHTML(c) {
    var on = c.id === curCoin
    var feat = !!(CFG && CFG.featured === c.id)
    var pill = on ? '<b class="pill on">' + esc(tr(T.here)) + '</b>' : feat ? '<b class="pill ft">' + esc(tr(T.featured)) + '</b>' : c.badge === 'new' ? '<b class="pill nw">' + esc(tr(T.isNew)) + '</b>' : ''
    return '<a class="row' + (c.kind === 'event' ? ' ev' : '') + (on ? ' on' : '') + '" href="' + mainHref(c) + '" style="--c:' + c.color + '"' + (on ? ' aria-current="page"' : '') + '>' +
      '<span class="tile" aria-hidden="true">' + logoHTML(c) + '</span>' +
      '<span class="txt"><span class="nm">' + esc(c.name) + (c.sym !== c.name ? ' <i>' + esc(c.sym) + '</i>' : '') + pill + '</span>' +
        '<span class="mt">' + esc(tagOf(c)) + '</span>' +
        '<span class="in">' + esc(introOf(c)) + '</span></span>' +
      '<span class="arr" aria-hidden="true">→</span></a>'
  }

  /** one section: title + count, one line of explanation, then the rows */
  function sectionHTML(id, k, list, desc) {
    return '<section class="sec">' +
      '<header class="sh" id="' + id + '"><h2>' + esc(tr(k)) + ' <span class="ct">' + list.length + '</span></h2><p>' + esc(tr(desc)) + '</p></header>' +
      '<div class="list">' + (list.length ? list.map(rowHTML).join('') : '<p class="none">' + esc(tr(T.empty)) + '</p>') + '</div></section>'
  }
  /** coins and big events side by side on wide screens (same weight, neither comes first), stacked on phones */
  function colsHTML(pre, evId) {
    return '<div class="cols">' +
      sectionHTML(pre + 'coin', T.coinsK, inTab('coin'), T.coinsD) +
      sectionHTML(evId || pre + 'event', T.eventsK, eventsByYear(), T.eventsD) +
    '</div>'
  }
  /** a small jump line, mostly for phones where the two sections are stacked */
  function tocHTML(pre, evId) {
    return '<nav class="toc" aria-label="' + esc(tr(T.kicker)) + '">' +
      '<a href="#' + pre + 'coin" data-go="' + pre + 'coin">' + esc(tr(T.coinsK)) + ' <span>' + inTab('coin').length + '</span></a>' +
      '<a href="#' + (evId || pre + 'event') + '" data-go="' + (evId || pre + 'event') + '">' + esc(tr(T.eventsK)) + ' <span>' + inTab('event').length + '</span></a></nav>'
  }

  var LIST_CSS = [
    '.cols{display:grid;grid-template-columns:minmax(0,1fr);gap:44px}',
    '.sh{scroll-margin-top:16px;border-bottom:2px solid #16181d;padding-bottom:12px}',
    '.sh h2{margin:0;display:flex;align-items:center;gap:10px;font:800 clamp(24px,2.6vw,30px)/1.1 CatSerif,Georgia,serif;letter-spacing:-.01em;color:#16181d}',
    '.ct{font:800 13px/1 CatSans,system-ui,sans-serif;background:#16181d;color:#fff;padding:5px 8px;border-radius:99px;letter-spacing:0}',
    '.sh p{margin:6px 0 0;font:500 14.5px/1.5 CatSans,system-ui,sans-serif;color:#5c5f67}',
    '.list{display:flex;flex-direction:column}',
    '.row{display:grid;grid-template-columns:64px minmax(0,1fr) 18px;gap:16px;align-items:center;padding:16px 10px;border-bottom:1px solid rgba(22,24,29,.12);text-decoration:none;color:#16181d;transition:background .15s}',
    '.row:hover{background:#fffbf3}',
    '.row:focus-visible{background:#fffbf3;outline:2px solid #3b82f6;outline-offset:-2px}',
    '.row.on{background:#fffbf3;box-shadow:inset 4px 0 0 var(--c)}',
    '.tile{width:64px;height:64px;border-radius:16px;display:grid;place-items:center;background:#fff;background:color-mix(in srgb,var(--c) 15%,#fff);box-shadow:inset 0 0 0 1px rgba(22,24,29,.08)}',
    '.lg{display:block;width:40px;height:40px;border-radius:50%;object-fit:contain}',
    '.lg.wide{width:50px;height:30px;border-radius:0}',
    '.lg.txt{display:grid;place-items:center;color:#fff;font:800 11px/1 CatSans,system-ui,sans-serif}',
    '.txt{display:flex;flex-direction:column;gap:3px;min-width:0}',
    '.nm{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;font:700 13.5px/1.2 CatSans,system-ui,sans-serif;color:#4a4d55}',
    '.nm i{font-style:normal;color:#8a8d95}',
    '.pill{font:800 10.5px/1 CatSans,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:4px 7px;border-radius:99px;background:#16181d;color:#fff}',
    '.pill.nw:before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:#00ec97;margin-right:5px;vertical-align:1px}',
    '.pill.ft{background:#7a5a1e}',
    '.mt{font:800 21px/1.15 CatSerif,Georgia,"Times New Roman",serif;letter-spacing:-.01em;color:#16181d}',
    '.in{font:500 14px/1.5 CatSans,system-ui,sans-serif;color:#4a4d55;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
    '.row.ev .in{display:block;-webkit-line-clamp:unset;overflow:visible}',
    '.arr{font:700 18px/1 CatSans,system-ui,sans-serif;color:#a3a6ad;transition:transform .15s,color .15s}',
    '.row:hover .arr{color:#16181d;transform:translateX(3px)}',
    '.none{font:500 15px/1.5 CatSans,system-ui,sans-serif;color:#5c5f67;padding:16px 0}',
    '.toc{display:flex;gap:8px;flex-wrap:wrap}',
    '.toc a{font:700 14px/1 CatSans,system-ui,sans-serif;color:#16181d;text-decoration:none;padding:9px 12px;border:1.5px solid rgba(22,24,29,.25);border-radius:99px;background:#fffbf3}',
    '.toc a:hover{border-color:#16181d}.toc a span{margin-left:4px;color:#8a8d95}',
    '@media (max-width:640px){.row{grid-template-columns:52px minmax(0,1fr) 14px;gap:12px;padding:14px 4px}.tile{width:52px;height:52px;border-radius:13px}.lg{width:32px;height:32px}.lg.wide{width:42px;height:26px}.mt{font-size:18px}.in{font-size:13.5px}}',
    '@media (prefers-reduced-motion:reduce){.row,.arr{transition:none}}',
  ].join('')

  var HUB_CSS = [
    '.hub .toc{padding:18px 0 0}',
    '.hub .cols{padding:clamp(26px,4vw,44px) 0 56px}',
    '@media (min-width:900px){.hub .cols{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px}.hub .toc{display:none}}',
  ].join('')

  var TOAST_CSS = [
    '.toast{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:2147483000;display:flex;gap:12px;align-items:flex-start;max-width:min(560px,calc(100vw - 120px));padding:12px 14px;background:#fffdf6;color:#16181d;border:2px solid #16181d;box-shadow:0 10px 30px rgba(10,12,20,.25);font:600 14px/1.45 CatSans,system-ui,sans-serif}',
    '.toast.warn{background:#fff3df;border-color:#9a6500}.toast b{display:block;font-weight:800;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#7a5a1e;margin-bottom:2px}',
    '.toast button{flex:none;border:1.5px solid #16181d;background:transparent;width:30px;height:30px;cursor:pointer;font:700 14px/1 CatSans,system-ui,sans-serif;color:#16181d}',
  ].join('')

  var CSS = [
    ':host{all:initial}',
    '*{box-sizing:border-box}',
    '.fab{position:fixed;left:16px;bottom:16px;z-index:2147483000;display:flex;align-items:center;gap:10px;padding:7px 14px 7px 8px;border:0;border-radius:99px;background:#16181d;color:#fff;font:800 14px/1 CatSans,system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(10,12,20,.28)}',
    '.fab:hover{background:#2a2d35}',
    '.mini{display:flex;flex:none}',
    '.mini span{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#fff;border:2px solid #16181d;margin-left:-8px}.mini span:first-child{margin-left:0}',
    '.mini img{width:18px;height:18px;object-fit:contain;border-radius:50%}.mini .wide img{width:22px;border-radius:0}',
    '.mini .txt{font:800 7px/1 CatSans,system-ui,sans-serif;color:#fff}',
    '.lbl b{margin-left:6px;background:rgba(255,255,255,.18);padding:3px 6px;font-size:11px;border-radius:99px}',
    '.fab:focus-visible,.x:focus-visible,.lang button:focus-visible,.all:focus-visible{outline:2px solid #3b82f6;outline-offset:2px}',
    '.shade{position:fixed;inset:0;z-index:2147483001;background:rgba(12,14,20,.45);opacity:0;pointer-events:none;transition:opacity .2s}',
    '.panel{position:fixed;top:0;left:0;bottom:0;z-index:2147483002;width:min(860px,100vw);background:#f6f1e7;color:#16181d;transform:translateX(-102%);transition:transform .28s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;box-shadow:10px 0 40px rgba(10,12,20,.3)}',
    '.open .shade{opacity:1;pointer-events:auto}.open .panel{transform:none}',
    '.top{display:flex;align-items:center;gap:12px;padding:18px 22px 14px;border-bottom:1px solid rgba(22,24,29,.16)}',
    '.k{font:800 11.5px/1 CatSans,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#7a5a1e}',
    '.top h2{margin:6px 0 0;font:800 clamp(24px,3.4vw,32px)/1.05 CatSerif,Georgia,serif;letter-spacing:-.015em}',
    '.ctl{margin-left:auto;display:flex;gap:8px;align-items:center;flex:none}',
    '.lang{display:flex;border:1.5px solid #16181d}.lang button{border:0;background:transparent;padding:6px 9px;font:800 12px/1 CatSans,system-ui,sans-serif;cursor:pointer;color:#16181d}.lang button.on{background:#16181d;color:#fff}',
    '.x{width:38px;height:38px;border:1.5px solid #16181d;background:transparent;font:700 18px/1 CatSans,system-ui,sans-serif;cursor:pointer;color:#16181d}',
    '.scroll{overflow-y:auto;flex:1;padding:22px 22px 26px}',
    LIST_CSS,
    '.panel .toc{padding:12px 22px;border-bottom:1px solid rgba(22,24,29,.16);flex:none}',
    '.panel .sh h2{font-size:24px}.panel .sh p{font-size:13.5px}',
    '.panel .row{grid-template-columns:52px minmax(0,1fr) 14px;gap:12px;padding:13px 6px}.panel .tile{width:52px;height:52px;border-radius:13px}.panel .lg{width:32px;height:32px}.panel .lg.wide{width:42px;height:26px}',
    '.panel .mt{font-size:18px}.panel .in{display:none}',
    '@media (min-width:760px){.panel .cols{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px}.panel .toc{display:none}}',
    '.foot{padding:14px 22px 18px;border-top:1px solid rgba(22,24,29,.15)}',
    '.all{display:block;text-align:center;padding:13px;background:#16181d;color:#fff;text-decoration:none;font:800 14px/1 CatSans,system-ui,sans-serif}',
    '.all:hover{background:#2a2d35}',
    TOAST_CSS,
    '.closed{position:fixed;inset:0;z-index:2147482999;background:#f6f1e7;overflow-y:auto;color:#16181d}',
    '.closed .in2{max-width:1100px;margin:0 auto;padding:clamp(28px,6vw,70px) 22px 90px}',
    '.closed h1{margin:10px 0 0;font:800 clamp(34px,6vw,64px)/1.02 CatSerif,Georgia,serif;letter-spacing:-.02em}',
    '.closed p{margin:12px 0 26px;font:500 17px/1.5 CatSans,system-ui,sans-serif;color:#3d4048}',
    '@media (min-width:900px){.closed .cols{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px}}',
    '@media (max-width:640px){.scroll{padding:16px 16px 22px}.panel .toc{padding:10px 16px}.toast{left:10px;right:10px;transform:none;max-width:none;bottom:10px;padding:10px}.fab{left:10px;bottom:10px;padding:5px 12px 5px 6px;font-size:13px;gap:8px}.top{padding:14px 16px}}',
    '@media (prefers-reduced-motion:reduce){.panel,.shade{transition:none}}',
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
      var ev = eventsByYear()
      // three logo bubbles on the button: two events and one coin, so it is clear there is more than coins
      var round = function (c) { return c.id !== curCoin && c.logo && !c.wide }
      var pick = ev.filter(round).slice(-2).concat(co.filter(round).slice(-1))
      var mini = pick.map(function (c) { return '<span class="' + (c.wide ? 'wide' : '') + '" style="' + (c.logo ? '' : 'background:' + c.color) + '">' + (c.logo ? '<img src="' + c.logo + '" alt="">' : '<b class="txt">' + esc(c.sym) + '</b>') + '</span>' }).join('')
      wrap.className = opened ? 'open' : ''
      wrap.innerHTML =
        '<button class="fab" aria-haspopup="dialog" aria-expanded="' + opened + '"><span class="mini" aria-hidden="true">' + mini + '</span><span class="lbl">' + esc(tr(T.btn)) + '<b>' + others.length + '</b></span></button>' +
        '<div class="shade"></div>' +
        '<aside class="panel" role="dialog" aria-modal="true" aria-label="' + esc(tr(T.kicker)) + '"' + (opened ? '' : ' inert') + '>' +
          '<div class="top"><div><div class="k">' + esc(tr(T.kicker)) + ' · ' + LIST.length + ' ' + esc(tr(T.issues)) + '</div><h2>' + esc(tr(T.title)) + '</h2></div>' +
          '<div class="ctl"><div class="lang" role="group" aria-label="Language"><button data-l="vi" class="' + (lang === 'vi' ? 'on' : '') + '">VI</button><button data-l="en" class="' + (lang === 'en' ? 'on' : '') + '">EN</button></div>' +
          '<button class="x" aria-label="' + esc(tr(T.close)) + '">✕</button></div></div>' +
          tocHTML('cc-') + '<div class="scroll">' + colsHTML('cc-') + '</div>' +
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
      colsHTML('cl-') +
      '<p style="margin-top:30px"><a class="all" href="' + HERE.href + '">' + esc(tr(T.all)) + '</a></p></div>'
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
    style.textContent = LIST_CSS + TOAST_CSS + HUB_CSS
    el.classList.add('hub')
    var first = true
    function render() {
      document.documentElement.lang = lang
      el.innerHTML = tocHTML('', 'su-kien') + colsHTML('', 'su-kien')
      el.querySelectorAll('[data-go]').forEach(function (a) {
        a.onclick = function (e) { e.preventDefault(); var t = document.getElementById(a.getAttribute('data-go')); if (t) t.scrollIntoView({ block: 'start', behavior: 'smooth' }) }
      })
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
