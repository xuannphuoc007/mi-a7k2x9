"use client";
/**
 * Every scene is drawn on a 600×300 board, twice: once in the "seen" palette (cream, what people saw on screen)
 * and once in the "real" palette (dark, what was really running). The Picture component clips the two together
 * along the orange seam. Things that were hidden are only drawn when xr = true.
 * All lettering is ≥ 24 units so it stays ≥ 14px on a 390px phone.
 */
import type { ReactNode } from "react";
import type { SceneKey } from "@/data/story";
import { asset } from "@/lib/asset";

export type Pal = { bg: string; ink: string; sub: string; card: string; edge: string; acc: string; bad: string; ok: string; grid: string; soft: string };
export const SEEN: Pal = { bg: "#FFF9EC", ink: "#17181E", sub: "#6B6455", card: "#FFFFFF", edge: "#17181E", acc: "#E59A00", bad: "#C8322C", ok: "#1F8A50", grid: "#EFE5CF", soft: "#F6EBD2" };
export const REAL: Pal = { bg: "#17181E", ink: "#F4EBD6", sub: "#A79E8B", card: "#23252D", edge: "#F7A600", acc: "#F7A600", bad: "#FF6B5B", ok: "#4CC38A", grid: "#262832", soft: "#2C2E38" };

export type SP = { P: Pal; xr: boolean; e: number; t: number; L: (vi: string, en: string) => string };
const FS = 26;

const T = ({ x, y, s = FS, w = 700, f, a = "start", children, o = 1 }: { x: number; y: number; s?: number; w?: number; f: string; a?: "start" | "middle" | "end"; children: ReactNode; o?: number }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={f} textAnchor={a} opacity={o} style={{ fontFamily: "inherit" }}>
    {children}
  </text>
);
const Mono = ({ x, y, s = 24, f, a = "start", children, o = 1 }: { x: number; y: number; s?: number; f: string; a?: "start" | "middle" | "end"; children: ReactNode; o?: number }) => (
  <text x={x} y={y} fontSize={s} fontWeight={600} fill={f} textAnchor={a} opacity={o} style={{ fontFamily: "var(--mono)" }}>
    {children}
  </text>
);

/** an ETH diamond */
const Eth = ({ x, y, r = 14, P, o = 1 }: { x: number; y: number; r?: number; P: Pal; o?: number }) => (
  <g opacity={o}>
    <polygon points={`${x},${y - r} ${x + r * 0.62},${y + r * 0.05} ${x},${y + r * 0.38} ${x - r * 0.62},${y + r * 0.05}`} fill={P.acc} />
    <polygon points={`${x},${y + r * 0.52} ${x + r * 0.62},${y + r * 0.16} ${x},${y + r} ${x - r * 0.62},${y + r * 0.16}`} fill={P.acc} opacity={0.7} />
  </g>
);
/** a pile of ETH coins inside a box */
const Pile = ({ x, y, w, n, P, o = 1 }: { x: number; y: number; w: number; n: number; P: Pal; o?: number }) => {
  const per = Math.max(1, Math.floor(w / 26));
  return (
    <g opacity={o}>
      {Array.from({ length: n }, (_, i) => (
        <Eth key={i} x={x + 14 + (i % per) * 26 + (Math.floor(i / per) % 2) * 13} y={y - Math.floor(i / per) * 22} r={11} P={P} />
      ))}
    </g>
  );
};
const Vault = ({ x, y, w, h, P, xr, label, lock = "ok", coins = 0, open = 0 }: { x: number; y: number; w: number; h: number; P: Pal; xr: boolean; label?: string; lock?: "ok" | "bad" | "none"; coins?: number; open?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill={P.card} stroke={P.edge} strokeWidth={4} />
    <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} rx={6} fill={xr ? "#1B1C22" : P.soft} />
    {coins > 0 && <Pile x={x + 10} y={y + h - 30} w={w - 30} n={coins} P={P} />}
    {lock !== "none" && (
      <g transform={`translate(${x + w - 8 + open * 40},${y + h / 2})`}>
        <circle r={20} fill={lock === "bad" ? P.bad : P.card} stroke={P.edge} strokeWidth={4} />
        <circle r={6} fill={lock === "bad" ? P.card : P.edge} />
      </g>
    )}
    {label && <T x={x + w / 2} y={y - 12} a="middle" f={P.ink}>{label}</T>}
  </g>
);
const Monitor = ({ x, y, w, h, P, url, children }: { x: number; y: number; w: number; h: number; P: Pal; url?: string; children?: ReactNode }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill={P.card} stroke={P.edge} strokeWidth={4} />
    <rect x={x} y={y} width={w} height={36} rx={10} fill={P.soft} stroke={P.edge} strokeWidth={4} />
    <rect x={x + 2} y={y + 26} width={w - 4} height={10} fill={P.soft} />
    {[0, 1, 2].map((i) => <circle key={i} cx={x + 18 + i * 16} cy={y + 18} r={5} fill={P.sub} />)}
    {url && <Mono x={x + 70} y={y + 26} s={22} f={P.sub}>{url}</Mono>}
    {children}
  </g>
);
/** a handheld signing device (hardware wallet) */
const Device = ({ x, y, P, s = 1, children }: { x: number; y: number; P: Pal; s?: number; children?: ReactNode }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={0} y={0} width={190} height={92} rx={18} fill={P.edge} />
    <rect x={14} y={14} width={162} height={50} rx={6} fill={P.bg} />
    <circle cx={60} cy={78} r={6} fill={P.bg} opacity={0.5} />
    <circle cx={130} cy={78} r={6} fill={P.bg} opacity={0.5} />
    {children}
  </g>
);
const Person = ({ x, y, s = 1, c, P }: { x: number; y: number; s?: number; c: string; P: Pal }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <circle cx={0} cy={-58} r={20} fill={c} />
    <path d="M-34,0 Q-34,-34 0,-34 Q34,-34 34,0 Z" fill={c} />
    <circle cx={-7} cy={-60} r={2.5} fill={P.bg} />
    <circle cx={7} cy={-60} r={2.5} fill={P.bg} />
  </g>
);
const Hacker = ({ x, y, s = 1, P }: { x: number; y: number; s?: number; P: Pal }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-38,0 Q-40,-40 -22,-62 Q-12,-86 0,-88 Q12,-86 22,-62 Q40,-40 38,0 Z" fill={P.bad} />
    <ellipse cx={0} cy={-58} rx={13} ry={15} fill="#0E0F13" />
    <circle cx={-5} cy={-60} r={2.5} fill={P.acc} />
    <circle cx={5} cy={-60} r={2.5} fill={P.acc} />
  </g>
);
const Arrow = ({ x1, y1, x2, y2, c, w = 4, dash, k = 1 }: { x1: number; y1: number; x2: number; y2: number; c: string; w?: number; dash?: boolean; k?: number }) => {
  const X = x1 + (x2 - x1) * k;
  const Y = y1 + (y2 - y1) * k;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const h = 12;
  return (
    <g>
      <line x1={x1} y1={y1} x2={X} y2={Y} stroke={c} strokeWidth={w} strokeDasharray={dash ? "8 8" : undefined} strokeLinecap="round" />
      {k > 0.95 && <polygon points={`${X},${Y} ${X - h * Math.cos(ang - 0.45)},${Y - h * Math.sin(ang - 0.45)} ${X - h * Math.cos(ang + 0.45)},${Y - h * Math.sin(ang + 0.45)}`} fill={c} />}
    </g>
  );
};
const Badge = ({ x, y, w, txt, c, f, s = 24 }: { x: number; y: number; w: number; txt: string; c: string; f: string; s?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={s + 16} rx={6} fill={c} />
    <T x={x + w / 2} y={y + s + 3} s={s} a="middle" f={f}>{txt}</T>
  </g>
);
const Img = ({ href, x, y, r, P, id }: { href: string; x: number; y: number; r: number; P: Pal; id: string }) => (
  <g>
    <defs>
      <clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath>
    </defs>
    <image href={asset(href)} x={x - r} y={y - r} width={r * 2} height={r * 2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${id})`} />
    <circle cx={x} cy={y} r={r} fill="none" stroke={P.edge} strokeWidth={4} />
  </g>
);

const S: Record<SceneKey | "cover", (p: SP) => ReactNode> = {
  cover: ({ P, xr, L, e }) => (
    <g>
      <Monitor x={30} y={28} w={340} h={244} P={P} url="app.safe.global">
        <T x={52} y={104} s={26} f={P.sub} w={600}>{L("Lệnh chờ ký", "Order to sign")}</T>
        <T x={52} y={146} s={30} f={xr ? P.bad : P.ink}>{xr ? L("Thay khoá két", "Replace vault lock") : L("Gửi 30.000 ETH", "Send 30,000 ETH")}</T>
        <T x={52} y={184} s={26} f={xr ? P.bad : P.ok}>{xr ? L("→ hacker", "→ hackers") : L("→ ví ấm Bybit ✓", "→ Bybit warm ✓")}</T>
        <Badge x={52} y={208} w={120} txt={L("Ký", "Sign")} c={P.edge} f={P.bg} />
      </Monitor>
      <Vault x={420} y={78} w={150} h={170} P={P} xr={xr} label={L("Ví lạnh", "Cold wallet")} lock={xr ? "bad" : "ok"} coins={xr ? Math.round(12 * (1 - e)) : 12} />
    </g>
  ),
  wallets: ({ P, xr, L }) => (
    <g>
      <rect x={40} y={34} width={150} height={240} rx={22} fill={P.card} stroke={P.edge} strokeWidth={4} />
      <T x={115} y={82} a="middle" f={P.sub} s={24} w={600}>Bybit</T>
      <T x={115} y={140} a="middle" f={P.ink} s={44}>2 ETH</T>
      <T x={115} y={174} a="middle" f={P.sub} s={24} w={600}>{L("anh Tuấn", "Tuấn")}</T>
      <Badge x={70} y={204} w={90} txt={L("Rút", "Send")} c={P.edge} f={P.bg} />
      {xr ? (
        <>
          <Arrow x1={200} y1={150} x2={262} y2={150} c={P.acc} dash />
          <Vault x={274} y={150} w={110} h={100} P={P} xr label={L("Ví ấm", "Warm")} lock="none" coins={4} />
          <Vault x={414} y={76} w={160} h={174} P={P} xr label={L("Ví lạnh", "Cold")} coins={16} />
        </>
      ) : (
        <g>
          <rect x={300} y={70} width={250} height={190} rx={10} fill={P.card} stroke={P.edge} strokeWidth={4} />
          <rect x={300} y={70} width={250} height={50} rx={10} fill={P.edge} />
          <T x={425} y={104} a="middle" f={P.bg}>BYBIT</T>
          <T x={425} y={204} a="middle" f={P.sub} s={60}>?</T>
        </g>
      )}
    </g>
  ),
  threeKeys: ({ P, xr, L }) => (
    <g>
      <Monitor x={24} y={40} w={260} h={190} P={P} url="safe">
        <T x={44} y={118} s={26} f={P.ink}>{L("Gửi 30.000 ETH", "Send 30,000 ETH")}</T>
        <T x={44} y={156} s={24} f={P.ok} w={600}>{L("→ ví ấm ✓", "→ warm wallet ✓")}</T>
        <T x={44} y={206} s={24} f={P.sub} w={600}>{L("Cần 3 chữ ký", "Needs 3 signatures")}</T>
      </Monitor>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Device x={330 + (i % 2) * 18} y={22 + i * 88} P={P} s={0.82}>
            {xr ? (
              <Mono x={95} y={50} s={22} f={P.bad} a="middle">0x6a76…fd</Mono>
            ) : (
              <T x={95} y={50} s={26} f={P.ok} a="middle">✓</T>
            )}
          </Device>
          <T x={516 + (i % 2) * 18} y={66 + i * 88} s={26} f={P.ink}>{i + 1}</T>
        </g>
      ))}
      {xr && <Badge x={430} y={256} w={150} txt={L("ký mù", "blind")} c={P.bad} f={P.bg} />}
    </g>
  ),
  safeSite: ({ P, xr, L, t }) => (
    <g>
      <Monitor x={24} y={30} w={300} h={240} P={P} url="app.safe.global">
        <image href={asset("/safe-mark.png")} x={56} y={70} width={70} height={62} />
        <T x={140} y={112} s={34} f={P.ink}>Safe</T>
        <rect x={52} y={160} width={240} height={18} rx={6} fill={P.soft} />
        <rect x={52} y={192} width={190} height={18} rx={6} fill={P.soft} />
        <rect x={52} y={224} width={210} height={18} rx={6} fill={P.soft} />
      </Monitor>
      <g transform="translate(470,120)">
        <path d="M-90,40 Q-110,40 -110,14 Q-110,-14 -82,-16 Q-74,-56 -30,-54 Q0,-80 36,-56 Q80,-60 86,-18 Q112,-14 112,14 Q112,40 88,40 Z" fill={P.card} stroke={P.edge} strokeWidth={4} />
        <T x={0} y={14} a="middle" f={P.ink} s={26}>{L("Kho mã", "Code store")}</T>
      </g>
      <Arrow x1={420} y1={170} x2={330} y2={210} c={P.edge} dash k={1} />
      {xr && (
        <g>
          <circle cx={376} cy={190 + Math.sin(t * 3) * 3} r={8} fill={P.bad} />
          <T x={470} y={240} a="middle" s={24} f={P.bad}>{L("ai sửa kho…", "change the store…")}</T>
          <T x={470} y={272} a="middle" s={24} f={P.bad}>{L("= sửa trang", "= change the page")}</T>
        </g>
      )}
    </g>
  ),
  download: ({ P, xr, L, e }) => (
    <g>
      <rect x={40} y={54} width={250} height={160} rx={10} fill={P.card} stroke={P.edge} strokeWidth={4} />
      <rect x={20} y={214} width={290} height={18} rx={6} fill={P.edge} />
      <path d="M70,100 h50 l12,14 h70 v62 h-132 z" fill={P.acc} />
      <T x={140} y={150} s={24} f={P.edge} a="middle">.zip</T>
      <rect x={70} y={188} width={190} height={12} rx={6} fill={P.soft} />
      <rect x={70} y={188} width={190 * e} height={12} rx={6} fill={P.ok} />
      <T x={165} y={272} a="middle" f={P.ink} s={24}>{L("trình mô phỏng đầu tư", "stock simulator")}</T>
      {xr ? (
        <g>
          <path d={`M300,150 C360,150 380,${150 - 40} 440,${150 - 30}`} stroke={P.bad} strokeWidth={5} fill="none" strokeDasharray="10 8" />
          <Hacker x={500} y={210} s={1.2} P={P} />
          <T x={500} y={258} a="middle" f={P.bad} s={24}>{L("điều khiển từ xa", "remote control")}</T>
        </g>
      ) : (
        <g>
          <Person x={490} y={220} s={1.2} c={P.edge} P={P} />
          <T x={490} y={262} a="middle" f={P.ink} s={24}>{L("lập trình viên", "developer")}</T>
        </g>
      )}
    </g>
  ),
  cloud: ({ P, xr, L, t }) => (
    <g>
      <Monitor x={24} y={40} w={250} h={210} P={P} url="safe · admin">
        <T x={50} y={130} s={30} f={P.ok}>{L("Ổn định ✓", "All good ✓")}</T>
        <T x={50} y={176} s={24} f={P.sub} w={600}>{L("0 cảnh báo", "0 alerts")}</T>
      </Monitor>
      <g transform="translate(430,96)">
        <rect x={-50} y={-14} width={100} height={84} rx={12} fill={P.card} stroke={P.edge} strokeWidth={4} />
        <path d="M-28,-14 v-20 a28,28 0 0 1 56,0 v20" fill="none" stroke={P.edge} strokeWidth={6} />
        <T x={0} y={40} a="middle" s={26} f={P.ink}>2FA</T>
      </g>
      <T x={430} y={226} a="middle" f={P.ink} s={24}>{L("mã xác thực 2 lớp", "two-step login")}</T>
      {xr && (
        <g>
          <path d="M330,250 C360,290 520,290 550,200" stroke={P.bad} strokeWidth={4} fill="none" strokeDasharray="8 7" />
          <g transform={`translate(${340 + ((t * 40) % 200)},${272 - Math.sin(((t * 40) % 200) / 200 * Math.PI) * 30})`}>
            <rect x={-30} y={-16} width={60} height={32} rx={6} fill={P.bad} />
            <T x={0} y={8} a="middle" s={22} f={P.bg}>{L("phiên", "token")}</T>
          </g>
          <T x={430} y={30} a="middle" f={P.bad} s={24}>{L("đi vòng qua", "bypassed")}</T>
        </g>
      )}
    </g>
  ),
  trap: ({ P, xr, L, t }) => (
    <g>
      <Monitor x={24} y={30} w={270} h={240} P={P} url="app.safe.global">
        {[L("Ví quỹ A", "Fund A"), L("Ví công ty B", "Company B"), L("Ví Bybit", "Bybit")].map((n, i) => (
          <g key={i}>
            <rect x={44} y={74 + i * 60} width={230} height={46} rx={8} fill={P.soft} />
            <T x={60} y={106 + i * 60} s={24} f={P.ink}>{n}</T>
          </g>
        ))}
      </Monitor>
      <rect x={320} y={30} width={256} height={240} rx={10} fill={xr ? "#0E0F13" : P.card} stroke={P.edge} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={340} y={56 + i * 40} width={[180, 140, 200, 120, 170][i]} height={14} rx={6} fill={P.sub} opacity={0.35} />
      ))}
      {xr && (
        <g>
          <rect x={334} y={128} width={230} height={70} rx={6} fill={P.bad} opacity={0.18 + 0.12 * Math.sin(t * 4)} />
          <Mono x={344} y={156} s={22} f={P.bad}>{L("nếu ví = Bybit", "if wallet = Bybit")}</Mono>
          <Mono x={344} y={188} s={22} f={P.bad}>{L("→ tráo lệnh", "→ swap order")}</Mono>
        </g>
      )}
      <T x={448} y={292} a="middle" f={P.sub} s={24} w={600}>{L("mã chạy trang", "the page's code")}</T>
    </g>
  ),
  routine: ({ P, xr, L, e }) => (
    <g>
      <Vault x={30} y={90} w={140} h={160} P={P} xr={xr} label={L("Ví lạnh", "Cold")} coins={12} />
      <Monitor x={196} y={30} w={230} h={190} P={P} url="safe">
        <T x={214} y={110} s={26} f={P.ink}>{L("Gửi 30.000 ETH", "Send 30,000 ETH")}</T>
        <T x={214} y={148} s={24} f={P.ok} w={600}>{L("→ ví ấm Bybit", "→ Bybit warm")}</T>
        <Badge x={214} y={166} w={100} txt={L("Ký", "Sign")} c={P.edge} f={P.bg} />
      </Monitor>
      <Vault x={460} y={140} w={110} h={110} P={P} xr={xr} label={L("Ví ấm", "Warm")} lock="none" coins={3} />
      <Arrow x1={170} y1={262} x2={450} y2={262} c={P.ok} dash k={e} />
      {xr && (
        <g>
          <rect x={196} y={30} width={230} height={190} rx={10} fill="url(#hatch)" opacity={0.85} />
          <Badge x={210} y={234} w={202} txt={L("vẽ bởi mã độc", "drawn by malware")} c={P.bad} f={P.bg} />
        </g>
      )}
    </g>
  ),
  ben: ({ P, xr, L }) => (
    <g>
      <Img href="/ben-v2.jpg" x={110} y={130} r={84} P={P} id={xr ? "benx" : "benn"} />
      <T x={110} y={256} a="middle" f={P.ink} s={26}>Ben Zhou</T>
      <T x={110} y={286} a="middle" f={P.sub} s={24} w={600}>{L("người ký cuối", "last signer")}</T>
      <Device x={250} y={60} P={P} s={1.6}>
        {xr ? (
          <>
            <Mono x={95} y={36} s={16} f={P.bad} a="middle">0xa9059cbb…</Mono>
            <Mono x={95} y={56} s={16} f={P.bad} a="middle">…6d2f8e01</Mono>
          </>
        ) : (
          <T x={95} y={48} s={20} f={P.ok} a="middle">{L("Ký ✓", "Sign ✓")}</T>
        )}
      </Device>
      <T x={402} y={250} a="middle" f={xr ? P.bad : P.ink} s={24}>{xr ? L("dữ liệu bị tráo", "data swapped") : L("máy ký", "signing device")}</T>
    </g>
  ),
  swap: ({ P, xr, L, e }) => (
    <g>
      <Monitor x={24} y={50} w={250} h={170} P={P} url="safe">
        <T x={44} y={132} s={26} f={P.ink}>{L("Chuyển vào", "Transfer to")}</T>
        <T x={44} y={172} s={26} f={P.ok}>{L("ví ấm ✓", "warm wallet ✓")}</T>
      </Monitor>
      <Vault x={340} y={70} w={170} h={180} P={P} xr={xr} label={L("Ví lạnh", "Cold wallet")} lock={xr ? "bad" : "ok"} coins={14} open={xr ? 0 : 0} />
      {xr ? (
        <g>
          <Hacker x={560} y={210} s={0.9} P={P} />
          <T x={430} y={290} a="middle" f={P.bad} s={24}>{L("ổ khoá của hacker", "the hackers' lock")}</T>
          <circle cx={510} cy={160} r={30 + 6 * Math.sin(e * 6)} fill="none" stroke={P.bad} strokeWidth={3} opacity={0.6} />
        </g>
      ) : (
        <T x={430} y={290} a="middle" f={P.ink} s={24}>{L("khoá của Bybit", "Bybit's lock")}</T>
      )}
    </g>
  ),
  drain: ({ P, xr, L, t, e }) => (
    <g>
      <rect x={24} y={40} width={230} height={150} rx={10} fill={P.card} stroke={P.bad} strokeWidth={4} />
      <T x={44} y={86} f={P.bad} s={26}>{L("⚠ Hoạt động lạ", "⚠ Unusual activity")}</T>
      <Mono x={44} y={130} s={30} f={P.ink}>19:30</Mono>
      <T x={44} y={166} s={24} f={P.sub} w={600}>{L("giờ Việt Nam", "Vietnam time")}</T>
      <Vault x={300} y={80} w={150} h={170} P={P} xr={xr} label={L("Ví lạnh ETH", "ETH cold")} lock={xr ? "bad" : "ok"} coins={xr ? Math.max(0, Math.round(12 * (1 - e))) : 12} />
      {xr ? (
        Array.from({ length: 8 }, (_, i) => {
          const k = ((t * 0.6 + i / 8) % 1);
          return <Eth key={i} x={460 + k * 120} y={160 - i * 8 + Math.sin(k * 6 + i) * 18} r={11} P={P} o={1 - k} />;
        })
      ) : (
        <g>
          <rect x={480} y={130} width={92} height={110} rx={8} fill={P.card} stroke={P.edge} strokeWidth={3} />
          <T x={526} y={192} a="middle" f={P.ink} s={24}>BTC</T>
        </g>
      )}
      {xr && <T x={526} y={276} a="middle" f={P.ok} s={24}>{L("BTC an toàn", "BTC safe")}</T>}
    </g>
  ),
  split53: ({ P, xr, L, t }) => (
    <g>
      <circle cx={120} cy={150} r={82} fill={P.acc} />
      <T x={120} y={146} a="middle" f={P.edge} s={30}>1,3</T>
      <T x={120} y={178} a="middle" f={P.edge} s={24}>{L("tỷ USD", "bn USD")}</T>
      {xr ? (
        Array.from({ length: 53 }, (_, i) => {
          const col = i % 9;
          const row = Math.floor(i / 9);
          const x = 290 + col * 32;
          const y = 50 + row * 36;
          const k = Math.min(1, Math.max(0, (t * 1.2 - i * 0.02)));
          return (
            <g key={i} opacity={0.35 + 0.65 * k}>
              <line x1={202} y1={150} x2={x} y2={y} stroke={P.acc} strokeWidth={1} opacity={0.25} />
              <circle cx={x} cy={y} r={9} fill={P.acc} />
            </g>
          );
        })
      ) : (
        <g>
          <Arrow x1={210} y1={150} x2={420} y2={150} c={P.edge} />
          <rect x={430} y={100} width={130} height={100} rx={10} fill={P.card} stroke={P.edge} strokeWidth={4} />
          <T x={495} y={160} a="middle" f={P.ink} s={26}>1 {L("ví", "wallet")}</T>
        </g>
      )}
      {xr && <T x={430} y={290} a="middle" f={P.acc} s={26}>{L("53 ví", "53 wallets")}</T>}
    </g>
  ),
  price: ({ P, xr, L, e }) => {
    const pts = [2831, 2820, 2790, 2760, 2700, 2650, 2629].map((v, i) => `${40 + i * 40},${60 + ((2840 - v) / 220) * 170}`);
    const n = Math.max(2, Math.ceil(pts.length * e));
    return (
      <g>
        <line x1={40} y1={240} x2={290} y2={240} stroke={P.sub} strokeWidth={2} />
        <polyline points={pts.slice(0, n).join(" ")} fill="none" stroke={P.bad} strokeWidth={5} strokeLinejoin="round" />
        <Mono x={40} y={50} s={24} f={P.ink}>$2.831</Mono>
        <Mono x={290} y={276} s={24} f={P.bad} a="end">$2.629</Mono>
        <g transform="translate(450,150)">
          <polygon points="0,-110 70,0 0,40 -70,0" fill={P.acc} />
          <polygon points="0,58 70,18 0,120 -70,18" fill={P.acc} opacity={0.7} />
          {xr ? (
            <T x={0} y={0} a="middle" f={P.edge} s={44}>✓</T>
          ) : (
            <path d="M-20,-80 L8,-40 L-10,-10 L18,30" stroke={P.bad} strokeWidth={6} fill="none" />
          )}
        </g>
        <T x={450} y={296} a="middle" f={xr ? P.ok : P.bad} s={24}>{xr ? L("mạng vẫn chạy", "network fine") : L("bị phá?", "broken?")}</T>
      </g>
    );
  },
  live: ({ P, xr, L }) => (
    <g>
      <rect x={24} y={30} width={260} height={240} rx={10} fill={P.card} stroke={P.edge} strokeWidth={4} />
      <Img href="/ben-v2.jpg" x={154} y={130} r={74} P={P} id={xr ? "livex" : "liven"} />
      <Badge x={40} y={44} w={80} txt="LIVE" c={P.bad} f="#fff" />
      <T x={154} y={248} a="middle" f={P.ink} s={24}>{L("phát trực tiếp", "live stream")}</T>
      {[["BTC", 6], ["USDT", 5], ["ETH", 5]].map(([k, n], i) => {
        const empty = xr && k === "ETH";
        return (
          <g key={k as string}>
            <rect x={330} y={46 + i * 76} width={240} height={60} rx={8} fill={empty ? "none" : P.card} stroke={empty ? P.bad : P.edge} strokeWidth={3} strokeDasharray={empty ? "8 6" : undefined} />
            <T x={348} y={86 + i * 76} f={empty ? P.bad : P.ink} s={26}>{k}</T>
            {empty ? (
              <T x={556} y={86 + i * 76} a="end" f={P.bad} s={24}>{L("thiếu", "short")}</T>
            ) : (
              Array.from({ length: n as number }, (_, j) => <circle key={j} cx={440 + j * 22} cy={76 + i * 76} r={8} fill={P.acc} />)
            )}
          </g>
        );
      })}
    </g>
  ),
  queue: ({ P, xr, L, e }) => {
    const done = Math.min(1, e * 1.1);
    return (
      <g>
        <rect x={40} y={30} width={150} height={240} rx={22} fill={P.card} stroke={P.edge} strokeWidth={4} />
        <T x={115} y={84} a="middle" f={P.sub} s={24} w={600}>{L("Rút", "Send")}</T>
        <T x={115} y={132} a="middle" f={P.ink} s={36}>2 ETH</T>
        <Mono x={115} y={176} s={24} f={P.sub} a="middle">21:00</Mono>
        <T x={115} y={226} a="middle" f={xr ? P.ok : P.acc} s={24}>{xr ? L("Đã về ✓", "Arrived ✓") : L("Đang xử lý", "Pending")}</T>
        {Array.from({ length: 60 }, (_, i) => {
          const on = i / 60 < done;
          return <rect key={i} x={230 + (i % 12) * 28} y={40 + Math.floor(i / 12) * 34} width={22} height={24} rx={4} fill={on ? (xr ? P.ok : P.acc) : P.soft} opacity={on ? 1 : 0.8} />;
        })}
        <T x={398} y={240} a="middle" f={P.ink} s={26}>{xr ? "99,994%" : `${Math.round(350000 * done).toLocaleString("vi-VN")}`}</T>
        <T x={398} y={276} a="middle" f={P.sub} s={24} w={600}>{xr ? L("đã trả sau 10 giờ", "paid in 10 hours") : L("lệnh rút", "withdrawals")}</T>
      </g>
    );
  },
  refill: ({ P, xr, L, e }) => (
    <g>
      {[L("Bitget", "Bitget"), "Galaxy", "FalconX", "Wintermute"].map((n, i) => (
        <g key={n}>
          <rect x={20} y={26 + i * 64} width={150} height={48} rx={8} fill={P.card} stroke={P.edge} strokeWidth={3} />
          <T x={95} y={58 + i * 64} a="middle" f={P.ink} s={24}>{n}</T>
          <Arrow x1={176} y1={50 + i * 64} x2={250} y2={150} c={P.acc} w={3} k={Math.min(1, e * 1.4)} />
        </g>
      ))}
      <Vault x={262} y={70} w={170} h={180} P={P} xr={xr} label={L("Két ETH", "ETH vault")} coins={Math.round(14 * e)} />
      <T x={347} y={290} a="middle" f={P.ok} s={26}>1 : 1 ✓</T>
      {xr ? (
        <g>
          <rect x={466} y={80} width={112} height={150} rx={10} fill="none" stroke={P.bad} strokeWidth={3} strokeDasharray="8 6" />
          <Hacker x={522} y={200} s={0.8} P={P} />
          <T x={522} y={270} a="middle" f={P.bad} s={24}>1,5 {L("tỷ $", "bn $")}</T>
        </g>
      ) : (
        <T x={522} y={160} a="middle" f={P.ink} s={60}>✓</T>
      )}
    </g>
  ),
  fbi: ({ P, xr, L, e }) => (
    <g>
      <rect x={30} y={30} width={240} height={240} rx={6} fill={P.card} stroke={P.edge} strokeWidth={4} />
      <T x={150} y={78} a="middle" f={P.ink} s={34}>FBI</T>
      <line x1={50} y1={96} x2={250} y2={96} stroke={P.edge} strokeWidth={3} />
      <T x={150} y={140} a="middle" f={P.bad} s={26}>TraderTraitor</T>
      <T x={150} y={176} a="middle" f={P.ink} s={24}>= Lazarus</T>
      <T x={150} y={240} a="middle" f={P.sub} s={24} w={600}>26/2/2025</T>
      {xr ? (
        <g>
          <rect x={330} y={70} width={220} height={190} rx={6} fill={P.soft} />
          <rect x={330} y={70 + 190 * (1 - 1.5 / 2.02) * e + 190 * (1 - e)} width={220} height={190 * (1.5 / 2.02) * e} rx={6} fill={P.bad} />
          <T x={440} y={110} a="middle" f={P.ink} s={24}>≈ 2 {L("tỷ $", "bn $")}</T>
          <T x={440} y={200} a="middle" f={P.bg} s={26}>Bybit 1,5</T>
          <T x={440} y={292} a="middle" f={P.ink} s={24}>{L("Triều Tiên, năm 2025", "North Korea, 2025")}</T>
        </g>
      ) : (
        <g>
          <Hacker x={450} y={230} s={1.6} P={P} />
          <T x={450} y={70} a="middle" f={P.sub} s={50}>?</T>
        </g>
      )}
    </g>
  ),
  wash: ({ P, xr, L, t }) => (
    <g>
      <Pile x={20} y={230} w={140} n={18} P={P} />
      <T x={95} y={60} a="middle" f={P.ink} s={26}>ETH</T>
      <rect x={200} y={90} width={170} height={120} rx={14} fill={P.card} stroke={P.edge} strokeWidth={4} />
      <T x={285} y={146} a="middle" f={P.ink} s={24}>THORChain</T>
      <g transform={`translate(285,182) rotate(${t * 90})`}>
        <circle r={14} fill="none" stroke={P.acc} strokeWidth={4} strokeDasharray="10 6" />
      </g>
      <Arrow x1={170} y1={150} x2={204} y2={150} c={P.acc} />
      <Arrow x1={366} y1={150} x2={410} y2={150} c={P.acc} />
      {Array.from({ length: xr ? 42 : 6 }, (_, i) => {
        const x = 430 + (i % 6) * 26;
        const y = 50 + Math.floor(i / 6) * 32;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={11} fill="#F7931A" />
            <T x={x} y={y + 7} a="middle" f="#fff" s={14}>₿</T>
          </g>
        );
      })}
      {xr && <T x={500} y={290} a="middle" f={P.acc} s={24}>{L("6.954 ví", "6,954 wallets")}</T>}
    </g>
  ),
  dark: ({ P, xr, L }) => (
    <g>
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M30,${60 + i * 20} C150,${60 + i * 20} 200,150 ${xr ? 420 : 330},${xr ? 80 + i * 16 : 150}`} stroke={P.acc} strokeWidth={3} fill="none" opacity={0.75} />
      ))}
      <rect x={310} y={120} width={110} height={64} rx={10} fill={P.card} stroke={P.edge} strokeWidth={4} />
      <T x={365} y={162} a="middle" f={P.ink} s={26}>eXch</T>
      {xr ? (
        <g>
          <rect x={430} y={36} width={150} height={240} rx={30} fill="#08090C" />
          <T x={505} y={140} a="middle" f={P.sub} s={30}>20%</T>
          <T x={505} y={176} a="middle" f={P.sub} s={24}>{L("mất dấu", "untraced")}</T>
          <rect x={40} y={256} width={70} height={30} rx={6} fill="#9BD3FF" />
          <T x={124} y={280} f={P.ink} s={24}>{L("3% bị chặn", "3% frozen")}</T>
        </g>
      ) : (
        <T x={505} y={162} a="middle" f={P.sub} s={24}>{L("đổi tiền", "swap")}</T>
      )}
    </g>
  ),
  bounty: ({ P, xr, L }) => (
    <g>
      <rect x={40} y={24} width={210} height={252} rx={4} fill={xr ? P.card : "#F3E4C0"} stroke={P.edge} strokeWidth={4} />
      <T x={145} y={70} a="middle" f={P.ink} s={26}>{L("TRUY TÌM", "WANTED")}</T>
      <Hacker x={145} y={190} s={1} P={P} />
      <T x={145} y={246} a="middle" f={P.bad} s={30}>{L("Thưởng 10%", "10% reward")}</T>
      <g>
        <rect x={300} y={60} width={120} height={80} rx={8} fill={P.card} stroke={P.edge} strokeWidth={3} />
        <T x={360} y={96} a="middle" f={P.ink} s={26}>5%</T>
        <T x={360} y={126} a="middle" f={P.sub} s={24} w={600}>{L("lần ra", "trace")}</T>
        <rect x={440} y={60} width={120} height={80} rx={8} fill={P.card} stroke={P.edge} strokeWidth={3} />
        <T x={500} y={96} a="middle" f={P.ink} s={26}>5%</T>
        <T x={500} y={126} a="middle" f={P.sub} s={24} w={600}>{L("đóng băng", "freeze")}</T>
      </g>
      {xr ? (
        <g>
          <line x1={300} y1={200} x2={580} y2={200} stroke={P.bad} strokeWidth={3} strokeDasharray="10 8" />
          <circle cx={330} cy={230} r={10} fill={P.acc} />
          {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={420 + i * 18} cy={180 - (i % 3) * 14} r={8} fill={P.acc} opacity={0.4} />)}
          <T x={440} y={276} a="middle" f={P.bad} s={24}>{L("phần lớn đã đi xa", "most is far away")}</T>
        </g>
      ) : (
        <T x={430} y={230} a="middle" f={P.ink} s={26}>{L("tối đa 140 tr $", "up to $140m")}</T>
      )}
    </g>
  ),
  recovered: ({ P, xr, L, e }) => (
    <g>
      <T x={40} y={56} f={P.ink} s={26}>{L("Bị lấy ≈ 1,5 tỷ $", "Taken ≈ $1.5bn")}</T>
      <rect x={40} y={74} width={520} height={56} rx={6} fill={xr ? "#3A3C46" : P.soft} />
      <rect x={40} y={74} width={520 * 0.032 * e} height={56} rx={6} fill={P.ok} />
      <rect x={40 + 520 * 0.032 * e} y={74} width={520 * 0.02 * e} height={56} fill="#9BD3FF" />
      <T x={40} y={176} f={P.ok} s={26}>48,4 {L("tr $ thu hồi", "m recovered")}</T>
      <T x={40} y={214} f={xr ? "#9BD3FF" : "#2A6FA8"} s={26}>30,5 {L("tr $ phong toả", "m frozen")}</T>
      {xr ? (
        <T x={560} y={276} a="end" f={P.bad} s={28}>{L("≈ 1,4 tỷ $ không về", "≈ $1.4bn gone")}</T>
      ) : (
        <T x={560} y={276} a="end" f={P.ink} s={28}>≈ 79 {L("triệu $", "million $")}</T>
      )}
    </g>
  ),
  court: ({ P, xr, L }) => (
    <g>
      <polygon points="40,90 160,40 280,90" fill={P.edge} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={60 + i * 60} y={100} width={22} height={110} fill={P.edge} />)}
      <rect x={40} y={214} width={240} height={18} fill={P.edge} />
      <T x={160} y={270} a="middle" f={P.ink} s={24}>Washington, D.C.</T>
      <g>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={330 + i * 52} y={150} width={42} height={42} rx={6} fill="#CDEBFF" stroke="#2A6FA8" strokeWidth={3} />
            <circle cx={351 + i * 52} cy={171} r={8} fill={P.acc} />
          </g>
        ))}
        <T x={410} y={228} a="middle" f={P.ink} s={24}>{L("trung gian", "middlemen")}</T>
      </g>
      {xr ? (
        <g>
          <rect x={500} y={40} width={84} height={110} rx={8} fill="none" stroke={P.bad} strokeWidth={3} strokeDasharray="8 6" />
          <T x={542} y={104} a="middle" f={P.bad} s={24}>{L("BTT", "NK")}</T>
          <T x={542} y={186} a="middle" f={P.bad} s={24}>{L("ngoài", "out of")}</T>
          <T x={542} y={214} a="middle" f={P.bad} s={24}>{L("tầm với", "reach")}</T>
        </g>
      ) : (
        <T x={540} y={110} a="middle" f={P.ok} s={44}>⚖</T>
      )}
    </g>
  ),
  clearSign: ({ P, xr, L }) => (
    <g>
      <Monitor x={24} y={40} w={250} h={200} P={P} url="safe">
        <T x={44} y={120} s={26} f={P.ink}>{L("Gửi 30.000 ETH", "Send 30,000 ETH")}</T>
        <T x={44} y={160} s={24} f={P.ok} w={600}>{L("→ ví ấm ✓", "→ warm ✓")}</T>
      </Monitor>
      <Device x={300} y={70} P={P} s={1.45}>
        {xr ? (
          <>
            <T x={95} y={36} s={17} f={P.ok} a="middle">{L("Gửi 30.000 ETH", "Send 30,000 ETH")}</T>
            <T x={95} y={58} s={17} f={P.ok} a="middle">{L("→ ví ấm ✓", "→ warm ✓")}</T>
          </>
        ) : (
          <Mono x={95} y={48} s={16} f={P.bad} a="middle">0x6a76…fd01</Mono>
        )}
      </Device>
      <T x={438} y={250} a="middle" f={xr ? P.ok : P.bad} s={26}>{xr ? L("đọc được → ký", "readable → sign") : L("không đọc được", "unreadable")}</T>
      <T x={438} y={284} a="middle" f={xr ? P.ok : P.bad} s={24}>{xr ? "✓" : L("→ đừng ký", "→ don't sign")}</T>
    </g>
  ),
  people: ({ P, xr, L }) => (
    <g>
      <rect x={30} y={40} width={250} height={200} rx={10} fill={P.card} stroke={P.edge} strokeWidth={4} />
      <path d="M30,50 L155,140 L280,50" fill="none" stroke={P.edge} strokeWidth={4} />
      <T x={155} y={200} a="middle" f={P.ink} s={26}>{L("Lời mời việc", "Job offer")}</T>
      <T x={155} y={232} a="middle" f={P.sub} s={24} w={600}>+ .zip</T>
      <Person x={450} y={250} s={1.6} c={P.edge} P={P} />
      {xr && (
        <g>
          <Hacker x={470} y={250} s={1.7} P={P} />
          <Person x={420} y={250} s={1.4} c={P.sub} P={P} />
        </g>
      )}
      <T x={450} y={290} a="middle" f={xr ? P.bad : P.ink} s={24}>{xr ? L("người được cài vào", "a planted insider") : L("đồng nghiệp mới", "new colleague")}</T>
    </g>
  ),
  summary: ({ P, xr, L }) => (
    <g>
      <rect x={30} y={60} width={250} height={200} rx={10} fill={P.card} stroke={P.edge} strokeWidth={4} />
      <rect x={30} y={60} width={250} height={56} rx={10} fill={xr ? "#0E0F13" : P.edge} stroke={P.edge} strokeWidth={4} />
      <image href={asset("/bybit-logo-white.png")} x={80} y={70} width={150} height={38} preserveAspectRatio="xMidYMid meet" />
      <T x={155} y={186} a="middle" f={P.ok} s={28}>{L("Vẫn mở cửa ✓", "Still open ✓")}</T>
      <T x={155} y={226} a="middle" f={P.sub} s={24} w={600}>{L("bù đủ trong 3 ngày", "refilled in 3 days")}</T>
      <Vault x={360} y={80} w={180} h={170} P={P} xr={xr} label={L("1,5 tỷ $ bị lấy", "$1.5bn taken")} lock={xr ? "bad" : "ok"} coins={xr ? 0 : 12} />
      {xr && (
        <g>
          <ellipse cx={450} cy={170} rx={46} ry={34} fill="#08090C" stroke={P.bad} strokeWidth={4} strokeDasharray="10 6" />
          <T x={450} y={178} a="middle" f={P.bad} s={24}>{L("rỗng", "empty")}</T>
          <T x={450} y={290} a="middle" f={P.bad} s={24}>{L("≈ 5% quay về", "≈ 5% returned")}</T>
        </g>
      )}
    </g>
  ),
};

export function SceneArt(props: SP & { k: SceneKey | "cover" }) {
  return <>{S[props.k](props)}</>;
}
