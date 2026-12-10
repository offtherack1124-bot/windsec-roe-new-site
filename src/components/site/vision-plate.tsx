/** Instrument plate: an agent optic gated against the field it is allowed to see. */

const EYE = { cx: 1060, cy: 400 };

export function VisionPlate() {
  return (
    <svg viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
      <g fill="none" stroke="var(--color-fg)" strokeWidth="1.15" strokeLinejoin="round" strokeLinecap="round">
        <Turret />
        <Boom />
        <Eye />
        <Cone />
      </g>
      <line x1="0" y1="400" x2="1440" y2="400" stroke="var(--color-scan)" strokeWidth="8" opacity="0.16" />
      <line x1="0" y1="400" x2="1440" y2="400" stroke="var(--color-scan)" strokeWidth="1.35" />
      <Labels />
    </svg>
  );
}

function Turret() {
  const bolts = [
    [92, 248],
    [150, 248],
    [208, 248],
    [266, 248],
    [92, 548],
    [150, 548],
    [208, 548],
    [266, 548],
    [70, 310],
    [70, 400],
    [70, 490],
  ];
  return (
    <g>
      <path d="M36 214h300c22 0 36 16 36 38v300c0 22-14 38-36 38H36" />
      <path d="M52 236h268c12 0 20 10 20 22v286c0 12-8 22-20 22H52" opacity="0.45" />
      <path d="M36 292h318M36 508h318" opacity="0.35" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${58 + i * 18} 214v-28`} opacity="0.7" />
      ))}
      <path d="M58 186h108" />
      {[128, 196, 262].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="400" rx="22" ry="86" />
          <ellipse cx={cx} cy="400" rx="14" ry="62" />
          <ellipse cx={cx} cy="400" rx="6" ry="28" opacity="0.7" />
        </g>
      ))}
      <path d="M248 332h46M248 468h46" />
      <path d="M294 348c28-8 40-8 52 0M294 452c28 8 40 8 52 0" />
      {bolts.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="5" />
          <path d={`M${x - 3} ${y}h6M${x} ${y - 3}v6`} opacity="0.7" />
        </g>
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M18 ${300 + i * 16}C40 ${292 + i * 16} 48 ${308 + i * 16} 36 ${316 + i * 16}`} opacity="0.55" />
      ))}
      <rect x="168" y="560" width="78" height="28" />
      <path d="M176 568h22M176 574h40M176 580h16" opacity="0.6" />
      <path d="M330 250l28-36h40M330 548l28 36h36" opacity="0.6" />
      <circle cx="392" cy="214" r="11" />
      <circle cx="392" cy="214" r="4" />
      <circle cx="392" cy="584" r="11" />
      <circle cx="392" cy="584" r="4" />
    </g>
  );
}

function Boom() {
  return (
    <g>
      <g transform="rotate(-14 430 372)">
        <rect x="360" y="350" width="168" height="46" rx="23" />
        <path d="M392 362h110M392 384h110" opacity="0.4" />
        <circle cx="372" cy="373" r="15" />
        <circle cx="372" cy="373" r="6" />
        <circle cx="514" cy="373" r="9" />
      </g>
      <g transform="rotate(8 590 404)">
        <rect x="520" y="382" width="150" height="40" rx="20" />
        <path d="M548 394h96" opacity="0.4" />
        <circle cx="530" cy="402" r="12" />
        <circle cx="530" cy="402" r="4.5" />
      </g>
      <path d="M660 400h52" />
      <path d="M712 374c34 2 48 12 52 26-4 14-18 26-52 26" />
      <ellipse cx="770" cy="400" rx="14" ry="22" />
      <ellipse cx="770" cy="400" rx="5" ry="9" />
      <path d="M748 400h14" />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = -50 + i * 25;
        const rad = (a * Math.PI) / 180;
        const x2 = 770 + Math.cos(rad) * 18;
        const y2 = 400 + Math.sin(rad) * 18;
        return <path key={i} d={`M770 400 L${x2.toFixed(1)} ${y2.toFixed(1)}`} opacity="0.8" />;
      })}
      <path d="M430 330c20-36 18-52-8-70" />
      <path d="M448 456c14 34 10 52-16 68" />
      <circle cx="418" cy="258" r="5" />
      <circle cx="446" cy="528" r="5" />
      <path d="M418 258h46M446 528h40" opacity="0.45" />
      <path d="M690 352l16-26h42M692 448l14 24h36" opacity="0.55" />
      <path d="M360 400h18" opacity="0.4" />
    </g>
  );
}

function Eye() {
  const { cx, cy } = EYE;
  const rays = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const inner = 46;
    const outer = i % 4 === 0 ? 108 : i % 2 === 0 ? 96 : 86;
    const sx = Math.cos(a);
    const sy = Math.sin(a) * 0.78;
    return `M${(cx + sx * inner).toFixed(1)} ${(cy + sy * inner).toFixed(1)} L${(cx + sx * outer).toFixed(1)} ${(cy + sy * outer).toFixed(1)}`;
  });
  const lashes = Array.from({ length: 18 }, (_, i) => {
    const t = 0.08 + (i / 17) * 0.84;
    const x = cubic(t, 860, 980, 1180, 1288);
    const y = cubic(t, 400, 268, 250, 400);
    const len = 10 + (i % 3) * 6;
    return `M${x.toFixed(1)} ${y.toFixed(1)} l${(-4 + (i % 5) - 2).toFixed(1)} ${-len}`;
  });
  const blades = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 - 0.4;
    const a2 = a + 0.34;
    const r1 = 28;
    const r2 = 52;
    const p = (ang: number, r: number) =>
      `${(cx + Math.cos(ang) * r).toFixed(1)} ${(cy + Math.sin(ang) * r * 0.78).toFixed(1)}`;
    return `M${p(a, r1)} L${p(a, r2)} L${p(a2, r2)} L${p(a2, r1)}`;
  });

  return (
    <g>
      <path d="M820 400c40-150 180-196 300-196 150 0 280 70 300 196-20 130-150 196-300 196-140 0-250-70-300-196z" />
      <path d="M848 400c32-118 156-158 272-158 140 0 246 58 262 158-16 104-122 158-262 158-132 0-230-58-272-158z" opacity="0.8" />
      <path d={lashes.join(" ")} />
      <path d="M868 430c40 20 90 28 150 26" opacity="0.45" />
      <path d="M900 455c70 18 140 10 200-16" opacity="0.35" />
      <ellipse cx={cx} cy={cy} rx="112" ry="88" />
      <ellipse cx={cx} cy={cy} rx="100" ry="78" opacity="0.5" />
      <path d={rays.join(" ")} opacity="0.85" />
      <ellipse cx={cx} cy={cy} rx="78" ry="60" />
      <ellipse cx={cx} cy={cy} rx="52" ry="40" />
      <path d={blades.join(" ")} />
      <ellipse cx={cx} cy={cy} rx="30" ry="23" />
      <rect x={cx - 16} y={cy - 10} width="32" height="20" />
      <path d={`M${cx - 12} ${cy - 4}h14M${cx - 12} ${cy + 1}h20M${cx - 12} ${cy + 6}h9`} />
      <path d={`M${cx - 14} ${cy + 2} l28 10M${cx - 8} ${cy + 10} l22-14`} />
      <path d={`M${cx + 18} ${cy - 28} h16 v10 h-16 z`} opacity="0.8" />
      <path d="M1290 360c30 8 48 8 70 0M1296 392c28 6 46 6 68 0M1288 424c26 6 44 4 64-6" opacity="0.35" />
      <path d="M820 400c-20 8-28 28-18 48" opacity="0.6" />
      <circle cx="812" cy="446" r="3" />
    </g>
  );
}

function Cone() {
  return (
    <g opacity="0.5" strokeDasharray="2.5 3.5">
      <path d="M784 400 L900 318" />
      <path d="M784 400 L900 482" />
    </g>
  );
}

function Labels() {
  const items: { x: number; y: number; text: string; anchor?: "start" | "end" }[] = [
    { x: 70, y: 158, text: "A-11 Yaw gimbal" },
    { x: 250, y: 148, text: "36.4°" },
    { x: 400, y: 132, text: "A-09 Pitch servo" },
    { x: 560, y: 168, text: "A-04 Relay optic" },
    { x: 730, y: 148, text: "A-01 Objective" },
    { x: 900, y: 132, text: "V-01 Cornea" },
    { x: 1048, y: 168, text: "S-06 Frame gate" },
    { x: 1200, y: 140, text: "V-07 Iris" },
    { x: 1320, y: 188, text: "127.5", anchor: "end" },
    { x: 800, y: 520, text: "x 0784  y 0400" },
    { x: 1188, y: 548, text: "S-02 Redaction" },
    { x: 1328, y: 500, text: "21.7°", anchor: "end" },
  ];
  return (
    <g fill="var(--color-faint)" fontFamily="IBM Plex Mono, ui-monospace, monospace" fontSize="11">
      {items.map((item) => (
        <text key={item.text} x={item.x} y={item.y} textAnchor={item.anchor ?? "start"}>
          {item.text}
        </text>
      ))}
    </g>
  );
}

function cubic(t: number, p0: number, p1: number, p2: number, p3: number) {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}
