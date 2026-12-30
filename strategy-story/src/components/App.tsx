"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { chapters, ui, type Shot } from "@/data/story";
import { references, ACCESSED } from "@/data/references";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { scenes } from "@/scenes";
import { asset } from "@/lib/asset";

type Item = { kind: "cover" } | { kind: "card"; c: number } | { kind: "shot"; c: number; s: number; shot: Shot };
const items: Item[] = [{ kind: "cover" }, ...chapters.flatMap((ch, c) => [{ kind: "card" as const, c }, ...ch.shots.map((shot, s) => ({ kind: "shot" as const, c, s, shot }))])];
/** scroll length of each item, in screens */
const len = (it: Item) => (it.kind === "cover" ? 0.9 : it.kind === "card" ? 0.75 : 1.35);
const starts = items.reduce<number[]>((a, it) => [...a, a[a.length - 1] + len(it)], [0]);
const TOTAL = starts[items.length];

const shots = items.map((it, i) => ({ it, i })).filter((x): x is { it: Extract<Item, { kind: "shot" }>; i: number } => x.it.kind === "shot");
const tints = ["#ffe9d6", "#d9f1ee", "#ffefcf", "#e0f3e2", "#ebe3fb", "#fbdfda", "#dde8fb", "#f8e2ee"];

function Frame({ id, live, show }: { id: string; live: boolean; show: boolean }) {
  const S = scenes[id];
  return <div className={`cell${live ? " live" : ""}`}>{show ? <svg viewBox="0 0 760 560" aria-hidden="true"><S /></svg> : null}</div>;
}
/** One long strip of film; the frame in the gate belongs to the current screen. */
function Strip({ at }: { at: number }) {
  return (
    <div className="film" aria-hidden="true"><div className="roll" style={{ "--i": at } as React.CSSProperties}>
      {["cover", ...shots.map((s) => s.it.shot.id)].map((id, i) => <div className="pf" key={id}><Frame id={id} live={i === at} show={Math.abs(i - at) < 2} /><em>{i ? String(i).padStart(2, "0") : "00"}</em></div>)}
    </div></div>
  );
}
function Card({ c }: { c: number }) {
  const { lang } = useI18n(), ch = chapters[c];
  return (
    <div className="card" style={{ "--c": ch.color } as React.CSSProperties}>
      <svg className="leader" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="800" cy="450" r="410" /><circle cx="800" cy="450" r="370" /><path d="M0 450H1600M800 0V900" /></svg>
      <div className="clap" aria-hidden="true"><div className="arm" /><div className="bar" /><div className="slab"><span>{ui[lang].scene}</span><b>{c + 1}</b><i>/ 8</i></div></div>
      <div className="ctext"><p>{ch.bridge[lang]}</p><h2>{ch.name[lang]}</h2></div>
    </div>
  );
}
function Words({ it }: { it: Extract<Item, { kind: "shot" }> }) {
  const { lang } = useI18n(), { shot } = it;
  return (
    <div className="words"><div className="fit">
      {shot.insight && <span className="vw">{ui[lang].view}</span>}<div className="slate"><b>{shot.slate[lang]}</b>{shot.btc && <span>{shot.btc[lang]}</span>}</div>
      <div className="big">{shot.big[lang]}</div><h2>{shot.title[lang]}</h2><p>{shot.text[lang]}</p>
      <ul>{shot.details.map((d, i) => <li key={i} className={d.tone ?? ""}><b>{d.h[lang]}</b><span>{d.t[lang]}</span></li>)}</ul>
    </div></div>
  );
}
function Poster() {
  const { lang } = useI18n(), u = ui[lang];
  return <div className="words poster"><div className="fit"><span className="kick">{u.tag}</span><img className="lg" src={asset("/logo.png")} alt="Strategy" /><h1>{u.film}</h1><p className="pos">{u.pos}</p><p className="why">{u.why}</p><p className="cred">{u.credit}</p><span className="start">{u.start}<i>↓</i></span></div></div>;
}

function Film() {
  const { lang, setLang } = useI18n(), u = ui[lang];
  const [cur, setCur] = useState(0), [menu, setMenu] = useState(false);
  const stage = useRef<HTMLDivElement>(null), curRef = useRef(0), root = useRef<HTMLDivElement>(null), unit = useRef(800);

  useEffect(() => {
    let raf = 0;
    const size = () => { unit.current = root.current!.offsetHeight / (TOTAL + 1); };
    const run = () => {
      raf = 0;
      const y = Math.max(0, window.scrollY / unit.current);
      let i = 0; while (i < items.length - 1 && y >= starts[i + 1]) i++;
      const p = Math.min(1, (y - starts[i]) / len(items[i]));
      stage.current?.style.setProperty("--p", p.toFixed(4));
      stage.current?.style.setProperty("--all", Math.min(1, y / TOTAL).toFixed(4));
      if (i !== curRef.current) { curRef.current = i; setCur(i); }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    const rs = () => { size(); on(); };
    size(); run();
    window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", rs);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", rs); cancelAnimationFrame(raf); };
  }, []);
  const go = useCallback((i: number) => { window.scrollTo({ top: Math.ceil((starts[i] + (i ? 0.06 : 0)) * unit.current) }); setMenu(false); }, []);
  /* keep every caption fully visible: shrink the text block slightly on short screens */
  useEffect(() => {
    const fit = () => document.querySelectorAll<HTMLElement>(".fit").forEach((f) => {
      const box = f.parentElement!, st = getComputedStyle(box), room = box.clientHeight - parseFloat(st.paddingTop) - parseFloat(st.paddingBottom);
      let z = 1; f.style.setProperty("zoom", "1"); while (z > 0.72 && f.getBoundingClientRect().height > room + 1) { z -= 0.03; f.style.setProperty("zoom", String(z)); }
    });
    fit(); document.fonts?.ready.then(fit); window.addEventListener("resize", fit); return () => window.removeEventListener("resize", fit);
  }, [cur, lang]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
      if (window.scrollY > (TOTAL + 0.2) * unit.current || (e.target as HTMLElement).closest?.("button,a,input")) return;
      const d = e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp" ? -1 : 0;
      const n = curRef.current + d; if (d && n >= 0 && n < items.length) { e.preventDefault(); go(n); }
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [go]);
  const it = items[cur], ch = it.kind === "cover" ? -1 : it.c;
  const at = it.kind === "cover" ? 0 : it.kind === "card" ? it.c * 4 + 1 : it.c * 4 + it.s + 1;
  const chStart = useMemo(() => chapters.map((_, c) => items.findIndex((x) => x.kind === "card" && x.c === c)), []);

  return (
    <>
      <div ref={root} className="reel" style={{ height: `${(TOTAL + 1) * 100}lvh` }}>
        <div ref={stage} className="stage" style={{ background: ch < 0 ? "#ffe3b8" : tints[ch], "--c": ch < 0 ? "#e8590c" : chapters[ch].color } as React.CSSProperties}>
          <header>
            <button className="brand" onClick={() => go(0)}><img src={asset("/icon.svg")} alt="" />{u.brand}</button>
            <div className="where">{ch >= 0 && <><b>{String(ch + 1).padStart(2, "0")} / 08</b><span>{chapters[ch].name[lang]}</span></>}</div>
            <div className="lang" role="group" aria-label="Language">{(["vi", "en"] as const).map((l) => <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}</div>
            <button className="mbtn" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>{menu ? u.close : u.menu}</button>
          </header>
          <div className="strip" aria-hidden="true">{chapters.map((c, i) => { const a = starts[chStart[i]], b = i < 7 ? starts[chStart[i + 1]] : TOTAL; return <i key={i} style={{ "--a": a / TOTAL, "--l": (b - a) / TOTAL, "--c": c.color } as React.CSSProperties} />; })}</div>
          <main>
            <Strip at={at} />
            <div className="tx" key={cur}>{it.kind === "cover" ? <Poster /> : it.kind === "shot" ? <Words it={it} /> : null}</div>
            {it.kind === "card" && <div className="over" key={`c${it.c}`}><Card c={it.c} /></div>}
          </main>
          {menu && <nav aria-label={u.menu}>{chapters.map((c, i) => <button key={i} onClick={() => go(chStart[i])} style={{ "--c": c.color } as React.CSSProperties} className={i === ch ? "on" : ""}><b>{i + 1}</b>{c.name[lang]}</button>)}</nav>}
        </div>
      </div>
      <footer>
        <h2 className="end">{u.end}</h2>
        <div className="fgrid">
          <section><h3>{u.sources}</h3><p>{u.note}</p><ol>{references.map((r, i) => <li key={i}><a href={r.url} target="_blank" rel="noreferrer">{r.title}</a><small>{r.publisher} · {r.date} · {u.accessed} {ACCESSED}</small><span>{r.supports}</span></li>)}</ol></section>
          <aside><div className="warn"><h3>{u.disT}</h3><p>{u.dis}</p></div><h3>{u.calcT}</h3><ul>{u.calc.map((c) => <li key={c}>{c}</li>)}</ul><p>{u.credits}</p><button onClick={() => go(0)}>↑ {u.top}</button></aside>
        </div>
      </footer>
    </>
  );
}
export default function App() { return <I18nProvider><Film /></I18nProvider>; }
