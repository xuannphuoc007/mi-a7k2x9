"use client";
/**
 * Scenes for every screen, drawn in one 600 × 420 SVG space.
 * p = progress while the screen is held (0 → 1, driven by scroll); e = entry tween (time, 0 → 1).
 * One metaphor throughout: money is drops of water with an owner's name; Sui lets them flow in separate streams;
 * shared things are pools where drops queue; outages stop the flow; the Cetus case froze a pool.
 * Labels are never smaller than 26 units so they stay ≥14px on a 390px phone.
 */
import type { ReactNode } from "react";
import type { SceneKey, Tone } from "@/data/story";
import type { Lang } from "@/lib/i18n";
import { useClock, seg, lerp, smooth, clamp } from "@/hooks/useTime";
import { DROP_OUTLINE, DROP_WAVE } from "./Logo";

const W = 600;
const H = 420;
const INK = "#011829";
const SEA = "#4da2ff";
const SEA2 = "#2f8cf5";
const DEEP = "#1f6fd1";
const PALE = "#dcecff";
const PALE2 = "#bcdcff";
const ICE = "#c9ecf8";
const ICE_D = "#3fa7cf";
const RISK = "#e5482a";
const RISK_D = "#c2361b";
const AMBER = "#f2b33d";
const SAFE = "#1f9d6b";
const GREY = "#8a9aab";

type P = { p: number; e: number; lang: Lang; reduced: boolean; active: boolean; tone: Tone };
const L = (lang: Lang, vi: string, en: string) => (lang === "vi" ? vi : en);

/* ---------------- primitives ---------------- */

function T({ x, y, children, s = 26, w = 700, fill = INK, a = "start", op = 1 }: { x: number; y: number; children: ReactNode; s?: number; w?: number; fill?: string; a?: "start" | "middle" | "end"; op?: number }) {
  return (
    <text x={x} y={y} fontSize={s} fontWeight={w} fill={fill} textAnchor={a} opacity={op}>
      {children}
    </text>
  );
}

function Pill({ x, y, text, bg = INK, fg = "#fff", s = 26, a = "middle", op = 1 }: { x: number; y: number; text: string; bg?: string; fg?: string; s?: number; a?: "start" | "middle" | "end"; op?: number }) {
  const w = text.length * s * 0.56 + s * 1.1;
  const x0 = a === "middle" ? x - w / 2 : a === "end" ? x - w : x;
  return (
    <g opacity={op}>
      <rect x={x0} y={y - s * 1.02} width={w} height={s * 1.45} rx={s * 0.72} fill={bg} />
      <text x={x0 + w / 2} y={y} fontSize={s} fontWeight={700} fill={fg} textAnchor="middle">
        {text}
      </text>
    </g>
  );
}

/** a drop of water: round part centred on (x, y), radius r, tip pointing up */
function Drop({ x, y, r = 18, fill = SEA, stroke, sw = 3, op = 1, children }: { x: number; y: number; r?: number; fill?: string; stroke?: string; sw?: number; op?: number; children?: ReactNode }) {
  const d = `M${x} ${y - 2.05 * r} C${x + 0.35 * r} ${y - 1.35 * r} ${x + r} ${y - 0.7 * r} ${x + r} ${y} A${r} ${r} 0 0 1 ${x - r} ${y} C${x - r} ${y - 0.7 * r} ${x - 0.35 * r} ${y - 1.35 * r} ${x} ${y - 2.05 * r}Z`;
  return (
    <g opacity={op}>
      <path d={d} fill={fill} stroke={stroke} strokeWidth={stroke ? sw : 0} />
      <ellipse cx={x - r * 0.38} cy={y - r * 0.25} rx={r * 0.16} ry={r * 0.3} fill="#fff" opacity={0.55} />
      {children}
    </g>
  );
}

/** the Sui droplet mark, filled, centred on (x, y) with height h */
function BigMark({ x, y, h = 160, fill = SEA }: { x: number; y: number; h?: number; fill?: string }) {
  const s = h / 130;
  return (
    <g transform={`translate(${x - 50 * s} ${y - 65 * s}) scale(${s})`}>
      <path d={DROP_OUTLINE} fill={fill} />
      <g transform="translate(13 16) scale(0.74)">
        <path d={DROP_OUTLINE} fill="none" stroke="#fff" strokeWidth={7} />
        <path d={DROP_WAVE} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
      </g>
    </g>
  );
}

/** wavy water surface from y down to the bottom */
function Water({ y, t = 0, fill = PALE, amp = 6, op = 1, x0 = 0, x1 = W, bottom = H }: { y: number; t?: number; fill?: string; amp?: number; op?: number; x0?: number; x1?: number; bottom?: number }) {
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += 20) pts.push(`${x} ${(y + Math.sin(x / 38 + t * 2.2) * amp).toFixed(1)}`);
  return <path d={`M${pts.join(" L")} L${x1} ${bottom} L${x0} ${bottom}Z`} fill={fill} opacity={op} />;
}

function Ice({ x, y, w, h, op = 1 }: { x: number; y: number; w: number; h: number; op?: number }) {
  return (
    <g opacity={op}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={ICE} fillOpacity={0.85} stroke={ICE_D} strokeWidth={3} />
      <path d={`M${x + w * 0.2} ${y + h * 0.2} l${w * 0.18} ${h * 0.18} M${x + w * 0.62} ${y + h * 0.6} l${w * 0.16} ${h * 0.16}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

/** a simple person: head + shoulders, feet at y */
function Person({ x, y, c = INK, s = 1 }: { x: number; y: number; c?: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={-62} r={20} fill={c} />
      <path d="M-34 0 C-34 -30 -20 -38 0 -38 C20 -38 34 -30 34 0Z" fill={c} />
    </g>
  );
}

function Check({ x, y, r = 22, c = SAFE }: { x: number; y: number; r?: number; c?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c} />
      <path d={`M${x - r * 0.45} ${y} l${r * 0.32} ${r * 0.34} l${r * 0.6} ${-r * 0.66}`} fill="none" stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Cross({ x, y, r = 22, c = RISK }: { x: number; y: number; r?: number; c?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c} />
      <path d={`M${x - r * 0.38} ${y - r * 0.38} l${r * 0.76} ${r * 0.76} M${x + r * 0.38} ${y - r * 0.38} l${-r * 0.76} ${r * 0.76}`} stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" />
    </g>
  );
}

const NAMES = ["Vy", "Phong", "Lan", "An", "Huy", "Mai"];

/* ---------------- chapter 1 ---------------- */

function NameScene({ e, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const fall = smooth(seg(e, 0, 0.6));
  const land = seg(e, 0.55, 1);
  return (
    <g>
      <Water y={300} t={t} fill={PALE} />
      <Water y={318} t={t + 1} fill={PALE2} op={0.6} />
      {[0, 1, 2].map((i) => {
        const k = reduced ? 0.5 : ((t * 0.45 + i / 3) % 1) * land;
        return <ellipse key={i} cx={420} cy={304} rx={30 + k * 150} ry={6 + k * 22} fill="none" stroke={SEA} strokeWidth={3} opacity={land * (1 - k) * 0.9} />;
      })}
      <BigMark x={420} y={lerp(40, 205, fall)} h={170} fill={SEA} />
      <T x={70} y={175} s={120} w={800}>水</T>
      <T x={72} y={230} s={34} w={700} fill={DEEP}>sui = {L(lang, "nước", "water")}</T>
      <Pill x={420} y={385} text={L(lang, "Đồng SUI", "SUI coin")} bg={DEEP} />
    </g>
  );
}

function OriginScene({ p, e, lang }: P) {
  const flow = smooth(seg(p, 0.05, 0.85));
  return (
    <g>
      <rect x={30} y={70} width={200} height={170} rx={22} fill="#eef2f6" stroke={GREY} strokeWidth={3} strokeDasharray="8 7" />
      <T x={130} y={140} a="middle" s={30} w={800} fill="#5c6b7a">Libra</T>
      <T x={130} y={178} a="middle" s={26} w={600} fill="#5c6b7a">→ Diem</T>
      <T x={130} y={214} a="middle" s={26} w={600} fill="#5c6b7a">2019–2022</T>
      <g transform="translate(130 262) rotate(-6)" opacity={seg(e, 0.3, 0.7)}>
        <rect x={-92} y={-24} width={184} height={40} rx={8} fill="none" stroke={RISK_D} strokeWidth={4} />
        <T x={0} y={6} a="middle" s={26} w={800} fill={RISK_D}>{L(lang, "ĐÃ DỪNG", "SHUT DOWN")}</T>
      </g>
      {/* pipe out of the old project */}
      <path d="M230 160 C300 160 300 230 370 230" fill="none" stroke={PALE2} strokeWidth={26} strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => {
        const k = clamp(flow * 1.6 - i * 0.15);
        const x = lerp(240, 470, k);
        const y = lerp(160, 235, smooth(seg(k, 0.15, 0.7)));
        return (
          <Drop key={i} x={x} y={y + 8} r={15} fill={SEA2} op={k > 0 && k < 1 ? 1 : 0} />
        );
      })}
      <BigMark x={490} y={210} h={lerp(70, 170, flow)} fill={SEA} />
      <T x={490} y={345} a="middle" s={32} w={800} fill={DEEP} op={seg(flow, 0.5, 1)}>Sui · 2023</T>
      <T x={300} y={395} a="middle" s={26} w={700} fill={INK}>{L(lang, "5 người sáng lập · Mysten Labs", "5 founders · Mysten Labs")}</T>
    </g>
  );
}

function UsesScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const k = smooth(seg(p, 0, 0.6));
  const xs = [110, 300, 490];
  const labels = [L(lang, "Đô la số", "Digital $"), L(lang, "Đổi coin", "Swap"), "Game"];
  return (
    <g>
      <BigMark x={300} y={78} h={100} fill={SEA} />
      {xs.map((x, i) => {
        const d = `M300 128 C300 190 ${x} 170 ${x} 235`;
        const m = reduced ? 0.5 : (t * 0.6 + i * 0.33) % 1;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={PALE2} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
            <circle cx={lerp(300, x, m)} cy={lerp(130, 232, m)} r={7} fill={SEA2} opacity={k} />
            <circle cx={x} cy={282} r={50} fill={i === 0 ? SEA2 : PALE} stroke={DEEP} strokeWidth={3} opacity={seg(k, 0.4, 1)} />
          </g>
        );
      })}
      <g opacity={seg(k, 0.4, 1)}>
        <T x={110} y={298} a="middle" s={46} w={800} fill="#fff">$</T>
        <path d="M272 270 h48 l-12 -12 M328 294 h-48 l12 12" fill="none" stroke={DEEP} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <rect x={452} y={262} width={76} height={42} rx={21} fill={DEEP} />
        <circle cx={474} cy={283} r={6} fill="#fff" />
        <circle cx={506} cy={276} r={5} fill="#fff" />
        <circle cx={515} cy={290} r={5} fill="#fff" />
        {labels.map((l, i) => (
          <T key={i} x={xs[i]} y={366} a="middle" s={26} w={700}>{l}</T>
        ))}
      </g>
      <Pill x={300} y={410} s={22} text={L(lang, "1/2026: hơn $111 tỷ", "Jan 2026: $111B+")} bg={DEEP} op={seg(p, 0.5, 0.8)} />
    </g>
  );
}

/* ---------------- chapter 2 ---------------- */

function PipeScene({ lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const per = 1.3;
  const f = reduced ? 0.3 : (t % per) / per;
  const n = reduced ? 0 : Math.floor(t / per);
  const gate = 400;
  const step = 58;
  const g = smooth(seg(f, 0.15, 0.85));
  return (
    <g>
      <T x={30} y={70} s={30} w={800}>{L(lang, "Một ống chung", "One shared pipe")}</T>
      <rect x={20} y={150} width={560} height={84} rx={42} fill={PALE} stroke={GREY} strokeWidth={3} />
      <line x1={gate + 30} y1={140} x2={gate + 30} y2={244} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: 7 }, (_, j) => {
        const name = NAMES[(n + j) % NAMES.length];
        if (j === 0) {
          const x = lerp(gate, 540, g);
          return <Drop key={j} x={x} y={205} r={19} fill={SEA2} op={1 - seg(f, 0.7, 1)} />;
        }
        const x = gate - (j - g) * step;
        return (
          <g key={j}>
            <Drop x={x} y={205} r={19} fill={j === 1 ? SEA2 : "#9cc6f3"} />
            {j === 1 && <Pill x={x} y={118} s={24} text={name} bg={INK} />}
          </g>
        );
      })}
      <g transform="translate(70 330)">
        <circle r={30} fill="none" stroke={AMBER} strokeWidth={6} />
        <path d={`M0 0 L0 -18 M0 0 L${Math.sin(t * 2) * 14} ${-Math.cos(t * 2) * 14}`} stroke={AMBER} strokeWidth={5} strokeLinecap="round" />
      </g>
      <T x={120} y={322} s={28} w={800}>{L(lang, "Ai cũng phải chờ tới lượt", "Everyone waits their turn")}</T>
      <T x={120} y={360} s={26} w={600} fill="#5c6b7a">{L(lang, "kể cả việc chẳng liên quan", "even unrelated ones")}</T>
    </g>
  );
}

function StreamsScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const k = smooth(seg(p, 0, 0.35));
  const rows = 6;
  return (
    <g>
      {Array.from({ length: rows }, (_, i) => {
        const y = 52 + i * 58;
        const sp = 0.55 + ((i * 37) % 10) / 22;
        const m = reduced ? 0.8 : ((t * sp + i * 0.17) % 1.15) / 1.15;
        const x = lerp(150, 520, m);
        return (
          <g key={i}>
            <T x={18} y={y + 9} s={26} w={700}>{NAMES[i]}</T>
            <rect x={118} y={y - 13} width={440} height={26} rx={13} fill={PALE} />
            <rect x={118} y={y - 13} width={440 * k} height={26} rx={13} fill={PALE2} />
            <Drop x={x} y={y + 6} r={12} fill={SEA2} op={k} />
            {m > 0.92 && <Check x={566} y={y} r={13} />}
          </g>
        );
      })}
      <Pill x={330} y={410} s={24} text={L(lang, "Cùng lúc · ~0,4 giây", "All at once · ~0.4 s")} bg={DEEP} op={seg(p, 0.2, 0.5)} />
    </g>
  );
}

function PoolScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const k = smooth(seg(p, 0, 0.4));
  const free = (y: number, ph: number) => {
    const m = reduced ? 0.5 : (t * 0.9 + ph) % 1;
    return (
      <g>
        <rect x={20} y={y - 12} width={560} height={24} rx={12} fill={PALE} />
        <Drop x={lerp(40, 560, m)} y={y + 6} r={11} fill={SEA2} />
        <Drop x={lerp(40, 560, (m + 0.5) % 1)} y={y + 6} r={11} fill={SEA2} />
      </g>
    );
  };
  const q = reduced ? 0 : (t * 0.5) % 1;
  return (
    <g>
      {free(50, 0)}
      <T x={20} y={100} s={26} w={700} fill={DEEP}>{L(lang, "Đồ riêng: chảy song song", "Own items: flow in parallel")}</T>
      {free(390, 0.3)}
      <ellipse cx={330} cy={232} rx={150} ry={74} fill={PALE2} stroke={DEEP} strokeWidth={3} opacity={k} />
      <T x={330} y={226} a="middle" s={28} w={800} op={k}>{L(lang, "Hồ chung", "Shared pool")}</T>
      <T x={330} y={260} a="middle" s={24} w={600} fill={DEEP} op={k}>{L(lang, "quầy đổi coin", "swap counter")}</T>
      {[0, 1, 2, 3].map((j) => (
        <Drop key={j} x={160 - (j - q) * 34} y={240} r={13} fill={j === 0 ? SEA2 : "#9cc6f3"} op={k * (j === 0 ? 1 - q : 1)} />
      ))}
      <Pill x={95} y={326} s={22} text={L(lang, "xếp hàng", "queue")} bg={AMBER} fg={INK} op={k} />
    </g>
  );
}

/* ---------------- chapter 3 ---------------- */

function WithdrawScene({ p, lang }: P) {
  const k = smooth(seg(p, 0.35, 0.9));
  return (
    <g>
      <rect x={20} y={22} width={330} height={376} rx={24} fill="#fff" stroke={INK} strokeWidth={3} />
      <T x={44} y={70} s={28} w={800}>{L(lang, "Rút SUI", "Withdraw SUI")}</T>
      <T x={44} y={112} s={24} w={600} fill="#5c6b7a">{L(lang, "Mạng", "Network")}</T>
      <rect x={40} y={124} width={290} height={50} rx={14} fill={SEA2} />
      <T x={60} y={158} s={28} w={800} fill="#fff">Sui</T>
      <Check x={300} y={149} r={15} c="#fff" />
      <path d={`M${300 - 15 * 0.45} 149 l${15 * 0.32} ${15 * 0.34} l${15 * 0.6} ${-15 * 0.66}`} fill="none" stroke={SEA2} strokeWidth={3.3} strokeLinecap="round" />
      <rect x={40} y={184} width={290} height={50} rx={14} fill="#eef2f6" />
      <T x={60} y={218} s={26} w={600} fill={GREY}>{L(lang, "Mạng khác", "Other network")}</T>
      <T x={44} y={276} s={24} w={600} fill="#5c6b7a">{L(lang, "Địa chỉ", "Address")}</T>
      <rect x={40} y={288} width={290} height={56} rx={14} fill="#fff" stroke={GREY} strokeWidth={2} />
      <text x={56} y={325} fontSize={27} fontWeight={700} fontFamily="ui-monospace, monospace">
        <tspan fill={DEEP}>0x7a3f</tspan>
        <tspan fill={GREY}>…</tspan>
        <tspan fill={DEEP}>c91e</tspan>
      </text>
      <path d="M56 334 h72 M186 334 h60" stroke={AMBER} strokeWidth={5} strokeLinecap="round" />
      <T x={185} y={384} a="middle" s={24} w={700} fill={INK}>{L(lang, "Dò 4 ký tự đầu, 4 cuối", "Check first 4, last 4")}</T>
      {/* wallet */}
      <path d="M350 190 C420 150 470 160 500 220" fill="none" stroke={PALE2} strokeWidth={10} strokeLinecap="round" strokeDasharray="2 16" />
      <Drop x={lerp(360, 500, k)} y={lerp(200, 250, k) - Math.sin(k * Math.PI) * 60} r={18} fill={SEA2} op={k > 0.02 && k < 0.98 ? 1 : 0} />
      <rect x={420} y={240} width={160} height={110} rx={20} fill={DEEP} />
      <rect x={530} y={276} width={50} height={38} rx={10} fill={SEA} />
      <circle cx={548} cy={295} r={6} fill="#fff" />
      <T x={500} y={384} a="middle" s={26} w={700}>{L(lang, "Ví của Vy", "Vy's wallet")}</T>
      {k >= 0.98 && <Check x={440} y={240} r={20} />}
    </g>
  );
}

function LoginScene({ p, lang }: P) {
  const k = seg(p, 0.2, 0.75);
  const addr = "0x9c4e…b27d";
  const shown = addr.slice(0, Math.round(seg(p, 0.35, 0.8) * addr.length));
  return (
    <g>
      <rect x={160} y={14} width={280} height={396} rx={40} fill={INK} />
      <rect x={174} y={30} width={252} height={364} rx={30} fill="#fff" />
      <rect x={265} y={38} width={70} height={10} rx={5} fill={INK} />
      <BigMark x={300} y={112} h={80} fill={SEA} />
      <g opacity={1 - seg(k, 0.1, 0.35)}>
        <rect x={192} y={186} width={216} height={86} rx={22} fill={SEA2} />
        <T x={300} y={222} a="middle" s={26} w={800} fill="#fff">{L(lang, "Đăng nhập", "Sign in")}</T>
        <T x={300} y={256} a="middle" s={26} w={600} fill="#fff">{L(lang, "bằng email", "with email")}</T>
      </g>
      <g opacity={seg(k, 0.3, 0.5)}>
        <T x={300} y={208} a="middle" s={26} w={700} fill={DEEP}>{L(lang, "Ví đã tạo", "Wallet ready")}</T>
        <text x={300} y={250} fontSize={27} fontWeight={700} fill={INK} textAnchor="middle" fontFamily="ui-monospace, monospace">
          {shown}
        </text>
      </g>
      <g opacity={seg(p, 0.75, 0.95)}>
        <rect x={192} y={300} width={216} height={64} rx={18} fill="#e9f7f0" />
        <circle cx={212} cy={328} r={10} fill="none" stroke={SAFE} strokeWidth={5} />
        <path d="M220 332 h22 m-8 0 v8 m-8 -8 v6" stroke={SAFE} strokeWidth={4.5} strokeLinecap="round" />
        <T x={252} y={341} s={24} w={800} fill={SAFE}>{L(lang, "Bạn giữ", "You hold it")}</T>
      </g>
      <T x={80} y={120} a="middle" s={26} w={700} fill={GREY}>Google</T>
      <T x={80} y={170} a="middle" s={26} w={700} fill={GREY}>Apple</T>
      <T x={80} y={220} a="middle" s={26} w={700} fill={GREY}>Twitch</T>
      <T x={520} y={160} a="middle" s={26} w={700} fill={DEEP}>zkLogin</T>
    </g>
  );
}

function ArriveScene({ p, lang }: P) {
  const k = smooth(seg(p, 0.05, 0.6));
  const x = lerp(130, 470, k);
  const y = 170 - Math.sin(k * Math.PI) * 90;
  return (
    <g>
      <Water y={330} fill={PALE} amp={3} />
      <path d="M130 170 Q300 -10 470 170" fill="none" stroke={PALE2} strokeWidth={14} strokeLinecap="round" />
      <Person x={110} y={300} c={DEEP} />
      <Person x={490} y={300} c={INK} />
      <T x={110} y={355} a="middle" s={28} w={800}>Vy</T>
      <T x={490} y={355} a="middle" s={28} w={800}>Phong</T>
      <Drop x={x} y={y} r={20} fill={SEA2} op={k < 0.99 ? 1 : 0} />
      <g opacity={seg(p, 0.6, 0.75)}>
        <Check x={490} y={160} r={26} />
        <Pill x={300} y={232} s={26} text={L(lang, "Đã chốt · ~0,4 giây", "Final · ~0.4 s")} bg={SAFE} />
      </g>
      <g opacity={seg(p, 0.75, 0.9)}>
        <rect x={270} y={316} width={60} height={44} rx={9} fill={INK} />
        <path d="M282 316 v-10 a18 18 0 0 1 36 0 v10" fill="none" stroke={INK} strokeWidth={7} />
        <T x={300} y={400} a="middle" s={26} w={700} fill={INK}>{L(lang, "Không đảo ngược được", "Can't be reversed")}</T>
      </g>
    </g>
  );
}

/* ---------------- chapter 4 ---------------- */

function FeeScene({ p, lang }: P) {
  const k = smooth(seg(p, 0.3, 0.85));
  return (
    <g>
      <circle cx={140} cy={130} r={86} fill="#d9925b" stroke="#a8643a" strokeWidth={6} />
      <T x={140} y={152} a="middle" s={64} w={800} fill="#fff">1¢</T>
      <T x={140} y={250} a="middle" s={26} w={700}>{L(lang, "1 xu Mỹ", "1 US cent")}</T>
      <Drop x={420} y={150} r={20} fill={SEA2} />
      <T x={420} y={210} a="middle" s={26} w={700} fill={DEEP}>{L(lang, "phí 1 lần gửi", "fee per transfer")}</T>
      <T x={30} y={310} s={24} w={700} fill="#5c6b7a">{L(lang, "Mức phí cơ bản", "Base fee level")}</T>
      <rect x={30} y={322} width={540} height={30} rx={15} fill={PALE} />
      <rect x={30} y={322} width={lerp(540, 108, k)} height={30} rx={15} fill={SEA2} />
      <T x={30} y={395} s={26} w={700}>{L(lang, "Trước 4/2026", "Before Apr 2026")}</T>
      <T x={570} y={395} a="end" s={26} w={800} fill={DEEP} op={seg(k, 0.6, 1)}>{L(lang, "Sau: ÷5", "After: ÷5")}</T>
    </g>
  );
}

function SponsorScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const k = seg(p, 0, 0.4);
  return (
    <g>
      {/* the app's tap */}
      <rect x={40} y={40} width={150} height={60} rx={14} fill={DEEP} />
      <T x={115} y={80} a="middle" s={28} w={800} fill="#fff">App</T>
      <path d="M190 70 h40 v40" fill="none" stroke={DEEP} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2].map((i) => {
        const m = reduced ? 0.5 : (t * 0.9 + i / 3) % 1;
        return <Drop key={i} x={230} y={lerp(140, 250, m)} r={9} fill={SEA2} op={k * (1 - m * 0.3)} />;
      })}
      <path d="M170 250 h120 l-12 100 h-96z" fill={PALE} stroke={DEEP} strokeWidth={3} />
      <rect x={186} y={lerp(340, 280, k)} width={88} height={lerp(0, 60, k)} fill={SEA} opacity={0.7} />
      <T x={230} y={395} a="middle" s={26} w={700}>{L(lang, "Phí", "Fee")}</T>
      <Person x={430} y={250} c={INK} />
      <Pill x={430} y={300} s={26} text={L(lang, "Vy trả: 0đ", "Vy pays: $0")} bg={SAFE} op={seg(p, 0.3, 0.5)} />
      <g opacity={seg(p, 0.55, 0.8)}>
        <rect x={330} y={332} width={250} height={74} rx={18} fill="#fff" stroke={SEA2} strokeWidth={3} />
        <T x={455} y={364} a="middle" s={24} w={800} fill={DEEP}>{L(lang, "Gửi đô la số", "Digital-dollar send")}</T>
        <T x={455} y={394} a="middle" s={24} w={700}>{L(lang, "miễn phí · 5/2026", "free · May 2026")}</T>
      </g>
    </g>
  );
}

function MistakesScene({ p, lang }: P) {
  const rows = [
    { y: 70, label: L(lang, "Chọn sai mạng", "Wrong network") },
    { y: 205, label: "Sui ≠ Aptos" },
    { y: 340, label: L(lang, "Ký trên trang lạ", "Signing a strange site") },
  ];
  return (
    <g>
      {rows.map((r, i) => {
        const o = seg(p, i * 0.22, i * 0.22 + 0.25);
        return (
          <g key={i} opacity={Math.max(0.25, o)}>
            <circle cx={44} cy={r.y} r={24} fill={RISK_D} />
            <T x={44} y={r.y + 9} a="middle" s={24} w={800} fill="#fff">{String(i + 1).padStart(2, "0")}</T>
            <T x={84} y={r.y + 10} s={28} w={800} fill="#3a0d04">{r.label}</T>
          </g>
        );
      })}
      {/* icon 1: fork in the stream */}
      <g opacity={Math.max(0.25, seg(p, 0, 0.25))}>
        <path d="M84 110 h260 M240 110 C290 110 300 150 350 150" fill="none" stroke={PALE2} strokeWidth={12} strokeLinecap="round" />
        <Check x={366} y={110} r={14} />
        <Cross x={366} y={152} r={14} />
      </g>
      {/* icon 2: two similar drops */}
      <g opacity={Math.max(0.25, seg(p, 0.22, 0.47))}>
        <Drop x={470} y={205} r={20} fill={SEA} />
        <Drop x={540} y={205} r={20} fill="#1d1d1d" />
      </g>
      {/* icon 3: a pen and a warning sign */}
      <g opacity={Math.max(0.25, seg(p, 0.44, 0.7))}>
        <path d="M84 400 h300" stroke="#3a0d04" strokeWidth={3} strokeDasharray="6 6" />
        <path d="M380 402 l40 -40 l12 12 l-40 40 l-16 4z" fill={AMBER} stroke="#3a0d04" strokeWidth={3} strokeLinejoin="round" />
        <path d="M500 300 l44 78 h-88z" fill={RISK} />
        <T x={500} y={368} a="middle" s={40} w={800} fill="#fff">!</T>
      </g>
    </g>
  );
}

/* ---------------- chapter 5 ---------------- */

function KeepersScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const n = 12;
  const k = smooth(seg(p, 0, 0.6));
  return (
    <g>
      <rect x={238} y={160} width={124} height={92} rx={12} fill="#fff" stroke={INK} strokeWidth={3} />
      <path d="M300 166 v80" stroke={INK} strokeWidth={2} />
      <path d="M250 186 h38 M250 206 h38 M250 226 h30 M312 186 h38 M312 206 h38 M312 226 h30" stroke={GREY} strokeWidth={4} strokeLinecap="round" />
      <T x={300} y={284} a="middle" s={26} w={800}>{L(lang, "Sổ chung", "Shared ledger")}</T>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        const x = 300 + Math.cos(a) * 225;
        const y = 206 + Math.sin(a) * 158;
        const big = 1 + ((i * 7) % 5) * 0.09 * k;
        const blink = reduced ? 1 : 0.5 + 0.5 * Math.sin(t * 3 + i);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${big})`}>
            <line x1={0} y1={0} x2={(300 - x) * 0.45} y2={(206 - y) * 0.45} stroke={PALE2} strokeWidth={3} transform={`scale(${1 / big})`} />
            <rect x={-26} y={-20} width={52} height={40} rx={8} fill={DEEP} />
            <circle cx={-12} cy={0} r={4.5} fill={i % 3 === 0 ? AMBER : "#7ff0c0"} opacity={blink} />
            <rect x={-2} y={-3} width={20} height={6} rx={3} fill="#fff" opacity={0.6} />
          </g>
        );
      })}
      {[0, 1, 2].map((i) => {
        const m = reduced ? 0.5 : (t * 0.5 + i / 3) % 1;
        return <Drop key={i} x={lerp(80, 150, m)} y={lerp(400, 330, m)} r={10} fill={SEA2} op={k * (1 - m)} />;
      })}
      <Pill x={300} y={406} s={22} text={L(lang, "khoá SUI · thưởng ~1,4%/năm", "lock SUI · ~1.4%/year")} bg={DEEP} op={seg(p, 0.4, 0.7)} />
    </g>
  );
}

function ReservoirScene({ p, lang }: P) {
  const k = smooth(seg(p, 0, 0.7));
  const parts = [
    { v: 50, c: DEEP, l: L(lang, "Quỹ cộng đồng", "Community reserve") },
    { v: 20, c: SEA2, l: L(lang, "Đóng góp sớm", "Early contributors") },
    { v: 14, c: SEA, l: L(lang, "Nhà đầu tư", "Investors") },
    { v: 10, c: "#87bff7", l: "Mysten Labs" },
    { v: 6, c: PALE2, l: L(lang, "Bán cộng đồng", "Community sale") },
  ];
  const top = 30;
  const bot = 400;
  const hTot = bot - top;
  let acc = 0;
  const labelY = [370, 270, 200, 135, 70];
  return (
    <g>
      <rect x={30} y={top} width={220} height={hTot} rx={18} fill="#fff" stroke={INK} strokeWidth={3} />
      {parts.map((pt, i) => {
        const h = (pt.v / 100) * hTot * k;
        const y = bot - acc - h;
        acc += h;
        const mid = y + h / 2;
        return (
          <g key={i}>
            <rect x={33} y={y} width={214} height={h} fill={pt.c} rx={i === 0 ? 15 : 0} />
            <path d={`M250 ${mid} C275 ${mid} 270 ${labelY[i] - 9} 292 ${labelY[i] - 9}`} fill="none" stroke={INK} strokeWidth={2} opacity={k} />
            <T x={300} y={labelY[i]} s={26} w={800} op={k}>{pt.v}%</T>
            <T x={370} y={labelY[i]} s={24} w={600} op={k}>{pt.l}</T>
          </g>
        );
      })}
    </g>
  );
}

function FreezeScene({ p, lang }: P) {
  const k = seg(p, 0.1, 0.75);
  const esc = smooth(seg(p, 0.05, 0.55));
  const drops = [
    { x: 90, y: 270 },
    { x: 160, y: 320 },
    { x: 230, y: 260 },
    { x: 300, y: 320 },
  ];
  return (
    <g>
      <rect x={30} y={170} width={360} height={210} rx={24} fill={PALE} stroke={ICE_D} strokeWidth={3} />
      <rect x={30} y={170} width={360} height={210} rx={24} fill={ICE} opacity={k * 0.7} />
      {drops.map((d, i) => {
        const f = seg(k, i * 0.15, i * 0.15 + 0.4);
        return (
          <g key={i}>
            <Drop x={d.x} y={d.y} r={22} fill="#fff" stroke={RISK} sw={4} />
            <Ice x={d.x - 38} y={d.y - 62} w={76} h={90} op={f} />
          </g>
        );
      })}
      {/* the part that escaped to another network */}
      <path d="M390 250 C450 250 470 200 530 200" fill="none" stroke={RISK} strokeWidth={5} strokeDasharray="10 8" />
      <Drop x={lerp(400, 540, esc)} y={lerp(250, 200, esc) + 6} r={16} fill="#fff" stroke={RISK} sw={4} />
      <T x={530} y={290} a="middle" s={26} w={700} fill={RISK_D}>~$61M</T>
      <T x={530} y={322} a="middle" s={24} w={600} fill={RISK_D}>{L(lang, "đã thoát", "got away")}</T>
      <T x={30} y={70} s={44} w={800} fill={ICE_D} op={seg(p, 0.5, 0.8)}>$162M</T>
      <T x={30} y={112} s={28} w={700} fill={INK} op={seg(p, 0.5, 0.8)}>{L(lang, "bị đóng băng · 5/2025", "frozen · May 2025")}</T>
      <Pill x={530} y={100} s={24} text="Cetus" bg={INK} />
    </g>
  );
}

/* ---------------- chapter 6 ---------------- */

function SpringScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const k = smooth(seg(p, 0, 0.85));
  const river = `M70 260 C150 250 190 270 250 262 L300 262 M330 262 C400 270 460 245 560 255`;
  return (
    <g>
      <Water y={330} t={t} fill={PALE} amp={3} />
      <path d={river} fill="none" stroke={PALE2} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
      {/* 2019 spring */}
      <circle cx={70} cy={260} r={26} fill={GREY} />
      <T x={70} y={170} a="middle" s={30} w={800}>2019</T>
      <T x={70} y={208} a="middle" s={26} w={600} fill="#5c6b7a">Libra</T>
      {/* 2022 dam */}
      <g opacity={seg(k, 0.35, 0.5)}>
        <rect x={296} y={215} width={30} height={92} rx={6} fill={INK} />
        <Cross x={311} y={190} r={18} />
        <T x={311} y={140} a="middle" s={30} w={800}>2022</T>
        <T x={311} y={364} a="middle" s={26} w={600} fill="#5c6b7a">{L(lang, "Diem dừng", "Diem ends")}</T>
      </g>
      {/* 2023 Sui */}
      <g opacity={seg(k, 0.7, 0.95)}>
        <BigMark x={520} y={180} h={110} fill={SEA} />
        <T x={520} y={90} a="middle" s={30} w={800} fill={DEEP}>2023</T>
        <T x={520} y={316} a="middle" s={26} w={700} fill={DEEP}>Sui</T>
      </g>
    </g>
  );
}

/** price points with a source (month index from May 2023, USD) */
const PRICE: [number, number, string][] = [
  [5, 0.36, "10/2023"],
  [20, 5.35, "1/2025"],
  [32, 1.79, "1/2026"],
  [38, 0.72, "7/2026"],
  [43, 0.66, "12/2026"],
];
const px = (m: number) => 50 + (m / 43) * 510;
const py = (v: number) => 360 - (v / 6) * 300;

function PriceChart({ upto, lang, label }: { upto: number; lang: Lang; label: "peak" | "now" }) {
  const pts = PRICE.filter((_, i) => i <= upto);
  const line = pts.map(([m, v], i) => `${i ? "L" : "M"}${px(m)} ${py(v)}`).join(" ");
  const area = `${line} L${px(pts[pts.length - 1][0])} 360 L${px(pts[0][0])} 360Z`;
  return (
    <g>
      {[0, 2, 4, 6].map((v) => (
        <g key={v}>
          <line x1={50} y1={py(v)} x2={560} y2={py(v)} stroke={INK} strokeOpacity={0.1} strokeWidth={2} />
          <T x={40} y={py(v) + 9} a="end" s={26} w={600} fill={GREY}>${v}</T>
        </g>
      ))}
      <path d={area} fill={SEA} opacity={0.25} />
      <path d={line} fill="none" stroke={DEEP} strokeWidth={5} strokeLinejoin="round" />
      {pts.map(([m, v], i) => (
        <circle key={i} cx={px(m)} cy={py(v)} r={8} fill="#fff" stroke={DEEP} strokeWidth={4} />
      ))}
      <T x={50} y={405} s={26} w={600} fill={GREY}>2023</T>
      <T x={560} y={405} a="end" s={26} w={600} fill={GREY}>2026</T>
      {label === "peak" && <Pill x={px(20)} y={py(5.35) - 22} s={26} text={`$5${lang === "vi" ? "," : "."}35 · ${lang === "vi" ? "1/2025" : "Jan 2025"}`} bg={DEEP} />}
    </g>
  );
}

function PeakScene({ p, lang }: P) {
  const upto = p < 0.35 ? 0 : 1;
  return <PriceChart upto={upto} lang={lang} label={upto ? "peak" : "now"} />;
}

function DollarScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const k = seg(p, 0, 0.5);
  const tick = ["SUIS", "GSUI", "TSUI"];
  return (
    <g>
      <Water y={300} t={t} fill={PALE} />
      <Drop x={160} y={170} r={74} fill={SEA2}>
        <text x={160} y={196} fontSize={78} fontWeight={800} fill="#fff" textAnchor="middle">$</text>
      </Drop>
      <Pill x={160} y={286} s={26} text="USDsui · 3/2026" bg={INK} />
      <path d="M260 140 h150" stroke={SEA2} strokeWidth={6} strokeLinecap="round" />
      <path d="M396 126 l16 14 l-16 14" fill="none" stroke={SEA2} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <Pill x={335} y={108} s={26} text={L(lang, "phí 0đ", "fee $0")} bg={SAFE} op={seg(p, 0.5, 0.8)} />
      <Drop x={480} y={150} r={30} fill={SEA} />
      {tick.map((tk, i) => {
        const x = 330 + i * 100;
        const bob = reduced ? 0 : Math.sin(t * 2 + i) * 4;
        return (
          <g key={i} opacity={seg(k, i * 0.2, i * 0.2 + 0.4)} transform={`translate(0 ${bob})`}>
            <circle cx={x} cy={330} r={42} fill="#fff" stroke={DEEP} strokeWidth={4} />
            <T x={x} y={339} a="middle" s={24} w={800} fill={DEEP}>{tk}</T>
          </g>
        );
      })}
      <T x={430} y={405} a="middle" s={26} w={700}>{L(lang, "Quỹ ETF Mỹ · 2/2026", "US ETFs · Feb 2026")}</T>
    </g>
  );
}

/* ---------------- chapter 7 ---------------- */

function StallScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const stop = seg(p, 0.15, 0.4);
  const rows = [110, 190];
  return (
    <g>
      {rows.map((y, i) => (
        <g key={i}>
          <rect x={30} y={y - 16} width={540} height={32} rx={16} fill={lerpColor(PALE2, ICE, stop)} stroke={stop > 0.5 ? ICE_D : "none"} strokeWidth={3} />
          {[0, 1, 2, 3].map((j) => {
            const m = ((reduced ? 0.4 : t * 0.5 * (1 - stop)) + j / 4 + i * 0.1) % 1;
            const frozen = stop > 0.5;
            return <Drop key={j} x={lerp(50, 550, frozen ? (j / 4 + 0.1 + i * 0.05) % 1 : m)} y={y + 7} r={12} fill={frozen ? "#9fd6ea" : SEA2} />;
          })}
        </g>
      ))}
      <g opacity={seg(p, 0.35, 0.6)}>
        <Clock x={100} y={300} />
        <T x={150} y={296} s={30} w={800} fill={ICE_D}>{L(lang, "~2 giờ", "~2 hours")}</T>
        <T x={150} y={330} s={24} w={600}>11/2024</T>
      </g>
      <g opacity={seg(p, 0.5, 0.75)}>
        <Clock x={360} y={300} />
        <T x={410} y={296} s={30} w={800} fill={ICE_D}>{L(lang, "~6 giờ", "~6 hours")}</T>
        <T x={410} y={330} s={24} w={600}>1/2026</T>
      </g>
      <Pill x={300} y={398} s={24} text={L(lang, "Tiền không mất, nhưng không gửi được", "No money lost, but nothing moves")} bg={INK} op={seg(p, 0.7, 0.9)} />
    </g>
  );
}

function Clock({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={30} fill="#fff" stroke={ICE_D} strokeWidth={5} />
      <path d="M0 0 V-18 M0 0 L14 8" stroke={ICE_D} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
}

function lerpColor(a: string, b: string, k: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(lerp(v, pb[i], clamp(k)))).join(",")})`;
}

function LevelScene({ p, lang }: P) {
  const upto = p < 0.2 ? 1 : p < 0.4 ? 2 : p < 0.6 ? 3 : 4;
  return (
    <g>
      <PriceChart upto={upto} lang={lang} label="now" />
      <g opacity={seg(p, 0.6, 0.8)}>
        <Pill x={px(43) - 10} y={py(0.66) - 40} s={26} a="end" text={`$0${lang === "vi" ? "," : "."}66 · ${lang === "vi" ? "12/2026" : "Dec 2026"}`} bg={RISK_D} />
        <T x={330} y={110} s={56} w={800} fill={RISK_D}>−87%</T>
      </g>
    </g>
  );
}

function DamScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const k = smooth(seg(p, 0, 0.5));
  const gate = reduced ? 0.5 : (t * 0.4) % 1;
  return (
    <g>
      {/* behind the dam */}
      <rect x={30} y={60} width={270} height={330} rx={18} fill="#fff" stroke={INK} strokeWidth={3} />
      <Water y={lerp(390, 60 + 330 * 0.41, k)} t={t} fill={SEA2} x0={33} x1={297} bottom={387} amp={4} />
      <T x={165} y={290} a="middle" s={46} w={800} fill="#fff" op={k}>~59%</T>
      <T x={165} y={330} a="middle" s={24} w={700} fill="#fff" op={k}>{L(lang, "chờ mở khoá", "still locked")}</T>
      {/* the dam wall */}
      <rect x={300} y={40} width={40} height={360} rx={6} fill={INK} />
      <rect x={300} y={330} width={40} height={lerp(50, 20, gate < 0.3 ? smooth(gate / 0.3) : 1 - smooth(seg(gate, 0.3, 0.6)))} fill={AMBER} />
      {/* in front of the dam */}
      <Water y={310} t={t} fill={PALE2} x0={340} x1={580} amp={4} />
      {[0, 1, 2].map((i) => {
        const m = (gate + i / 3) % 1;
        return <Drop key={i} x={lerp(350, 570, m)} y={355} r={11} fill={SEA2} op={k} />;
      })}
      <T x={460} y={210} a="middle" s={46} w={800} fill={DEEP} op={k}>~41%</T>
      <T x={460} y={250} a="middle" s={24} w={700} fill={DEEP} op={k}>{L(lang, "đang lưu hành", "circulating")}</T>
      <T x={460} y={290} a="middle" s={24} w={600} fill={GREY} op={k}>11/2026</T>
    </g>
  );
}

/* ---------------- chapter 8 ---------------- */

function TankScene({ p, lang }: P) {
  const k = smooth(seg(p, 0.05, 0.85)) * 4.14;
  return (
    <g>
      {Array.from({ length: 10 }, (_, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const x = 40 + col * 108;
        const y = 50 + row * 160;
        const fill = clamp(k - i);
        return (
          <g key={i}>
            <rect x={x} y={y} width={88} height={120} rx={14} fill="#fff" stroke={INK} strokeWidth={3} />
            <rect x={x + 3} y={y + 117 - 114 * fill} width={82} height={114 * fill} rx={11} fill={SEA2} />
            <T x={x + 44} y={y + 72} a="middle" s={24} w={800} fill={fill > 0.55 ? "#fff" : GREY}>{L(lang, "1 tỷ", "1B")}</T>
          </g>
        );
      })}
      <T x={300} y={400} a="middle" s={30} w={800} fill={DEEP}>
        {(Math.round(k * 100) / 100).toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { minimumFractionDigits: 2 })} / 10 {L(lang, "tỷ đang lưu hành", "billion circulating")}
      </T>
    </g>
  );
}

function JobsScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const k = smooth(seg(p, 0, 0.6));
  const xs = [110, 300, 490];
  const labels = [L(lang, "Trả phí", "Pay fees"), L(lang, "Khoá giữ mạng", "Lock & secure"), L(lang, "Bỏ phiếu", "Vote")];
  return (
    <g>
      <Drop x={300} y={95} r={34} fill={SEA2}>
        <text x={300} y={104} fontSize={26} fontWeight={800} fill="#fff" textAnchor="middle">SUI</text>
      </Drop>
      {xs.map((x, i) => {
        const d = `M300 132 C300 190 ${x} 180 ${x} 240`;
        const m = reduced ? 0.5 : (t * 0.6 + i * 0.33) % 1;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={PALE2} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - k} />
            <circle cx={lerp(300, x, m)} cy={lerp(134, 236, m)} r={7} fill={SEA2} opacity={k} />
            <circle cx={x} cy={290} r={52} fill={PALE} stroke={DEEP} strokeWidth={3} opacity={seg(k, 0.4, 1)} />
          </g>
        );
      })}
      <g opacity={seg(k, 0.4, 1)}>
        {/* receipt */}
        <path d="M88 258 h44 v62 l-7 -6 l-8 6 l-7 -6 l-7 6 l-8 -6 l-7 6z" fill="#fff" stroke={DEEP} strokeWidth={3} />
        <path d="M96 276 h28 M96 292 h20" stroke={DEEP} strokeWidth={4} strokeLinecap="round" />
        {/* lock */}
        <rect x={278} y={284} width={44} height={34} rx={6} fill={DEEP} />
        <path d="M286 284 v-10 a14 14 0 0 1 28 0 v10" fill="none" stroke={DEEP} strokeWidth={6} />
        {/* ballot */}
        <rect x={466} y={286} width={48} height={34} rx={4} fill={DEEP} />
        <rect x={478} y={258} width={24} height={34} rx={3} fill="#fff" stroke={DEEP} strokeWidth={3} />
        <rect x={470} y={284} width={40} height={5} fill="#fff" />
        {labels.map((l, i) => (
          <T key={i} x={xs[i]} y={384} a="middle" s={26} w={700}>{l}</T>
        ))}
      </g>
    </g>
  );
}

function PriceScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const k = seg(p, 0, 0.4);
  return (
    <g>
      <rect x={30} y={30} width={300} height={170} rx={22} fill={INK} />
      <T x={56} y={78} s={26} w={700} fill="#9cc6f3">SUI / USD</T>
      <T x={56} y={160} s={78} w={800} fill="#fff">{lang === "vi" ? "$0,66" : "$0.66"}</T>
      <T x={56} y={190} s={22} w={600} fill="#9cc6f3">2/12/2026</T>
      {/* buyback loop: bought back, handed out again, not destroyed */}
      <g opacity={seg(p, 0.3, 0.6)} transform="translate(470 115)">
        <circle r={66} fill="none" stroke={SEA2} strokeWidth={8} strokeDasharray="300 115" transform={`rotate(${reduced ? 0 : t * 40})`} />
        <T x={0} y={-4} a="middle" s={28} w={800} fill={DEEP}>1,1M</T>
        <T x={0} y={26} a="middle" s={22} w={700} fill={DEEP}>{L(lang, "mua lại", "bought back")}</T>
      </g>
      <Water y={300} t={t} fill={PALE} />
      {["SUIS", "GSUI", "TSUI"].map((tk, i) => {
        const x = 130 + i * 170;
        const bob = reduced ? 0 : Math.sin(t * 2 + i) * 4;
        return (
          <g key={i} opacity={seg(k, i * 0.2, i * 0.2 + 0.4)} transform={`translate(0 ${bob})`}>
            <circle cx={x} cy={310} r={44} fill="#fff" stroke={DEEP} strokeWidth={4} />
            <T x={x} y={319} a="middle" s={24} w={800} fill={DEEP}>{tk}</T>
          </g>
        );
      })}
      <T x={300} y={400} a="middle" s={26} w={700}>{L(lang, "Quỹ ETF theo giá SUI", "ETFs tracking SUI")}</T>
    </g>
  );
}

/* ---------------- chapter 9 ---------------- */

function PlusScene({ p, lang }: P) {
  const items = [L(lang, "Nhanh", "Fast"), L(lang, "Rẻ", "Cheap"), L(lang, "Dễ dùng", "Easy")];
  return (
    <g>
      {items.map((it, i) => {
        const x = 110 + i * 190;
        const o = seg(p, i * 0.2, i * 0.2 + 0.3);
        return (
          <g key={i} opacity={Math.max(0.2, o)}>
            <Drop x={x} y={220} r={62} fill={SAFE} />
            <Check x={x} y={222} r={28} c="#fff" />
            <path d={`M${x - 28 * 0.45} 222 l${28 * 0.32} ${28 * 0.34} l${28 * 0.6} ${-28 * 0.66}`} fill="none" stroke={SAFE} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            <T x={x} y={340} a="middle" s={30} w={800} fill="#04291b">{it}</T>
          </g>
        );
      })}
    </g>
  );
}

function MinusScene({ p, lang }: P) {
  const items = [L(lang, "Từng ngừng", "Stopped"), L(lang, "Đóng băng", "Froze"), "−87%"];
  return (
    <g>
      {items.map((it, i) => {
        const x = 110 + i * 190;
        const o = seg(p, i * 0.2, i * 0.2 + 0.3);
        return (
          <g key={i} opacity={Math.max(0.2, o)}>
            <Drop x={x} y={i === 2 ? 220 + o * 30 : 220} r={62} fill={i === 1 ? "#9fd6ea" : "#f3a38f"} />
            {i === 0 && (
              <g>
                <rect x={x - 20} y={195} width={14} height={50} rx={4} fill={RISK_D} />
                <rect x={x + 6} y={195} width={14} height={50} rx={4} fill={RISK_D} />
              </g>
            )}
            {i === 1 && <Ice x={x - 50} y={150} w={100} h={130} />}
            {i === 2 && <path d={`M${x} 190 v60 m-20 -20 l20 22 l20 -22`} fill="none" stroke={RISK_D} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
            <T x={x} y={345} a="middle" s={30} w={800} fill="#3a0d04">{it}</T>
          </g>
        );
      })}
    </g>
  );
}

function SeaScene({ p, lang, active, reduced }: P) {
  const t = useClock(active, reduced);
  const buoys = [L(lang, "Là gì", "What"), L(lang, "Dùng đúng", "Use it"), L(lang, "Cẩn thận", "Watch")];
  return (
    <g>
      <BigMark x={300} y={lerp(140, 110, seg(p, 0, 0.6))} h={150} fill={SEA} />
      <Water y={250} t={t} fill={PALE} />
      <Water y={268} t={t + 1.3} fill={PALE2} op={0.55} />
      {buoys.map((b, i) => {
        const x = 110 + i * 190;
        const bob = reduced ? 0 : Math.sin(t * 1.6 + i * 1.2) * 5;
        return (
          <g key={i} opacity={seg(p, 0.15 + i * 0.15, 0.35 + i * 0.15)} transform={`translate(0 ${bob})`}>
            <circle cx={x} cy={318} r={30} fill={i === 2 ? RISK_D : DEEP} />
            <T x={x} y={327} a="middle" s={26} w={800} fill="#fff">{String(i + 1).padStart(2, "0")}</T>
            <T x={x} y={392} a="middle" s={28} w={800} fill={i === 2 ? RISK_D : INK}>{b}</T>
          </g>
        );
      })}
    </g>
  );
}

/* ---------------- registry ---------------- */

const MAP: Record<SceneKey, (p: P) => ReactNode> = {
  name: NameScene,
  origin: OriginScene,
  uses: UsesScene,
  pipe: PipeScene,
  streams: StreamsScene,
  pool: PoolScene,
  withdraw: WithdrawScene,
  login: LoginScene,
  arrive: ArriveScene,
  fee: FeeScene,
  sponsor: SponsorScene,
  mistakes: MistakesScene,
  keepers: KeepersScene,
  reservoir: ReservoirScene,
  freeze: FreezeScene,
  spring: SpringScene,
  peak: PeakScene,
  dollar: DollarScene,
  stall: StallScene,
  level: LevelScene,
  dam: DamScene,
  tank: TankScene,
  jobs: JobsScene,
  price: PriceScene,
  plus: PlusScene,
  minus: MinusScene,
  sea: SeaScene,
};

export default function Scene({ k, ...rest }: { k: SceneKey } & P) {
  const C = MAP[k];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-hidden>
      <C {...rest} />
    </svg>
  );
}
