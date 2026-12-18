"use client";
/**
 * The drawings pinned to the lanes. Each one is built inside a 760 × 440 cell
 * (1000 tall for a "both" screen) in world coordinates, so a world font-size of
 * 30 renders at roughly 24–36 real pixels once the camera has framed it.
 * k runs 0 → 1 while the camera holds still on that screen.
 */
import type { Art as Kind } from "@/data/story";
import { useI18n } from "@/lib/i18n";

const ATK = "#e0322c";
const ATK_HI = "#ff8d82";
const DEF = "#1f8a5b";
const DEF_HI = "#4fd598";
const STEEL = "#7b8ca0";
const STEEL_D = "#4a5a6b";
const BRASS = "#b08d57";
const BRASS_HI = "#d9b382";
const PAPER = "#f3eee4";
const MUTE = "#8d9aa7";

const ease = (k: number) => k * k * (3 - 2 * k);

/** every label on the paper has to speak both languages */
const useT = () => {
  const { lang } = useI18n();
  return (vi: string, en: string) => (lang === "vi" ? vi : en);
};

type LabelProps = { x: number; y: number; t: string; c?: string; s?: number; anchor?: "middle" | "start" | "end" };

function Label({ x, y, t, c = MUTE, s = 34, anchor = "middle" }: LabelProps) {
  return (
    <text x={x} y={y} fontSize={s} fill={c} textAnchor={anchor} fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={700} letterSpacing="0.06em">
      {t}
    </text>
  );
}

/* 01 — a padlock and the key that opens it */
function Lock({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  return (
    <g>
      <rect x={250} y={150} width={200} height={230} rx={22} fill="#6f5a37" />
      <rect x={258} y={158} width={184} height={214} rx={18} fill={BRASS} />
      <rect x={266} y={166} width={58} height={198} rx={12} fill={BRASS_HI} opacity={0.75} />
      <path d="M290 150 v-52 a60 60 0 0 1 120 0 v52" fill="none" stroke="#8c7244" strokeWidth={26} />
      <path d="M290 150 v-52 a60 60 0 0 1 120 0 v52" fill="none" stroke={BRASS_HI} strokeWidth={8} />
      <circle cx={350} cy={244} r={26} fill="#2a2016" />
      <path d="M338 264 h24 l-6 58 h-12 z" fill="#2a2016" />
      <g opacity={e} transform={`translate(${520 - 70 * e}, 236)`}>
        <rect x={0} y={-10} width={150} height={20} rx={6} fill={STEEL} />
        <path d="M150 -10 h26 v10 h-10 v10 h-16 z M126 10 h10 v14 h-10 z M100 10 h10 v18 h-10 z" fill={STEEL} />
        <circle cx={-14} cy={0} r={26} fill="none" stroke={STEEL} strokeWidth={14} />
      </g>
      <Label x={350} y={418} t={T("1 CHÌA", "1 KEY")} c={BRASS_HI} />
    </g>
  );
}

/* 02 — many corridors, one of them lit */
function Maze({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  const cols = 7;
  const rows = 4;
  return (
    <g>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => (
          <rect key={`${r}-${c}`} x={70 + c * 92} y={110 + r * 70} width={74} height={52} rx={5} fill="#1b2733" stroke={STEEL_D} strokeWidth={2} />
        )),
      )}
      <path
        d="M107 136 h92 v70 h184 v70 h184 v70 h92"
        fill="none"
        stroke={ATK}
        strokeWidth={12}
        strokeLinecap="round"
        strokeDasharray={740}
        strokeDashoffset={740 * (1 - e)}
        opacity={0.95}
      />
      <circle cx={107} cy={136} r={14} fill={ATK_HI} />
      <circle cx={659} cy={346} r={14} fill={ATK_HI} opacity={e} />
      <Label x={107} y={100} t={T("VÀO", "IN")} c={MUTE} s={32} />
      <Label x={659} y={392} t={T("RA", "OUT")} c={ATK_HI} s={32} />
      <Label x={380} y={424} t={T("MỌI LỐI CÙNG LÚC", "EVERY PATH AT ONCE")} c={MUTE} />
    </g>
  );
}

/* 03 — a signature checked against a fingerprint */
function Fingerprint({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  return (
    <g>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx={240} cy={240} rx={34 + i * 26} ry={46 + i * 32} fill="none" stroke={i % 2 ? STEEL_D : STEEL} strokeWidth={6} opacity={0.85} />
      ))}
      <path d="M430 250 q60 -70 120 0 t120 -10" fill="none" stroke={PAPER} strokeWidth={9} strokeLinecap="round" strokeDasharray={320} strokeDashoffset={320 * (1 - e)} />
      <rect x={420} y={296} width={260} height={4} rx={2} fill={STEEL_D} />
      <g opacity={e}>
        <circle cx={550} cy={168} r={34} fill={DEF} />
        <path d="M534 168 l12 13 l22 -26" fill="none" stroke="#06231a" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Label x={240} y={430} t={T("Ổ KHOÁ", "THE LOCK")} c={STEEL} s={32} />
      <Label x={550} y={352} t={T("CHỮ KÝ KHỚP", "SIGNATURE MATCHES")} c={DEF_HI} s={32} />
    </g>
  );
}

/* 04 — the size of the machine needed, against the one that exists */
function Bars({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  const H = 250;
  const have = 0.08;
  return (
    <g>
      {[0, 0.25, 0.5, 0.75, 1].map((g, i) => (
        <g key={i}>
          <line x1={150} y1={340 - H * g} x2={660} y2={340 - H * g} stroke="#223040" strokeWidth={2} />
          <Label x={128} y={346 - H * g} t={g === 0 ? "0" : `${Math.round(g * 1200)}`} c="#5e6b78" s={30} anchor="end" />
        </g>
      ))}
      <rect x={210} y={340 - H * have * e} width={130} height={H * have * e} rx={4} fill={DEF} />
      <rect x={210} y={340 - H * have * e - 6} width={130} height={6} rx={3} fill={DEF_HI} />
      <rect x={430} y={340 - H * e} width={130} height={H * e} rx={4} fill={ATK} opacity={0.9} />
      <rect x={430} y={340 - H * e - 6} width={130} height={6} rx={3} fill={ATK_HI} />
      <Label x={275} y={372} t={T("ĐANG CÓ · 96", "HAVE · 96")} c={DEF_HI} s={32} />
      <Label x={495} y={372} t={T("CẦN · 1.200+", "NEED · 1,200+")} c={ATK_HI} s={32} />
      <Label x={405} y={416} t={T("ĐƠN VỊ TÍNH", "COMPUTING UNITS")} c={MUTE} s={32} />
    </g>
  );
}

/* 05 — the requirement collapsing */
function Falling({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  const pts = [
    [150, 120],
    [270, 150],
    [390, 232],
    [510, 300],
    [630, 330],
  ];
  const d = `M${pts.map((p) => p.join(" ")).join(" L")}`;
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={150} y1={120 + i * 70} x2={660} y2={120 + i * 70} stroke="#223040" strokeWidth={2} />
      ))}
      <path d={d} fill="none" stroke={ATK} strokeWidth={11} className="trace" strokeDasharray={560} strokeDashoffset={560 * (1 - e)} />
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={10} fill={i === pts.length - 1 ? ATK_HI : "#17222e"} stroke={ATK} strokeWidth={5} opacity={e > i / pts.length ? 1 : 0.2} />
      ))}
      <Label x={150} y={96} t={T("20 TRIỆU", "20 MILLION")} c={MUTE} s={34} anchor="start" />
      <Label x={660} y={366} t={T("DƯỚI 1 TRIỆU", "UNDER 1 MILLION")} c={ATK_HI} s={34} anchor="end" />
      <Label x={405} y={420} t={T("SỐ MẨU PHẦN CỨNG CẦN CÓ", "HARDWARE SCRAPS NEEDED")} c={MUTE} s={32} />
    </g>
  );
}

/* 06 — a circuit being trimmed by a machine */
function Robot({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  const keep = (i: number) => i < 7 - Math.round(2 * e);
  return (
    <g>
      {[0, 1, 2, 3].map((r) => (
        <line key={r} x1={110} y1={150 + r * 62} x2={660} y2={150 + r * 62} stroke={STEEL_D} strokeWidth={3} />
      ))}
      {Array.from({ length: 7 }).map((_, i) => {
        const x = 160 + i * 74;
        const on = keep(i);
        return (
          <g key={i} opacity={on ? 1 : 0.18}>
            <line x1={x} y1={150} x2={x} y2={336} stroke={on ? PAPER : ATK} strokeWidth={3} />
            <rect x={x - 17} y={150 + (i % 4) * 62 - 17} width={34} height={34} rx={6} fill={on ? "#2b3b4d" : ATK_HI} stroke={PAPER} strokeWidth={2.5} />
            <circle cx={x} cy={150 + ((i + 2) % 4) * 62} r={9} fill={PAPER} />
          </g>
        );
      })}
      <g opacity={e}>
        <rect x={470} y={78} width={190} height={48} rx={10} fill={DEF_HI} />
        <text x={565} y={110} fontSize={38} fill="#06231a" textAnchor="middle" fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={700}>
          −24%
        </text>
      </g>
      <Label x={385} y={420} t={T("AI RÚT GỌN MẠCH TẤN CÔNG", "AI TRIMS THE ATTACK CIRCUIT")} c={MUTE} s={32} />
    </g>
  );
}

/* 07 — wallets, some with the lock showing */
function Wallets({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  const open = [1, 5, 7];
  return (
    <g>
      {Array.from({ length: 9 }).map((_, i) => {
        const x = 90 + (i % 5) * 120;
        const y = 130 + Math.floor(i / 5) * 140;
        const hot = open.includes(i);
        return (
          <g key={i} opacity={hot ? 1 : 0.9}>
            <rect x={x} y={y} width={96} height={108} rx={10} fill={hot ? "#3a1614" : "#17242f"} stroke={hot ? ATK : STEEL_D} strokeWidth={3} />
            <rect x={x + 12} y={y + 14} width={72} height={8} rx={4} fill={hot ? ATK_HI : STEEL_D} />
            {hot ? (
              <g opacity={e}>
                <circle cx={x + 48} cy={y + 60} r={20} fill="none" stroke={ATK_HI} strokeWidth={6} />
                <path d={`M${x + 48} ${y + 80} v18`} stroke={ATK_HI} strokeWidth={6} strokeLinecap="round" />
              </g>
            ) : (
              <g>
                <rect x={x + 30} y={y + 46} width={36} height={30} rx={5} fill="none" stroke={DEF_HI} strokeWidth={5} />
                <path d={`M${x + 36} ${y + 46} v-10 a12 12 0 0 1 24 0 v10`} fill="none" stroke={DEF_HI} strokeWidth={5} />
              </g>
            )}
          </g>
        );
      })}
      <Label x={380} y={424} t={T("ĐỎ: ĐÃ LỘ Ổ KHOÁ", "RED: LOCK EXPOSED")} c={MUTE} s={32} />
    </g>
  );
}

/* 08 — copies stacked up, waiting for a machine */
function Harvest({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  return (
    <g>
      {Array.from({ length: 12 }).map((_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        return (
          <g key={i} transform={`translate(${120 + col * 86}, ${300 - row * 64})`} opacity={e > i / 16 ? 1 : 0.15}>
            <rect x={0} y={0} width={74} height={54} rx={6} fill="#2b2118" stroke={BRASS} strokeWidth={3} />
            <path d="M14 20 h46 M14 34 h30" stroke={BRASS_HI} strokeWidth={4} strokeLinecap="round" />
          </g>
        );
      })}
      <g transform="translate(530, 150)">
        <circle cx={60} cy={110} r={74} fill="#17242f" stroke={STEEL} strokeWidth={6} />
        <path d="M60 56 v54 l38 24" fill="none" stroke={ATK_HI} strokeWidth={8} strokeLinecap="round" />
        <Label x={60} y={226} t={T("CHỜ MÁY", "WAITING FOR A MACHINE")} c={STEEL} s={32} />
      </g>
      <Label x={290} y={424} t={T("CHÉP Ổ KHOÁ TỪ NAY", "COPIED FROM TODAY")} c={BRASS_HI} s={32} />
    </g>
  );
}

/* 09 — a bridge with its last span missing */
function Bridge({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  return (
    <g>
      <rect x={70} y={300} width={150} height={120} fill="#2a3847" />
      <rect x={560} y={300} width={140} height={120} fill="#2a3847" />
      <rect x={80} y={282} width={300} height={20} fill={STEEL} />
      <rect x={100} y={302} width={16} height={118} fill={STEEL_D} />
      <rect x={250} y={302} width={16} height={118} fill={STEEL_D} />
      <path d="M116 302 L250 420 M266 302 L132 420" stroke={STEEL_D} strokeWidth={7} />
      <rect x={566} y={282} width={130} height={20} fill={STEEL} />
      <rect x={600} y={302} width={16} height={118} fill={STEEL_D} />
      <g opacity={0.5}>
        <path d="M380 292 h186" stroke={STEEL_D} strokeWidth={5} strokeDasharray="16 14" />
        <path d="M400 302 L480 400 M540 302 L460 400" stroke={STEEL_D} strokeWidth={4} strokeDasharray="10 12" />
      </g>
      <g opacity={e}>
        <rect x={386} y={196} width={174} height={44} rx={8} fill={DEF_DIM_FILL} />
        <text x={473} y={226} fontSize={36} fill={DEF_HI} textAnchor="middle" fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={700}>
          {T("7 NĂM", "7 YEARS")}
        </text>
      </g>
      <circle cx={473} cy={150} r={16} fill="#f5a524" />
      <path d="M457 150 a16 16 0 0 1 32 0 l20 32 h-72 z" fill="#f5a524" opacity={0.18} />
      <Label x={145} y={452} t={T("BỜ CŨ", "OLD BANK")} c={STEEL} s={32} />
      <Label x={630} y={452} t={T("BỜ MỚI", "NEW BANK")} c={DEF_HI} s={32} />
    </g>
  );
}
const DEF_DIM_FILL = "#10301f";

/* 10 — patches, some fitted, some not */
function Patchwork({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  const items: [string, string, boolean][] = [
    ["BTC", "bc1z", false],
    ["SOL", "Falcon", true],
    ["TRX", "2026", true],
    ["ETH", "—", false],
  ];
  return (
    <g>
      {items.map(([n, s, done], i) => {
        const x = 110 + i * 150;
        return (
          <g key={n} opacity={e > i / 6 ? 1 : 0.2}>
            <rect x={x} y={150} width={122} height={150} rx={12} fill={done ? DEF_DIM_FILL : "#2b2118"} stroke={done ? DEF : BRASS} strokeWidth={4} strokeDasharray={done ? undefined : "14 10"} />
            <text x={x + 61} y={212} fontSize={44} fill={done ? DEF_HI : BRASS_HI} textAnchor="middle" fontFamily="Archivo, sans-serif" fontWeight={800}>
              {n}
            </text>
            <text x={x + 61} y={252} fontSize={34} fill={MUTE} textAnchor="middle" fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={700}>
              {s}
            </text>
            {done ? (
              <path d={`M${x + 42} 274 l14 15 l26 -30`} fill="none" stroke={DEF_HI} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <Label x={x + 61} y={282} t={T("NHÁP", "DRAFT")} c={BRASS_HI} s={32} />
            )}
          </g>
        );
      })}
      <Label x={385} y={420} t={T("NƠI ĐÃ LẮP, NƠI CÒN BÀN", "SOME SHIPPED, SOME STILL TALKING")} c={MUTE} s={32} />
    </g>
  );
}

/* 11 — the same face twice, one of them generated */
function Faces({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  const head = (x: number, fake: boolean) => (
    <g>
      <rect x={x} y={130} width={210} height={230} rx={16} fill="#17242f" stroke={fake ? ATK : STEEL_D} strokeWidth={4} />
      <circle cx={x + 105} cy={222} r={58} fill="#3a4b5e" />
      <path d={`M${x + 42} 348 a63 63 0 0 1 126 0 z`} fill="#3a4b5e" />
      <circle cx={x + 85} cy={212} r={9} fill={PAPER} />
      <circle cx={x + 125} cy={212} r={9} fill={PAPER} />
      {fake && (
        <g opacity={e}>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={x + 4} y={170 + i * 62} width={202} height={7} fill={ATK_HI} opacity={0.75} />
          ))}
          <rect x={x + 40} y={366} width={130} height={32} rx={6} fill={ATK} />
          <text x={x + 105} y={390} fontSize={34} fill="#2a0b09" textAnchor="middle" fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={700}>
            {T("GIẢ", "FAKE")}
          </text>
        </g>
      )}
    </g>
  );
  return (
    <g>
      {head(130, false)}
      {head(420, true)}
      <Label x={235} y={398} t={T("THẬT", "REAL")} c={STEEL} s={32} />
      <Label x={380} y={434} t={T("VIDEO KHÔNG CÒN LÀ BẰNG CHỨNG", "A VIDEO CALL PROVES NOTHING")} c={MUTE} s={32} />
    </g>
  );
}

/* 12 — fewer victims, bigger losses */
function Funnel({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  return (
    <g>
      <path d="M130 130 h330 l-78 110 h-174 z" fill="#2b3b4d" stroke={STEEL} strokeWidth={3} />
      <rect x={252} y={240} width={86} height={70} fill="#2b3b4d" stroke={STEEL} strokeWidth={3} />
      {Array.from({ length: 9 }).map((_, i) => (
        <circle key={i} cx={160 + i * 34} cy={110} r={11} fill={i < 8 ? STEEL : "#2b3b4d"} opacity={i < 8 ? 1 : 0.3} />
      ))}
      <g opacity={e}>
        <rect x={262} y={322} width={66} height={90} rx={6} fill={ATK} />
        <rect x={262} y={322} width={66} height={14} rx={6} fill={ATK_HI} />
        <path d="M295 420 v26" stroke={ATK_HI} strokeWidth={7} strokeLinecap="round" />
      </g>
      <g opacity={e}>
        <rect x={470} y={160} width={200} height={54} rx={9} fill={ATK_DIM_FILL} stroke={ATK} strokeWidth={3} />
        <text x={570} y={196} fontSize={40} fill={ATK_HI} textAnchor="middle" fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={700}>
          +207%
        </text>
        <Label x={570} y={244} t={T("TIỀN MẤT", "LOSSES")} c={MUTE} s={32} />
        <rect x={470} y={278} width={200} height={54} rx={9} fill="#17242f" stroke={STEEL_D} strokeWidth={3} />
        <text x={570} y={314} fontSize={40} fill={DEF_HI} textAnchor="middle" fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={700}>
          −11%
        </text>
        <Label x={570} y={362} t={T("SỐ NẠN NHÂN", "VICTIMS")} c={MUTE} s={32} />
      </g>
    </g>
  );
}
const ATK_DIM_FILL = "#3a1614";

/* 13 — automated probing across many devices */
function Spider({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  const nodes: [number, number][] = [
    [180, 130],
    [320, 110],
    [470, 140],
    [610, 120],
    [150, 270],
    [300, 300],
    [460, 280],
    [620, 300],
    [250, 400],
    [530, 395],
  ];
  return (
    <g>
      {nodes.map((n, i) =>
        nodes.slice(i + 1).map((m, j) =>
          Math.hypot(n[0] - m[0], n[1] - m[1]) < 210 ? (
            <line key={`${i}-${j}`} x1={n[0]} y1={n[1]} x2={m[0]} y2={m[1]} stroke={ATK} strokeWidth={2.5} opacity={0.35 * e} />
          ) : null,
        ),
      )}
      {nodes.map((n, i) => (
        <g key={i}>
          <rect x={n[0] - 26} y={n[1] - 20} width={52} height={40} rx={6} fill="#17242f" stroke={e > i / 12 ? ATK : STEEL_D} strokeWidth={3} />
          <rect x={n[0] - 14} y={n[1] - 10} width={28} height={6} rx={3} fill={e > i / 12 ? ATK_HI : STEEL_D} />
        </g>
      ))}
      <g opacity={e}>
        <rect x={286} y={196} width={200} height={54} rx={9} fill={ATK} />
        <text x={386} y={232} fontSize={40} fill="#2a0b09" textAnchor="middle" fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={700}>
          {T("1.596 BTC", "1,596 BTC")}
        </text>
      </g>
      <Label x={386} y={434} t={T("7.300 ĐỊA CHỈ", "7,300 ADDRESSES")} c={MUTE} s={32} />
    </g>
  );
}

/* 14 — the honest balance */
function Scales({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  const tilt = -7 + 14 * e;
  return (
    <g>
      <rect x={366} y={160} width={16} height={210} fill={STEEL_D} />
      <path d="M322 400 h104 l-18 -30 h-68 z" fill={STEEL} />
      <g transform={`rotate(${tilt} 374 168)`}>
        <rect x={134} y={160} width={480} height={14} rx={7} fill={STEEL} />
        <g>
          <path d="M174 174 v44" stroke={STEEL_D} strokeWidth={5} />
          <rect x={94} y={218} width={160} height={78} rx={9} fill={ATK_DIM_FILL} stroke={ATK} strokeWidth={3} />
          <text x={174} y={266} fontSize={40} fill={ATK_HI} textAnchor="middle" fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={700}>
            26%
          </text>
        </g>
        <g>
          <path d="M574 174 v44" stroke={STEEL_D} strokeWidth={5} />
          <rect x={494} y={218} width={160} height={78} rx={9} fill={DEF_DIM_FILL} stroke={DEF} strokeWidth={3} />
          <text x={574} y={266} fontSize={40} fill={DEF_HI} textAnchor="middle" fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={700}>
            74%
          </text>
        </g>
      </g>
      <Label x={174} y={332} t={T("AI & LỪA ĐẢO MỚI", "AI & NEW SCAMS")} c={ATK_HI} s={32} />
      <Label x={574} y={332} t={T("NGUYÊN NHÂN CŨ", "OLD CAUSES")} c={DEF_HI} s={32} />
      <Label x={374} y={436} t={T("THIỆT HẠI NỬA ĐẦU 2026", "H1 2026 LOSSES")} c={MUTE} s={32} />
    </g>
  );
}

/* 15 — both lanes arriving at the same lock */
function Verdict({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  return (
    <g>
      <path d="M90 150 C 250 150, 290 380, 350 420" fill="none" stroke={ATK} strokeWidth={11} className="trace" strokeDasharray={420} strokeDashoffset={420 * (1 - e)} />
      <path d="M680 760 C 520 760, 470 520, 404 460" fill="none" stroke={DEF} strokeWidth={11} className="trace" strokeDasharray={420} strokeDashoffset={420 * (1 - e)} />
      <rect x={290} y={420} width={180} height={160} rx={18} fill="#6f5a37" />
      <rect x={298} y={428} width={164} height={144} rx={14} fill={BRASS} />
      <path d="M322 420 v-40 a56 56 0 0 1 112 0 v40" fill="none" stroke="#8c7244" strokeWidth={22} />
      <circle cx={380} cy={488} r={22} fill="#2a2016" />
      <path d="M369 506 h22 l-5 48 h-12 z" fill="#2a2016" />
      <g opacity={e}>
        <text x={60} y={118} fontSize={34} fill={ATK_HI} textAnchor="start" fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={600}>
          {T("TÍNH RA CHÌA", "COMPUTES THE KEY")}
        </text>
        <text x={700} y={806} fontSize={34} fill={DEF_HI} textAnchor="end" fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={600}>
          {T("DỤ BẠN ĐƯA CHÌA", "TALKS YOU INTO GIVING IT")}
        </text>
      </g>
      <Label x={380} y={672} t={T("CÙNG MỘT Ổ KHOÁ", "THE SAME LOCK")} c={BRASS_HI} s={36} />
    </g>
  );
}

/* 16 — what the machine is actually for: simulating a molecule */
function Molecule({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  const atoms: [number, number, number, string][] = [
    [300, 220, 40, "#4fd598"],
    [430, 180, 28, "#7fb6ff"],
    [430, 290, 28, "#7fb6ff"],
    [200, 160, 24, "#f3eee4"],
    [200, 300, 24, "#f3eee4"],
    [530, 240, 20, "#ffb86b"],
  ];
  return (
    <g>
      <rect x={70} y={96} width={300} height={300} rx={14} fill="#17242f" stroke={STEEL_D} strokeWidth={3} opacity={0.5} />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={86} y1={126 + i * 62} x2={354} y2={126 + i * 62} stroke="#223040" strokeWidth={2} opacity={0.5} />
      ))}
      <g opacity={e}>
        {atoms.slice(1).map((a, i) => (
          <line key={i} x1={300} y1={220} x2={a[0]} y2={a[1]} stroke={STEEL} strokeWidth={7} />
        ))}
        {atoms.map((a, i) => (
          <circle key={i} cx={a[0]} cy={a[1]} r={a[2]} fill={a[3]} stroke="#0f1419" strokeWidth={4} />
        ))}
      </g>
      <Label x={380} y={430} t={T("MÔ PHỎNG MỘT PHÂN TỬ", "SIMULATING A MOLECULE")} c={DEF_HI} s={32} />
    </g>
  );
}

/* 17 — many fragile scraps bundled into one steady unit */
function Fragile({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  return (
    <g>
      {Array.from({ length: 24 }).map((_, i) => {
        const x = 96 + (i % 8) * 36;
        const y = 150 + Math.floor(i / 8) * 38;
        const dead = i % 3 === 0;
        return <rect key={i} x={x} y={y} width={26} height={26} rx={5} fill={dead ? ATK_DIM_FILL : "#22313f"} stroke={dead ? ATK : STEEL_D} strokeWidth={2.5} />;
      })}
      <rect x={84} y={136} width={300} height={130} rx={12} fill="none" stroke={STEEL} strokeWidth={4} strokeDasharray="14 10" />
      <path d="M404 200 h66" stroke={DEF_HI} strokeWidth={7} strokeLinecap="round" markerEnd="" />
      <path d="M452 184 l22 16 l-22 16 z" fill={DEF_HI} />
      <g opacity={e}>
        <rect x={500} y={150} width={130} height={130} rx={14} fill={DEF_DIM_FILL} stroke={DEF} strokeWidth={5} />
        <path d="M530 216 l22 24 l44 -56" fill="none" stroke={DEF_HI} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Label x={214} y={316} t={T("NHIỀU MẨU HAY HỎNG", "MANY FLAKY SCRAPS")} c={MUTE} s={30} />
      <Label x={578} y={316} t={T("1 ĐƠN VỊ TÍNH", "1 STEADY UNIT")} c={DEF_HI} s={30} />
      <Label x={380} y={414} t={T("GỘP LẠI MỚI DÙNG ĐƯỢC", "ONLY BUNDLED DOES IT WORK")} c={MUTE} s={30} />
    </g>
  );
}

/* 18 — the same lock sits on far more than crypto */
function World({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  const left: [string, string][] = [
    [T("Ngân hàng", "Banking"), "#7fb6ff"],
    [T("Trang web", "The web"), "#4fd598"],
    [T("Chữ ký số", "e-Signatures"), "#ffb86b"],
  ];
  const right: [string, string][] = [
    [T("Hồ sơ y tế", "Health records"), "#ff8d82"],
    [T("Cập nhật máy", "Updates"), "#d0a7ff"],
    [T("Crypto", "Crypto"), BRASS_HI],
  ];
  const row = (name: string, c: string, i: number, side: -1 | 1) => {
    const y = 150 + i * 108;
    const x = side < 0 ? 40 : 470;
    const edge = side < 0 ? x + 250 : x;
    return (
      <g key={side + name} opacity={e > i / 9 ? 1 : 0.15}>
        <rect x={x} y={y} width={250} height={66} rx={11} fill="#17242f" stroke={c} strokeWidth={3} />
        <text x={x + 125} y={y + 43} fontSize={30} textAnchor="middle" fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={600} fill={c}>
          {name}
        </text>
        <line x1={edge} y1={y + 33} x2={side < 0 ? 330 : 430} y2={y + 33} stroke={c} strokeWidth={3} opacity={0.55} />
      </g>
    );
  };
  return (
    <g>
      {left.map(([n, c], i) => row(n, c, i, -1))}
      {right.map(([n, c], i) => row(n, c, i, 1))}
      <rect x={330} y={222} width={100} height={92} rx={14} fill="#6f5a37" />
      <rect x={336} y={228} width={88} height={80} rx={11} fill={BRASS} />
      <path d="M350 222 v-26 a30 30 0 0 1 60 0 v26" fill="none" stroke="#8c7244" strokeWidth={15} />
      <circle cx={380} cy={262} r={13} fill="#2a2016" />
      <path d="M373 274 h14 l-3 26 h-8 z" fill="#2a2016" />
      <Label x={380} y={434} t={T("CÙNG MỘT KIỂU KHOÁ", "ALL ONE KIND OF LOCK")} c={BRASS_HI} s={32} />
    </g>
  );
}

/* 19 — the written deadlines */
function Deadline({ k }: { k: number }) {
  const T = useT();
  const e = ease(k);
  const marks: [string, string, string][] = [
    ["2026", T("Hôm nay", "Today"), STEEL],
    ["2030", T("Hệ trọng yếu xong", "Critical systems done"), "#ffb86b"],
    ["2031", T("Chữ ký số xong", "Signatures done"), "#ffb86b"],
    ["2035", T("Cấm hẳn khoá cũ", "Old locks banned"), ATK_HI],
  ];
  return (
    <g>
      <line x1={110} y1={250} x2={660} y2={250} stroke={STEEL_D} strokeWidth={6} />
      {marks.map(([y, lab, c], i) => {
        const x = 130 + i * 180;
        const up = i % 2 === 0;
        return (
          <g key={y} opacity={e > i / 9 ? 1 : 0.18}>
            <line x1={x} y1={250} x2={x} y2={up ? 190 : 310} stroke={c} strokeWidth={5} />
            <circle cx={x} cy={250} r={13} fill={c} stroke="#0f1419" strokeWidth={4} />
            <text x={x} y={up ? 174 : 348} fontSize={40} textAnchor="middle" fontFamily="Archivo, sans-serif" fontWeight={800} fill={c}>
              {y}
            </text>
            <text x={x} y={up ? 142 : 380} fontSize={26} textAnchor="middle" fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={600} fill={MUTE}>
              {lab}
            </text>
          </g>
        );
      })}
      <Label x={385} y={440} t={T("LỊCH ĐÃ VIẾT THÀNH VĂN BẢN", "A DEADLINE IN WRITING")} c={MUTE} s={30} />
    </g>
  );
}

const MAP: Record<Kind, (p: { k: number }) => React.ReactElement> = {
  lock: Lock,
  maze: Maze,
  fingerprint: Fingerprint,
  bars: Bars,
  falling: Falling,
  robot: Robot,
  wallets: Wallets,
  harvest: Harvest,
  bridge: Bridge,
  patchwork: Patchwork,
  faces: Faces,
  funnel: Funnel,
  spider: Spider,
  scales: Scales,
  verdict: Verdict,
  molecule: Molecule,
  fragile: Fragile,
  world: World,
  deadline: Deadline,
};

export default function ArtCell({ kind, k }: { kind: Kind; k: number }) {
  const C = MAP[kind];
  return <C k={k} />;
}
