"use client";
/** Ambient decoration layers, one per room. Pure CSS animations, deterministic positions, pointer-events none. */
import type { Deco } from "@/data/themes";

const pos = (i: number, salt: number) => ((i * 37 + salt * 13) % 97) + 1.5; // pseudo-random but stable %

export default function Decor({ deco, reduced }: { deco: Deco; reduced: boolean }) {
  if (reduced) return null;
  switch (deco) {
    case "suits":
      return (
        <div className="deco" aria-hidden>
          {["♠", "♥", "♦", "♣", "♠", "♦"].map((s, i) => (
            <span
              key={i}
              className="absolute select-none"
              style={{
                left: `${pos(i, 3)}%`,
                top: `${pos(i, 11) % 80}%`,
                fontSize: 70 + ((i * 29) % 90),
                color: "rgba(241,210,122,0.05)",
                animation: `floatY ${9 + (i % 4) * 2.4}s ${-i * 2.1}s ease-in-out infinite alternate`,
              }}
            >
              {s}
            </span>
          ))}
        </div>
      );
    case "chipsfall":
      return (
        <div className="deco" aria-hidden>
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="chip absolute"
              style={{
                left: `${pos(i, 7)}%`,
                top: "-6%",
                width: 20 + ((i * 7) % 16),
                height: (20 + ((i * 7) % 16)) * 0.82,
                opacity: 0.4,
                ["--c" as string]: i % 3 ? "#c23b2e" : "#caa43a",
                animation: `chipFall ${7 + (i % 5) * 1.8}s ${-i * 1.7}s linear infinite`,
              }}
            />
          ))}
        </div>
      );
    case "bokeh":
      return (
        <div className="deco" aria-hidden>
          {Array.from({ length: 7 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${pos(i, 5)}%`,
                top: `${pos(i, 17) % 70}%`,
                width: 60 + ((i * 41) % 130),
                height: 60 + ((i * 41) % 130),
                background: "radial-gradient(circle, rgba(255,180,90,0.13), transparent 70%)",
                filter: "blur(6px)",
                animation: `pulseSoft ${6 + (i % 3) * 2}s ${-i * 1.3}s ease-in-out infinite alternate`,
              }}
            />
          ))}
        </div>
      );
    case "dust":
      return (
        <div className="deco" aria-hidden>
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${pos(i, 9)}%`,
                top: `${pos(i, 23) % 85}%`,
                width: 3,
                height: 3,
                background: "rgba(255,240,200,0.35)",
                animation: `floatY ${8 + (i % 5) * 2}s ${-i * 1.1}s ease-in-out infinite alternate, twinkle ${3 + (i % 3)}s ${-i}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>
      );
    case "rings":
      return (
        <div className="deco flex items-center justify-center" aria-hidden>
          {[38, 58, 78].map((d, i) => (
            <span
              key={i}
              className="absolute rounded-full border"
              style={{ width: `${d}vmin`, height: `${d}vmin`, borderColor: "rgba(143,216,200,0.08)", borderWidth: 2 }}
            />
          ))}
          <span
            className="absolute rounded-full border-2 border-dashed"
            style={{ width: "68vmin", height: "68vmin", borderColor: "rgba(143,216,200,0.12)", animation: "spinSlow 70s linear infinite" }}
          />
        </div>
      );
    case "stars":
      return (
        <div className="deco" aria-hidden>
          {Array.from({ length: 26 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                left: `${pos(i, 13)}%`,
                top: `${pos(i, 29) % 90}%`,
                width: i % 4 ? 2 : 3,
                height: i % 4 ? 2 : 3,
                opacity: 0.25,
                animation: `twinkle ${2.4 + (i % 5) * 0.9}s ${-i * 0.7}s ease-in-out infinite`,
              }}
            />
          ))}
        </div>
      );
    case "spotlight":
      return (
        <div className="deco" aria-hidden>
          <span
            className="absolute"
            style={{
              inset: "-40%",
              background:
                "conic-gradient(from 0deg at 50% 0%, transparent 0deg 24deg, rgba(255,240,200,0.07) 24deg 38deg, transparent 38deg 150deg, rgba(255,240,200,0.05) 150deg 164deg, transparent 164deg 360deg)",
              animation: "sweep 24s linear infinite",
              transformOrigin: "50% 0%",
            }}
          />
          <span className="absolute inset-0" style={{ background: "radial-gradient(120% 100% at 50% 100%, transparent 60%, rgba(224,50,44,0.14) 100%)", animation: "pulseSoft 4s ease-in-out infinite alternate" }} />
        </div>
      );
    case "golddust":
      return (
        <div className="deco" aria-hidden>
          {Array.from({ length: 14 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${pos(i, 19)}%`,
                bottom: "-4%",
                width: i % 3 ? 3 : 4,
                height: i % 3 ? 3 : 4,
                background: "rgba(241,210,122,0.5)",
                animation: `floatUp ${10 + (i % 6) * 2.2}s ${-i * 1.9}s linear infinite`,
              }}
            />
          ))}
        </div>
      );
    case "rays":
      return (
        <div className="deco" aria-hidden>
          <span
            className="absolute inset-x-0 top-0 h-3/4"
            style={{
              background:
                "repeating-linear-gradient(78deg, transparent 0 90px, rgba(255,255,220,0.05) 90px 130px, transparent 130px 260px)",
              maskImage: "linear-gradient(180deg, black, transparent)",
              animation: "pulseSoft 7s ease-in-out infinite alternate",
            }}
          />
        </div>
      );
  }
}
