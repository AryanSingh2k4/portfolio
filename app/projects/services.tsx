import { useId } from "react";
import {
  Globe2,
  FileWarning,
  ClipboardList,
  TriangleAlert,
  ShieldCheck,
  Radar,
  Route as RouteIcon,
  UserRoundSearch,
  CalendarDays,
  Timer,
  ArrowRight,
  Flame,
  Check,
  Mail,
  Database,
  GitPullRequest,
} from "lucide-react";
import {
  T,
  Surface,
  Rule,
  Done,
  Reveal,
  Flow,
  Progress,
  Route,
  each,
  gray,
  mint,
  shade,
  white,
  soft,
  accent,
  tint,
} from "./drawing";

function Streets() {
  const id = useId();
  return (
    <>
      <defs>
        <pattern
          id={id}
          patternUnits="userSpaceOnUse"
          width="86"
          height="56"
          patternTransform="rotate(-29)"
        >
          <rect width="86" height="56" fill="#fcf7eb" />
          <rect x="2" y="2" width="53" height="31" rx="2" fill="#dfdfdb" />
          <rect x="57" y="2" width="27" height="31" rx="2" fill="#dcdcd7" />
          <rect x="2" y="35" width="82" height="19" rx="2" fill="#d3dcd7" />
          <path
            d="M5 6h13v24M21 26h20V5m20 5h20M11 43h34m9-3h22"
            stroke="#c8cbc9"
            strokeWidth="4"
            strokeLinecap="butt"
            opacity=".64"
          />
        </pattern>
      </defs>
      <rect width="400" height="252" fill={`url(#${id})`} />
      <path
        d="M5 115L69 79 100 135 37 170ZM182 216L196 172 256 201 245 229 186 252 172 251ZM270 0l34 55-64 37-27-53Z"
        fill="#a8c8a6"
      />
      <path
        d="M310 -24C268 58 439 51 345 133S370 213 390 279"
        stroke="#75bacb"
        strokeWidth="47"
      />
      <path
        d="M310 -24C268 58 439 51 345 133S370 213 390 279"
        stroke="#a0d9de"
        strokeWidth="37"
      />
      <path
        d="M-15 143L103 80 208 123 416 14M101-10L154 80 79 265M-6 222L168 129 247 267M162 134L408 206"
        stroke="#fffdf1"
        strokeWidth="9"
      />
      <path d="M-18 256L230 117 410 169" stroke="#d3b675" strokeWidth="8" />
      <path d="M-18 256L230 117 410 169" stroke="#fff2c9" strokeWidth="6" />
      <path
        d="M91 195L126 175 153 101 208 123 287 81"
        stroke="white"
        strokeWidth="9"
      />
      <path
        d="M91 195L126 175 153 101 208 123 287 81"
        stroke="#106078"
        strokeWidth="5.5"
        pathLength="1"
        className="fxTrace"
      />
      <circle
        cx="91"
        cy="195"
        r="7"
        stroke="white"
        strokeWidth={3}
        fill="#0f6881"
      />
      <circle cx="287" cy="81" r="13" className="fxPing" fill="#d93b23" />
      <path
        transform="translate(287 81)"
        d="M0 0C-5-7-16-16-16-26A16 16 0 1 1 16 -26C16-16 5-7 0 0Z"
        fill="#d93b23"
        stroke="white"
        strokeWidth="2"
      />
      <circle cx="287" cy="55" r="5.8" fill={white} />
    </>
  );
}
function Network() {
  return (
    <>
      <circle cx="221" cy="132" r="105" fill={shade} filter="var(--lift)" />
      <g
        transform="translate(221 132) rotate(21)"
        stroke="#8799e5"
        strokeWidth=".78"
        opacity=".58"
      >
        {each(5).map((i) => (
          <ellipse key={i} rx={17 + i * 20} ry="105" />
        ))}
        {each(7).map((i) => (
          <ellipse
            key={i}
            rx={Math.sqrt(105 ** 2 - ((i - 3) * 26) ** 2)}
            ry="13"
            cy={(i - 3) * 26}
          />
        ))}
        <circle r={105} stroke={white} strokeWidth="1.6" />
      </g>
      <ellipse
        cx="217"
        cy="127"
        rx="166"
        ry="57"
        stroke={white}
        strokeDasharray="2 4"
        opacity=".53"
        transform="rotate(-21 217 127)"
      />
      {[
        "M139 131Q175 44 239 84",
        "M139 131Q231 200 294 145",
        "M139 131Q158 186 198 193",
        "M139 131Q221 87 294 145",
      ].map((d) => (
        <Flow d={d} key={d} c={mint} />
      ))}
      <circle cx={139} cy={131} r={15} fill="#f98059" className="fxPing" />
      <circle
        cx={139}
        cy={131}
        r={6}
        fill="#ff855b"
        stroke={white}
        strokeWidth="2.5"
      />
      <Reveal>
        {[
          [239, 84],
          [294, 145],
          [198, 193],
        ].map(([x, y]) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r={5}
            stroke={white}
            strokeWidth="2"
            fill={mint}
          />
        ))}
      </Reveal>
    </>
  );
}
export function MapScene({ intel }: { intel: boolean }) {
  const Icon = intel ? Radar : UserRoundSearch;
  return (
    <>
      {intel ? <Network /> : <Streets />}
      <Surface x={28} y={30} w={intel ? 157 : 176} h={47} r={9} />
      <Icon x={44} y={43} size={20} color={accent} />
      <T x={72} y={59} size={15.5}>
        {intel ? "Shared alert" : "Missing person"}
      </T>
      <Surface x={164} y={173} w={211} h={50} r={9} c={shade} />
      <g className="fxUntil">
        <RouteIcon x={181} y={188} size={19} color={soft} />
        <T x={211} y={203} size={15} c={soft}>
          {intel ? "Sending to teams…" : "Routing rescue…"}
        </T>
      </g>
      <Reveal late>
        <Done x={191} y={198} c={mint} />
        <T x={210} y={203} size={16} c={white}>
          {intel ? "Teams notified" : "Rescue assigned"}
        </T>
      </Reveal>
    </>
  );
}

function Study() {
  return (
    <>
      <Surface x={43} y={35} w={299} h={172} />
      <Timer x={63} y={54} size={20} color={accent} />
      <T x={91} y={70} size={17}>
        Study log
      </T>
      <T x={254} y={69} mono size={13} c={gray}>
        25 min
      </T>
      {[91, 121, 151, 181].map((y) => (
        <Rule key={y} x={64} y={y} w={248} />
      ))}
      {[36, 59, 46, 70, 23, 55, 40, 76].map((v, i) => (
        <g key={i} transform={`translate(${70 + i * 31} 181)`}>
          <rect
            x={0}
            y={-v}
            height={v}
            width="18"
            rx="3"
            fill={i === 7 ? accent : tint}
            className={i === 7 ? "fxBar" : ""}
          />
        </g>
      ))}
      <Surface x={163} y={174} w={200} h={49} r={10} c={shade} />
      <g className="fxUntil">
        <ClipboardList x={182} y={188} size={20} color={mint} />
        <T x={211} y={204} c={white}>
          Log session
        </T>
        <Route x={304} y={198} />
      </g>
      <Reveal late>
        <Flame x={182} y={188} size={20} color="#ffb183" />
        <T x={211} y={204} c={white}>
          8 day streak
        </T>
      </Reveal>
    </>
  );
}
export function Calendar({ study }: { study: boolean }) {
  if (study) return <Study />;
  return (
    <>
      <Surface x={41} y={28} w={309} h={177} />
      <CalendarDays x={62} y={45} size={20} color={accent} />
      <T x={90} y={61} size={18}>
        Shift planner
      </T>
      <T x={253} y={60} mono c={gray} size={12}>
        DEC 2026
      </T>
      <Rule x={42} y={79} w={307} />
      {["M", "T", "W", "T", "F", "S", "S"].map((l, i) => (
        <g key={i} transform={`translate(${75 + i * 40} 99)`}>
          <T x={0} y={0} size={12.5} c={gray} center>
            {l}
          </T>
          {each(2).map((j) => (
            <g key={j} transform={`translate(0 ${23 + j * 32})`}>
              <rect
                x="-16"
                y="-13"
                width="32"
                height="26"
                rx="4"
                fill="#ebeae5"
              />
              <g
                className={
                  i + j * 7 < 4 ? "" : i + j * 7 < 9 ? "fxIn" : "fxLast"
                }
              >
                <rect
                  x="-16"
                  y="-13"
                  width="32"
                  height="26"
                  rx="4"
                  fill={(i + j) % 2 ? "#c6d5f4" : "#ffe0b9"}
                />
                <T
                  x={0}
                  y={5}
                  center
                  size={14.5}
                  c={(i + j) % 2 ? "#2b4364" : "#9c431a"}
                >
                  {(i + j) % 2 ? "A" : "B"}
                </T>
              </g>
            </g>
          ))}
        </g>
      ))}
      <Surface x={164} y={180} w={203} h={45} c={shade} />
      <g className="fxUntil">
        <T x={186} y={208} c={white}>
          Assign shifts
        </T>
        <ArrowRight x={318} y={193} size={18} color={white} />
        <Route x={309} y={206} />
      </g>
      <Reveal late>
        <Done x={190} y={203} c={mint} />
        <T x={209} y={208} c={white}>
          All shifts covered
        </T>
      </Reveal>
    </>
  );
}

export function Inbox({ domain }: { domain: boolean }) {
  const Icon = domain ? Globe2 : Mail,
    Result = domain ? ShieldCheck : FileWarning;
  return (
    <>
      <g transform="rotate(-6 197 126)">
        <Surface x={51} y={38} w={283} h={166} c={tint} />
      </g>
      <Surface x={43} y={34} w={304} h={168} />
      <Icon x={63} y={51} size={17} color={accent} />
      <T x={88} y={65} size={14.5} c={accent}>
        {domain ? "Subdomain request" : "Inbox training"}
      </T>
      <Rule x={44} y={80} w={302} />
      <T x={63} y={108} size={18.5}>
        {domain ? "Choose your address" : "Your parcel is on hold"}
      </T>
      <rect
        x={62}
        y={122}
        width={264}
        height={36}
        fill={domain ? "#f8e2d8" : "#e2e9ef"}
        rx="5"
      />
      {domain ? (
        <>
          <g className="fxCommand">
            <T x={74} y={145} mono size={16.5}>
              aryan
            </T>
          </g>
          <T x={124} y={145} mono size={16.5} c={gray}>
            .is-a.dev
          </T>
          <Reveal>
            <Check x={297} y={130} size={18} color="#177454" />
          </Reveal>
        </>
      ) : (
        <>
          <T x={74} y={145} mono size={14}>
            From: unknown sender
          </T>
          <Reveal>
            <path d="M124 149h121" stroke="#ca5029" strokeWidth={1.75} />
            <TriangleAlert x={296} y={130} color="#b63b1e" size={19} />
          </Reveal>
        </>
      )}
      <Surface x={109} y={174} w={257} h={49} c={shade} />
      <g className="fxUntil">
        <T x={129} y={204} c={white}>
          {domain ? "Request name" : "Flag message"}
        </T>
        <ArrowRight x={322} y={189} size={18} color={white} />
        <Route x={314} y={196} />
      </g>
      <Reveal late>
        <Result x={128} y={189} size={20} color={mint} />
        <T x={157} y={204} size={15.5} c={white}>
          {domain ? "Approved · DNS updated" : "Suspicious sender"}
        </T>
      </Reveal>
    </>
  );
}

export function Registry() {
  return (
    <>
      <g transform="rotate(-6 197 126)">
        <Surface x={51} y={38} w={283} h={166} c={tint} />
      </g>
      <Surface x={43} y={34} w={304} h={168} />
      <Database x={63} y={50} size={18} color={accent} />
      <T x={89} y={64} size={15} c={accent}>
        Model registry
      </T>
      <T x={258} y={63} mono size={12} c={gray}>
        models.dev
      </T>
      <Rule x={44} y={79} w={302} />
      <T x={63} y={99} mono size={12.5} c={gray}>
        providers/tokenharbor
      </T>
      <Reveal>
        <rect x={62} y={108} width={264} height={26} rx={5} fill="#e8eef3" />
        <T x={74} y={125} mono size={12.5}>
          deepseek-v4.1-flash-1214
        </T>
        <Check x={303} y={115} size={15} color="#177454" />
        <rect x={62} y={138} width={264} height={26} rx={5} fill="#e8eef3" />
        <T x={74} y={155} mono size={12.5}>
          deepseek-v4.1-flash-1214-fast
        </T>
        <Check x={303} y={145} size={15} color="#177454" />
      </Reveal>
      <Surface x={109} y={174} w={257} h={49} c={shade} />
      <g className="fxUntil">
        <GitPullRequest x={127} y={188} size={20} color={mint} />
        <T x={156} y={204} c={white}>
          Adding provider…
        </T>
        <Route x={314} y={196} />
      </g>
      <Reveal late>
        <Done x={128} y={189} c={mint} />
        <T x={157} y={204} size={15.5} c={white}>
          Merged into models.dev
        </T>
      </Reveal>
    </>
  );
}
