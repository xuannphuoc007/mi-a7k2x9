// Bản tin thị trường — widget màn hình chính cho iPhone/iPad, chạy bằng ứng dụng Scriptable.
// Cách dùng: dán toàn bộ tệp này vào một script mới trong Scriptable, đặt tên "Bản tin",
// rồi thêm tiện ích Scriptable ra màn hình chính và chọn script này. Hỗ trợ cỡ nhỏ, vừa, lớn.
// Số liệu lấy từ data/widget.json của trang (cập nhật khoảng 30 phút một lần trong giờ làm việc).

const BASE = "https://xuannphuoc007.github.io/mi-a7k2x9/"
const DATA_URL = BASE + "data/widget.json"
const REFRESH_MINUTES = 15

const WHITE = new Color("#ffffff")
const DIM = new Color("#ffffff", 0.72)
const UP = new Color("#4ade9a")
const DOWN = new Color("#ff807a")

// Tải số mới; mất mạng thì dùng bản đã lưu lần trước
async function loadData() {
  const fm = FileManager.local()
  const path = fm.joinPath(fm.cacheDirectory(), "ban-tin-widget.json")
  try {
    const req = new Request(DATA_URL + "?ts=" + Math.floor(Date.now() / 60000))
    req.timeoutInterval = 15
    const data = await req.loadJSON()
    if (!data || !data.items) throw new Error("Dữ liệu không hợp lệ")
    fm.writeString(path, JSON.stringify(data))
    return { data, cached: false }
  } catch (e) {
    if (fm.fileExists(path)) return { data: JSON.parse(fm.readString(path)), cached: true }
    return { data: null, cached: false }
  }
}

function timeText(iso) {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return ""
  const f = new DateFormatter()
  f.dateFormat = "HH:mm dd/MM"
  return f.string(d)
}

function changeColor(ch) {
  if (ch == null || Math.abs(ch) < 0.005) return DIM
  return ch > 0 ? UP : DOWN
}

// Một dòng: nhãn bên trái, giá và mức thay đổi bên phải
function addRow(parent, item, compact) {
  const row = parent.addStack()
  row.centerAlignContent()
  const label = row.addText(compact ? item.short || item.label : item.label)
  label.font = Font.mediumSystemFont(compact ? 10 : 11)
  label.textColor = DIM
  label.lineLimit = 1
  label.minimumScaleFactor = 0.7
  row.addSpacer()
  const value = row.addText(item.text)
  value.font = Font.boldSystemFont(compact ? 12 : 13)
  value.textColor = WHITE
  value.lineLimit = 1
  if (item.ch_text) {
    row.addSpacer(5)
    const ch = row.addText(item.ch_text)
    ch.font = Font.boldSystemFont(compact ? 10 : 11)
    ch.textColor = changeColor(item.ch)
    ch.lineLimit = 1
  }
}

function addColumn(parent, items, compact) {
  const col = parent.addStack()
  col.layoutVertically()
  items.forEach((it, i) => {
    if (i > 0) col.addSpacer(compact ? 3 : 5)
    addRow(col, it, compact)
  })
  return col
}

const pick = (items, keys) => keys.map((k) => items.find((i) => i.key === k)).filter(Boolean)

async function buildWidget() {
  const family = config.widgetFamily || "medium"
  const { data, cached } = await loadData()

  const w = new ListWidget()
  const g = new LinearGradient()
  g.colors = [new Color("#2f47e0"), new Color("#1d2a9c"), new Color("#121858")]
  g.locations = [0, 0.5, 1]
  w.backgroundGradient = g
  w.setPadding(14, 14, 14, 14)
  w.url = BASE
  w.refreshAfterDate = new Date(Date.now() + REFRESH_MINUTES * 60 * 1000)

  if (!data) {
    const t = w.addText("Chưa tải được dữ liệu. Kiểm tra kết nối mạng.")
    t.font = Font.mediumSystemFont(13)
    t.textColor = WHITE
    return w
  }

  // Dòng đầu: tên và giờ lấy số
  const head = w.addStack()
  head.centerAlignContent()
  const name = head.addText(family === "small" ? "BẢN TIN" : "BẢN TIN THỊ TRƯỜNG")
  name.font = Font.heavySystemFont(9)
  name.textColor = DIM
  head.addSpacer()
  const time = head.addText((cached ? "đã lưu " : "") + timeText(data.updated))
  time.font = Font.mediumSystemFont(9)
  time.textColor = DIM

  w.addSpacer(family === "small" ? 4 : 6)

  // Tít của ngày
  const title = w.addText(data.hook || "Bản tin thị trường")
  title.font = Font.heavySystemFont(family === "small" ? 15 : family === "large" ? 22 : 18)
  title.textColor = WHITE
  title.lineLimit = 2
  title.minimumScaleFactor = 0.7

  w.addSpacer(family === "small" ? 6 : 8)

  const items = data.items || []
  if (family === "small") {
    addColumn(w, pick(items, ["usdvnd", "free", "btc"]), true)
  } else if (family === "medium") {
    const cols = w.addStack()
    addColumn(cols, pick(items, ["usdvnd", "vcb", "free"]), true)
    cols.addSpacer(14)
    addColumn(cols, pick(items, ["usdt", "btc", "eth"]), true)
  } else {
    if (data.headline && data.headline !== data.hook) {
      const sub = w.addText(data.headline)
      sub.font = Font.mediumSystemFont(12)
      sub.textColor = DIM
      sub.lineLimit = 2
      w.addSpacer(10)
    }
    addColumn(w, items, false)
    w.addSpacer(10)
    const foot = w.addStack()
    if (data.regime) {
      const r = foot.addText("Trạng thái: " + data.regime)
      r.font = Font.semiboldSystemFont(11)
      r.textColor = WHITE
    }
    foot.addSpacer()
    if (data.mood) {
      const m = foot.addText("Tâm lý " + data.mood.value + "/100 · " + data.mood.label)
      m.font = Font.semiboldSystemFont(11)
      m.textColor = data.mood.value < 45 ? DOWN : data.mood.value > 55 ? UP : WHITE
    }
  }

  w.addSpacer()
  return w
}

const widget = await buildWidget()
if (config.runsInWidget) {
  Script.setWidget(widget)
} else {
  // Chạy thử trong ứng dụng: xem trước cỡ vừa
  await widget.presentMedium()
}
Script.complete()
