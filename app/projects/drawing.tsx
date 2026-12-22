import { useId, type ReactNode, type CSSProperties } from "react";

export const ink = "#1c202a",
  white = "#fffcf4",
  gray = "#636872",
  soft = "#bac5d0",
  mint = "#83efc9",
  amber = "#ffb285",
  accent = "var(--tone)",
  tint = "var(--tint)",
  paper = "var(--paperFill)",
  steel = "var(--metalFill)",
  shade = "var(--shadeFill)",
  glass = "var(--glassFill)";
export const each = (n: number) => Array.from({ length: n }, (_, i) => i);
type Point = { x: number; y: number };
type Layer = { children: ReactNode };
export function T({
  x,
  y,
  children,
  size = 16,
  c = ink,
  mono = false,
  serif = false,
  center = false,
  weight,
}: Point &
  Layer & {
    size?: number;
    c?: string;
    mono?: boolean;
    serif?: boolean;
    center?: boolean;
    weight?: number;
  }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={center ? "middle" : "start"}
      fill={c}
      stroke="none"
      fontFamily={mono ? "var(--type)" : serif ? "var(--big)" : "inherit"}
      fontWeight={weight ?? (mono ? 500 : serif ? 570 : 620)}
      fontSize={size}
      letterSpacing={mono ? 0 : -size * 0.022}
    >
      {children}
    </text>
  );
}
export function Surface({
  x,
  y,
  w,
  h,
  c = paper,
  r = 11,
  flat = false,
}: Point & { w: number; h: number; c?: string; r?: number; flat?: boolean }) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
      fill={c}
      stroke={c === shade ? "#ffffff45" : "#ffffffb0"}
      strokeWidth=".9"
      filter={flat ? undefined : "var(--lift)"}
    />
  );
}
export function Done({
  x,
  y,
  r = 9,
  c = "#047454",
}: Point & { r?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 10})`}>
      <circle r="10" fill={c} />
      <path
        className="fxCheck"
        pathLength="1"
        d="M-4.8 0l3.1 3.25 6.5-7"
        stroke={c === mint ? ink : white}
        fill="none"
        strokeWidth="2.1"
      />
    </g>
  );
}
export function Wave({
  x,
  y,
  count = 15,
  step = 4,
  height = 14,
  c = mint,
}: Point & { count?: number; step?: number; height?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {each(count).map((i) => {
        const h =
          height *
          (0.12 + ((i * 43) % 31) / 36) *
          Math.min(1, (i + 1) / 6, (count - i) / 6);
        return (
          <path
            key={i}
            className="fxVoice"
            d={`M${step * i} ${-h}v${2 * h}`}
            stroke={c}
            strokeWidth={step * 0.52}
            style={{ animationDelay: -i * 157 + "ms" }}
          />
        );
      })}
    </g>
  );
}
export function Rule({ x, y, w, c = ink }: Point & { w: number; c?: string }) {
  return <path d={`M${x} ${y}h${w}`} stroke={c} strokeOpacity=".16" />;
}
export function Flow({ d, c = white }: { d: string; c?: string }) {
  return (
    <g fill="none">
      <path d={d} stroke={c} strokeOpacity=".45" strokeWidth="1.35" />
      <path
        pathLength="100"
        className="fxFlow"
        d={d}
        stroke={c}
        strokeWidth="2.6"
      />
    </g>
  );
}
export function Progress({
  x,
  y,
  w,
  c = accent,
}: Point & { w: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height="4" rx="2" fill={c} opacity=".18" />
      <rect className="fxProgress" width={w} height="4" rx="2" fill={c} />
    </g>
  );
}
export function Reveal({ children, late = false }: Layer & { late?: boolean }) {
  return <g className={late ? "fxLast" : "fxIn"}>{children}</g>;
}
export function Route({ x, y }: Point) {
  return (
    <g transform={`translate(${x} ${y})`} className="fxPointer">
      <path
        d="M0 0L16 11L9 12L5 18Z"
        stroke="white"
        strokeWidth="1.2"
        fill={ink}
      />
    </g>
  );
}
export function Ring({
  x,
  y,
  r = 28,
  c = accent,
}: Point & { r?: number; c?: string }) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(-90)`}
      fill="none"
      stroke={c}
      strokeWidth="4"
    >
      <circle r={r} opacity=".15" />
      <circle r={r} className="fxRing" pathLength="100" />
    </g>
  );
}

// Rich shadow, midtone, and highlight inks for each original project color.
const colors: Record<string, string[]> = {
  careflow: ["#05685f", "#43b49b", "#c0edca"],
  sentinel: ["#a2262d", "#ed5233", "#ffb077"],
  "AICTE-Scrutiny-Dashboard": ["#344188", "#5974c4", "#bed8ff"],
  aethrflow: ["#14324d", "#337781", "#8cd4ce"],
  vulcan: ["#892728", "#e24f26", "#ffb968"],
  "Job-Seeker": ["#9d5428", "#e6a44e", "#ffe4a4"],
  CodeBot: ["#43306c", "#8b68b6", "#dcc2ff"],
  CodeMorph: ["#0c5045", "#36886e", "#9cdeae"],
  drift: ["#b03e28", "#ee7751", "#ffcca0"],
  "drift-web": ["#352f7c", "#7667bb", "#cbbaff"],
  "drop-line": ["#14507e", "#3f96ba", "#ace4e7"],
  "git-demo-project": ["#216856", "#59a998", "#c8e2a9"],
  "into-the-woods": ["#425e26", "#839a49", "#e3d992"],
  "job-seeker-website": ["#a24632", "#df8560", "#ffd8a1"],
  NFTicketing: ["#43255d", "#895aa6", "#ebb8cf"],
  PixelFinds: ["#1a4253", "#3f7b84", "#b5dbbf"],
  portfolio: ["#aa4a29", "#ed8c50", "#ffdfae"],
  "restaurant-reservation-ai": ["#631d39", "#ab3848", "#f3957d"],
  sahayata: ["#14546a", "#358c98", "#afe3d4"],
  "smart-roster-management-system": ["#ae472c", "#df8a59", "#ffe1a3"],
  vulnerableapp: ["#1a565a", "#50998e", "#bde1be"],
  NexusSecure: ["#252558", "#5759aa", "#a0b6fd"],
  "opencode-mobile": ["#445129", "#849254", "#e1df9f"],
  PhishAware: ["#22436a", "#447f9d", "#98c9dd"],
  register: ["#962f2b", "#ce5e36", "#ffbc7d"],
  "Study-Quest": ["#3b264f", "#86679b", "#e2b0cd"],
  "models.dev": ["#263340", "#4f6b7d", "#c3dde4"],
};

export function Stage({ id, children }: { id: string } & Layer) {
  const uid = useId(),
    url = (name: string) => `url(#${uid}-${name})`;
  const [dark, mid, light] = colors[id];
  const style = {
    "--tone": dark,
    "--tint": light,
    "--shadeFill": url("dark"),
    "--paperFill": url("light"),
    "--glassFill": url("glass"),
    "--lift": url("lift"),
    "--metalFill": url("steel"),
  } as CSSProperties;
  const motif = Object.keys(colors).indexOf(id) % 3;
  return (
    <svg
      className="illustration"
      aria-hidden="true"
      viewBox="0 0 400 252"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      style={style}
    >
      <defs>
        <linearGradient id={uid + "-base"} x1="0" y1="0" x2=".93" y2="1">
          <stop stopColor={light} />
          <stop offset=".52" stopColor={mid} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <radialGradient id={uid + "-bloom"} cx=".97" cy=".09" r=".78">
          <stop stopColor={light} />
          <stop offset="1" stopColor={light} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={uid + "-dark"} x2=".75" y2="1">
          <stop stopColor="#303643" />
          <stop offset=".6" stopColor="#1e232d" />
          <stop offset="1" stopColor="#10141c" />
        </linearGradient>
        <linearGradient id={uid + "-light"} x2=".28" y2="1">
          <stop stopColor="#fffefb" />
          <stop offset="1" stopColor="#f6f4ed" />
        </linearGradient>
        <linearGradient id={uid + "-glass"} x2="1" y2="1">
          <stop stopColor="#fff" stopOpacity=".78" />
          <stop offset=".8" stopColor={light} stopOpacity=".48" />
          <stop offset="1" stopColor="#fff" stopOpacity=".65" />
        </linearGradient>
        <linearGradient id={uid + "-steel"} x2="1" y2=".33">
          {["#f3f5fa", "#9ba2ab", "#e2e6ea", "#676d78", "#ced2d7"].map(
            (c, i) => (
              <stop key={c} offset={i / 4} stopColor={c} />
            ),
          )}
        </linearGradient>
        <filter
          id={uid + "-lift"}
          x="-40%"
          y="-70%"
          width="190%"
          height="260%"
          colorInterpolationFilters="sRGB"
        >
          <feDropShadow
            dx="0"
            dy="9"
            stdDeviation="9"
            floodColor="#11142b"
            floodOpacity=".24"
          />
          <feDropShadow
            dx="0"
            dy="1"
            stdDeviation="1"
            floodColor="#13111c"
            floodOpacity=".15"
          />
        </filter>
      </defs>
      <rect width="400" height="252" fill={url("base")} />
      <rect width="400" height="252" fill={url("bloom")} opacity=".7" />
      {motif === 0 ? (
        <g>
          <path
            fill={dark}
            opacity=".18"
            d="M-5 31 Q96 179 232 133T405 179V254H-5Z"
          />
          <path
            fill={light}
            opacity=".34"
            d="M0 181C115 82 263 292 400 41V68C288 303 122 125 0 244Z"
          />
          {each(17).map((i) => (
            <path
              key={i}
              stroke={white}
              opacity=".39"
              strokeWidth=".68"
              d={`M-10 ${183 + i * 5}C115 ${80 + i * 2} 263 ${292 + i * 4} 409 ${26 + i * 3}`}
            />
          ))}
        </g>
      ) : motif === 1 ? (
        <g transform="rotate(-30 200 126)">
          {each(12).map((i) => (
            <g key={i}>
              <rect
                x={-125 + i * 54}
                y="-145"
                width="54"
                height="555"
                fill={url("base")}
                opacity=".3"
              />
              <path
                d={`M${-125 + i * 54} -145v555`}
                stroke={white}
                opacity=".32"
              />
            </g>
          ))}
        </g>
      ) : (
        <g>
          {each(20).map((i) => (
            <ellipse
              key={i}
              cx={240 - i * 4}
              cy={316 - i * 4}
              rx={288 - i * 6}
              ry={275 - i * 5}
              transform="rotate(-30 210 189)"
              stroke={white}
              strokeOpacity=".36"
              strokeWidth=".7"
            />
          ))}
          <path
            d="M145 0C377 88 370 242 112 252H400V0Z"
            fill={dark}
            opacity=".18"
          />
        </g>
      )}
      {children}
    </svg>
  );
}
