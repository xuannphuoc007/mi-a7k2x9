/*
 * Admin page for the crypto library (mi-a7k2x9).
 * - Reads catalogue data from ../catalog/catalog.js (window.CATALOG) and settings from ../catalog/config.json.
 * - Saves settings by committing config.json through the GitHub API with a personal token kept in this browser only.
 *   A push to main redeploys GitHub Pages; the page then follows the deploy run until it is live.
 * - Visit statistics come from GoatCounter: directly (if an API key is saved in this browser and the API allows it),
 *   otherwise from visits.json on the "stats" branch, written every few hours by .github/workflows/stats-sync.yml.
 */
(function () {
  'use strict'
  var OWNER = 'xuannphuoc007'
  var REPO = 'mi-a7k2x9'
  var qs = new URLSearchParams(location.search)
  var BRANCH = qs.get('branch') || 'main' // ?branch=… lets changes be tried on a test branch
  var CFG_PATH = 'public/catalog/config.json'
  var API = 'https://api.github.com'
  var CAT = window.CATALOG
  var COINS = CAT.coins
  var SITE_ROOT = CAT.root // …/mi-a7k2x9/
  if (CAT.loadFonts) CAT.loadFonts()

  var LS = {
    get: function (k) { try { return localStorage.getItem(k) || '' } catch (e) { return '' } },
    set: function (k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k) } catch (e) {} },
  }
  var state = {
    token: LS.get('admin-gh-token'),
    user: null,
    canWrite: false,
    cfg: null, // saved
    draft: null, // being edited
    sha: null,
    stats: null,
    statsSrc: '',
    period: 30,
    openRow: null,
    health: null,
    history: null,
  }

  /* ---------- helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s) }
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)) }
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] }) }
  var clone = function (o) { return JSON.parse(JSON.stringify(o)) }
  var fmt = function (n) { return (n || 0).toLocaleString('vi-VN') }
  var pct = function (n) { return (n > 0 ? '+' : '') + Math.round(n) + '%' }
  var dayStr = function (d) { return d.toISOString().slice(0, 10) }
  var viDate = function (iso) { if (!iso) return '—'; var d = new Date(iso); return d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) }
  var ago = function (iso) {
    if (!iso) return '—'
    var s = (Date.now() - new Date(iso).getTime()) / 1000
    if (s < 90) return 'vừa xong'
    if (s < 3600) return Math.round(s / 60) + ' phút trước'
    if (s < 86400) return Math.round(s / 3600) + ' giờ trước'
    return Math.round(s / 86400) + ' ngày trước'
  }
  var b64e = function (str) { var b = new TextEncoder().encode(str); var s = ''; b.forEach(function (x) { s += String.fromCharCode(x) }); return btoa(s) }
  var b64d = function (b64) { var s = atob(b64.replace(/\n/g, '')); var a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new TextDecoder().decode(a) }
  function logo(c) { return c.logo ? '<img class="lg" src="' + c.logo + '" alt="">' : '<span class="lg txt" style="background:' + c.color + '">' + esc(c.sym) + '</span>' }
  function coinById(id) { for (var i = 0; i < COINS.length; i++) if (COINS[i].id === id) return COINS[i]; return null }
  function allPaths(c) { return c.versions.map(function (v) { return v.path }).concat(c.also || []) }
  function coinOfPath(p) {
    var m = /^\/?mi-a7k2x9\/([^/]+)\//.exec(p) || /^\/?([^/]+)\//.exec(p)
    if (!m) return null
    var slug = m[1] + '/'
    for (var i = 0; i < COINS.length; i++) if (allPaths(COINS[i]).indexOf(slug) >= 0) return COINS[i]
    return null
  }

  function banner(msg, kind) {
    var b = $('#banner')
    if (!msg) { b.hidden = true; return }
    b.hidden = false
    b.className = 'banner ' + (kind || '')
    b.innerHTML = msg
  }
  function dialog(html) { $('#dlg-body').innerHTML = html; $('#dlg').showModal() }

  function gh(path, opt) {
    opt = opt || {}
    var h = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }
    if (state.token) h.Authorization = 'Bearer ' + state.token
    if (opt.body) h['Content-Type'] = 'application/json'
    return fetch(API + path, { method: opt.method || 'GET', headers: h, body: opt.body ? JSON.stringify(opt.body) : undefined, cache: 'no-store' })
      .then(function (r) {
        return r.text().then(function (t) {
          var j = null
          try { j = t ? JSON.parse(t) : null } catch (e) {}
          if (!r.ok) { var err = new Error((j && j.message) || ('HTTP ' + r.status)); err.status = r.status; throw err }
          return j
        })
      })
  }

  /* ---------- config: normalise, compare ---------- */
  function normalise(cfg) {
    cfg = cfg ? clone(cfg) : {}
    cfg.schema = 1
    cfg.coins = cfg.coins || {}
    COINS.forEach(function (c) {
      var o = cfg.coins[c.id] || {}
      cfg.coins[c.id] = {
        state: o.state === 'hidden' || o.state === 'closed' ? o.state : 'show',
        version: o.version && allPaths(c).indexOf(o.version) >= 0 ? o.version : c.versions[c.versions.length - 1].path,
        badge: o.badge === 'new' ? 'new' : '',
        tag: o.tag && (o.tag.vi || o.tag.en) ? { vi: o.tag.vi || '', en: o.tag.en || '' } : null,
        intro: o.intro && (o.intro.vi || o.intro.en) ? { vi: o.intro.vi || '', en: o.intro.en || '' } : null,
      }
    })
    var ids = COINS.map(function (c) { return c.id })
    var order = (cfg.order || []).filter(function (id) { return ids.indexOf(id) >= 0 })
    ids.forEach(function (id) { if (order.indexOf(id) < 0) order.push(id) })
    cfg.order = order
    cfg.featured = ids.indexOf(cfg.featured) >= 0 ? cfg.featured : ''
    cfg.goatcounter = cfg.goatcounter || ''
    var n = cfg.notice || {}
    cfg.notice = { on: !!n.on, kind: n.kind === 'warn' ? 'warn' : 'info', vi: n.vi || '', en: n.en || '', until: n.until || '' }
    return cfg
  }
  var STATE_VI = { show: 'Hiện', hidden: 'Ẩn khỏi menu', closed: 'Đóng hẳn' }
  function changes(a, b) {
    var out = []
    if (!a || !b) return out
    COINS.forEach(function (c) {
      var x = a.coins[c.id], y = b.coins[c.id]
      if (x.state !== y.state) out.push(c.name + ': ' + STATE_VI[x.state] + ' → ' + STATE_VI[y.state])
      if (x.version !== y.version) out.push(c.name + ': phiên bản ' + x.version + ' → ' + y.version)
      if (x.badge !== y.badge) out.push(c.name + ': ' + (y.badge ? 'gắn' : 'bỏ') + ' nhãn Mới')
      if (JSON.stringify(x.tag) !== JSON.stringify(y.tag)) out.push(c.name + ': đổi tên ẩn dụ')
      if (JSON.stringify(x.intro) !== JSON.stringify(y.intro)) out.push(c.name + ': đổi lời giới thiệu')
    })
    if (a.order.join() !== b.order.join()) out.push('Đổi thứ tự bài trong menu')
    if (a.featured !== b.featured) out.push('Bài nổi bật: ' + ((coinById(a.featured) || {}).name || 'mới nhất') + ' → ' + ((coinById(b.featured) || {}).name || 'mới nhất'))
    if (JSON.stringify(a.notice) !== JSON.stringify(b.notice)) out.push('Thông báo chung: ' + (b.notice.on ? 'bật / sửa' : 'tắt'))
    if (a.goatcounter !== b.goatcounter) out.push('Mã GoatCounter: ' + (b.goatcounter || '(bỏ)'))
    return out
  }
  function dirty() { return changes(state.cfg, state.draft) }

  /* ---------- loading ---------- */
  function loadConfig() {
    if (state.token) {
      return gh('/repos/' + OWNER + '/' + REPO + '/contents/' + CFG_PATH + '?ref=' + encodeURIComponent(BRANCH)).then(function (j) {
        state.sha = j.sha
        return JSON.parse(b64d(j.content))
      })
    }
    return fetch(SITE_ROOT + 'catalog/config.json?v=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : {} })
  }

  function signIn() {
    if (!state.token) { state.user = null; state.canWrite = false; return Promise.resolve() }
    // the repo's permissions decide; the user's login is only shown (some tokens can't read /user)
    return gh('/repos/' + OWNER + '/' + REPO).then(function (repo) {
      state.canWrite = !!(repo.permissions && repo.permissions.push)
      return gh('/user').then(function (u) { state.user = u }).catch(function () { state.user = { login: 'token' } })
    }).catch(function (e) {
      state.user = null
      state.canWrite = false
      banner('Token GitHub không dùng được (' + esc(e.message) + '). Vào <b>Cài đặt</b> để dán lại token.', 'err')
    })
  }

  /* ---------- statistics ---------- */
  // Shape shared by the stats-sync job and the direct API: { generated, start, end, pages:[{path,event,count,daily:{day:n}}], total:{day:n}, refs:[{name,count}], systems, browsers, locations, sizes }
  function loadStats() {
    var key = LS.get('admin-gc-key')
    var code = state.cfg && state.cfg.goatcounter
    var viaBranch = function () {
      var url = state.token
        ? gh('/repos/' + OWNER + '/' + REPO + '/contents/visits.json?ref=stats').then(function (j) { return JSON.parse(b64d(j.content)) })
        : fetch('https://raw.githubusercontent.com/' + OWNER + '/' + REPO + '/stats/visits.json?v=' + Date.now()).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
      return url.then(function (s) { state.stats = s; state.statsSrc = 'branch' }).catch(function () { state.stats = null; state.statsSrc = '' })
    }
    if (key && code) {
      return directStats(code, key).then(function (s) { state.stats = s; state.statsSrc = 'direct' }).catch(function () { return viaBranch() })
    }
    return viaBranch()
  }

  function directStats(code, key) {
    var base = 'https://' + code.replace(/[^a-z0-9-]/gi, '') + '.goatcounter.com/api/v0'
    var end = new Date()
    var start = new Date(end.getTime() - 120 * 86400000)
    var q = 'start=' + dayStr(start) + 'T00:00:00Z&end=' + end.toISOString().slice(0, 19) + 'Z'
    var get = function (p) {
      return fetch(base + p, { headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' } }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
    }
    var pages = []
    function hitsPage(excl) {
      var ex = excl.length ? '&' + excl.map(function (id) { return 'exclude_paths=' + id }).join('&') : ''
      return get('/stats/hits?' + q + '&limit=100&daily=true&group=day' + ex).then(function (j) {
        ;(j.hits || []).forEach(function (h) { pages.push(h) })
        if (j.more && pages.length < 1000) return hitsPage(pages.map(function (h) { return h.path_id }))
      })
    }
    return hitsPage([]).then(function () {
      return Promise.all(['toprefs', 'systems', 'browsers', 'locations', 'sizes'].map(function (p) { return get('/stats/' + p + '?' + q + '&limit=20').catch(function () { return { stats: [] } }) }))
    }).then(function (r) {
      return shapeStats(pages, r, start, end)
    })
  }
  function shapeStats(hits, cats, start, end) {
    var total = {}
    var pages = hits.map(function (h) {
      var daily = {}
      ;(h.stats || []).forEach(function (s) { if (s.daily) { daily[s.day] = s.daily; if (!h.event) total[s.day] = (total[s.day] || 0) + s.daily } })
      return { path: h.path, title: h.title || '', event: !!h.event, count: h.count, daily: daily }
    })
    var pick = function (j) { return (j.stats || []).map(function (s) { return { name: s.name || '(không rõ)', count: s.count } }) }
    return { generated: new Date().toISOString(), start: dayStr(start), end: dayStr(end), pages: pages, total: total, refs: pick(cats[0]), systems: pick(cats[1]), browsers: pick(cats[2]), locations: pick(cats[3]), sizes: pick(cats[4]) }
  }

  function sumRange(daily, from, to) { var n = 0; Object.keys(daily || {}).forEach(function (d) { if (d >= from && d <= to) n += daily[d] }); return n }
  function periodDays(off) { var to = new Date(Date.now() - off * 86400000); var from = new Date(to.getTime() - (state.period - 1) * 86400000); return [dayStr(from), dayStr(to)] }

  function perCoin() {
    var cur = periodDays(0), prev = periodDays(state.period)
    var m = {}
    COINS.forEach(function (c) { m[c.id] = { views: 0, prev: 0, reads: 0, menu: 0, daily: {} } })
    ;(state.stats ? state.stats.pages : []).forEach(function (p) {
      if (p.event) {
        var ev = /^(read-end|menu-click)\/([a-z0-9-]+)/.exec(p.path)
        if (ev && m[ev[2]]) m[ev[2]][ev[1] === 'read-end' ? 'reads' : 'menu'] += sumRange(p.daily, cur[0], cur[1])
        return
      }
      var c = coinOfPath(p.path)
      if (!c) return
      var x = m[c.id]
      x.views += sumRange(p.daily, cur[0], cur[1])
      x.prev += sumRange(p.daily, prev[0], prev[1])
      Object.keys(p.daily).forEach(function (d) { x.daily[d] = (x.daily[d] || 0) + p.daily[d] })
    })
    return m
  }

  /* ---------- small charts ---------- */
  function lineChart(daily, from, to, h) {
    var days = []
    for (var d = new Date(from + 'T00:00:00Z'); dayStr(d) <= to; d = new Date(d.getTime() + 86400000)) days.push(dayStr(d))
    var vals = days.map(function (d) { return daily[d] || 0 })
    var max = Math.max(1, Math.max.apply(null, vals))
    var W = 900, H = h || 220, pl = 44, pb = 26, pt = 12
    var x = function (i) { return pl + (i / Math.max(1, days.length - 1)) * (W - pl - 10) }
    var y = function (v) { return pt + (1 - v / max) * (H - pt - pb) }
    var line = vals.map(function (v, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1) }).join(' ')
    var area = line + ' L' + x(vals.length - 1) + ' ' + (H - pb) + ' L' + x(0) + ' ' + (H - pb) + ' Z'
    var ticks = [0, Math.round(max / 2), max].map(function (v) { return '<text x="' + (pl - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="12" fill="#7d8088">' + fmt(v) + '</text><path d="M' + pl + ' ' + y(v) + ' H' + (W - 10) + '" stroke="rgba(22,24,29,.08)"/>' }).join('')
    var labels = [0, Math.floor(days.length / 2), days.length - 1].map(function (i) { return '<text x="' + x(i) + '" y="' + (H - 6) + '" text-anchor="' + (i === 0 ? 'start' : i === days.length - 1 ? 'end' : 'middle') + '" font-size="12" fill="#7d8088">' + days[i].slice(8, 10) + '/' + days[i].slice(5, 7) + '</text>' }).join('')
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Lượt xem theo ngày">' + ticks + '<path d="' + area + '" fill="rgba(0,236,151,.22)"/><path d="' + line + '" fill="none" stroke="#16181d" stroke-width="2.5" stroke-linejoin="round"/>' + labels + '</svg>'
  }
  function spark(daily, from, to) {
    var days = []
    for (var d = new Date(from + 'T00:00:00Z'); dayStr(d) <= to; d = new Date(d.getTime() + 86400000)) days.push(dayStr(d))
    var vals = days.map(function (d) { return daily[d] || 0 })
    var max = Math.max(1, Math.max.apply(null, vals))
    var pts = vals.map(function (v, i) { return (i ? 'L' : 'M') + (i / Math.max(1, vals.length - 1) * 110).toFixed(1) + ' ' + (26 - v / max * 24).toFixed(1) }).join(' ')
    return '<svg width="110" height="28" viewBox="0 0 110 28" aria-hidden="true"><path d="' + pts + '" fill="none" stroke="#00744c" stroke-width="2"/></svg>'
  }
  function barList(items, n) {
    items = (items || []).slice(0, n || 8)
    if (!items.length) return '<p class="muted">Chưa có dữ liệu.</p>'
    var max = Math.max.apply(null, items.map(function (i) { return i.count })) || 1
    return '<ul class="list">' + items.map(function (i) { return '<li><span>' + esc(i.name) + '</span><b class="tnum">' + fmt(i.count) + '</b><span class="bar"><i style="width:' + (i.count / max * 100) + '%"></i></span></li>' }).join('') + '</ul>'
  }

  /* ---------- panels ---------- */
  function renderOverview() {
    var el = $('[data-panel=overview]')
    var cur = periodDays(0), prev = periodDays(state.period)
    var head = '<div class="head"><div><div class="k">Tổng quan</div><h1>Người đọc đang đọc gì</h1><p>Lượt xem của từng bài, tỷ lệ đọc hết, lượt mở từ menu Coin khác, nguồn truy cập và thiết bị.</p></div>' +
      '<div class="seg" role="group" aria-label="Khoảng thời gian">' + [7, 30, 90].map(function (p) { return '<button data-period="' + p + '" class="' + (state.period === p ? 'on' : '') + '">' + p + ' ngày</button>' }).join('') + '</div></div>'
    if (!state.stats) {
      el.innerHTML = head + '<div class="empty"><h2>Chưa có số liệu lượt xem</h2><p>Bộ đếm GoatCounter chưa được bật hoặc chưa có lần đồng bộ nào.</p><p><button class="primary" data-go="settings">Bật đếm lượt xem trong Cài đặt</button></p></div>' + storiesSummary()
      return
    }
    var s = state.stats
    var views = sumRange(s.total, cur[0], cur[1]), pv = sumRange(s.total, prev[0], prev[1])
    var today = (s.total || {})[dayStr(new Date())] || 0
    var pc = perCoin()
    var rows = COINS.map(function (c) { return { c: c, x: pc[c.id] } }).sort(function (a, b) { return b.x.views - a.x.views })
    var reads = rows.reduce(function (n, r) { return n + r.x.reads }, 0)
    var storyViews = rows.reduce(function (n, r) { return n + r.x.views }, 0)
    var menu = rows.reduce(function (n, r) { return n + r.x.menu }, 0)
    var top = rows[0]
    var change = pv ? (views - pv) / pv * 100 : null
    el.innerHTML = head +
      '<div class="grid4">' +
        kpi('Lượt xem · ' + state.period + ' ngày', fmt(views), change == null ? 'chưa có kỳ trước để so' : '<span class="' + (change >= 0 ? 'up' : 'down') + '">' + pct(change) + '</span> so với ' + state.period + ' ngày trước') +
        kpi('Hôm nay', fmt(today), 'cập nhật ' + ago(s.generated)) +
        kpi('Đọc hết bài', storyViews ? Math.round(reads / storyViews * 100) + '%' : '—', fmt(reads) + ' lần cuộn tới cuối') +
        kpi('Bài được xem nhiều nhất', top && top.x.views ? esc(top.c.name) : '—', top && top.x.views ? fmt(top.x.views) + ' lượt' : '') +
      '</div>' +
      '<div class="card chart"><div class="row" style="justify-content:space-between"><h3>Lượt xem theo ngày</h3><span class="legend">Nguồn: ' + (state.statsSrc === 'direct' ? 'GoatCounter (trực tiếp)' : 'bản đồng bộ ' + ago(s.generated)) + '</span></div>' + lineChart(s.total, cur[0], cur[1]) + '</div>' +
      '<div class="card"><h3>Từng bài</h3><div class="tw"><table><thead><tr><th>Bài</th><th>Lượt xem</th><th>So với kỳ trước</th><th>Đọc hết</th><th>Mở từ menu</th><th>' + state.period + ' ngày</th><th>Trạng thái</th></tr></thead><tbody>' +
        rows.map(function (r) {
          var ch = r.x.prev ? (r.x.views - r.x.prev) / r.x.prev * 100 : null
          var st = state.cfg.coins[r.c.id].state
          return '<tr><td><div class="coin">' + logo(r.c) + '<div><b>' + esc(r.c.name) + '</b><span>' + esc(r.c.tag.vi) + '</span></div></div></td>' +
            '<td class="tnum"><b>' + fmt(r.x.views) + '</b></td>' +
            '<td class="tnum">' + (ch == null ? '<span class="muted">—</span>' : '<span class="' + (ch >= 0 ? 'up' : 'down') + '">' + pct(ch) + '</span>') + '</td>' +
            '<td class="tnum">' + (r.x.views ? Math.round(r.x.reads / r.x.views * 100) + '%' : '—') + '</td>' +
            '<td class="tnum">' + fmt(r.x.menu) + '</td>' +
            '<td>' + spark(r.x.daily, cur[0], cur[1]) + '</td>' +
            '<td>' + statePill(st) + '</td></tr>'
        }).join('') + '</tbody></table></div><p class="muted" style="margin:10px 0 0;font-size:13px">"Đọc hết" = số lần người đọc cuộn tới cuối bài chia cho lượt xem. "Mở từ menu" = số lần bấm vào bài đó trong menu Coin khác. Tổng lượt mở từ menu: ' + fmt(menu) + '.</p></div>' +
      '<div class="grid3">' +
        '<div class="card"><h3>Đến từ đâu</h3>' + barList(s.refs) + '</div>' +
        '<div class="card"><h3>Quốc gia</h3>' + barList(s.locations) + '</div>' +
        '<div class="card"><h3>Hệ điều hành</h3>' + barList(s.systems) + '</div>' +
        '<div class="card"><h3>Trình duyệt</h3>' + barList(s.browsers) + '</div>' +
        '<div class="card"><h3>Cỡ màn hình</h3>' + barList(s.sizes) + '</div>' +
      '</div>'
  }
  function kpi(label, v, d) { return '<div class="card kpi"><span class="k">' + label + '</span><span class="v tnum">' + v + '</span><span class="d muted">' + (d || '') + '</span></div>' }
  function statePill(st) { return '<span class="pill ' + (st === 'show' ? 'ok' : st === 'hidden' ? 'warn' : 'bad') + '">' + STATE_VI[st] + '</span>' }
  function storiesSummary() {
    var c = state.cfg
    var n = { show: 0, hidden: 0, closed: 0 }
    COINS.forEach(function (x) { n[c.coins[x.id].state]++ })
    return '<div class="grid4">' + kpi('Đang hiện', n.show, 'bài trong menu Coin khác') + kpi('Ẩn khỏi menu', n.hidden, 'vẫn mở được bằng link') + kpi('Đóng hẳn', n.closed, 'hiện màn "tạm ẩn"') + kpi('Bài nổi bật', esc((coinById(c.featured) || {}).name || 'Bài mới nhất'), 'đầu trang tổng hợp') + '</div>'
  }

  function renderStories() {
    var el = $('[data-panel=stories]')
    var d = state.draft, s = state.cfg
    var pc = state.stats ? perCoin() : null
    el.innerHTML = '<div class="head"><div><div class="k">Bài viết</div><h1>Bật, tắt và sắp xếp bài</h1><p><b>Hiện</b>: có trong menu và trang tổng hợp. <b>Ẩn khỏi menu</b>: biến khỏi menu nhưng ai có link vẫn đọc được. <b>Đóng hẳn</b>: mở link chỉ thấy màn "Bài đang tạm ẩn" kèm các bài khác.</p></div>' +
      '<div class="row"><a class="btn" href="' + SITE_ROOT + 'catalog/" target="_blank" rel="noreferrer">Mở trang tổng hợp ↗</a></div></div>' +
      '<div class="card tw"><table><thead><tr><th>#</th><th>Bài</th><th>Bìa</th><th>Trạng thái</th><th>Phiên bản</th><th>Nhãn</th><th>Nổi bật</th>' + (pc ? '<th>Xem ' + state.period + 'n</th>' : '') + '<th></th></tr></thead><tbody>' +
      d.order.map(function (id, i) {
        var c = coinById(id), o = d.coins[id], so = s.coins[id]
        var changed = JSON.stringify(o) !== JSON.stringify(so) || s.order.indexOf(id) !== i
        var vers = allPaths(c)
        var row = '<tr class="' + (changed ? 'chg' : '') + '" data-id="' + id + '">' +
          '<td><div class="row" style="flex-wrap:nowrap;gap:4px"><button class="small" data-move="-1" aria-label="Lên"' + (i === 0 ? ' disabled' : '') + '>↑</button><button class="small" data-move="1" aria-label="Xuống"' + (i === d.order.length - 1 ? ' disabled' : '') + '>↓</button></div></td>' +
          '<td><div class="coin">' + logo(c) + '<div><b>' + esc(c.name) + ' <span>' + esc(c.sym) + '</span></b><span>' + esc((o.tag && o.tag.vi) || c.tag.vi) + '</span></div></div></td>' +
          '<td><a href="' + SITE_ROOT + o.version + '" target="_blank" rel="noreferrer"><img class="thumb" src="' + c.cover + '" alt="Mở ' + esc(c.name) + '"></a></td>' +
          '<td><div class="seg">' + ['show', 'hidden', 'closed'].map(function (st) { return '<button data-state="' + st + '" class="' + (o.state === st ? 'on ' + st : '') + '">' + STATE_VI[st] + '</button>' }).join('') + '</div></td>' +
          '<td>' + (vers.length > 1 ? '<select data-version aria-label="Phiên bản">' + vers.map(function (v) { return '<option value="' + v + '"' + (o.version === v ? ' selected' : '') + '>' + v.replace(/\/$/, '') + '</option>' }).join('') + '</select>' : '<span class="muted">' + o.version.replace(/\/$/, '') + '</span>') + '</td>' +
          '<td><label class="row" style="gap:6px;flex-wrap:nowrap"><input type="checkbox" data-badge' + (o.badge ? ' checked' : '') + '> Mới</label></td>' +
          '<td><input type="radio" name="feat" data-feat aria-label="Bài nổi bật"' + (d.featured === id ? ' checked' : '') + '></td>' +
          (pc ? '<td class="tnum">' + fmt(pc[id].views) + '</td>' : '') +
          '<td><button class="small" data-edit>' + (state.openRow === id ? 'Đóng' : 'Sửa chữ') + '</button></td></tr>'
        if (state.openRow === id) {
          row += '<tr class="edit" data-id="' + id + '"><td></td><td colspan="' + (pc ? 8 : 7) + '"><div class="grid2">' +
            field('Tên ẩn dụ (VI)', 'tag', 'vi', o, c.tag.vi) + field('Tên ẩn dụ (EN)', 'tag', 'en', o, c.tag.en) +
            field('Giới thiệu (VI)', 'intro', 'vi', o, c.intro.vi, true) + field('Giới thiệu (EN)', 'intro', 'en', o, c.intro.en, true) +
            '</div><p class="muted" style="font-size:13px;margin:8px 0 0">Để trống là dùng chữ gốc. Chữ ở đây chỉ đổi trong menu Coin khác và trang tổng hợp, không đổi nội dung bên trong bài.</p></td></tr>'
        }
        return row
      }).join('') + '</tbody></table></div>' +
      '<div class="row"><label class="row" style="gap:6px"><input type="radio" name="feat" data-feat-none' + (!d.featured ? ' checked' : '') + '> Không ghim, đầu trang tổng hợp tự hiện bài mới nhất</label></div>'
  }
  function field(label, key, lang, o, def, area) {
    var v = (o[key] && o[key][lang]) || ''
    return '<label class="f">' + label + (area ? '<textarea data-text="' + key + '.' + lang + '" placeholder="' + esc(def) + '">' + esc(v) + '</textarea>' : '<input type="text" data-text="' + key + '.' + lang + '" value="' + esc(v) + '" placeholder="' + esc(def) + '">') + '</label>'
  }

  function renderNotice() {
    var el = $('[data-panel=notice]')
    var n = state.draft.notice
    el.innerHTML = '<div class="head"><div><div class="k">Thông báo</div><h1>Thông báo chung</h1><p>Một dòng thông báo nhỏ hiện ở góc dưới của mọi bài và trang tổng hợp. Mỗi người đọc có thể bấm ✕ để ẩn, và sẽ không thấy lại cùng một nội dung.</p></div></div>' +
      '<div class="card"><div class="grid2">' +
        '<label class="row" style="gap:8px"><input type="checkbox" data-n="on"' + (n.on ? ' checked' : '') + '> <b>Bật thông báo</b></label>' +
        '<label class="f">Kiểu<select data-n="kind"><option value="info"' + (n.kind === 'info' ? ' selected' : '') + '>Thông tin</option><option value="warn"' + (n.kind === 'warn' ? ' selected' : '') + '>Lưu ý (nền vàng)</option></select></label>' +
        '<label class="f">Nội dung tiếng Việt<textarea data-n="vi" maxlength="220">' + esc(n.vi) + '</textarea></label>' +
        '<label class="f">Nội dung tiếng Anh<span class="h">Để trống thì người đọc bản tiếng Anh thấy bản tiếng Việt.</span><textarea data-n="en" maxlength="220">' + esc(n.en) + '</textarea></label>' +
        '<label class="f">Tự tắt sau ngày<span class="h">Để trống là hiện tới khi tắt tay.</span><input type="date" data-n="until" value="' + esc(n.until) + '"></label>' +
      '</div></div>' +
      '<div class="card"><div class="k">Xem trước</div><div style="margin-top:10px;display:inline-flex;gap:12px;padding:12px 14px;border:2px solid ' + (n.kind === 'warn' ? '#9a6500;background:#fff3df' : '#16181d;background:#fffdf6') + ';max-width:560px"><div><b style="display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#7a5a1e">Thư viện crypto</b>' + esc(n.vi || '(chưa có nội dung)') + '</div><span>✕</span></div></div>'
  }

  function renderHealth() {
    var el = $('[data-panel=health]')
    var h = state.health
    el.innerHTML = '<div class="head"><div><div class="k">Kiểm tra</div><h1>Các trang có chạy tốt không</h1><p>Mở thử từng bài, xem có menu Coin khác không, ảnh bìa có cũ hơn bài không, và lần đưa lên mạng gần nhất.</p></div><button class="primary" id="run-health">' + (h && h.running ? 'Đang kiểm tra…' : 'Kiểm tra ngay') + '</button></div>' +
      (!h ? '<div class="empty">Bấm "Kiểm tra ngay" để bắt đầu.</div>' :
        '<div class="card tw"><table><thead><tr><th>Bài</th><th>Trang</th><th>Mở được</th><th>Menu Coin khác</th><th>Cập nhật bài</th><th>Ảnh bìa</th></tr></thead><tbody>' +
        (h.rows || []).map(function (r) {
          return '<tr><td><div class="coin">' + logo(r.c) + '<b>' + esc(r.c.name) + '</b></div></td><td><a href="' + SITE_ROOT + r.path + '" target="_blank" rel="noreferrer">' + esc(r.path) + '</a>' + (r.main ? '' : ' <span class="muted">(bản phụ)</span>') + '</td>' +
            '<td>' + (r.status == null ? '…' : r.status === 200 ? '<span class="ok">✓ ' + r.status + '</span>' : '<span class="bad">✕ ' + r.status + '</span>') + '</td>' +
            '<td>' + (r.menu == null ? '…' : r.menu ? '<span class="ok">✓ có</span>' : '<span class="bad">✕ thiếu</span>') + '</td>' +
            '<td>' + (r.siteDate ? ago(r.siteDate) : '<span class="muted">' + (state.token ? '…' : 'cần token') + '</span>') + '</td>' +
            '<td>' + (r.main ? (r.coverDate && r.siteDate ? (new Date(r.coverDate) < new Date(r.siteDate) - 3600000 ? '<span class="warn">Cũ hơn bài, nên chụp lại</span>' : '<span class="ok">✓ mới</span>') : '<span class="muted">—</span>') : '') + '</td></tr>'
        }).join('') + '</tbody></table></div>' +
        '<div class="card"><h3>Đưa lên mạng gần đây</h3>' + (h.runs ? '<div class="tw"><table><thead><tr><th>Lúc</th><th>Việc</th><th>Kết quả</th><th>Nội dung</th></tr></thead><tbody>' + h.runs.map(function (r) {
          var res = r.status !== 'completed' ? '<span class="warn">Đang chạy</span>' : r.conclusion === 'success' ? '<span class="ok">✓ Thành công</span>' : '<span class="bad">✕ ' + esc(r.conclusion) + '</span>'
          return '<tr><td>' + viDate(r.created_at) + '</td><td>' + esc(r.name) + '</td><td><a href="' + r.html_url + '" target="_blank" rel="noreferrer">' + res + '</a></td><td>' + esc((r.display_title || '').slice(0, 80)) + '</td></tr>'
        }).join('') + '</tbody></table></div>' : '<p class="muted">' + (state.token ? 'Đang tải…' : 'Cần token GitHub để xem.') + '</p>') + '</div>')
  }

  function runHealth() {
    var rows = []
    COINS.forEach(function (c) {
      var main = state.cfg.coins[c.id].version
      allPaths(c).forEach(function (p) { rows.push({ c: c, path: p, main: p === main, status: null, menu: null }) })
    })
    state.health = { running: true, rows: rows, runs: null }
    renderHealth()
    var jobs = rows.map(function (r) {
      return fetch(SITE_ROOT + r.path, { cache: 'no-store' }).then(function (res) {
        r.status = res.status
        return res.text().then(function (t) { r.menu = t.indexOf('catalog/catalog.js') >= 0 })
      }).catch(function () { r.status = 0; r.menu = false })
    })
    if (state.token) {
      rows.forEach(function (r) {
        jobs.push(gh('/repos/' + OWNER + '/' + REPO + '/commits?per_page=1&sha=main&path=public/' + r.path.replace(/\/$/, '')).then(function (j) { r.siteDate = j[0] && j[0].commit.committer.date }).catch(function () {}))
        if (r.main) jobs.push(gh('/repos/' + OWNER + '/' + REPO + '/commits?per_page=1&sha=main&path=public/catalog/covers/' + r.c.id + '.jpg').then(function (j) { r.coverDate = j[0] && j[0].commit.committer.date }).catch(function () {}))
      })
      jobs.push(gh('/repos/' + OWNER + '/' + REPO + '/actions/runs?per_page=8').then(function (j) { state.health.runs = j.workflow_runs }).catch(function () {}))
    }
    Promise.all(jobs).then(function () { state.health.running = false; renderHealth() })
  }

  function renderHistory() {
    var el = $('[data-panel=history]')
    var h = state.history
    el.innerHTML = '<div class="head"><div><div class="k">Lịch sử</div><h1>Các lần lưu cài đặt</h1><p>Mỗi lần bấm Lưu là một bản ghi trên GitHub. Có thể xem lại và khôi phục một bản cũ (bản khôi phục sẽ hiện như thay đổi chưa lưu, bấm Lưu để áp dụng).</p></div></div>' +
      (!state.token ? '<div class="empty">Cần token GitHub để xem lịch sử.</div>' :
        !h ? '<div class="empty">Đang tải…</div>' :
        '<div class="card tw"><table><thead><tr><th>Lúc</th><th>Ai</th><th>Nội dung</th><th></th></tr></thead><tbody>' + h.map(function (c, i) {
          return '<tr><td>' + viDate(c.commit.committer.date) + '</td><td>' + esc((c.author && c.author.login) || c.commit.author.name) + '</td><td>' + esc(c.commit.message.split('\n')[0]) + '</td><td>' + (i === 0 ? '<span class="pill ok">Đang dùng</span>' : '<button class="small" data-restore="' + c.sha + '">Khôi phục bản này</button>') + '</td></tr>'
        }).join('') + '</tbody></table></div>')
  }
  function loadHistory() {
    if (!state.token) return
    gh('/repos/' + OWNER + '/' + REPO + '/commits?per_page=20&sha=' + encodeURIComponent(BRANCH) + '&path=' + CFG_PATH).then(function (j) { state.history = j; renderHistory() }).catch(function (e) { state.history = []; renderHistory(); banner('Không tải được lịch sử: ' + esc(e.message), 'err') })
  }

  function renderSettings() {
    var el = $('[data-panel=settings]')
    var d = state.draft
    var key = LS.get('admin-gc-key')
    el.innerHTML = '<div class="head"><div><div class="k">Cài đặt</div><h1>Đăng nhập và bộ đếm</h1></div></div>' +
      '<div class="card"><h2>1. Token GitHub</h2><p class="muted">Dùng để lưu thay đổi vào repo. Token chỉ nằm trong trình duyệt của máy này, không gửi đi đâu ngoài GitHub.</p>' +
        (state.user ? '<p>Đang đăng nhập: <b>' + esc(state.user.login) + '</b> · ' + (state.canWrite ? '<span class="ok">có quyền lưu</span>' : '<span class="bad">không có quyền ghi vào repo</span>') + (BRANCH !== 'main' ? ' · nhánh thử: <code>' + esc(BRANCH) + '</code>' : '') + '</p><button class="ghost" id="signout">Đăng xuất trên máy này</button>' :
        '<ol class="steps"><li>Mở <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noreferrer">GitHub → Fine-grained token mới</a>.</li><li>Repository access: <b>Only select repositories</b> → chọn <code>' + OWNER + '/' + REPO + '</code>.</li><li>Permissions: <b>Contents: Read and write</b>, <b>Actions: Read-only</b>.</li><li>Tạo token, dán vào ô dưới.</li></ol>' +
        '<div class="row" style="margin-top:10px"><input type="password" id="tok" placeholder="github_pat_…" style="max-width:420px" autocomplete="off"><button class="primary" id="signin">Đăng nhập</button></div>') +
      '</div>' +
      '<div class="card"><h2>2. Bộ đếm lượt xem GoatCounter</h2>' +
        '<ol class="steps"><li>Tạo tài khoản miễn phí ở <a href="https://www.goatcounter.com/signup" target="_blank" rel="noreferrer">goatcounter.com/signup</a>, chọn một mã (ví dụ <code>mi-a7k2x9</code>). Trang thống kê sẽ là <code>https://MÃ.goatcounter.com</code>.</li>' +
        '<li>Điền mã vào ô dưới rồi bấm Lưu. Từ lúc đó mọi bài và trang tổng hợp bắt đầu đếm (không dùng cookie).</li>' +
        '<li>Trong GoatCounter: Settings → API → tạo API key, chỉ cần quyền <b>Read statistics</b>.</li>' +
        '<li>Để trang này có số liệu tự cập nhật: trong repo, vào <a href="https://github.com/' + OWNER + '/' + REPO + '/settings/secrets/actions" target="_blank" rel="noreferrer">Settings → Secrets and variables → Actions</a>, thêm secret <code>GOATCOUNTER_TOKEN</code> (API key) và variable <code>GOATCOUNTER_CODE</code> (mã). Việc "Đồng bộ lượt xem" chạy 3 tiếng một lần.</li></ol>' +
        '<div class="grid2" style="margin-top:12px"><label class="f">Mã GoatCounter<span class="h">Phần trước .goatcounter.com. Lưu vào cài đặt chung, ai cũng thấy được (bình thường).</span><input type="text" id="gc-code" value="' + esc(d.goatcounter) + '" placeholder="mi-a7k2x9"></label>' +
        '<label class="f">API key (tuỳ chọn, chỉ lưu trên máy này)<span class="h">Có key thì trang thử lấy số liệu trực tiếp, mới tới từng phút.</span><input type="password" id="gc-key" value="' + esc(key) + '" placeholder="API key" autocomplete="off"></label></div>' +
        '<div class="row" style="margin-top:10px"><button class="ghost" id="gc-test">Thử lấy số liệu</button><span id="gc-res" class="muted"></span></div>' +
      '</div>' +
      '<div class="card"><h2>3. Sao lưu cài đặt</h2><p class="muted">Tải file cài đặt hiện tại về máy, hoặc nạp lại một file đã tải (sẽ hiện như thay đổi chưa lưu).</p><div class="row"><button class="ghost" id="exp">Tải config.json</button><label class="btn" style="cursor:pointer">Nạp file…<input type="file" id="imp" accept="application/json" hidden></label></div></div>'
  }

  /* ---------- tabs & events ---------- */
  var current = 'overview'
  function show(tab) {
    current = tab
    $$('.tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === tab) })
    $$('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== tab })
    render()
    if (tab === 'history' && !state.history) loadHistory()
    try { history.replaceState(null, '', '#' + tab) } catch (e) {}
  }
  function render() {
    if (!state.draft) return
    if (current === 'overview') renderOverview()
    if (current === 'stories') renderStories()
    if (current === 'notice') renderNotice()
    if (current === 'health') renderHealth()
    if (current === 'history') renderHistory()
    if (current === 'settings') renderSettings()
    renderWho()
    renderSavebar()
  }
  function renderWho() {
    $('#who').innerHTML = state.user
      ? '<span>Đăng nhập: <b>' + esc(state.user.login) + '</b></span>' + (BRANCH !== 'main' ? '<span class="pill warn">nhánh ' + esc(BRANCH) + '</span>' : '') + (state.canWrite ? '' : '<span class="pill bad">chỉ xem</span>')
      : '<span class="pill warn">Chưa đăng nhập · chỉ xem</span><button class="small" data-go="settings">Đăng nhập</button>'
  }
  function renderSavebar() {
    var ch = dirty()
    var bar = $('#savebar')
    bar.hidden = !ch.length
    $('#savemsg').textContent = ch.length + ' thay đổi chưa lưu'
    $('#btn-save').disabled = !state.canWrite
    $('#btn-save').title = state.canWrite ? '' : 'Cần đăng nhập bằng token có quyền ghi'
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('button, [data-go]')
    if (!t) return
    if (t.matches('.tabs button')) return show(t.getAttribute('data-tab'))
    if (t.hasAttribute('data-go')) return show(t.getAttribute('data-go'))
    if (t.hasAttribute('data-period')) { state.period = +t.getAttribute('data-period'); return render() }
    var tr = t.closest('tr[data-id]')
    if (tr) {
      var id = tr.getAttribute('data-id'), o = state.draft.coins[id]
      if (t.hasAttribute('data-state')) { o.state = t.getAttribute('data-state'); return render() }
      if (t.hasAttribute('data-edit')) { state.openRow = state.openRow === id ? null : id; return render() }
      if (t.hasAttribute('data-move')) {
        var ord = state.draft.order, i = ord.indexOf(id), j = i + +t.getAttribute('data-move')
        if (j < 0 || j >= ord.length) return
        ord.splice(i, 1); ord.splice(j, 0, id); return render()
      }
    }
    if (t.id === 'run-health') return runHealth()
    if (t.hasAttribute('data-restore')) return restore(t.getAttribute('data-restore'))
    if (t.id === 'btn-undo') { state.draft = clone(state.cfg); return render() }
    if (t.id === 'btn-diff') return dialog('<h2>Thay đổi chưa lưu</h2><ul>' + dirty().map(function (x) { return '<li>' + esc(x) + '</li>' }).join('') + '</ul>')
    if (t.id === 'btn-save') return save()
    if (t.id === 'signin') { var v = $('#tok').value.trim(); if (!v) return; state.token = v; LS.set('admin-gh-token', v); return boot() }
    if (t.id === 'signout') { state.token = ''; LS.set('admin-gh-token', ''); state.user = null; state.canWrite = false; state.history = null; return boot() }
    if (t.id === 'gc-test') return testGc()
    if (t.id === 'exp') {
      var blob = new Blob([JSON.stringify(state.draft, null, 2)], { type: 'application/json' })
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'config.json'; a.click()
    }
  })
  document.addEventListener('change', function (e) {
    var t = e.target
    var tr = t.closest('tr[data-id]')
    if (tr) {
      var id = tr.getAttribute('data-id'), o = state.draft.coins[id]
      if (t.hasAttribute('data-version')) o.version = t.value
      if (t.hasAttribute('data-badge')) o.badge = t.checked ? 'new' : ''
      if (t.hasAttribute('data-feat')) state.draft.featured = id
      return render()
    }
    if (t.hasAttribute('data-feat-none')) { state.draft.featured = ''; return render() }
    if (t.getAttribute('data-n')) {
      var k = t.getAttribute('data-n')
      state.draft.notice[k] = t.type === 'checkbox' ? t.checked : t.value
      return render()
    }
    if (t.id === 'gc-code') { state.draft.goatcounter = t.value.trim().toLowerCase(); return renderSavebar() }
    if (t.id === 'gc-key') { LS.set('admin-gc-key', t.value.trim()) }
    if (t.id === 'imp' && t.files[0]) {
      t.files[0].text().then(function (txt) {
        try { state.draft = normalise(JSON.parse(txt)); banner('Đã nạp file. Kiểm tra lại rồi bấm Lưu.', 'ok'); render() } catch (err) { banner('File không đúng định dạng: ' + esc(err.message), 'err') }
      })
    }
  })
  document.addEventListener('input', function (e) {
    var t = e.target
    var key = t.getAttribute && t.getAttribute('data-text')
    if (key) {
      var id = t.closest('tr[data-id]').getAttribute('data-id'), o = state.draft.coins[id]
      var parts = key.split('.')
      o[parts[0]] = o[parts[0]] || { vi: '', en: '' }
      o[parts[0]][parts[1]] = t.value
      if (!o[parts[0]].vi && !o[parts[0]].en) o[parts[0]] = null
      return renderSavebar()
    }
    if (t.getAttribute && t.getAttribute('data-n') && t.tagName === 'TEXTAREA') { state.draft.notice[t.getAttribute('data-n')] = t.value; renderSavebar() }
  })
  window.addEventListener('beforeunload', function (e) { if (dirty().length) { e.preventDefault(); e.returnValue = '' } })

  function testGc() {
    var code = ($('#gc-code').value || '').trim(), key = ($('#gc-key').value || '').trim()
    LS.set('admin-gc-key', key)
    var out = $('#gc-res')
    if (!code || !key) { out.textContent = 'Cần cả mã và API key.'; return }
    out.textContent = 'Đang thử…'
    directStats(code, key).then(function (s) {
      state.stats = s; state.statsSrc = 'direct'
      out.innerHTML = '<span class="ok">✓ Lấy được ' + s.pages.length + ' trang.</span>'
    }).catch(function (e) {
      out.innerHTML = '<span class="warn">Không lấy trực tiếp được (' + esc(e.message) + '). Trình duyệt có thể bị GoatCounter chặn; trang sẽ dùng bản đồng bộ 3 tiếng một lần thay thế.</span>'
    })
  }

  function restore(sha) {
    gh('/repos/' + OWNER + '/' + REPO + '/contents/' + CFG_PATH + '?ref=' + sha).then(function (j) {
      state.draft = normalise(JSON.parse(b64d(j.content)))
      banner('Đã nạp bản cũ. Xem lại ở tab Bài viết rồi bấm <b>Lưu</b> để áp dụng.', 'ok')
      render()
    }).catch(function (e) { banner('Không tải được bản cũ: ' + esc(e.message), 'err') })
  }

  function save() {
    var ch = dirty()
    if (!ch.length || !state.canWrite) return
    var btn = $('#btn-save')
    btn.disabled = true
    btn.textContent = 'Đang lưu…'
    var body = clone(state.draft)
    body.updated = new Date().toISOString()
    body.updatedBy = state.user ? state.user.login : ''
    var msg = 'admin: ' + ch.slice(0, 3).join('; ') + (ch.length > 3 ? ' (+' + (ch.length - 3) + ')' : '')
    // fetch the current sha first so a save made from another device isn't silently overwritten
    gh('/repos/' + OWNER + '/' + REPO + '/contents/' + CFG_PATH + '?ref=' + encodeURIComponent(BRANCH)).then(function (j) {
      if (state.sha && j.sha !== state.sha) {
        var err = new Error('Cài đặt vừa được sửa ở nơi khác. Tải lại trang rồi làm lại thay đổi.')
        err.conflict = true
        throw err
      }
      return gh('/repos/' + OWNER + '/' + REPO + '/contents/' + CFG_PATH, { method: 'PUT', body: { message: msg, content: b64e(JSON.stringify(body, null, 2) + '\n'), sha: j.sha, branch: BRANCH } })
    }).then(function (r) {
      state.sha = r.content.sha
      state.cfg = normalise(body)
      state.draft = clone(state.cfg)
      state.history = null
      var commit = r.commit.sha
      banner('✓ Đã lưu. Đang đưa lên mạng…', 'ok')
      render()
      if (BRANCH === 'main') followDeploy(commit, 0)
      else banner('✓ Đã lưu vào nhánh thử <code>' + esc(BRANCH) + '</code> (không đưa lên mạng).', 'ok')
    }).catch(function (e) {
      banner('Không lưu được: ' + esc(e.message), 'err')
    }).then(function () { btn.textContent = 'Lưu & đưa lên mạng'; renderSavebar() })
  }
  function followDeploy(sha, n) {
    gh('/repos/' + OWNER + '/' + REPO + '/actions/runs?head_sha=' + sha + '&per_page=5').then(function (j) {
      var run = (j.workflow_runs || []).filter(function (r) { return /Deploy/i.test(r.name) })[0]
      if (run && run.status === 'completed') {
        if (run.conclusion === 'success') banner('✓ Đã lên mạng. Người đọc sẽ thấy thay đổi trong khoảng 1–10 phút (GitHub Pages giữ bản cũ tối đa 10 phút). <a href="' + SITE_ROOT + 'catalog/" target="_blank" rel="noreferrer">Mở trang tổng hợp ↗</a>', 'ok')
        else banner('Đưa lên mạng không thành công (' + esc(run.conclusion) + '). <a href="' + run.html_url + '" target="_blank" rel="noreferrer">Xem chi tiết ↗</a>', 'err')
        return
      }
      banner('✓ Đã lưu. Đang đưa lên mạng' + (run ? ' (' + (run.status === 'queued' ? 'đang chờ' : 'đang chạy') + ')' : '') + '…', 'ok')
      if (n < 60) setTimeout(function () { followDeploy(sha, n + 1) }, 6000)
    }).catch(function () { if (n < 60) setTimeout(function () { followDeploy(sha, n + 1) }, 8000) })
  }

  function boot() {
    banner('')
    return signIn().then(loadConfig).then(function (cfg) {
      state.cfg = normalise(cfg)
      state.draft = clone(state.cfg)
      if (!state.token) banner('Đang ở chế độ chỉ xem. Vào <b>Cài đặt</b> và dán token GitHub để bật, tắt bài và lưu thay đổi.', 'warn')
      render()
      return loadStats()
    }).then(function () { render() }).catch(function (e) {
      banner('Không tải được cài đặt: ' + esc(e.message), 'err')
    })
  }

  var start = (location.hash || '').slice(1)
  if (['overview', 'stories', 'notice', 'health', 'history', 'settings'].indexOf(start) >= 0) current = start
  $$('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== current })
  $$('.tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === current) })
  boot()
})()
