// Giá nội bộ: máy trong công ty mã hoá rồi đẩy lên nhánh `gia-noi-bo`; trang này tải về và giải mã bằng mật khẩu của team.
export const LOCKED_URL = 'https://raw.githubusercontent.com/xuannphuoc007/mi-a7k2x9/gia-noi-bo/gia.json'

export interface Sealed { v: number; iter: number; salt: string; iv: string; ct: string; mac: string }
export interface Keys { salt: string; enc: CryptoKey; mac: CryptoKey }
/** at: lần kiểm tra giá cuối; p: các mốc giá đổi; g: khoảng không lấy được giá (giây epoch). */
export interface PriceLog { at: number; s: string; p: [number, number][]; g: [number, number][] }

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
