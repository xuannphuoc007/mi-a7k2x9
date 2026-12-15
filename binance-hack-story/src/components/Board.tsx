"use client";
/**
 * The investigation board in world units. Polaroids up to the current screen show their photo; later ones are
 * still face-down, so the board fills in as the case unfolds. The red string joins every pin in story order.
 */
import { memo } from "react";
import { chapters } from "@/data/story";
import { PW, PH, PHOTO, WORLD, polaroidAt, pinOf, cardAt } from "@/data/board";
import type { Lang } from "@/lib/i18n";
import { Illo, captions } from "./Illos";
import { FLAT } from "./App";

const nn = (n: number) => String(n).padStart(2, "0");
const HAND = "'Itim', 'Be Vietnam Pro', sans-serif";

function Pin({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x + 3} cy={y + 5} r={15} fill="#000" opacity={0.35} />
      <circle cx={x} cy={y} r={15} fill="#d23a33" />
      <circle cx={x - 5} cy={y - 5} r={5} fill="#ff9d94" />
    </g>
  );
}

function Board({ shown, lang }: { shown: number; lang: Lang }) {
  const vi = lang === "vi";
  const total = FLAT.length - 1;
  return (
    <g>
      <defs>
        <pattern id="cork" width={36} height={36} patternUnits="userSpaceOnUse">
          <rect width={36} height={36} fill="#8a6440" />
          <circle cx={6} cy={8} r={3} fill="#6f4f31" />
          <circle cx={24} cy={20} r={2.5} fill="#a47a52" />
          <circle cx={14} cy={30} r={2} fill="#6f4f31" />
          <circle cx={31} cy={5} r={2} fill="#a47a52" />
        </pattern>
        <clipPath id="photo">
          <rect x={PHOTO.x} y={PHOTO.y} width={PHOTO.w} height={PHOTO.h} />
        </clipPath>
      </defs>

      {/* wall + board */}
      <rect x={-3000} y={-3000} width={WORLD.w + 6000} height={WORLD.h + 6000} fill="#1a1512" />
      <rect x={-40} y={-40} width={WORLD.w + 80} height={WORLD.h + 80} rx={16} fill="#4a3322" />
      <rect x={0} y={0} width={WORLD.w} height={WORLD.h} fill="url(#cork)" />

      {/* chapter index cards */}
      {chapters.map((c, ci) => {
        const k = cardAt(ci);
        const open = FLAT.findIndex((f) => f.ci === ci) <= Math.max(shown, 1);
        return (
          <g key={ci} transform={`rotate(${k.rot} ${k.x + k.w / 2} ${k.y + k.h / 2})`}>
            <rect x={k.x + 8} y={k.y + 10} width={k.w} height={k.h} fill="#000" opacity={0.3} />
            <rect x={k.x} y={k.y} width={k.w} height={k.h} fill="#f3ecd9" />
            <line x1={k.x} y1={k.y + 58} x2={k.x + k.w} y2={k.y + 58} stroke="#d9534f" strokeWidth={3} />
            {[96, 130].map((dy) => (
              <line key={dy} x1={k.x} y1={k.y + dy} x2={k.x + k.w} y2={k.y + dy} stroke="#a9c4dd" strokeWidth={2} />
            ))}
            <text x={k.x + 26} y={k.y + 44} fontSize={34} fontWeight={800} fill="#b3261e" letterSpacing={3}>
              {(vi ? "HỒ SƠ " : "FILE ") + nn(ci + 1)}
            </text>
            <text x={k.x + k.w - 26} y={k.y + 44} fontSize={30} textAnchor="end" fill="#5b4a36" fontFamily={HAND}>
              {c.date[lang]}
            </text>
            <text x={k.x + 26} y={k.y + 120} fontSize={56} fill="#1f1a14" fontFamily={HAND}>
              {open ? (vi ? c.vi : c.en) : "? ? ?"}
            </text>
            <Pin x={k.x + k.w / 2} y={k.y + 14} />
          </g>
        );
      })}

      {/* polaroids */}
      {Array.from({ length: total }).map((_, n) => {
        const f = n + 1;
        const p = polaroidAt(f);
        const sc = chapters[FLAT[f].ci].screens[FLAT[f].si].scene;
        const up = f <= Math.max(shown, 0);
        const cap = captions[sc];
        return (
          <g key={f} transform={`translate(${p.x} ${p.y}) rotate(${p.rot} ${PW / 2} ${PH / 2})`}>
            <rect x={10} y={14} width={PW} height={PH} fill="#000" opacity={0.4} />
            <rect x={0} y={0} width={PW} height={PH} fill={up ? "#fbfaf6" : "#d9d2c3"} />
            {up ? (
              <>
                <g clipPath="url(#photo)" transform={`translate(${PHOTO.x} ${PHOTO.y})`}>
                  <Illo scene={sc} lang={lang} />
                </g>
                <text x={PW / 2} y={PHOTO.y + PHOTO.h + 76} textAnchor="middle" fontSize={46} fill="#1f1a14" fontFamily={HAND}>
                  {cap ? cap[lang] : ""}
                </text>
              </>
            ) : (
              <>
                <rect x={PHOTO.x} y={PHOTO.y} width={PHOTO.w} height={PHOTO.h} fill="#2b2620" />
                <text x={PW / 2} y={PHOTO.y + PHOTO.h / 2 + 40} textAnchor="middle" fontSize={120} fontWeight={800} fill="#4a4136">
                  ?
                </text>
              </>
            )}
          </g>
        );
      })}

    </g>
  );
}

/** the polaroids' pins, drawn above the string */
function PinsRaw() {
  const total = FLAT.length - 1;
  return (
    <g>
      {Array.from({ length: total }).map((_, n) => {
        const [x, y] = pinOf(n + 1);
        return <Pin key={n} x={x} y={y} />;
      })}
    </g>
  );
}
export const Pins = memo(PinsRaw);

export default memo(Board);
