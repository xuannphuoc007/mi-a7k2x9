// Giá LSEG: máy trong công ty mã hoá rồi đẩy lên nhánh `gia-usdvnd`; trang này tải về và giải mã bằng mật khẩu người xem nhập.
//   nay.json     riêng ngày mới nhất; gia.json: mọi ngày trước đó
//   m/<phút>     bản sao nay.json của từng phút. GitHub lưu tạm mỗi địa chỉ khoảng 5 phút, tên mới thì không bị trễ
//   d/<ngày>     bản sao gia.json dùng cho ngày đó
const BASE = 'https://raw.githubusercontent.com/xuannphuoc007/mi-a7k2x9/gia-usdvnd/'

async function get(name: string): Promise<Sealed | null> {
  const r = await fetch(BASE + name, { cache: 'no-cache' })
  return r.ok ? r.json() : null
}

/** Giờ làm việc, thứ 2 đến thứ 6, 8:00 đến 17:10 giờ Việt Nam. */
function working() {
  const d = new Date(Date.now() + 7 * 3600_000)
  const m = d.getUTCHours() * 60 + d.getUTCMinutes()
  return d.getUTCDay() % 6 !== 0 && m >= 480 && m <= 1030
}

export async function fetchToday(): Promise<Sealed | null> {
  if (working()) {
    // Phút hiện tại có thể chưa đẩy xong, nên bắt đầu từ phút trước
    const now = Math.floor(Date.now() / 60_000)
    for (const k of [1, 2, 3]) {
      const f = await get(`m/${now - k}.json`)
      if (f) return f
    }
  }
  return get('nay.json')
}
export const fetchPast = async (day: string) => (await get(`d/${day}.json`)) ?? get('gia.json')

export interface Sealed { v: number; iter: number; salt: string; iv: string; ct: string; mac: string }
export interface Keys { salt: string; enc: CryptoKey; mac: CryptoKey }
/** at: lần kiểm tra giá cuối; p: các mốc giá đổi; g: khoảng không lấy được giá; b: nến 30 phút [giờ, mở, cao, thấp, đóng] (giây epoch).
 *  q: các mốc Bid, Ask của LSEG đổi [giờ, bid, ask]; c: như q nhưng là giá Convert USDT/VND đã gồm biên độ. Cả hai có thể không có. */
export interface PriceLog { at: number; p: [number, number][]; g: [number, number][]; b: [number, number, number, number, number][]; q?: Quote[]; c?: Quote[] }
export type Quote = [number, number, number]

const byTime = <T extends number[]>(...lists: T[][]) => [...new Map(lists.flat().map((x) => [x[0], x])).values()].sort((a, b) => a[0] - b[0])
/** Ghép lịch sử với hôm nay; trùng giờ thì lấy bản hôm nay. */
export const mergeLogs = (old: PriceLog | null, today: PriceLog): PriceLog => (old
  ? { at: Math.max(old.at, today.at), p: byTime(old.p, today.p), g: byTime(old.g, today.g), b: byTime(old.b, today.b), q: byTime(old.q ?? [], today.q ?? []), c: byTime(old.c ?? [], today.c ?? []) }
  : today)

const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))

/** Khoá tạo ra không xuất ngược được, nên lưu trên máy cũng không lộ mật khẩu. */
export async function deriveKeys(password: string, f: Sealed): Promise<Keys> {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password.trim().normalize('NFC')), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: unb64(f.salt), iterations: f.iter }, base, 512)
  return {
    salt: f.salt,
    enc: await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-CBC', false, ['decrypt']),
    mac: await crypto.subtle.importKey('raw', bits.slice(32), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']),
  }
}

/** Trả null nếu sai mật khẩu hoặc dữ liệu bị sửa. */
export async function open(keys: Keys, f: Sealed): Promise<PriceLog | null> {
  const iv = unb64(f.iv)
  const ct = unb64(f.ct)
  const signed = new Uint8Array(iv.length + ct.length)
  signed.set(iv)
  signed.set(ct, iv.length)
  if (!(await crypto.subtle.verify('HMAC', keys.mac, unb64(f.mac), signed))) return null
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-CBC', iv }, keys.enc, ct)))
}

function store<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise((ok, no) => {
    const r = indexedDB.open('gia-noi-bo', 1)
    r.onupgradeneeded = () => r.result.createObjectStore('k')
    r.onerror = () => no(r.error)
    r.onsuccess = () => {
      const tx = r.result.transaction('k', mode)
      const q = run(tx.objectStore('k'))
      tx.oncomplete = () => { ok(q.result); r.result.close() }
      tx.onerror = () => no(tx.error)
    }
  })
}
export const loadKeys = () => store<Keys | undefined>('readonly', (s) => s.get('k')).catch(() => undefined)
export const saveKeys = (k: Keys) => store('readwrite', (s) => s.put(k, 'k')).catch(() => undefined)
export const forgetKeys = () => store('readwrite', (s) => s.delete('k')).catch(() => undefined)
