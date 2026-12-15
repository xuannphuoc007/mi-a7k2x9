/**
 * The 27 "photos" pinned on the board, one per screen. Each is drawn in a 420 × 400 box: flat, bright, few shapes,
 * and any text inside is big enough to read on a phone. The faceless hooded figure is the thief throughout.
 */
import type { Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";

const NAVY = "#1f2a44";
const RED = "#e0403a";
const YEL = "#f0b90b";
const GRN = "#2e9e5b";
const SKY = "#cfe3f5";
const CREAM = "#f6ecd6";
const PINK = "#f7d9d4";
const MINT = "#d6efe3";
const NIGHT = "#24304d";

const Bg = ({ c }: { c: string }) => <rect x={0} y={0} width={420} height={400} fill={c} />;

function Laptop({ x, y, s = 1, screen = "#9fc3e6", children }: { x: number; y: number; s?: number; screen?: string; children?: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-90} y={-70} width={180} height={120} rx={10} fill={NAVY} />
      <rect x={-78} y={-58} width={156} height={96} rx={4} fill={screen} />
      <path d="M-115 56 h230 l-14 22 h-202 z" fill="#3a4766" />
      <g>{children}</g>
    </g>
  );
}

/** hooded figure; (x, y) = feet */
function Hood({ x, y, s = 1, c = "#141821" }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-46 0 C-52 -54 -40 -94 -30 -112 C-46 -128 -40 -176 0 -184 C40 -176 46 -128 30 -112 C40 -94 52 -54 46 0 Z" fill={c} />
      <path d="M-19 -150 C-16 -166 16 -166 19 -150 C16 -134 -16 -134 -19 -150 Z" fill="#000" />
    </g>
  );
}

function Key({ x, y, s = 1, c = YEL, rot = 0 }: { x: number; y: number; s?: number; c?: string; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <circle cx={0} cy={0} r={24} fill="none" stroke={c} strokeWidth={12} />
      <path d="M24 0 h84 v22 M86 0 v16" stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" />
    </g>
  );
}

function Coin({ x, y, r = 30, c = YEL, label, tc = "#5a4300", fs }: { x: number; y: number; r?: number; c?: string; label?: string; tc?: string; fs?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c} stroke="#00000033" strokeWidth={4} />
      {label && (
        <text x={x} y={y + (fs ?? r * 0.62) * 0.36} textAnchor="middle" fontSize={fs ?? r * 0.62} fontWeight={800} fill={tc}>
          {label}
        </text>
      )}
    </g>
  );
}

function Stamp({ x, y, t, rot = -12, c = RED, fs = 40 }: { x: number; y: number; t: string; rot?: number; c?: string; fs?: number }) {
  const w = t.length * fs * 0.62 + 30;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2} y={-fs * 0.85} width={w} height={fs * 1.4} rx={8} fill="none" stroke={c} strokeWidth={6} />
      <text x={0} y={fs * 0.32} textAnchor="middle" fontSize={fs} fontWeight={800} fill={c} letterSpacing={2}>
        {t}
      </text>
    </g>
  );
}

const Big = ({ x, y, t, fs = 56, c = NAVY, a = "middle" as const }: { x: number; y: number; t: string; fs?: number; c?: string; a?: "start" | "middle" | "end" }) => (
  <text x={x} y={y} textAnchor={a} fontSize={fs} fontWeight={800} fill={c}>
    {t}
  </text>
);

const Portrait = ({ x, y, r, src }: { x: number; y: number; r: number; src: string }) => (
  <g>
    <circle cx={x} cy={y} r={r + 6} fill="#fff" />
    <image href={asset(src)} x={x - r} y={y - r} width={r * 2} height={r * 2} />
  </g>
);

export function Illo({ scene, lang }: { scene: string; lang: Lang }) {
  const vi = lang === "vi";
  const L = (a: string, b: string) => (vi ? a : b);
  switch (scene) {
    case "vault":
      return (
        <g>
          <Bg c={SKY} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${150 - i * 26} ${74 - i * 20} q60 -${36 + i * 12} 120 0`} fill="none" stroke={GRN} strokeWidth={10} strokeLinecap="round" />
          ))}
          <rect x={70} y={90} width={280} height={260} rx={18} fill="#39465f" />
          <rect x={92} y={112} width={170} height={216} rx={8} fill="#10172a" />
          <path d="M262 112 L340 96 L340 344 L262 328 Z" fill="#6b7ca0" />
          <circle cx={302} cy={220} r={24} fill="none" stroke="#d5dcea" strokeWidth={8} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <Coin x={130 + i * 46} y={290} r={22} />
              <Coin x={130 + i * 46} y={258} r={22} />
            </g>
          ))}
          <Coin x={153} y={226} r={22} />
          <Coin x={199} y={226} r={22} />
        </g>
      );
    case "signer":
      return (
        <g>
          <Bg c={CREAM} />
          <Key x={50} y={90} s={0.9} />
          <Key x={50} y={200} s={0.9} />
          <Key x={50} y={310} s={0.9} />
          {[90, 200, 310].map((y) => (
            <path key={y} d={`M175 ${y} L250 200`} stroke={NAVY} strokeWidth={6} strokeDasharray="12 10" />
          ))}
          <rect x={240} y={120} width={150} height={160} rx={16} fill={NAVY} />
          <rect x={258} y={140} width={114} height={70} rx={6} fill="#9fc3e6" />
          <path d="M290 176 l18 18 l36 -38" stroke={GRN} strokeWidth={12} fill="none" strokeLinecap="round" />
          <rect x={270} y={228} width={90} height={30} rx={6} fill={YEL} />
        </g>
      );
    case "staff":
      return (
        <g>
          <Bg c={SKY} />
          <Laptop x={190} y={200} s={1.25} />
          <Key x={110} y={200} s={1.1} rot={-8} />
          <Hood x={370} y={400} s={0.85} />
        </g>
      );
    case "ad":
      return (
        <g>
          <Bg c={CREAM} />
          <rect x={30} y={50} width={360} height={300} rx={14} fill="#fff" stroke={NAVY} strokeWidth={6} />
          <rect x={30} y={50} width={360} height={44} rx={14} fill="#dfe5ee" />
          {[0, 1, 2].map((i) => <circle key={i} cx={58 + i * 26} cy={72} r={8} fill={[RED, YEL, GRN][i]} />)}
          <rect x={70} y={130} width={280} height={170} rx={12} fill="#fff1ef" stroke={RED} strokeWidth={6} />
          <Big x={210} y={196} t="Homebrew" fs={44} />
          <rect x={150} y={220} width={120} height={58} rx={29} fill={RED} />
          <path d="M210 230 v30 M194 248 l16 16 l16 -16" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M330 0 v110 a26 26 0 1 1 -26 26" stroke="#555" strokeWidth={6} fill="none" />
        </g>
      );
    case "caught":
      return (
        <g>
          <Bg c={MINT} />
          <Laptop x={110} y={190} s={0.82} screen="#f2c6c2">
            <path d="M-34 -40 l68 60 M34 -40 l-68 60" stroke={RED} strokeWidth={12} strokeLinecap="round" />
          </Laptop>
          <path d="M200 190 h40 M228 172 l18 18 l-18 18" stroke={NAVY} strokeWidth={10} fill="none" strokeLinecap="round" />
          <Laptop x={320} y={190} s={0.82} screen="#c9ecd8">
            <path d="M-34 -12 l22 22 l46 -50" stroke={GRN} strokeWidth={12} fill="none" strokeLinecap="round" />
          </Laptop>
          <Hood x={70} y={400} s={0.55} c="#6d7480" />
        </g>
      );
    case "orgmap":
      return (
        <g>
          <Bg c={CREAM} />
          <path d="M210 120 V180 M100 180 H320 M100 180 V230 M320 180 V230" stroke={NAVY} strokeWidth={6} fill="none" />
          <rect x={150} y={40} width={120} height={90} rx={10} fill="#fff" stroke={RED} strokeWidth={6} />
          <Big x={210} y={102} t="A" fs={56} c={RED} />
          {[100, 320].map((x) => (
            <g key={x}>
              <rect x={x - 60} y={230} width={120} height={100} rx={10} fill="#fff" stroke={NAVY} strokeWidth={6} />
              <Big x={x} y={300} t="?" fs={72} c={NAVY} />
            </g>
          ))}
          <circle cx={330} cy={110} r={46} fill="#ffffff88" stroke="#555" strokeWidth={10} />
          <path d="M362 144 l40 40" stroke="#555" strokeWidth={16} strokeLinecap="round" />
        </g>
      );
    case "recruit":
      return (
        <g>
          <Bg c={SKY} />
          <rect x={120} y={30} width={180} height={340} rx={28} fill={NAVY} />
          <rect x={134} y={64} width={152} height={272} rx={8} fill="#eef4fb" />
          <circle cx={170} cy={104} r={22} fill="#141821" />
          <rect x={150} y={140} width={124} height={66} rx={14} fill="#fff" stroke={NAVY} strokeWidth={4} />
          <Big x={212} y={188} t="$$$" fs={40} c={GRN} />
          <rect x={150} y={220} width={124} height={50} rx={14} fill={RED} />
          <Big x={212} y={256} t="OK?" fs={34} c="#fff" />
          <Hood x={360} y={400} s={0.7} />
        </g>
      );
    case "interview":
      return (
        <g>
          <Bg c={PINK} />
          <rect x={20} y={60} width={380} height={260} rx={14} fill={NAVY} />
          {[0, 1].map((i) => (
            <g key={i}>
              <rect x={36 + i * 184} y={78} width={168} height={224} rx={8} fill="#3a4766" />
              <Hood x={120 + i * 184} y={302} s={0.9} />
              <rect x={60 + i * 184} y={244} width={120} height={46} rx={8} fill="#fff" />
              <Big x={120 + i * 184} y={280} t={i ? "CEO" : "HR"} fs={34} c={RED} />
            </g>
          ))}
          <circle cx={210} cy={352} r={22} fill={RED} />
        </g>
      );
    case "assignment":
      return (
        <g>
          <Bg c={CREAM} />
          <path d="M90 90 h110 l26 28 h110 v200 h-246 z" fill="#e8c98a" stroke="#8a6a2a" strokeWidth={6} />
          <rect x={196} y={118} width={30} height={150} fill="#b08a3e" />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={202} y={126 + i * 28} width={18} height={14} fill="#8a6a2a" />)}
          <g transform="translate(300 300)">
            <ellipse cx={0} cy={0} rx={44} ry={30} fill={RED} />
            <circle cx={-48} cy={-6} r={18} fill={RED} />
            {[-24, 0, 24].map((x) => (
              <path key={x} d={`M${x} -26 l-10 -24 M${x} 26 l-10 24`} stroke={RED} strokeWidth={6} strokeLinecap="round" />
            ))}
          </g>
        </g>
      );
    case "dormant":
      return (
        <g>
          <Bg c={SKY} />
          <Laptop x={210} y={210} s={1.35} screen="#141821">
            <path d="M-60 -10 q60 -50 120 0 q-60 50 -120 0z" fill="#fff" />
            <circle cx={0} cy={-10} r={20} fill={RED} />
            <circle cx={0} cy={-10} r={8} fill="#000" />
          </Laptop>
        </g>
      );
    case "aitool":
      return (
        <g>
          <Bg c={MINT} />
          {[[80, 100], [340, 100], [210, 330]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M210 190 L${x} ${y}`} stroke={RED} strokeWidth={8} strokeDasharray="16 10" />
              <Laptop x={x} y={y} s={0.55} screen="#f2c6c2" />
            </g>
          ))}
          <circle cx={210} cy={190} r={62} fill={NAVY} stroke={RED} strokeWidth={8} />
          <Big x={210} y={210} t="AI" fs={56} c="#fff" />
        </g>
      );
    case "token":
      return (
        <g>
          <Bg c={CREAM} />
          <path d="M210 20 L150 110 M210 20 L270 110" stroke={NAVY} strokeWidth={10} />
          <rect x={95} y={100} width={230} height={270} rx={20} fill={YEL} stroke="#a87e00" strokeWidth={6} />
          <rect x={185} y={114} width={50} height={14} rx={7} fill="#a87e00" />
          <rect x={125} y={150} width={70} height={56} rx={8} fill="#d9a400" />
          <Key x={150} y={280} s={0.85} c={NAVY} />
          <rect x={220} y={160} width={80} height={14} rx={7} fill="#a87e00" />
          <rect x={220} y={186} width={60} height={14} rx={7} fill="#a87e00" />
        </g>
      );
    case "container":
      return (
        <g>
          <Bg c={NIGHT} />
          <circle cx={350} cy={70} r={34} fill="#f3e7b5" />
          <circle cx={336} cy={62} r={34} fill={NIGHT} />
          <Big x={30} y={92} t="00:15" fs={60} c="#fff" a="start" />
          <Laptop x={270} y={270} s={0.95} screen="#0c1a10">
            {[0, 1, 2, 3].map((i) => <rect key={i} x={-64} y={-46 + i * 20} width={i === 3 ? 60 : 110 - i * 14} height={9} rx={4} fill="#4ee07a" />)}
          </Laptop>
          <Hood x={110} y={400} s={1.05} c="#0b0e15" />
        </g>
      );
    case "fifty":
      return (
        <g>
          <Bg c={PINK} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${50 + i * 14} ${90 + i * 16}) rotate(${-4 + i * 2})`}>
              <rect width={180} height={230} fill="#fff" stroke="#c9b9a6" strokeWidth={3} />
              {[0, 1, 2].map((j) => <rect key={j} x={20} y={30 + j * 26} width={120 - j * 20} height={10} fill="#d8d2c8" />)}
              <circle cx={120} cy={170} r={34} fill="none" stroke={RED} strokeWidth={7} />
            </g>
          ))}
          <Big x={330} y={250} t="50" fs={130} c={RED} />
        </g>
      );
    case "nokey":
      return (
        <g>
          <Bg c={SKY} />
          <g transform="translate(70 200)">
            <circle cx={0} cy={0} r={40} fill="none" stroke={YEL} strokeWidth={18} />
            <path d="M40 0 h70" stroke={YEL} strokeWidth={18} strokeLinecap="round" />
          </g>
          <g transform="translate(230 216) rotate(18)">
            <path d="M0 0 h110 v36 M80 0 v26" stroke={YEL} strokeWidth={18} fill="none" strokeLinecap="round" />
          </g>
          <path d="M186 150 l-14 30 l20 10 l-16 34" stroke={RED} strokeWidth={8} fill="none" strokeLinecap="round" />
          <Big x={210} y={350} t="?" fs={80} c={RED} />
        </g>
      );
    case "xrp":
      return (
        <g>
          <Bg c={NIGHT} />
          <Big x={30} y={80} t="03:05" fs={60} c="#fff" a="start" />
          <rect x={40} y={120} width={150} height={260} fill="#10172a" stroke="#6b7ca0" strokeWidth={6} />
          <path d="M190 120 L240 100 L240 400 L190 380 Z" fill="#6b7ca0" />
          {[[280, 160], [350, 230], [290, 300], [370, 340]].map(([x, y], i) => (
            <Coin key={i} x={x} y={y} r={46} c="#e8e8e8" label="XRP" tc="#111" fs={30} />
          ))}
          <path d="M200 250 C240 240 250 200 268 180" stroke={RED} strokeWidth={6} fill="none" strokeDasharray="10 8" />
        </g>
      );
    case "ten":
      return (
        <g>
          <Bg c={NIGHT} />
          {Array.from({ length: 10 }).map((_, i) => {
            const x = 30 + (i % 5) * 76;
            const y = i < 5 ? 60 : 230;
            return (
              <g key={i}>
                <rect x={x} y={y} width={56} height={110} fill="#10172a" stroke="#6b7ca0" strokeWidth={4} />
                <path d={`M${x + 56} ${y} l18 -8 v126 l-18 -8 z`} fill="#6b7ca0" />
                <path d={`M${x + 28} ${y + 70} v60 M${x + 14} ${y + 116} l14 14 l14 -14`} stroke={RED} strokeWidth={6} fill="none" strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      );
    case "total":
      return (
        <g>
          <Bg c={CREAM} />
          {[[120, 260], [210, 240], [300, 260], [165, 190], [255, 190], [210, 140]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x - 48} ${y + 50} C${x - 60} ${y - 10} ${x - 30} ${y - 40} ${x} ${y - 40} C${x + 30} ${y - 40} ${x + 60} ${y - 10} ${x + 48} ${y + 50} Z`} fill="#c99a52" stroke="#7a5a24" strokeWidth={4} />
              <Big x={x} y={y + 30} t="$" fs={44} c="#5a3f10" />
            </g>
          ))}
          <Big x={210} y={370} t={L("6,3 tỷ $", "$6.3bn")} fs={60} c={RED} />
        </g>
      );
    case "nets":
      return (
        <g>
          <Bg c={MINT} />
          <defs>
            <pattern id="netp" width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M0 0H26M0 0V26" stroke={GRN} strokeWidth={5} />
            </pattern>
          </defs>
          <path d="M40 60 Q210 360 380 60" fill="url(#netp)" stroke={GRN} strokeWidth={8} />
          <Coin x={140} y={186} r={58} c="#26a17b" label="USDT" tc="#fff" fs={31} />
          <Coin x={272} y={192} r={58} c="#2775ca" label="USDC" tc="#fff" fs={31} />
          <Coin x={350} y={340} r={40} c="#8a93b8" label="ETH" tc="#fff" fs={31} />
          <path d="M300 300 l30 26" stroke={RED} strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case "refill":
      return (
        <g>
          <Bg c={CREAM} />
          <rect x={40} y={70} width={170} height={110} rx={12} fill={YEL} stroke="#a87e00" strokeWidth={6} transform="rotate(14 125 125)" />
          <Big x={124} y={145} t="SAFU" fs={40} c="#5a4300" />
          {[[220, 200], [240, 240], [228, 282]].map(([x, y], i) => <Coin key={i} x={x} y={y} r={20} />)}
          <rect x={180} y={300} width={220} height={90} rx={10} fill="#39465f" />
          {[0, 1, 2, 3].map((i) => <Coin key={i} x={210 + i * 52} y={330} r={20} />)}
          <Portrait x={340} y={90} r={62} src="/cz-four-art.png" />
        </g>
      );
    case "gates":
      return (
        <g>
          <Bg c={SKY} />
          <rect x={30} y={60} width={300} height={300} rx={12} fill="#fff" stroke={NAVY} strokeWidth={6} />
          <rect x={30} y={60} width={300} height={50} rx={12} fill={NAVY} />
          {Array.from({ length: 28 }).map((_, i) => {
            const x = 46 + (i % 7) * 40;
            const y = 128 + Math.floor(i / 7) * 56;
            const done = i < 27;
            return <rect key={i} x={x} y={y} width={30} height={40} rx={5} fill={done ? (i < 2 ? "#f2c6c2" : "#e7eaf0") : "#c9ecd8"} stroke={i === 27 ? GRN : "none"} strokeWidth={4} />;
          })}
          <g transform="translate(360 290)">
            <rect x={-40} y={-10} width={80} height={70} rx={10} fill={GRN} />
            <path d="M-24 -10 v-24 a24 24 0 0 1 48 0" stroke={GRN} strokeWidth={10} fill="none" transform="rotate(-24 24 -10)" />
          </g>
        </g>
      );
    case "fbi":
      return (
        <g>
          <Bg c="#3a3128" />
          <rect x={70} y={26} width={280} height={350} fill="#efe6cf" transform="rotate(-2 210 200)" />
          <g transform="rotate(-2 210 200)">
            <Big x={210} y={84} t={L("TRUY TÌM", "WANTED")} fs={46} c="#1b1b1b" />
            <Hood x={200} y={278} s={0.85} />
            <Big x={210} y={318} t="TRADER" fs={38} c={RED} />
            <Big x={210} y={358} t="TRAITOR" fs={38} c={RED} />
          </g>
          <Stamp x={318} y={170} t="FBI" fs={38} rot={-16} />
        </g>
      );
    case "fog":
      return (
        <g>
          <Bg c="#9aa3b3" />
          <Coin x={90} y={200} r={52} c="#8a93b8" label="ETH" tc="#fff" fs={30} />
          <path d="M150 200 h70 M204 184 l18 16 l-18 16" stroke={NAVY} strokeWidth={8} fill="none" strokeLinecap="round" />
          <Coin x={290} y={200} r={52} c="#f7931a" label="BTC" tc="#fff" fs={30} />
          {[[300, 120, 90], [360, 260, 110], [230, 320, 90], [380, 140, 70]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#e6e9ef" opacity={0.7} />
          ))}
          <Hood x={370} y={400} s={0.75} c="#4a5160" />
        </g>
      );
    case "back":
      return (
        <g>
          <Bg c={MINT} />
          <circle cx={180} cy={200} r={160} fill="none" stroke="#8a93a0" strokeWidth={6} strokeDasharray="16 12" />
          <Big x={180} y={210} t={L("6,3 tỷ", "$6.3bn")} fs={44} c="#6d7480" />
          <circle cx={370} cy={330} r={12} fill={GRN} />
          <path d="M370 312 V250" stroke={GRN} strokeWidth={5} />
          <Big x={370} y={236} t={L("27,8 tr", "$27.8m")} fs={34} c={GRN} />
        </g>
      );
    case "safuHalf":
      return (
        <g>
          <Bg c={CREAM} />
          <path d="M90 90 h170 v260 a20 20 0 0 1 -20 20 h-130 a20 20 0 0 1 -20 -20 z" fill="#ffffffaa" stroke={NAVY} strokeWidth={6} />
          <rect x={96} y={230} width={158} height={134} fill={YEL} />
          <path d="M70 90 h210" stroke={NAVY} strokeWidth={8} />
          <path d="M260 230 h40" stroke={RED} strokeWidth={5} strokeDasharray="8 6" />
          <Big x={150} y={300} t={L("500 tr", "$500m")} fs={36} c="#5a4300" />
          <Big x={175} y={150} t={L("1 tỷ", "$1bn")} fs={36} c={NAVY} />
          <Portrait x={340} y={110} r={60} src="/richard-teng.png" />
        </g>
      );
    case "lesson":
      return (
        <g>
          <Bg c={SKY} />
          <rect x={30} y={70} width={170} height={190} rx={12} fill="#fff" stroke={NAVY} strokeWidth={6} />
          <rect x={30} y={70} width={170} height={48} rx={12} fill={RED} />
          <Big x={115} y={220} t="4" fs={96} c={NAVY} />
          <circle cx={310} cy={170} r={86} fill="#fff" stroke={NAVY} strokeWidth={6} />
          <path d="M310 170 V110 M310 170 L350 196" stroke={RED} strokeWidth={8} strokeLinecap="round" />
          <Big x={115} y={330} t={L("tháng", "months")} fs={40} c={NAVY} />
          <Big x={310} y={330} t={L("vài giờ", "hours")} fs={40} c={RED} />
        </g>
      );
    case "summary":
    default:
      return (
        <g>
          <Bg c={CREAM} />
          <rect x={60} y={30} width={300} height={350} rx={10} fill="#fff" stroke="#c9b9a6" strokeWidth={4} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <path d={`M90 ${90 + i * 50} l14 14 l26 -28`} stroke={GRN} strokeWidth={8} fill="none" strokeLinecap="round" />
              <rect x={150} y={84 + i * 50} width={170 - i * 20} height={12} rx={6} fill="#d8d2c8" />
              <path d={`M92 ${240 + i * 46} l26 26 M118 ${240 + i * 46} l-26 26`} stroke={RED} strokeWidth={8} strokeLinecap="round" />
              <rect x={150} y={248 + i * 46} width={150 - i * 16} height={12} rx={6} fill="#d8d2c8" />
            </g>
          ))}
        </g>
      );
  }
}

export const captions: Record<string, { vi: string; en: string }> = {
  vault: { vi: "Két ví nóng", en: "The hot wallet" },
  signer: { vi: "Chìa chia mảnh", en: "A split key" },
  staff: { vi: "Laptop = chìa khoá", en: "Laptop = key" },
  ad: { vi: "6/2026 · kỹ sư A", en: "Jun 2026 · engineer A" },
  caught: { vi: "Đã thay máy", en: "Laptop replaced" },
  orgmap: { vi: "Ai làm việc gì?", en: "Who does what?" },
  recruit: { vi: "9/2026 · kỹ sư B", en: "Sep 2026 · engineer B" },
  interview: { vi: "HR giả, CEO giả", en: "Fake HR, fake CEO" },
  assignment: { vi: "Bài test có bẫy", en: "A trapped test" },
  dormant: { vi: "Nằm im, quan sát", en: "Lying low, watching" },
  aitool: { vi: "20/10 · trợ lý AI", en: "20 Oct · the AI tool" },
  token: { vi: "Thẻ quyền của A", en: "A's access pass" },
  container: { vi: "Máy kỹ sư C", en: "Engineer C's laptop" },
  fifty: { vi: "50 lệnh đã ký", en: "50 signed orders" },
  nokey: { vi: "Không có chìa thu hồi", en: "No key to undo it" },
  xrp: { vi: "Cửa đầu tiên", en: "The first door" },
  ten: { vi: "10 cửa · 20 phút", en: "10 doors · 20 minutes" },
  total: { vi: "Lớn nhất lịch sử", en: "Biggest ever" },
  nets: { vi: "Lưới đô la số", en: "Stablecoin nets" },
  refill: { vi: "SAFU bù vào két", en: "SAFU refills the vault" },
  gates: { vi: "Dừng rút 4 tuần", en: "4 weeks paused" },
  fbi: { vi: "31/10 · FBI", en: "31 Oct · FBI" },
  fog: { vi: "Sương mù rửa tiền", en: "Laundering fog" },
  back: { vi: "Mới về chưa tới 0,5%", en: "Under 0.5% back" },
  safuHalf: { vi: "SAFU còn một nửa", en: "SAFU at half" },
  lesson: { vi: "4 tháng · vài giờ", en: "4 months · hours" },
  summary: { vi: "Hồ sơ vẫn mở", en: "Case still open" },
};
