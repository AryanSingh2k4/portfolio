import { type ReactNode } from "react";
import {
  Globe,
  ArrowUp,
  Wifi,
  Lock,
  MousePointer2,
  ChevronsDown,
} from "lucide-react";
import {
  T,
  Surface,
  Rule,
  Done,
  Reveal,
  Flow,
  Progress,
  each,
  accent,
  tint,
  gray,
  ink,
  mint,
  shade,
  white,
  soft,
  paper,
  steel,
} from "./drawing";

export function Phone({
  x,
  y,
  children,
}: {
  x: number;
  y: number;
  children: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-2" y="45" width="8" height="35" rx="3" fill={steel} />
      <rect x="118" y="57" width="8" height="25" rx="3" fill={steel} />
      <Surface x={0} y={0} w={124} h={214} c={steel} r={21} />
      <rect x="2" y="2" width="120" height="210" rx="19" fill="#10141b" />
      <rect x="5.5" y="6" width="113" height="202" rx="16" fill={paper} />
      <rect x="45" y="10" width="34" height="8" rx="4" fill={ink} />
      <circle cx="73" cy="14" r="1.9" fill="#3c4662" />
      <path d="M46 202h32" stroke={ink} strokeWidth="2.5" />
      {children}
    </g>
  );
}
function Landscape({ i }: { i: number }) {
  const [sky, haze, hills, front] = [
    ["#e88567", "#fdddd2", "#b64934", "#5d272c"],
    ["#7c9ebf", "#ffe4c2", "#536381", "#192945"],
    ["#adaca3", "#fff2bd", "#718e71", "#22373a"],
  ][i % 3];
  return (
    <>
      <rect width="111" height="79" fill={sky} />
      <path d="M0 36l40-3 30-4 43 4V80H0Z" fill={haze} opacity=".4" />
      <circle cx={i % 2 ? 34 : 79} cy="30" r="16" fill={haze} />
      <path
        d="M0 46L13 42 24 30 34 37 48 19 58 31 66 30 74 41 87 45 108 38 113 43V73H0Z"
        fill={hills}
      />
      <path
        d="M22 33l2-3 10 7 14-18 10 12-13-4-4 8-7 2-4 2ZM65 30l8 10-5-2Z"
        fill={haze}
      />
      <rect y="51" width="111" height="28" fill={haze} />
      {each(8).map((k) => (
        <path
          key={k}
          d={`M${k * 11} ${54 + ((k * 5) % 20)}h${25 - k}`}
          stroke={sky}
        />
      ))}
      <path
        d="M0 34L9 39 20 44 32 49 46 53 0 56ZM111 36L99 44 90 46 63 54 111 56ZM0 75L35 72 68 74 85 70 111 65V80H0Z"
        fill={front}
      />
      {i % 2 ? (
        <path d="M34 66h17l-4 3h-9Zm7-16v14h-6Zm2 3v11h7Z" fill={front} />
      ) : (
        each(8).map((k) => (
          <path
            key={k}
            transform={`translate(${83 + k * 4} 73) scale(${0.38 + (k % 3) * 0.28})`}
            d="M0 0L-7-1-3-6-6-6-2-14-4-14 0-23 4-14 2-14 6-6 3-6 7-1Z"
            fill={front}
          />
        ))
      )}
      <path
        d="M11 13l4 2 3-3m3 6 4 2 3-3M76 9l3 2 4-2"
        stroke={front}
        strokeWidth=".9"
      />
    </>
  );
}
export function Drift({ web }: { web: boolean }) {
  return (
    <>
      <Surface
        x={35}
        y={57}
        w={web ? 307 : 198}
        h={140}
        c={web ? paper : shade}
      />
      {web ? (
        <>
          <Globe x={52} y={74} size={16} color={accent} />
          <T x={76} y={87} size={14} c={accent}>
            Browser demo
          </T>
          <Rule x={36} y={99} w={185} />
          <ArrowUp x={54} y={121} size={28} color={accent} />
          <T x={88} y={140} size={19}>
            Swipe up
          </T>
          <T x={61} y={170} c={gray} size={14}>
            Try the gesture
          </T>
        </>
      ) : (
        <>
          <ChevronsDown x={53} y={77} size={23} color={tint} />
          <T x={84} y={94} size={18} c={white}>
            Auto scroll
          </T>
          <Rule x={54} y={112} w={138} c={white} />
          <T x={55} y={141} c={soft} size={14}>
            Hands-free
          </T>
          <g className="fxOut">
            <rect x="54" y="154" width="43" height="23" rx="11.5" fill={gray} />
            <circle cx="66" cy="165.5" r="9" fill={white} />
          </g>
          <Reveal>
            <rect x="54" y="154" width="43" height="23" rx="11.5" fill={mint} />
            <circle cx="85" cy="165.5" r="9" fill={ink} />
          </Reveal>
        </>
      )}
      <Phone x={216} y={19}>
        <svg x="7" y="25" width="110" height="170" overflow="hidden">
          <g className="fxFeed">
            {["Dolomites", "Lake Como", "Hokkaido", "Dolomites"].map((s, i) => (
              <g key={i} transform={`translate(0 ${i * 112})`}>
                <Landscape i={i} />
                <T x={7} y={99} size={13.5}>
                  {s}
                </T>
                <path d="M96 90l4 4-4 4" stroke={gray} />
              </g>
            ))}
          </g>
        </svg>
      </Phone>
      {web ? (
        <g className="fxSwipe">
          <circle cx="277" cy="165" r={17} fill="#191c2ba1" stroke={white} />
          <MousePointer2 x={268} y={157} color={white} size={18} />
        </g>
      ) : (
        <g className="fxSwipe">
          <MousePointer2 x={75} y={164} size={20} color={white} fill={ink} />
        </g>
      )}
    </>
  );
}

export function Transfer() {
  return (
    <>
      <Surface x={27} y={71} w={153} h={109} r={8} c={shade} />
      <rect x="33" y="78" width="141" height="97" rx="3" fill={paper} />
      <path d="M16 180H191Q190 188 181 188H26Q17 188 16 180Z" fill={steel} />
      <path d="M84 181h39" stroke="#6f7479" strokeWidth={2} />
      <Wifi x={44} y={90} size={16} color={accent} />
      <T x={66} y={103} size={13} c={accent}>
        Room 8721
      </T>
      <T x={44} y={133}>
        notes.txt
      </T>
      <Progress x={44} y={148} w={96} />
      <Flow d="M167 113Q209 52 274 112" />
      <g transform="translate(261 39) scale(.81)">
        <Phone x={0} y={0}>
          <Lock x={52} y={38} size={19} color={accent} />
          <T x={62} y={81} center mono size={15} c={gray}>
            8721
          </T>
          <Reveal late>
            <Done x={62} y={119} r={19} />
            <T x={62} y={161} size={16} center>
              Received
            </T>
          </Reveal>
          <g className="fxUntil">
            <T x={62} y={161} size={16} center>
              Waiting…
            </T>
          </g>
        </Phone>
      </g>
      <g className="fxFile">
        <path d="M125 105h26l12 12v37h-38Z" fill={shade} stroke={soft} />
        <path d="M151 106v11h11" stroke={soft} />
        <path d="M133 126h20m-20 7h20m-20 7h11" stroke={mint} strokeWidth="2" />
      </g>
    </>
  );
}
export function Portfolio() {
  return (
    <>
      <Surface x={39} y={34} w={322} h={159} r={9} c={paper} />
      {["#ec7354", "#efb852", "#72ae89"].map((c, i) => (
        <circle key={c} cx={55 + i * 11} cy={47} r="3.4" fill={c} />
      ))}
      <T x={200} y={51} mono center size={11.5} c={gray}>
        ~/portfolio
      </T>
      <svg x="40" y="59" width="320" height="132" overflow="hidden">
        <image
          href="/coder-thumb.webp"
          width="320"
          height="134"
          preserveAspectRatio="xMidYMid slice"
        />
        <g className="fxChange">
          <image
            href="/temple-thumb.webp"
            width="320"
            height="134"
            preserveAspectRatio="xMidYMid slice"
          />
        </g>
        <T x={18} y={67} size={28} serif weight={630}>
          Aryan Singh.
        </T>
        <path d="M92 73q27-3 57-1" stroke={accent} strokeWidth="1.4" />
      </svg>
      <Surface x={137} y={172} w={203} h={49} r={9} c={shade} />
      <T x={155} y={203} mono c={mint}>
        ~ $
      </T>
      <g className="fxCommand">
        <T x={198} y={203} size={18} mono c={white}>
          temple
        </T>
      </g>
      <Reveal late>
        <Done x={315} y={196} r={9} c={mint} />
      </Reveal>
    </>
  );
}
