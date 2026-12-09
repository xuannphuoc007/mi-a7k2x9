"use client";
/**
 * Ten scenes for "TRON — the dollar road", beginner edition. Each scene is drawn in a
 * 640 × 560 box and builds up as the beat number grows (b = 0, 1, 2).
 * Loops run by themselves (SVG animate), so the stage moves without any input.
 */
import type { Dict } from "@/data/coins/tron/translations";
import { C } from "@/data/coins/tron/chapters";
import { Ballot, Card, Check, Clock, Coin, Cross, Flame, Lattice, Lock, Meter, Mover, Node, Person, Phone, Pill, T, vis } from "./kit";

type P = { b: number; p: number; t: Dict };

const fade = (on: boolean, lo = 0.16) => ({ opacity: on ? 1 : lo, transition: "opacity .5s ease" });

/** a strip of blocks sliding left, one new block every `step` seconds */
function BlockStrip({ x, y, n = 6, w = 62, gap = 12, step = 3, label }: { x: number; y: number; n?: number; w?: number; gap?: number; step?: number; label: string }) {
  const pitch = w + gap;
  return (
    <g>
      <clipPath id="stripClip">
        <rect x={x} y={y - 6} width={n * pitch - gap} height={w + 12} />
      </clipPath>
      <g clipPath="url(#stripClip)">
        <g>
          <animateTransform attributeName="transform" type="translate" from="0 0" to={`${-pitch} 0`} dur={`${step}s`} repeatCount="indefinite" />
          {Array.from({ length: n + 1 }, (_, i) => (
            <g key={i}>
              <rect x={x + i * pitch} y={y} width={w} height={w * 0.7} rx={9} fill={i === n - 1 ? C.red : "#fff"} stroke={C.red} strokeWidth={2} />
              <text x={x + i * pitch + w / 2} y={y + w * 0.43} textAnchor="middle" fontSize={11} fontWeight={700} fill={i === n - 1 ? "#fff" : C.red}>
                {label} #{(i + 1) * 1}
              </text>
              {i < n && <line x1={x + i * pitch + w} y1={y + w * 0.35} x2={x + i * pitch + w + gap} y2={y + w * 0.35} stroke={C.red} strokeWidth={2} />}
            </g>
          ))}
        </g>
      </g>
    </g>
  );
}

/* 1 — TRON is a blockchain; TRX is its coin; today it is mostly USDT */
function What({ b, t }: P) {
  const s = t.scenes;
  const ring = Array.from({ length: 8 }, (_, i) => {
    const a = (-90 + i * 45) * (Math.PI / 180);
    return { x: 320 + 200 * Math.cos(a), y: 215 + 150 * Math.sin(a) };
  });
  const usePos = [
    [150, 120],
    [490, 120],
    [320, 360],
  ];
  return (
    <g>
      <Lattice />
      <g style={fade(b < 2)}>
        {ring.map((r, i) => (
          <g key={i}>
            <line x1={r.x} y1={r.y} x2={320} y2={215} stroke={C.line} strokeWidth={1.6} strokeDasharray="4 5" />
            <Node x={r.x} y={r.y} s={0.9} lit={b === 0 && i % 3 === 0} dim={b === 1} />
          </g>
        ))}
        <g className={vis(b === 0)}>
          <Pill x={320} y={410} text={s.nodes} color={C.char} size={13} />
          <BlockStrip x={102} y={445} label={s.block} />
          <T x={320} y={540} size={13} color={C.red} weight={700}>
            {s.every3}
          </T>
        </g>
        <Coin x={320} y={215} r={b === 1 ? 62 : 44} kind="trx" ring={b === 1 ? C.red : undefined} />
        <g className={vis(b === 1)}>
          {usePos.map(([x, y], i) => (
            <g key={i}>
              <line x1={320} y1={215} x2={x} y2={y} stroke={C.red} strokeWidth={2} strokeDasharray="5 5" />
              <Pill x={x} y={y} text={`${i + 1}. ${s.uses[i]}`} color={C.red} fill={i === 0 ? "#fff" : "#fff"} size={14} />
            </g>
          ))}
        </g>
      </g>
      <g className={vis(b >= 2)}>
        <path d="M30 330 C 180 250, 460 410, 610 330" stroke={C.char} strokeWidth={40} fill="none" strokeLinecap="round" opacity={0.92} />
        <path d="M30 330 C 180 250, 460 410, 610 330" stroke="#fff" strokeWidth={2.5} fill="none" strokeDasharray="14 12" />
        {[0, 0.5, 1, 1.5, 2, 2.5].map((d) => (
          <Mover key={d} path="M30 330 C 180 250, 460 410, 610 330" dur={3} delay={-d} kind="usdt" r={13} />
        ))}
        <Card x={60} y={60} w={250} h={150} stroke={C.teal}>
          <T x={185} y={96} size={14} color={C.mute}>
            {s.usdtOn} · {s.q3}
          </T>
          <T x={185} y={160} size={52} weight={800} color={C.tealD}>
            $92.7B
          </T>
        </Card>
        <Card x={330} y={60} w={250} h={150} stroke={C.red}>
          <T x={455} y={150} size={58} weight={800} color={C.red}>
            73%
          </T>
          <foreignObject x={340} y={160} width={230} height={44}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: C.mute, textAlign: "center", lineHeight: 1.25 }}>{s.share73}</div>
          </foreignObject>
        </Card>
        <Coin x={320} y={470} r={36} kind="trx" />
      </g>
    </g>
  );
}

/* 2 — Vy sends 100 USDT to Phong */
function Send({ b, t }: P) {
  const s = t.scenes;
  const arc = "M200 210 C 270 90, 370 90, 440 210";
  return (
    <g>
      <Lattice op={0.35} />
      {/* Vy's phone: the withdraw screen */}
      <Phone x={130} y={255} w={200} h={360} label={s.vy}>
        <T x={90} y={22} size={14} weight={800}>
          {s.withdraw}
        </T>
        <T x={6} y={50} size={11} color={C.mute} anchor="start">
          {s.network}
        </T>
        {s.nets.map((n, i) => (
          <g key={n}>
            <rect x={4} y={58 + i * 30} width={172} height={25} rx={8} fill={i === 0 ? C.rose : "#fff"} stroke={i === 0 ? C.red : C.line} strokeWidth={i === 0 ? 2 : 1} />
            <text x={14} y={75 + i * 30} fontSize={11.5} fontWeight={i === 0 ? 800 : 500} fill={i === 0 ? C.red : C.mute}>
              {n}
            </text>
            {i === 0 && <Check x={162} y={70.5} r={7} color={C.red} />}
          </g>
        ))}
        <T x={6} y={198} size={11} color={C.mute} anchor="start">
          {s.address}
        </T>
        <rect x={4} y={205} width={172} height={26} rx={8} fill="#fff" stroke={C.line} />
        <text x={14} y={222} fontSize={12} fontWeight={700} fill={C.ink} fontFamily="ui-monospace, monospace">
          <tspan fill={C.red}>T</tspan>Xq7…f9Kp
        </text>
        <T x={6} y={252} size={11} color={C.mute} anchor="start">
          {s.amount}
        </T>
        <rect x={4} y={259} width={172} height={30} rx={8} fill="#fff" stroke={C.line} />
        <text x={14} y={279} fontSize={15} fontWeight={800} fill={C.tealD}>
          100 USDT
        </text>
      </Phone>
      <g className={vis(b === 0)}>
        <path d="M245 230 C 280 226, 300 236, 318 250" stroke={C.red} strokeWidth={2} fill="none" markerEnd="" />
        <Pill x={360} y={256} text={s.tStart} color={C.red} size={13} />
        <Pill x={340} y={160} text="TRC20 = TRON" color={C.char} size={13} />
      </g>

      {/* Phong's phone */}
      <g style={fade(b >= 1, 0.35)}>
        <Phone x={510} y={255} w={200} h={360} label={s.phong}>
          <Coin x={90} y={90} r={34} kind="usdt" />
          <g className={vis(b >= 1)}>
            <T x={90} y={170} size={26} weight={800} color={C.tealD}>
              {s.got}
            </T>
            {(b >= 2 ? s.final : s.received).split(" — ").map((line, k) => (
              <T key={k} x={90} y={198 + k * 17} size={12.5} color={b >= 2 ? C.ok : C.mute}>
                {line}
              </T>
            ))}
          </g>
        </Phone>
      </g>

      {/* the trip */}
      <g className={vis(b === 1)}>
        <path d={arc} stroke={C.red} strokeWidth={3} fill="none" strokeDasharray="6 7" />
        <Mover path={arc} dur={1.6} kind="usdt" r={16} />
        <Node x={320} y={118} s={0.9} lit />
        <Pill x={320} y={60} text={s.sec3} color={C.red} fill={C.red} size={15} />
      </g>

      {/* 19 confirmations */}
      <g className={vis(b >= 2)}>
        <Card x={232} y={42} w={176} h={154} stroke={C.ok}>
          {Array.from({ length: 20 }, (_, i) => {
            const cx = 252 + (i % 5) * 34;
            const cy = 62 + Math.floor(i / 5) * 26;
            return (
              <rect key={i} x={cx - 13} y={cy - 9} width={26} height={18} rx={5} fill={i === 0 ? C.red : C.ok} opacity={0}>
                <animate attributeName="opacity" values="0;1;1;0" keyTimes={`0;${(i / 22).toFixed(3)};0.96;1`} dur="5s" repeatCount="indefinite" />
              </rect>
            );
          })}
          <T x={320} y={184} size={12} weight={700} color={C.ok}>
            {s.blocks19}
          </T>
        </Card>
        <Check x={320} y={232} r={16} />
      </g>
    </g>
  );
}

/* 3 — bandwidth, energy, and burning TRX */
function Fuel({ b, t }: P) {
  const s = t.scenes;
  return (
    <g>
      <Lattice op={0.3} />
      <Card x={40} y={24} w={560} h={b >= 1 ? 276 : 150} stroke={C.line}>
        <T x={66} y={58} size={15} weight={800} anchor="start">
          👛 {s.wallet}
        </T>
        {/* bandwidth */}
        <T x={66} y={92} size={13} weight={700} color={C.teal} anchor="start">
          {s.bandwidth} · {s.free600}
        </T>
        <Meter x={66} y={104} w={508} v={b >= 0 ? 1 : 0} color={C.teal} marks={[{ at: 345 / 600, label: s.need345, color: C.tealD }]} />
        {/* energy */}
        <g className={vis(b >= 1)}>
          <T x={66} y={182} size={13} weight={700} color={C.blue} anchor="start">
            {s.energy} · 0
          </T>
          <T x={574} y={182} size={12} weight={800} color={C.warn} anchor="end">
            {s.empty}
          </T>
          <rect x={66} y={194} width={508} height={18} rx={9} fill="url(#hatch)" stroke={C.warn} strokeOpacity={0.4} />
          <rect x={66} y={232} width={254} height={12} rx={6} fill={C.blue} opacity={0.75} />
          <T x={330} y={243} size={11.5} weight={700} color={C.blue} anchor="start">
            {s.need65}
          </T>
          <rect x={66} y={256} width={508} height={12} rx={6} fill={C.blue} opacity={0.4} />
          <T x={574} y={287} size={11.5} weight={700} color={C.blue} anchor="end">
            {s.need130}
          </T>
        </g>
      </Card>

      {/* burning TRX */}
      <g className={vis(b >= 2)}>
        <g>
          {[0, 0.6, 1.2].map((d) => (
            <Mover key={d} path="M150 330 L150 440" dur={1.8} delay={-d} kind="trx" r={14} />
          ))}
          <Flame x={150} y={490} s={1.5} />
        </g>
        <T x={250} y={360} size={22} weight={800} color={C.fire} anchor="start">
          {s.burn65}
        </T>
        <T x={250} y={386} size={13} weight={600} color={C.mute} anchor="start">
          {s.burn13}
        </T>
        <Card x={250} y={404} w={350} h={46} stroke={C.warn} fill="#fff5f5">
          <Cross x={272} y={427} r={10} />
          <T x={292} y={432} size={13} weight={700} color={C.warn} anchor="start">
            {s.noTrx}
          </T>
        </Card>
        <T x={250} y={490} size={12} weight={600} color={C.mute} anchor="start">
          ✂ {s.cut}
        </T>
      </g>
    </g>
  );
}

/* 4 — lock TRX for energy; refill; rent */
function Stake({ b, t }: P) {
  const s = t.scenes;
  return (
    <g>
      <Lattice op={0.3} />
      <g style={fade(b < 2, 0)}>
        {/* lock → energy */}
        {[0, 0.7, 1.4].map((d) => (
          <Mover key={d} path="M40 120 L150 150" dur={2.1} delay={-d} kind="trx" r={13} />
        ))}
        <Lock x={180} y={150} s={1.6} />
        <T x={180} y={232} size={14} weight={800} color={C.blue}>
          {s.lock}
        </T>
        <T x={180} y={252} size={12} weight={600} color={C.mute}>
          ({s.yours})
        </T>
        <path d="M240 160 L330 160" stroke={C.blue} strokeWidth={3} strokeDasharray="6 6">
          <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.8s" repeatCount="indefinite" />
        </path>
        <path d="M330 152 l12 8 l-12 8" fill={C.blue} />
        <Card x={355} y={110} w={250} h={100} stroke={C.blue}>
          <T x={480} y={140} size={13} weight={700} color={C.blue}>
            ⚡ {s.energy}
          </T>
          <Meter x={375} y={154} w={210} v={b >= 1 ? 0.55 : 0.9} color="url(#gEnergy)" />
          <T x={480} y={198} size={11.5} weight={600} color={C.mute}>
            {s.daily}
          </T>
        </Card>
        {/* refill + unlock */}
        <g className={vis(b >= 1)}>
          <Clock x={175} y={380} r={56} v={0.62} label={s.refill} />
          <Card x={330} y={300} w={270} h={170} stroke={C.line}>
            <T x={465} y={326} size={13} weight={800} color={C.ink}>
              🔓 {s.unlock}
            </T>
            {Array.from({ length: 14 }, (_, i) => (
              <g key={i}>
                <rect x={350 + (i % 7) * 34} y={342 + Math.floor(i / 7) * 46} width={28} height={36} rx={6} fill={i < 13 ? C.rose : C.blue} stroke={i < 13 ? "#f4c6cf" : C.blue} />
                <text x={364 + (i % 7) * 34} y={366 + Math.floor(i / 7) * 46} textAnchor="middle" fontSize={12} fontWeight={700} fill={i < 13 ? C.deep : "#fff"}>
                  {i + 1}
                </text>
              </g>
            ))}
            <T x={465} y={458} size={11.5} weight={600} color={C.mute}>
              14 {s.days}
            </T>
          </Card>
        </g>
      </g>
      {/* rent */}
      <g className={vis(b >= 2)}>
        <Card x={40} y={60} w={560} h={210} stroke={C.blue}>
          <Person x={130} y={160} color={C.blue} s={1.6} />
          <Coin x={95} y={210} r={14} kind="trx" />
          <Coin x={125} y={222} r={14} kind="trx" />
          <Coin x={160} y={210} r={14} kind="trx" />
          <T x={130} y={250} size={13} weight={800}>
            {s.bigHolder}
          </T>
          <path d="M210 150 L430 150" stroke={C.blue} strokeWidth={3} strokeDasharray="7 6">
            <animate attributeName="stroke-dashoffset" from="26" to="0" dur="0.9s" repeatCount="indefinite" />
          </path>
          <path d="M430 141 l14 9 l-14 9" fill={C.blue} />
          <T x={320} y={136} size={14} weight={800} color={C.blue}>
            ⚡ {s.rent}
          </T>
          <Person x={510} y={160} color={C.char} s={1.3} />
          <T x={510} y={250} size={13} weight={800}>
            {s.smallUser}
          </T>
        </Card>
        <T x={180} y={370} size={64} weight={800} color={C.blue}>
          91.1%
        </T>
        <foreignObject x={60} y={384} width={240} height={60}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.mute, textAlign: "center", lineHeight: 1.3 }}>
            {s.fromStake} · {s.sep26}
          </div>
        </foreignObject>
        <Card x={340} y={316} w={260} h={110} stroke={C.teal}>
          <Coin x={380} y={371} r={22} kind="usdt" />
          <foreignObject x={410} y={336} width={180} height={74}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: C.tealD, lineHeight: 1.3, display: "flex", alignItems: "center", height: "100%" }}>{s.gasfree}</div>
          </foreignObject>
        </Card>
      </g>
    </g>
  );
}

/* 5 — 27 Super Representatives, elected by TRX holders */
function SR({ b, t }: P) {
  const s = t.scenes;
  const cx = 320,
    cy = 230,
    R = 175;
  const pts = Array.from({ length: 27 }, (_, i) => {
    const a = (-90 + (i * 360) / 27) * (Math.PI / 180);
    return { x: cx + R * Math.cos(a), y: cy + R * 0.86 * Math.sin(a) };
  });
  const turnVals = pts.map((q) => `${q.x} ${q.y}`).join(";");
  return (
    <g>
      <Lattice op={0.3} />
      <g style={fade(b === 0, 0.22)}>
        {pts.map((q, i) => (
          <circle key={i} cx={q.x} cy={q.y} r={13} fill="#fff" stroke={C.violet} strokeWidth={2} />
        ))}
        {/* the current block producer, hopping round the ring */}
        <circle r={17} fill={C.violet} opacity={0.9} filter="url(#glow)">
          <animateTransform attributeName="transform" type="translate" values={turnVals} dur="10.8s" calcMode="discrete" repeatCount="indefinite" />
        </circle>
      </g>
      <g className={vis(b === 0)}>
        <T x={cx} y={cy - 6} size={30} weight={800} color={C.violet}>
          27
        </T>
        <T x={cx} y={cy + 20} size={14} weight={700}>
          {s.sr27}
        </T>
        <Pill x={cx} y={490} text={s.turn} color={C.violet} size={14} />
        <T x={cx} y={530} size={12.5} color={C.mute}>
          {s.every3}
        </T>
      </g>
      <g className={vis(b === 1)}>
        <Ballot x={cx} y={cy} />
        {[-180, -110, -40, 40, 110, 180].map((dx, i) => (
          <g key={dx}>
            <Person x={cx + dx} y={440} color={i % 2 ? C.char : C.violet} s={1.05} />
            <path d={`M${cx + dx} 410 Q ${cx + dx * 0.5} 330 ${cx} ${cy + 40}`} stroke={C.violet} strokeWidth={1.6} fill="none" strokeDasharray="3 5" opacity={0.7} />
          </g>
        ))}
        <T x={cx} y={482} size={13} weight={700}>
          {s.holders}
        </T>
        <Pill x={160} y={60} text={s.vote} color={C.violet} size={13} />
        <Pill x={480} y={60} text={s.count6} color={C.violet} size={13} />
        <Pill x={cx} y={528} text={s.top27} color={C.violet} fill={C.violet} size={13} />
      </g>
      <g className={vis(b >= 2)}>
        <Card x={170} y={130} w={300} h={200} stroke={C.violet}>
          <T x={cx} y={172} size={13} weight={700} color={C.mute}>
            📜 {s.prop}
          </T>
          <T x={cx} y={220} size={17} weight={800} color={C.ink}>
            {s.propText}
          </T>
          <rect x={210} y={248} width={220} height={12} rx={6} fill="#efe8fb" />
          <rect x={210} y={248} width={180} height={12} rx={6} fill={C.violet} />
          <Check x={cx - 82} y={296} r={11} />
          <T x={cx - 64} y={301} size={13} weight={700} color={C.ok} anchor="start">
            {s.approved}
          </T>
        </Card>
      </g>
    </g>
  );
}

/* 6 — USDT on TRON */
function Usdt({ b, t }: P) {
  const s = t.scenes;
  const max = 95;
  return (
    <g>
      <Lattice op={0.3} />
      {/* beat 0 — cheap and early */}
      <g style={fade(b === 0, 0.3)}>
        <Coin x={86} y={88} r={34} kind="usdt" />
        <Coin x={126} y={96} r={22} kind="trx" />
        <T x={176} y={84} size={16} weight={800} anchor="start">
          {s.since2019}
        </T>
        <T x={176} y={108} size={13} weight={600} color={C.mute} anchor="start">
          {s.defaultNet}
        </T>
        <Pill x={176} y={138} text={s.cheaper} color={C.teal} size={12.5} anchor="start" />
      </g>
      {/* beat 1 — the record */}
      <g className={vis(b >= 1)}>
      <g style={fade(b === 1, 0.35)}>
        <T x={40} y={176} size={13} weight={700} color={C.mute} anchor="start">
          {s.avgUsdt}
        </T>
        {[
          { n: "TRON", v: 90.75, c: C.red, k: "trx" as const },
          { n: "Ethereum", v: 87.73, c: "#7d8bb5", k: "eth" as const },
        ].map((r, i) => (
          <g key={r.n}>
            <Coin x={56} y={212 + i * 46} r={15} kind={r.k} />
            <rect x={82} y={200 + i * 46} width={(r.v / max) * 330} height={24} rx={7} fill={r.c} className="grow-x" />
            <T x={90 + (r.v / max) * 330} y={218 + i * 46} size={14} weight={800} color={r.c} anchor="start">
              ${r.v} {s.bn}
            </T>
          </g>
        ))}
        <Card x={488} y={160} w={130} h={132} stroke={C.red}>
          <circle cx={553} cy={214} r={36} fill="none" stroke="#f6dfe2" strokeWidth={12} />
          <circle cx={553} cy={214} r={36} fill="none" stroke={C.red} strokeWidth={12} strokeDasharray={`${0.73 * 226} 226`} transform="rotate(-90 553 214)" />
          <T x={553} y={220} size={17} weight={800} color={C.red}>
            73%
          </T>
          <foreignObject x={492} y={256} width={122} height={34}>
            <div style={{ fontSize: 11, fontWeight: 600, color: C.mute, textAlign: "center", lineHeight: 1.15 }}>{s.vol73}</div>
          </foreignObject>
        </Card>
        <T x={40} y={340} size={34} weight={800} color={C.tealD} anchor="start">
          55%
        </T>
        <T x={140} y={334} size={13} weight={600} color={C.mute} anchor="start">
          {s.small55}
        </T>
      </g>
      </g>
      {/* beat 2 — dependence */}
      <g className={vis(b >= 2)}>
        <T x={40} y={400} size={13} weight={700} color={C.mute} anchor="start">
          {s.stable98}
        </T>
        <rect x={40} y={414} width={560} height={46} rx={12} fill={C.teal} />
        <rect x={589} y={414} width={11} height={46} rx={4} fill={C.amber} />
        <T x={300} y={444} size={20} weight={800} color="#fff">
          USDT 98%
        </T>
        <T x={600} y={482} size={12} weight={700} color={C.amber} anchor="end">
          {s.others} 2%
        </T>
        <Pill x={320} y={524} text="USDT ↓  →  TRON ↓" color={C.warn} size={14} />
      </g>
    </g>
  );
}

/* 7 — a timeline that lights up */
function Sun({ b, t }: P) {
  const s = t.scenes;
  const group = (i: number) => (i <= 3 ? 0 : i <= 5 ? 1 : 2);
  return (
    <g>
      <Lattice op={0.3} />
      <line x1={110} y1={40} x2={110} y2={520} stroke={C.line} strokeWidth={4} strokeLinecap="round" />
      <line x1={110} y1={40} x2={110} y2={b === 0 ? 245 : b === 1 ? 365 : 520} stroke={C.deep} strokeWidth={4} strokeLinecap="round" style={{ transition: "all .7s ease" }} />
      {s.timeline.map((e, i) => {
        const y = 52 + i * 62;
        const g = group(i);
        const on = g <= b;
        const now = g === b;
        return (
          <g key={i} style={{ opacity: on ? (now ? 1 : 0.55) : 0.18, transition: "opacity .5s ease" }}>
            <circle cx={110} cy={y} r={now ? 12 : 9} fill={on ? C.deep : "#fff"} stroke={C.deep} strokeWidth={2.5} />
            <T x={86} y={y + 5} size={14} weight={800} color={C.deep} anchor="end">
              {e.y}
            </T>
            <Card x={138} y={y - 22} w={460} h={44} stroke={now ? C.deep : C.line}>
              <T x={156} y={y + 5} size={14.5} weight={now ? 800 : 600} anchor="start">
                {e.t}
              </T>
            </Card>
          </g>
        );
      })}
    </g>
  );
}

/* 8 — three risks, one per beat */
function Risks({ b, t }: P) {
  const s = t.scenes;
  const rows = [
    { h: s.power, sub: s.powerSub },
    { h: s.frozen, sub: s.frozenSub },
    { h: s.supply, sub: s.supplySub },
  ];
  return (
    <g>
      <Lattice op={0.3} />
      {rows.map((r, i) => {
        const y = 30 + i * 172;
        const on = i === b;
        return (
          <g key={i} style={{ opacity: i <= b ? (on ? 1 : 0.4) : 0.12, transition: "opacity .5s ease" }}>
            <Card x={30} y={y} w={580} h={156} stroke={on ? C.warn : C.line}>
              <T x={250} y={y + 62} size={20} weight={800} color={on ? C.warn : C.ink} anchor="start">
                {r.h}
              </T>
              <T x={250} y={y + 92} size={13.5} weight={600} color={C.mute} anchor="start">
                {r.sub}
              </T>
              {i === 0 && (
                <g>
                  {Array.from({ length: 9 }, (_, k) => (
                    <circle key={k} cx={70 + (k % 9) * 17} cy={y + 120} r={5} fill={C.line} />
                  ))}
                  {[0, 1, 2].map((k) => (
                    <Node key={k} x={88 + k * 52} y={y + 62} s={0.9} lit color={C.warn} />
                  ))}
                </g>
              )}
              {i === 1 && (
                <g>
                  <Coin x={140} y={y + 78} r={40} kind="usdt" />
                  <circle cx={140} cy={y + 78} r={44} fill="#cfe6ff" opacity={0.45} />
                  <text x={140} y={y + 92} textAnchor="middle" fontSize={40}>
                    ❄
                  </text>
                </g>
              )}
              {i === 2 && (
                <g>
                  <polyline points={`60,${y + 70} 100,${y + 98} 140,${y + 112} 160,${y + 116} 190,${y + 104} 220,${y + 86}`} fill="none" stroke={C.warn} strokeWidth={3.5} strokeLinejoin="round" />
                  <line x1={160} y1={y + 30} x2={160} y2={y + 136} stroke={C.mute} strokeDasharray="3 4" />
                  <T x={160} y={y + 26} size={11} weight={700} color={C.mute}>
                    {s.feeCut}
                  </T>
                </g>
              )}
            </Card>
          </g>
        );
      })}
    </g>
  );
}

/* 9 — the TRX coin: supply, demand, price */
function Trx({ b, t }: P) {
  const s = t.scenes;
  const pts = [
    [40, 470],
    [90, 455],
    [140, 400],
    [175, 300],
    [205, 250],
    [235, 330],
    [280, 360],
    [330, 330],
    [380, 345],
    [430, 300],
    [480, 320],
    [530, 330],
    [600, 340],
  ];
  return (
    <g>
      <Lattice op={0.3} />
      <g style={fade(b < 2, 0)}>
        {/* the pool of TRX */}
        <path d="M220 120 L220 260 Q 220 290 250 290 L390 290 Q 420 290 420 260 L420 120" fill="#fff" stroke={C.red} strokeWidth={3} filter="url(#soft)" />
        <rect x={224} y={170} width={192} height={116} rx={18} fill={C.rose} />
        {Array.from({ length: 9 }, (_, i) => (
          <Coin key={i} x={252 + (i % 3) * 68} y={206 + Math.floor(i / 3) * 30} r={14} kind="trx" />
        ))}
        <T x={320} y={326} size={15} weight={800} color={C.red}>
          {s.totalTrx}
        </T>
        {/* mint in */}
        <Mover path="M160 86 Q 230 90 270 150" dur={2} kind="trx" r={12} />
        <Pill x={160} y={70} text={`+ ${s.minted}`} color={C.ok} size={13} />
        {/* burn out */}
        <Mover path="M400 150 Q 470 110 520 200" dur={2} kind="trx" r={12} />
        <Flame x={530} y={250} s={1.1} />
        <Pill x={530} y={300} text={`− ${s.burned}`} color={C.fire} size={13} />
        <g className={vis(b >= 1)}>
          <Card x={70} y={380} w={500} h={96} stroke={C.red}>
            <Coin x={110} y={428} r={20} kind="usdt" />
            <foreignObject x={142} y={392} width={300} height={72}>
              <div style={{ fontSize: 15, fontWeight: 800, color: C.ink, lineHeight: 1.3, display: "flex", alignItems: "center", height: "100%" }}>{s.demand}</div>
            </foreignObject>
            <Lock x={480} y={424} s={0.8} />
            <Flame x={535} y={448} s={0.75} />
          </Card>
        </g>
      </g>
      <g className={vis(b >= 2)}>
        <Card x={20} y={150} w={600} h={380} stroke={C.line}>
          <polyline points={pts.map((q) => q.join(",")).join(" ")} fill="none" stroke={C.red} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" className="draw-line" />
          <circle cx={205} cy={250} r={7} fill={C.red} />
          <Pill x={205} y={212} text={s.ath} color={C.red} size={12.5} />
          <circle cx={600} cy={340} r={7} fill={C.char} />
          <Pill x={520} y={392} text={s.now} color={C.char} size={12.5} />
          <T x={320} y={514} size={11.5} weight={600} color={C.mute}>
            {s.illus}
          </T>
        </Card>
      </g>
    </g>
  );
}

/* 10 — verdict */
function Verdict({ b, t }: P) {
  const s = t.scenes;
  return (
    <g>
      <Lattice op={0.3} />
      <Card x={24} y={30} w={290} h={330} stroke={C.ok}>
        <T x={169} y={66} size={18} weight={800} color={C.ok}>
          {s.strong}
        </T>
        {s.strengths.map((x, i) => (
          <g key={i}>
            <Check x={52} y={110 + i * 58} r={11} />
            <foreignObject x={70} y={92 + i * 58} width={236} height={50}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, lineHeight: 1.25 }}>{x}</div>
            </foreignObject>
          </g>
        ))}
      </Card>
      <g style={fade(b >= 1, 0.15)}>
        <Card x={326} y={30} w={290} h={330} stroke={C.warn}>
          <T x={471} y={66} size={18} weight={800} color={C.warn}>
            {s.weak}
          </T>
          {s.weaknesses.map((x, i) => (
            <g key={i}>
              <Cross x={354} y={104 + i * 52} r={11} />
              <foreignObject x={372} y={88 + i * 52} width={236} height={46}>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, lineHeight: 1.25 }}>{x}</div>
              </foreignObject>
            </g>
          ))}
        </Card>
      </g>
      <g className={vis(b >= 2)}>
        <Card x={24} y={384} w={592} h={140} stroke={C.red} fill="url(#gRed)">
          <Coin x={90} y={454} r={38} kind="trx" />
          <foreignObject x={146} y={398} width={456} height={112}>
            <div style={{ fontSize: 19, fontWeight: 800, color: "#fff", lineHeight: 1.3, display: "flex", alignItems: "center", height: "100%" }}>{s.oneLine}</div>
          </foreignObject>
        </Card>
      </g>
    </g>
  );
}

export const SCENES = [What, Send, Fuel, Stake, SR, Usdt, Sun, Risks, Trx, Verdict];
