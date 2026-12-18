"use client";
/**
 * The world: one long sheet of engineering paper. An attack lane on top, a
 * defence lane below, a story axis between them. Every screen is a marker
 * pinned to one lane; only the markers near the camera are drawn.
 */
import { useI18n } from "@/lib/i18n";
import { chapters, cover, ui } from "@/data/story";
import ArtCell from "./Art";

export const STEP = 980;
export const X0 = 460;
export const CELL_W = 760;
export const CELL_H = 470;
export const LANE_A_Y = 50;
export const AXIS_Y = 580;
export const LANE_D_Y = 640;
export const WORLD_H = 1140;

export type Stop = { ci: number; si: number; x: number; lane: "attack" | "defense" | "both"; y: number; h: number };

const laneY = (lane: Stop["lane"]) => (lane === "attack" ? LANE_A_Y : lane === "defense" ? LANE_D_Y : LANE_A_Y);
const laneH = (lane: Stop["lane"]) => (lane === "both" ? 850 : CELL_H);

export const STOPS: Stop[] = [
  { ci: -1, si: 0, x: X0, lane: "both" as const, y: LANE_A_Y, h: laneH("both") },
  ...chapters.flatMap((c, ci) =>
    c.screens.map((s, si) => ({
      ci,
      si,
      x: 0,
      lane: s.lane,
      y: laneY(s.lane),
      h: laneH(s.lane),
    })),
  ),
].map((s, i) => ({ ...s, x: X0 + i * STEP }));

export const WORLD_W = X0 * 2 + (STOPS.length - 1) * STEP;

/** where each chapter's first stop sits, for the big ghost chapter label */
const chapterX = chapters.map((_, ci) => {
  const i = STOPS.findIndex((s) => s.ci === ci);
  return STOPS[i].x;
});

/* The two curves. Attack falls (cheaper); defence climbs slowly (more built). */
const curve = (lane: "attack" | "defense") => {
  const n = 9;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = 40 + t * (WORLD_W - 80);
    const y =
      lane === "attack"
        ? LANE_A_Y + 90 + Math.pow(t, 0.72) * 300
        : LANE_D_Y + CELL_H - 30 - Math.pow(t, 1.9) * 250;
    pts.push(`${Math.round(x)} ${Math.round(y)}`);
  }
  return `M${pts.join(" L")}`;
};
const ATTACK_D = curve("attack");
const DEFENSE_D = curve("defense");

export default function Track({ shownIdx, k }: { shownIdx: number; k: number }) {
  const { lang } = useI18n();
  const u = ui[lang];
  const near = (i: number) => Math.abs(i - shownIdx) <= 2;

  return (
    <svg width={WORLD_W} height={WORLD_H} viewBox={`0 0 ${WORLD_W} ${WORLD_H}`} aria-hidden>
      <rect x={0} y={LANE_A_Y - 10} width={WORLD_W} height={CELL_H + 20} fill="rgba(224,50,44,0.05)" />
      <rect x={0} y={LANE_D_Y - 10} width={WORLD_W} height={CELL_H + 20} fill="rgba(31,138,91,0.06)" />

      {/* ghost chapter names printed on the paper */}
      {chapters.map((c, ci) => (
        <text
          key={c.id}
          x={chapterX[ci] - 300}
          y={c.lane === "defense" ? LANE_D_Y + 150 : LANE_A_Y + 150}
          fontSize={170}
          fontFamily="Archivo, sans-serif"
          fontWeight={800}
          fill="#ffffff"
          opacity={0.04}
        >
          {c.num}
        </text>
      ))}

      {/* the two lanes, drawn faintly on the paper; the readable version lives in the Gauge */}
      <path d={ATTACK_D} fill="none" stroke="#e0322c" strokeWidth={7} className="trace" opacity={0.16} />
      <path d={DEFENSE_D} fill="none" stroke="#1f8a5b" strokeWidth={7} className="trace" opacity={0.16} />

      {/* the story axis */}
      <line x1={0} y1={AXIS_Y} x2={WORLD_W} y2={AXIS_Y} stroke="#3a4c5e" strokeWidth={4} />
      <text x={60} y={AXIS_Y - 22} fontSize={36} fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={700} fill="#e0322c" letterSpacing="0.14em">
        {u.attack.toUpperCase()}
      </text>
      <text x={60} y={AXIS_Y + 46} fontSize={36} fontFamily="Be Vietnam Pro, system-ui, sans-serif" fontWeight={700} fill="#1f8a5b" letterSpacing="0.14em">
        {u.defense.toUpperCase()}
      </text>

      {STOPS.map((s, i) => {
        if (s.lane === "both") return null;
        const sc = s.ci < 0 ? null : chapters[s.ci].screens[s.si];
        const active = i === shownIdx;
        const on = s.lane === "attack" ? "#ff6b5e" : s.lane === "defense" ? "#4fd598" : "#f3eee4";
        return (
          <g key={i}>
            <line
              x1={s.x}
              y1={s.lane === "defense" ? AXIS_Y : AXIS_Y - 46}
              x2={s.x}
              y2={s.lane === "defense" ? AXIS_Y + 46 : AXIS_Y}
              stroke={active ? on : "#3a4c5e"}
              strokeWidth={active ? 6 : 3}
            />
            <circle cx={s.x} cy={AXIS_Y} r={active ? 15 : 9} fill={active ? on : "#22313f"} stroke="#0f1419" strokeWidth={4} />
            <text
              x={s.x}
              y={s.lane === "defense" ? AXIS_Y - 26 : AXIS_Y + 66}
              fontSize={34}
              textAnchor="middle"
              fontFamily="Be Vietnam Pro, system-ui, sans-serif"
              fontWeight={700}
              fill={active ? on : "#5e6b78"}
            >
              {sc ? sc.when[lang] : cover.kicker[lang].split("·")[1]?.trim() || "2019"}
            </text>
          </g>
        );
      })}

      {/* the drawings — only near the camera */}
      {STOPS.map((s, i) =>
        near(i) && s.ci >= 0 ? (
          <g key={`art-${i}`} transform={`translate(${s.x - CELL_W / 2}, ${s.y})`} opacity={i === shownIdx ? 1 : 0.45}>
            <ArtCell kind={chapters[s.ci].screens[s.si].art} k={i === shownIdx ? k : 1} />
          </g>
        ) : null,
      )}

      {/* the cover marker: both lanes arriving at one lock */}
      {near(0) && (
        <g transform={`translate(${X0 - CELL_W / 2}, ${LANE_A_Y + 30})`}>
          <text x={380} y={210} fontSize={150} textAnchor="middle" fontFamily="Archivo, sans-serif" fontWeight={800} fill="#f3eee4" opacity={0.07}>
            2019
          </text>
          <text x={380} y={900} fontSize={150} textAnchor="middle" fontFamily="Archivo, sans-serif" fontWeight={800} fill="#f3eee4" opacity={0.07}>
            2035
          </text>
          <path d="M60 250 C 230 250, 270 440, 330 490" fill="none" stroke="#e0322c" strokeWidth={12} className="trace" />
          <path d="M700 790 C 530 790, 490 590, 430 540" fill="none" stroke="#1f8a5b" strokeWidth={12} className="trace" />
          <circle cx={60} cy={250} r={16} fill="#ff6b5e" />
          <circle cx={700} cy={790} r={16} fill="#4fd598" />
          <rect x={286} y={486} width={188} height={166} rx={20} fill="#6f5a37" />
          <rect x={294} y={494} width={172} height={150} rx={16} fill="#b08d57" />
          <rect x={302} y={502} width={52} height={134} rx={10} fill="#d9b382" opacity={0.7} />
          <path d="M318 486 v-44 a62 62 0 0 1 124 0 v44" fill="none" stroke="#8c7244" strokeWidth={24} />
          <path d="M318 486 v-44 a62 62 0 0 1 124 0 v44" fill="none" stroke="#d9b382" strokeWidth={7} />
          <circle cx={380} cy={556} r={23} fill="#2a2016" />
          <path d="M369 575 h22 l-5 50 h-12 z" fill="#2a2016" />
          <text x={380} y={706} fontSize={36} textAnchor="middle" fontFamily="Be Vietnam Pro, sans-serif" fontWeight={600} fill="#d9b382" letterSpacing="0.06em">
            {lang === "vi" ? "MỘT Ổ KHOÁ, HAI ĐƯỜNG TỚI" : "ONE LOCK, TWO ROADS IN"}
          </text>
        </g>
      )}
    </svg>
  );
}
