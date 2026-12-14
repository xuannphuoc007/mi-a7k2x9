/*
 * Admin page for the crypto library (mi-a7k2x9).
 * - Reads catalogue data from ../catalog/catalog.js (window.CATALOG) and settings from ../catalog/config.json.
 * - Saves settings by committing config.json through the GitHub API with a personal token kept in this browser only.
 *   A push to main redeploys GitHub Pages; the page then follows the deploy run until it is live.
 * - No visits are counted anywhere.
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
    openRow: null,
    runs: null,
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
  function logo(c) { return c.logo ? '<img class="lg" src="' + c.logo + '" alt=""' + (c.wide ? ' style="width:auto;height:18px;border-radius:0;background:transparent"' : '') + '>' : '<span class="lg txt" style="background:' + c.color + '">' + esc(c.sym) + '</span>' }
  function tabPill(c) { return '<span class="pill' + (c.kind === 'event' ? ' warn' : '') + '">' + (c.kind === 'event' ? 'Tab Sự kiện lớn' : 'Tab Coin') + '</span>' }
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
    delete cfg.goatcounter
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

  /* ---------- panels ---------- */
  function renderOverview() {
    var el = $('[data-panel=overview]')
    var c = state.cfg, n = c.notice
    var runs = state.runs
    var lastRun = runs && runs.filter(function (r) { return /Deploy/i.test(r.name) })[0]
    el.innerHTML = '<div class="head"><div><div class="k">Tổng quan</div><h1>Tình trạng thư viện</h1><p>Bài nào đang hiện, đang ẩn hay đóng, thông báo chung, lần lưu và lần đưa lên mạng gần nhất.</p></div>' +
      '<div class="row"><button class="primary" data-go="stories">Bật, tắt bài</button><a class="btn" href="' + SITE_ROOT + 'catalog/" target="_blank" rel="noreferrer">Mở trang tổng hợp ↗</a></div></div>' +
      storiesSummary() +
      '<div class="grid3">' +
        '<div class="card"><div class="k">Thông báo chung</div><p style="margin:8px 0 0">' + (n.on && (n.vi || n.en) ? '<span class="pill ok">Đang bật</span> ' + esc(n.vi || n.en) + (n.until ? ' <span class="muted">(tới ' + esc(n.until) + ')</span>' : '') : '<span class="pill warn">Đang tắt</span>') + '</p><p style="margin:12px 0 0"><button class="small" data-go="notice">Sửa thông báo</button></p></div>' +
        '<div class="card"><div class="k">Lần lưu cài đặt gần nhất</div><p style="margin:8px 0 0"><b>' + (c.updated ? viDate(c.updated) : '—') + '</b>' + (c.updatedBy ? ' · ' + esc(c.updatedBy) : '') + '</p><p style="margin:12px 0 0"><button class="small" data-go="history">Xem lịch sử</button></p></div>' +
        '<div class="card"><div class="k">Đưa lên mạng gần nhất</div><p style="margin:8px 0 0">' + (!state.token ? '<span class="muted">Cần token GitHub để xem.</span>' : !runs ? 'Đang tải…' : !lastRun ? '—' : (lastRun.status !== 'completed' ? '<span class="warn">Đang chạy</span>' : lastRun.conclusion === 'success' ? '<span class="ok">✓ Thành công</span>' : '<span class="bad">✕ ' + esc(lastRun.conclusion) + '</span>') + ' · ' + ago(lastRun.created_at) + ' · <a href="' + lastRun.html_url + '" target="_blank" rel="noreferrer">chi tiết ↗</a>') + '</p><p style="margin:12px 0 0"><button class="small" data-go="health">Kiểm tra các trang</button></p></div>' +
      '</div>' +
      '<div class="card"><h3>Các bài theo thứ tự trong menu</h3><div class="covers">' + c.order.map(function (id, i) {
        var x = coinById(id), o = c.coins[id]
        return '<a class="cvr" href="' + SITE_ROOT + o.version + '" target="_blank" rel="noreferrer"><img src="' + x.cover + '" alt="" loading="lazy"><span class="cvr-t"><b>' + (i + 1) + '. ' + esc(x.name) + '</b>' + statePill(o.state) + (o.badge ? ' <span class="pill ok">Mới</span>' : '') + (c.featured === id ? ' <span class="pill">Nổi bật</span>' : '') + '</span></a>'
      }).join('') + '</div></div>'
    if (state.token && !runs) loadRuns()
  }
  function loadRuns() {
    state.runs = []
    gh('/repos/' + OWNER + '/' + REPO + '/actions/runs?per_page=8').then(function (j) { state.runs = j.workflow_runs || []; if (current === 'overview') renderOverview() }).catch(function () {})
  }
  function kpi(label, v, d) { return '<div class="card kpi"><span class="k">' + label + '</span><span class="v tnum">' + v + '</span><span class="d muted">' + (d || '') + '</span></div>' }
  function statePill(st) { return '<span class="pill ' + (st === 'show' ? 'ok' : st === 'hidden' ? 'warn' : 'bad') + '">' + STATE_VI[st] + '</span>' }
  function storiesSummary() {
    var c = state.cfg
    var n = { show: 0, hidden: 0, closed: 0 }
    COINS.forEach(function (x) { n[c.coins[x.id].state]++ })
    return '<div class="grid4">' + kpi('Đang hiện', n.show, 'bài trong menu (2 tab)') + kpi('Ẩn khỏi menu', n.hidden, 'vẫn mở được bằng link') + kpi('Đóng hẳn', n.closed, 'hiện màn "tạm ẩn"') + kpi('Bài nổi bật', esc((coinById(c.featured) || {}).name || 'Bài mới nhất'), 'đầu trang tổng hợp') + '</div>'
  }

  function renderStories() {
    var el = $('[data-panel=stories]')
    var d = state.draft, s = state.cfg
    el.innerHTML = '<div class="head"><div><div class="k">Bài viết</div><h1>Bật, tắt và sắp xếp bài</h1><p><b>Hiện</b>: có trong menu và trang tổng hợp. <b>Ẩn khỏi menu</b>: biến khỏi menu nhưng ai có link vẫn đọc được. <b>Đóng hẳn</b>: mở link chỉ thấy màn "Bài đang tạm ẩn" kèm các bài khác.</p></div>' +
      '<div class="row"><a class="btn" href="' + SITE_ROOT + 'catalog/" target="_blank" rel="noreferrer">Mở trang tổng hợp ↗</a></div></div>' +
      '<div class="card tw"><table><thead><tr><th>#</th><th>Bài</th><th>Bìa</th><th>Trạng thái</th><th>Phiên bản</th><th>Nhãn</th><th>Nổi bật</th><th></th></tr></thead><tbody>' +
      d.order.map(function (id, i) {
        var c = coinById(id), o = d.coins[id], so = s.coins[id]
        var changed = JSON.stringify(o) !== JSON.stringify(so) || s.order.indexOf(id) !== i
        var vers = allPaths(c)
        var row = '<tr class="' + (changed ? 'chg' : '') + '" data-id="' + id + '">' +
          '<td><div class="row" style="flex-wrap:nowrap;gap:4px"><button class="small" data-move="-1" aria-label="Lên"' + (i === 0 ? ' disabled' : '') + '>↑</button><button class="small" data-move="1" aria-label="Xuống"' + (i === d.order.length - 1 ? ' disabled' : '') + '>↓</button></div></td>' +
          '<td><div class="coin">' + logo(c) + '<div><b>' + esc(c.name) + ' <span>' + esc(c.sym) + '</span></b><span>' + esc((o.tag && o.tag.vi) || c.tag.vi) + '</span> ' + tabPill(c) + '</div></div></td>' +
          '<td><a href="' + SITE_ROOT + o.version + '" target="_blank" rel="noreferrer"><img class="thumb" src="' + c.cover + '" alt="Mở ' + esc(c.name) + '"></a></td>' +
          '<td><div class="seg">' + ['show', 'hidden', 'closed'].map(function (st) { return '<button data-state="' + st + '" class="' + (o.state === st ? 'on ' + st : '') + '">' + STATE_VI[st] + '</button>' }).join('') + '</div></td>' +
          '<td>' + (vers.length > 1 ? '<select data-version aria-label="Phiên bản">' + vers.map(function (v) { return '<option value="' + v + '"' + (o.version === v ? ' selected' : '') + '>' + v.replace(/\/$/, '') + '</option>' }).join('') + '</select>' : '<span class="muted">' + o.version.replace(/\/$/, '') + '</span>') + '</td>' +
          '<td><label class="row" style="gap:6px;flex-wrap:nowrap"><input type="checkbox" data-badge' + (o.badge ? ' checked' : '') + '> Mới</label></td>' +
          '<td><input type="radio" name="feat" data-feat aria-label="Bài nổi bật"' + (d.featured === id ? ' checked' : '') + '></td>' +
          '<td><button class="small" data-edit>' + (state.openRow === id ? 'Đóng' : 'Sửa chữ') + '</button></td></tr>'
        if (state.openRow === id) {
          row += '<tr class="edit" data-id="' + id + '"><td></td><td colspan="7"><div class="grid2">' +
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
    el.innerHTML = '<div class="head"><div><div class="k">Cài đặt</div><h1>Đăng nhập và sao lưu</h1></div></div>' +
      '<div class="card"><h2>1. Token GitHub</h2><p class="muted">Dùng để lưu thay đổi vào repo. Token chỉ nằm trong trình duyệt của máy này, không gửi đi đâu ngoài GitHub.</p>' +
        (state.user ? '<p>Đang đăng nhập: <b>' + esc(state.user.login) + '</b> · ' + (state.canWrite ? '<span class="ok">có quyền lưu</span>' : '<span class="bad">không có quyền ghi vào repo</span>') + (BRANCH !== 'main' ? ' · nhánh thử: <code>' + esc(BRANCH) + '</code>' : '') + '</p><button class="ghost" id="signout">Đăng xuất trên máy này</button>' :
        '<ol class="steps"><li>Mở <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noreferrer">GitHub → Fine-grained token mới</a>.</li><li>Repository access: <b>Only select repositories</b> → chọn <code>' + OWNER + '/' + REPO + '</code>.</li><li>Permissions: <b>Contents: Read and write</b>, <b>Actions: Read-only</b>.</li><li>Tạo token, dán vào ô dưới.</li></ol>' +
        '<div class="row" style="margin-top:10px"><input type="password" id="tok" placeholder="github_pat_…" style="max-width:420px" autocomplete="off"><button class="primary" id="signin">Đăng nhập</button></div>') +
      '</div>' +
      '<div class="card"><h2>2. Sao lưu cài đặt</h2><p class="muted">Tải file cài đặt hiện tại về máy, hoặc nạp lại một file đã tải (sẽ hiện như thay đổi chưa lưu).</p><div class="row"><button class="ghost" id="exp">Tải config.json</button><label class="btn" style="cursor:pointer">Nạp file…<input type="file" id="imp" accept="application/json" hidden></label></div></div>'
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
    if (t.id === 'signout') { state.token = ''; LS.set('admin-gh-token', ''); state.user = null; state.canWrite = false; state.history = null; state.runs = null; return boot() }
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
      state.runs = null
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
    }).catch(function (e) {
      banner('Không tải được cài đặt: ' + esc(e.message), 'err')
    })
  }

  var start = (location.hash || '').slice(1)
  if (['overview', 'stories', 'notice', 'health', 'history', 'settings'].indexOf(start) >= 0) current = start
  $$('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== current })
  $$('.tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === current) })
  boot()
})()
