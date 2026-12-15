"use client";
/**
 * The blueprint: everything drawn in world units. The camera (viewBox) and the flashlight live in Stage.
 * `flat` is the screen whose state is shown (cover = 0); `ppu` = screen pixels per world unit, used to keep
 * every label at least ~15px on screen whatever the zoom.
 */
import { memo } from "react";
import { ROOMS, BUILDING, AD, JOB, WANTED, CHAINS, doorY, DOOR_X, NET_LANES, NET_X, GATE, WORLD, at, type RoomKey } from "@/data/map";
import type { Lang } from "@/lib/i18n";

const CY = "#7cc4ef"; // blueprint line
const CY2 = "#a9d8f5"; // labels
const RED = "#ff4545";
const YEL = "#f0b90b";
const GRN = "#3ddc84";

type P = { flat: number; lang: Lang; ppu: number; scene: string; wide: boolean };

function Laptop({ x, y, state, fs, label }: { x: number; y: number; state: "ok" | "bad" | "new"; fs: number; label?: string }) {
  const c = state === "bad" ? RED : state === "new" ? GRN : CY;
  return (
    <g>
      {state === "bad" && <circle cx={x} cy={y} r={70} fill={RED} opacity={0.14} className="pulse" />}
      <rect x={x - 42} y={y - 34} width={84} height={54} rx={5} fill="#0b1b33" stroke={c} strokeWidth={4} />
      <rect x={x - 54} y={y + 22} width={108} height={9} rx={3} fill={c} />
      {state === "bad" && <path d={`M${x - 16} ${y - 18} l32 22 M${x + 16} ${y - 18} l-32 22`} stroke={RED} strokeWidth={5} strokeLinecap="round" />}
      {state === "new" && <path d={`M${x - 16} ${y - 6} l11 11 l20 -22`} stroke={GRN} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {label && (
        <text x={x} y={y + 31 + fs * 1.25} textAnchor="middle" fontSize={fs} fill={c} className="mono" fontWeight={600}>
          {label}
        </text>
      )}
    </g>
  );
}

function Key({ x, y, s = 1, c = YEL, broken = false }: { x: number; y: number; s?: number; c?: string; broken?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={0} r={14} fill="none" stroke={c} strokeWidth={6} />
      {broken ? (
        <>
          <path d="M14 0 h14" stroke={c} strokeWidth={6} />
          <path d="M38 0 h20 v12 M50 0 v9" stroke={c} strokeWidth={6} fill="none" transform="rotate(14 38 0)" />
        </>
      ) : (
        <path d="M14 0 h44 v12 M46 0 v9" stroke={c} strokeWidth={6} fill="none" />
      )}
    </g>
  );
}

/** a hooded, faceless figure standing at (x, y) = its feet */
function Shadow({ x, y, named, fs, lang }: { x: number; y: number; named: boolean; fs: number; lang: Lang }) {
  return (
    <g transform={`translate(${x} ${y})`} className="shadowfig">
      <ellipse cx={0} cy={0} rx={46} ry={10} fill="#000" opacity={0.6} />
      <path d="M-34 0 C-38 -40 -30 -70 -22 -84 C-34 -96 -30 -132 0 -138 C30 -132 34 -96 22 -84 C30 -70 38 -40 34 0 Z" fill="#05070c" stroke={RED} strokeWidth={3.5} />
      <path d="M-14 -112 C-12 -124 12 -124 14 -112 C12 -100 -12 -100 -14 -112 Z" fill="#000" />
      {named && (
        <text x={0} y={fs * 1.3} textAnchor="middle" fontSize={fs} fill={RED} className="mono" fontWeight={700}>
          TraderTraitor
        </text>
      )}
      {!named && (
        <text x={0} y={-150} textAnchor="middle" fontSize={fs * 1.3} fill={RED} className="mono" fontWeight={700} opacity={0.9}>
          ?
        </text>
      )}
      <title>{lang === "vi" ? "Kẻ trộm" : "The thief"}</title>
    </g>
  );
}

function Blueprint({ flat, lang, ppu, scene, wide }: P) {
  const fs = (b: number) => Math.max(b, 15.5 / ppu);
  const detail = 15.5 / ppu <= 26; // zoomed in enough for the small print
  const vi = lang === "vi";
  const L = (a: string, b: string) => (vi ? a : b);

  // laptop states
  const aState: "ok" | "bad" | "new" = flat < at(1, 0) ? "ok" : flat === at(1, 0) ? "bad" : flat < at(3, 1) ? "new" : "bad";
  const bState = flat < at(2, 2) ? "ok" : "bad";
  const cState = flat < at(3, 1) ? "ok" : "bad";
  // vault fill (share of coins showing)
  const fill = flat < at(5, 0) ? 1 : flat === at(5, 0) ? 0.82 : flat < at(6, 1) ? 0.08 : 0.98;
  const doorsOpen = flat < at(5, 0) ? 0 : flat === at(5, 0) ? 3 : 10;
  const flowing = flat === at(5, 0) || flat === at(5, 1);
  const nets = flat >= at(6, 0);
  const named = flat >= at(7, 0);
  const fogLabels = flat >= at(7, 1);
  const backLine = flat >= at(7, 2);
  const gateClosed = flat >= at(5, 0) && flat < at(6, 2);
  const safuLevel = flat < at(6, 1) ? 1 : flat < at(8, 0) ? 0.62 : 0.5;
  const lit = (k: RoomKey) => {
    const order: Record<RoomKey, number> = { A: at(1, 0), B: at(2, 0), AI: at(3, 1), C: at(3, 1), SIGN: at(4, 1), VAULT: at(4, 2), SAFU: at(6, 1) };
    return flat >= order[k];
  };

  const coins: [number, number][] = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) coins.push([1490 + c * 62, 1250 - r * 62]);
  const nCoins = Math.round(coins.length * fill);

  return (
    <g>
      <defs>
        <pattern id="g1" width={40} height={40} patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#163657" strokeWidth={1} />
        </pattern>
        <pattern id="g2" width={200} height={200} patternUnits="userSpaceOnUse">
          <rect width={200} height={200} fill="url(#g1)" />
          <path d="M200 0H0V200" fill="none" stroke="#1f4a75" strokeWidth={2} />
        </pattern>
        <pattern id="net" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0H18M0 0V18" stroke={GRN} strokeWidth={3} />
        </pattern>
        <filter id="blur40" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={40} />
        </filter>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={6} result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect x={-2000} y={-2000} width={WORLD.w + 4000} height={WORLD.h + 4000} fill="#07111f" />
      <rect x={-2000} y={-2000} width={WORLD.w + 4000} height={WORLD.h + 4000} fill="url(#g2)" />

      {/* outside, left: the street */}
      <text x={40} y={120} fontSize={fs(26)} fill={CY2} className="mono" fontWeight={600} opacity={0.8}>
        {L("NGOÀI ĐƯỜNG · INTERNET", "THE STREET · INTERNET")}
      </text>
      <g opacity={scene === "ad" ? 1 : 0.75}>
        <rect x={AD.x} y={AD.y} width={AD.w} height={AD.h} rx={8} fill="#0c1d36" stroke={scene === "ad" ? RED : CY} strokeWidth={4} filter={scene === "ad" ? "url(#glow)" : undefined} />
        <text x={AD.x + 18} y={AD.y + fs(24) + 14} fontSize={fs(24)} fill={CY2} className="mono" fontWeight={700}>
          {L("QUẢNG CÁO", "SEARCH AD")}
        </text>
        {detail && (
          <>
            <text x={AD.x + 18} y={AD.y + fs(24) * 2 + 34} fontSize={fs(22)} fill="#fff">
              {L("Công cụ AI viết code", "AI coding tool")}
            </text>
            <text x={AD.x + 18} y={AD.y + fs(24) * 3 + 44} fontSize={fs(22)} fill={scene === "ad" ? RED : "#fff"} fontWeight={700}>
              {L("↓ Tải Homebrew", "↓ Get Homebrew")}
            </text>
          </>
        )}
      </g>
      <g opacity={scene === "recruit" || scene === "interview" ? 1 : 0.75}>
        <rect x={JOB.x} y={JOB.y} width={JOB.w} height={JOB.h} rx={8} fill="#0c1d36" stroke={scene === "recruit" || scene === "interview" ? RED : CY} strokeWidth={4} />
        <text x={JOB.x + 18} y={JOB.y + fs(24) + 14} fontSize={fs(24)} fill={CY2} className="mono" fontWeight={700}>
          {L("TUYỂN DỤNG", "JOB BOARD")}
        </text>
        {detail && (
          <>
            <text x={JOB.x + 18} y={JOB.y + fs(24) * 2 + 34} fontSize={fs(22)} fill="#fff">
              {L("Việc lương cao", "High-paying role")}
            </text>
            <text x={JOB.x + 18} y={JOB.y + fs(24) * 3 + 44} fontSize={fs(22)} fill="#fff">
              {L("Ứng tuyển ngay →", "Apply now →")}
            </text>
          </>
        )}
      </g>
      {(scene === "recruit" || scene === "interview") && (
        <g className="fadein">
          {[
            { y: 790, t: L("“Giám đốc dự án”", "“Project director”"), show: true },
            { y: 860, t: L("“Nhân sự”", "“HR”"), show: scene === "interview" },
            { y: 930, t: L("“CEO” · qua app chat", "“CEO” · on a chat app"), show: scene === "interview" },
          ]
            .filter((b) => b.show)
            .map((b, i) => (
              <g key={i}>
                <rect x={60} y={b.y - fs(22) - 12} width={fs(22) * 11.5} height={fs(22) + 26} rx={14} fill="#1a0d12" stroke={RED} strokeWidth={3} />
                <text x={78} y={b.y} fontSize={fs(22)} fill="#ffd4d4" fontWeight={600}>
                  {b.t}
                </text>
              </g>
            ))}
        </g>
      )}

      {/* the building */}
      <rect x={BUILDING.x} y={BUILDING.y} width={BUILDING.w} height={BUILDING.h} fill="#091629" stroke={CY} strokeWidth={8} />
      <rect x={BUILDING.x + 14} y={BUILDING.y + 14} width={BUILDING.w - 28} height={BUILDING.h - 28} fill="none" stroke={CY} strokeWidth={2} opacity={0.5} />
      <text x={BUILDING.x} y={BUILDING.y - 22} fontSize={fs(26)} fill={CY2} className="mono" fontWeight={600} opacity={0.85}>
        {L("TOÀ NHÀ BINANCE · BẢN VẼ MINH HOẠ", "THE BINANCE BUILDING · ILLUSTRATIVE PLAN")}
      </text>
      {/* side doors on the left wall */}
      <rect x={BUILDING.x - 6} y={300} width={12} height={60} fill="#07111f" />
      <rect x={BUILDING.x - 6} y={1170} width={12} height={60} fill="#07111f" />

      {(Object.keys(ROOMS) as RoomKey[]).map((k) => {
        const r = ROOMS[k];
        const on = lit(k);
        return (
          <g key={k}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={on ? "#0e2140" : "#0a1830"} stroke={CY} strokeWidth={4} />
            <text x={r.x + 18} y={r.y + fs(24) + 10} fontSize={fs(24)} fill={CY2} className="mono" fontWeight={700}>
              {vi ? r.vi : r.en}
            </text>
          </g>
        );
      })}

      {/* laptops */}
      <Laptop x={600} y={330} state={aState} fs={fs(20)} label={aState === "new" ? L("máy mới", "new laptop") : undefined} />
      <Laptop x={620} y={1100} state={bState} fs={fs(20)} />
      <Laptop x={1130} y={300} state={cState} fs={fs(20)} />
      {scene === "staff" && (
        <g className="fadein">
          <Key x={560} y={240} />
          <Key x={580} y={1010} />
          <Key x={1090} y={210} />
        </g>
      )}

      {/* org map: who does what */}
      {scene === "orgmap" && (
        <g className="fadein" fill="none">
          <path d="M650 360 C800 600 700 900 640 1050" stroke={RED} strokeWidth={3} strokeDasharray="10 10" />
          <path d="M650 320 C800 240 1000 220 1090 280" stroke={RED} strokeWidth={3} strokeDasharray="10 10" />
          {[[700, 760], [900, 220]].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={30} fill="#1a0d12" stroke={RED} strokeWidth={3} />
              <text x={x} y={y + 11} textAnchor="middle" fontSize={32} fill={RED} fontWeight={800}>
                ?
              </text>
            </g>
          ))}
          <text x={450} y={492} fontSize={fs(22)} fill="#ffd4d4" fontWeight={600}>
            {L("ai làm việc gì?", "who does what?")}
          </text>
        </g>
      )}

      {/* the assignment zip */}
      {(scene === "assignment") && (
        <g className="fadein">
          <path d="M470 1170 h70 l20 20 v80 h-90 z" fill="#1a0d12" stroke={RED} strokeWidth={4} />
          <text x={575} y={1240} fontSize={fs(20)} fill="#ffd4d4" className="mono" fontWeight={600}>
            {L("bai-test.zip", "assignment.zip")}
          </text>
        </g>
      )}
      {scene === "dormant" && (
        <g className="fadein">
          <path d="M520 1210 q100 -60 200 0 q-100 60 -200 0z" fill="none" stroke={RED} strokeWidth={4} />
          <circle cx={620} cy={1210} r={16} fill={RED} className="pulse" />
          <text x={620} y={1270} textAnchor="middle" fontSize={fs(20)} fill="#ffd4d4" fontWeight={600}>
            {L("đang quan sát…", "watching…")}
          </text>
        </g>
      )}

      {/* AI hub */}
      <g>
        {[[640, 360], [620, 1100], [1130, 300]].map(([x, y], i) => (
          <path key={i} d={`M1130 710 L${x} ${y}`} stroke={flat >= at(3, 1) ? RED : CY} strokeWidth={flat >= at(3, 1) ? 4 : 2} strokeDasharray="12 10" opacity={flat >= at(3, 1) ? 0.9 : 0.45} className={scene === "aitool" ? "dash" : undefined} />
        ))}
        <circle cx={1130} cy={710} r={54} fill="#0b1b33" stroke={flat >= at(3, 1) ? RED : CY} strokeWidth={5} />
        <text x={1130} y={724} textAnchor="middle" fontSize={40} fill={flat >= at(3, 1) ? RED : CY2} fontWeight={800}>
          AI
        </text>
      </g>

      {/* token */}
      {scene === "token" && (
        <g className="fadein">
          <rect x={690} y={392} width={130} height={84} rx={10} fill="#2a2108" stroke={YEL} strokeWidth={4} filter="url(#glow)" />
          <rect x={704} y={408} width={36} height={26} rx={4} fill={YEL} />
          <text x={755} y={466} textAnchor="middle" fontSize={fs(18)} fill={YEL} className="mono" fontWeight={700}>
            {L("THẺ QUYỀN", "PASS")}
          </text>
        </g>
      )}

      {/* container in C's room */}
      {(scene === "container") && (
        <g className="fadein">
          <rect x={1215} y={250} width={100} height={90} fill="#1a0d12" stroke={RED} strokeWidth={4} />
          <path d="M1215 280 h100 M1215 310 h100" stroke={RED} strokeWidth={2} />
          <text x={1130} y={410} textAnchor="middle" fontSize={fs(22)} fill="#ffd4d4" className="mono" fontWeight={700}>
            00:15 → 02:56
          </text>
        </g>
      )}

      {/* signing machine */}
      <g>
        <rect x={1560} y={300} width={170} height={120} rx={10} fill="#0b1b33" stroke={flat >= at(4, 1) ? RED : CY} strokeWidth={5} />
        <text x={1645} y={372} textAnchor="middle" fontSize={fs(22)} fill={CY2} className="mono" fontWeight={700}>
          {L("MÁY KÝ", "SIGNER")}
        </text>
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={scene === "signer" ? 1 : 0.7}>
            <Key x={1500 + i * 95} y={230} s={0.8} c={scene === "signer" ? YEL : "#c9a227"} />
          </g>
        ))}
        {scene === "signer" && (
          <path d="M1525 250 L1600 300 M1620 250 L1645 300 M1715 250 L1690 300" stroke={YEL} strokeWidth={3} strokeDasharray="6 6" className="dash" />
        )}
        {scene === "fifty" && (
          <g className="fadein">
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(${1560 + i * 14} ${440 + i * 10})`}>
                <rect width={110} height={70} fill="#f4efe3" stroke="#000" strokeWidth={2} />
                <circle cx={78} cy={36} r={20} fill="none" stroke={RED} strokeWidth={5} />
              </g>
            ))}
            <text x={1752} y={430} fontSize={92} fill={RED} fontWeight={800} filter="url(#glow)">
              50
            </text>
          </g>
        )}
        {scene === "nokey" && (
          <g className="fadein">
            <Key x={1610} y={620} s={1.3} c={RED} broken />
          </g>
        )}
      </g>

      {/* vault */}
      <g>
        {coins.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={24} fill={i < nCoins ? YEL : "none"} stroke={i < nCoins ? "#8a6a06" : "#3b4a60"} strokeWidth={3} strokeDasharray={i < nCoins ? undefined : "6 6"} opacity={i < nCoins ? 0.95 : 0.7} />
        ))}
        {fill < 0.5 && (
          <text x={1700} y={900} textAnchor="middle" fontSize={fs(40)} fill={RED} fontWeight={800} className="mono">
            {L("TRỐNG", "EMPTY")}
          </text>
        )}
        {fill > 0.9 && flat >= at(6, 1) && (
          <text x={1700} y={900} textAnchor="middle" fontSize={fs(34)} fill={GRN} fontWeight={800} className="mono">
            {L("ĐÃ BÙ 98%", "98% REFILLED")}
          </text>
        )}
      </g>

      {/* doors + lanes */}
      {CHAINS.map((c, i) => {
        const y = doorY(i);
        const open = i < doorsOpen;
        return (
          <g key={c}>
            <line x1={DOOR_X} y1={y} x2={2420} y2={y} stroke={open ? RED : "#294a6e"} strokeWidth={open ? 4 : 2} strokeDasharray={open ? undefined : "6 10"} opacity={open ? 0.85 : 0.6} />
            <rect x={DOOR_X - 10} y={y - 20} width={20} height={40} fill={open ? RED : "#0b1b33"} stroke={open ? RED : CY} strokeWidth={3} />
            {!wide && <text x={2056} y={y - 9} fontSize={fs(19)} fill={open ? "#ffd4d4" : CY2} className="mono" fontWeight={600}>
              {c}
            </text>}
            {open && flowing && (
              <g className="flow" style={{ animationDelay: `${-i * 0.23}s` }}>
                {[0, 1, 2].map((j) => (
                  <circle key={j} cx={DOOR_X + 40 + j * 120} cy={y} r={9} fill={YEL} />
                ))}
              </g>
            )}
          </g>
        );
      })}
      {nets &&
        NET_LANES.map((i) => (
          <g key={i} className="fadein">
            <rect x={NET_X - 28} y={doorY(i) - 26} width={56} height={52} fill="url(#net)" stroke={GRN} strokeWidth={3} />
          </g>
        ))}
      {nets && !wide && (
        <text x={NET_X - 60} y={doorY(9) + 70} fontSize={fs(20)} fill={GRN} fontWeight={700}>
          {L("Lưới: Tether, Circle…", "Nets: Tether, Circle…")}
        </text>
      )}
      {backLine && (
        <g className="fadein">
          <path d={`M${NET_X} ${doorY(5) + 26} C2100 1360 1900 1380 1760 1300`} fill="none" stroke={GRN} strokeWidth={5} strokeDasharray="14 10" className="dash" />
          {!wide && <text x={1820} y={1450} fontSize={fs(22)} fill={GRN} fontWeight={700}>
            {L("27,8 triệu USD1 quay về", "27.8M USD1 returned")}
          </text>}
        </g>
      )}

      {/* SAFU */}
      <g>
        <rect x={980} y={1080} width={300} height={56} rx={6} fill="#0b1b33" stroke={YEL} strokeWidth={3} />
        <rect x={984} y={1084} width={292 * safuLevel} height={48} rx={4} fill={YEL} opacity={0.85} />
        {flat >= at(8, 0) && !wide && (
          <text x={980} y={1190} fontSize={fs(22)} fill={YEL} className="mono" fontWeight={700}>
            {L("500 triệu / mục tiêu 1 tỷ $", "$500M / $1bn target")}
          </text>
        )}
        {scene === "refill" && (
          <g className="fadein">
            <path d="M1290 1110 C1360 1110 1380 1000 1440 990" fill="none" stroke={GRN} strokeWidth={6} markerEnd="" className="dash" strokeDasharray="16 10" />
            <text x={980} y={1190} fontSize={fs(22)} fill={GRN} fontWeight={700}>
              {L("SAFU + bảo hiểm + tiền công ty", "SAFU + insurance + company money")}
            </text>
          </g>
        )}
      </g>

      {/* customers' gate */}
      <g>
        <rect x={GATE.x - 70} y={GATE.y - 12} width={140} height={24} fill={gateClosed ? RED : GRN} />
        <text x={GATE.x} y={GATE.y - 30} textAnchor="middle" fontSize={fs(20)} fill={gateClosed ? "#ffd4d4" : "#c9f5dc"} className="mono" fontWeight={700}>
          {gateClosed ? L("RÚT TIỀN: ĐÓNG", "WITHDRAWALS: CLOSED") : L("CỬA RÚT TIỀN", "WITHDRAWAL GATE")}
        </text>
        {scene === "gates" && (
          <g className="fadein">
            {[
              [L("30/10 · đóng", "30 Oct · closed"), RED],
              [L("1/11 · Bitcoin", "1 Nov · Bitcoin"), YEL],
              [L("14/11 · 87 mạng", "14 Nov · 87 networks"), YEL],
              [L("26/11 · gần đủ", "26 Nov · nearly all"), GRN],
            ].map(([t, c], i) => (
              <g key={i}>
                <circle cx={1440 + i * 135} cy={1460} r={10} fill={c} />
                <text x={1440 + i * 135} y={1460 + fs(18) + 16} textAnchor="middle" fontSize={fs(18)} fill={c} fontWeight={700}>
                  {t}
                </text>
              </g>
            ))}
          </g>
        )}
      </g>

      {/* wanted board */}
      <g>
        <rect x={WANTED.x} y={WANTED.y} width={WANTED.w} height={WANTED.h} fill="#e9e1cc" stroke="#000" strokeWidth={4} transform={`rotate(-3 ${WANTED.x + 135} ${WANTED.y + 190})`} />
        <g transform={`rotate(-3 ${WANTED.x + 135} ${WANTED.y + 190})`}>
          <text x={WANTED.x + 135} y={WANTED.y + 50} textAnchor="middle" fontSize={fs(30)} fill="#1b1b1b" fontWeight={800} className="mono">
            {L("TRUY TÌM", "WANTED")}
          </text>
          <path d={`M${WANTED.x + 95} ${WANTED.y + 260} C${WANTED.x + 92} ${WANTED.y + 210} ${WANTED.x + 100} ${WANTED.y + 180} ${WANTED.x + 110} ${WANTED.y + 168} C${WANTED.x + 96} ${WANTED.y + 150} ${WANTED.x + 100} ${WANTED.y + 100} ${WANTED.x + 135} ${WANTED.y + 92} C${WANTED.x + 170} ${WANTED.y + 100} ${WANTED.x + 174} ${WANTED.y + 150} ${WANTED.x + 160} ${WANTED.y + 168} C${WANTED.x + 170} ${WANTED.y + 180} ${WANTED.x + 178} ${WANTED.y + 210} ${WANTED.x + 175} ${WANTED.y + 260} Z`} fill="#1b1b1b" />
          {named ? (
            <>
              <text x={WANTED.x + 135} y={WANTED.y + 300} textAnchor="middle" fontSize={fs(22)} fill="#b3121b" fontWeight={800} className="mono">
                TRADERTRAITOR
              </text>
              <text x={WANTED.x + 135} y={WANTED.y + 300 + fs(20) + 12} textAnchor="middle" fontSize={fs(20)} fill="#1b1b1b" fontWeight={700}>
                {L("Triều Tiên · FBI 31/10", "North Korea · FBI 31 Oct")}
              </text>
            </>
          ) : (
            <rect x={WANTED.x + 40} y={WANTED.y + 282} width={190} height={30} fill="#1b1b1b" />
          )}
        </g>
      </g>

      {/* fog */}
      <g className="fogdrift" opacity={fogLabels ? 0.75 : 0.45}>
        <circle cx={2330} cy={850} r={120} fill="#5a6b84" filter="url(#blur40)" />
        <circle cx={2280} cy={1080} r={150} fill="#4b5a70" filter="url(#blur40)" />
        <circle cx={2360} cy={1280} r={110} fill="#5a6b84" filter="url(#blur40)" />
      </g>
      {fogLabels && !wide && (
        <g className="fadein">
          <text x={2210} y={880} fontSize={fs(22)} fill="#e6eef7" fontWeight={700}>THORChain</text>
          <text x={2210} y={880 + fs(22) + 8} fontSize={fs(18)} fill="#e6eef7">{L("> 600 tr $", "> $600M")}</text>
          <text x={2210} y={1100} fontSize={fs(22)} fill="#e6eef7" fontWeight={700}>coinjoin</text>
          <text x={2210} y={1100 + fs(22) + 8} fontSize={fs(18)} fill="#e6eef7">{L("≈ 342 tr $", "≈ $342M")}</text>
        </g>
      )}
      {flat >= at(5, 1) && (
        <g>
          <rect x={2160} y={1330} width={120} height={80} rx={8} fill="#2a2108" stroke={YEL} strokeWidth={4} />
          <path d="M2160 1360 h120" stroke={YEL} strokeWidth={3} />
          <rect x={2208} y={1350} width={24} height={24} rx={4} fill={YEL} />
          {flat >= at(7, 1) && !wide && (
            <text x={2150} y={1450} fontSize={fs(19)} fill={YEL} fontWeight={700}>
              {L("18.270 BTC · nằm im", "18,270 BTC · parked")}
            </text>
          )}
        </g>
      )}
    </g>
  );
}

export default memo(Blueprint);
export { Shadow };
