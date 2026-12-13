import {
  Activity,
  FileText,
  GitPullRequest,
  ShieldAlert,
  Braces,
  CheckCheck,
  ScanLine,
  Clock3,
  CalendarDays,
  Bookmark,
} from "lucide-react";
import {
  T,
  Surface,
  Wave,
  Rule,
  Done,
  Reveal,
  Flow,
  Progress,
  each,
  accent,
  mint,
  shade,
  white,
  soft,
  paper,
  steel,
} from "./drawing";

export function Conversation({ id }: { id: string }) {
  const medical = id === "careflow";
  const [name, question, action, answer, cite] = medical
    ? [
        "CareFlow",
        "When does the clinic open?",
        "Searching clinic notes…",
        "We open at 9 AM on weekdays.",
        "Clinic hours.pdf",
      ]
    : [
        "CodeBot",
        "How do I reverse an array?",
        "Checking web results…",
        "items.slice().reverse()",
        "Saved to history",
      ];
  const Mark = medical ? Activity : Braces,
    Note = medical ? FileText : Bookmark;
  return (
    <>
      <g transform="translate(85 33)">
        <Surface x={0} y={0} w={278} h={55} r={16} />
        <T x={18} y={33} size={16.4}>
          {question}
        </T>
        <CheckCheck x={242} y={18} size={20} color={accent} />
      </g>
      <Flow d="M67 60C20 60 19 110 49 123" />
      <g transform="translate(39 107)">
        <Surface x={0} y={0} w={298} h={114} c={shade} r={15} />
        <Mark x={18} y={14} size={21} color={mint} />
        <T x={47} y={30} size={15} c={white}>
          {name}
        </T>
        {medical ? (
          <Flow d="M195 25h15l4 -6 6 11 6-20 7 29 7-14 3-5 5 5h30" c={mint} />
        ) : (
          <Wave x={226} y={24} step={3.6} height={11} c={mint} />
        )}
        <g className="fxOut">
          <T x={19} y={67} c={soft}>
            {action}
          </T>
          <Progress x={19} y={87} w={196} c={mint} />
        </g>
        <Reveal>
          <T
            x={19}
            y={64}
            size={medical ? 17.2 : 16}
            mono={!medical}
            weight={530}
            c={white}
          >
            {answer}
          </T>
          <Note x={19} y={81} size={15} color={mint} />
          <T x={41} y={94} size={13.5} c={mint}>
            {cite}
          </T>
          <g className="fxCheck">
            <path d="M262 93l9-9m-7 0h7v7" stroke={soft} strokeWidth={1.6} />
          </g>
        </Reveal>
      </g>
    </>
  );
}

export function Review() {
  return (
    <>
      <Surface x={40} y={29} w={315} h={174} c={shade} r={12} />
      <ShieldAlert x={59} y={45} color="#ff956c" size={21} />
      <T x={89} y={61} c={white} size={16}>
        Missing validation
      </T>
      <T x={260} y={60} mono size={12} c={soft}>
        input.ts
      </T>
      <Rule x={41} y={81} w={313} c={white} />
      <path d="M77 82v85" stroke="#ffffff21" />
      <T x={52} y={106} c={soft} size={13} mono>
        41
      </T>
      <T x={89} y={106} c="#c9b8f4" mono size={14}>
        const data = req.body
      </T>
      <rect x={41} y={116} width="313" height="26" fill="#e345432f" />
      <T x={52} y={134} mono c="#f6ad9e" size={13}>
        42
      </T>
      <T x={89} y={134} c="#ffb09c" size={14} mono>
        − save(data)
      </T>
      <g className="fxCodeScan">
        <path d="M48 95H348" stroke="#ffb082" strokeWidth="1.5" />
      </g>
      <Reveal>
        <rect x={41} y={142} width="313" height="26" fill="#39be872e" />
        <T x={52} y={160} c={mint} size={13} mono>
          42
        </T>
        <T x={89} y={160} c={mint} size={14} mono>
          + save(validate(data))
        </T>
      </Reveal>
      <g transform="translate(151 178)">
        <Surface x={0} y={0} w={219} h={46} r={9} />
        <GitPullRequest x={14} y={13} size={20} color="#5d47a7" />
        <g className="fxUntil">
          <T x={44} y={29} size={15}>
            Preparing patch…
          </T>
        </g>
        <Reveal late>
          <T x={44} y={29} size={15}>
            Pull request open
          </T>
          <Done x={199} y={23} r={8} />
        </Reveal>
      </g>
    </>
  );
}

export function Seal({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={accent}>
      {each(16).map((i) => (
        <ellipse
          key={i}
          rx="9"
          ry="20"
          strokeWidth=".65"
          opacity=".6"
          transform={`rotate(${i * 11.25})`}
        />
      ))}
      <circle r="11" fill={paper} />
      <path
        d="M-5 1h10m-9-4 4-3 4 3m-8 7h8M-3-2v4m3-4v4m3-4v4"
        strokeWidth="1.2"
      />
    </g>
  );
}
export function Scan() {
  return (
    <>
      <g transform="rotate(-13 135 128)">
        <Surface x={49} y={35} w={164} h={182} c="#e0dacf" r={4} />
      </g>
      <g transform="rotate(-6 134 122)">
        <Surface x={57} y={24} w={162} h={196} r={4} />
        <path d="M69 36H207V208H69Z" stroke="#47588950" />
        <T x={80} y={61} size={18.5} weight={630} serif>
          Application
        </T>
        <Rule x={80} y={70} w={114} />
        <T x={81} y={91} mono size={12.5} c={accent}>
          ID 0184
        </T>
        <T x={81} y={110} mono size={12.5} c={accent}>
          YEAR 2026
        </T>
        {[95, 102, 63, 76].map((w, i) => (
          <path
            key={w}
            d={`M82 ${124 + i * 8}h${w}`}
            stroke="#d4d3cd"
            strokeWidth={3}
          />
        ))}
        <Seal x={105} y={178} />
        <path
          d="M137 186c21-34 12-5 4-2s16-10 15-6-6 5-7 4 9-4 11-3 4 0 8-1m-37 12 42-6"
          stroke={accent}
          strokeWidth="1.25"
        />
        <g className="fxSheet">
          <path
            d="M48 75H226"
            stroke="#378cfa"
            strokeWidth="12"
            opacity=".18"
          />
          <path d="M48 75H226" stroke="#2b71ed" strokeWidth="3" />
          <path d="M50 74H224" stroke="white" />
        </g>
      </g>
      <g transform="translate(189 68)">
        <Surface x={0} y={0} w={175} h={138} c={shade} r={11} />
        <ScanLine x={15} y={15} size={19} color="#b4caff" />
        <T x={42} y={30} size={14.5} c={white}>
          Field extraction
        </T>
        <Rule x={1} y={45} w={173} c={white} />
        <T x={16} y={68} mono size={13} c={soft}>
          ID
        </T>
        <T x={16} y={90} mono size={13} c={soft}>
          YEAR
        </T>
        <g className="fxOut">
          <Progress x={92} y={62} w={59} c="#8dafff" />
          <Progress x={92} y={84} w={59} c="#8dafff" />
        </g>
        <Reveal>
          <T x={108} y={68} mono size={14} c="#d9e3ff">
            0184
          </T>
          <T x={108} y={90} mono size={14} c="#d9e3ff">
            2026
          </T>
        </Reveal>
        <g className="fxUntil">
          <T x={16} y={120} c="#b4caff" size={13.5}>
            Checking rules…
          </T>
        </g>
        <Reveal late>
          <Done x={23} y={115} r={8} c={mint} />
          <T x={38} y={120} c={mint} size={14}>
            15 checks passed
          </T>
        </Reveal>
      </g>
    </>
  );
}
export function Reservation() {
  return (
    <>
      <g transform="rotate(-9 117 135)">
        <Surface x={45} y={53} w={161} h={151} r={9} c={shade} />
        <path d="M57 65h137v127H57Z" stroke="#debfa1" strokeWidth=".8" />
        <g transform="translate(126 129)">
          <circle r="44" fill={paper} stroke="#dfbd87" strokeWidth="2.3" />
          <circle r="38" stroke="#bb9c67" strokeWidth=".7" />
          <circle r="30" fill="#e0ded5" stroke="#dcc0a5" />
          <circle r="28" fill={paper} />
          <g transform="rotate(-26)">
            <rect
              x="-15"
              y="-29"
              width="31"
              height="59"
              rx="2"
              fill="#853049"
            />
            <path d="M-11-29v59M8-29v59" stroke="#ad4e69" />
            <path d="M-15-3h31v7h-31Z" fill="#cfb684" />
            <path
              d="M-9 17L12-21M4-7Q-3-10 2-20Q8-12 4-7M2-4Q8-14 15-11Q10-3 2-4M-3 5Q-12-3-6-8Q-2-6-3 5"
              fill="#5b835a"
              stroke="#93a573"
              strokeWidth=".85"
            />
          </g>
          <path
            d="M-54 37V-11M-58-33V-17Q-58-11-54-11T-50-17V-33M-54-33v20"
            stroke={steel}
            strokeWidth="2.3"
          />
          <path
            d="M52 37V-35Q44-31 46 3H50V37Z"
            stroke={white}
            strokeWidth=".7"
            fill={steel}
          />
        </g>
      </g>
      <g transform="translate(179 38)">
        <Surface x={0} y={0} w={190} h={178} r={11} />
        <CalendarDays x={16} y={17} size={18} color={accent} />
        <T x={41} y={31} size={15} c={accent}>
          Reservations
        </T>
        <Rule x={0} y={47} w={190} />
        <T x={16} y={76} size={20} serif>
          Table for two
        </T>
        <Clock3 x={16} y={91} size={16} color={accent} />
        <T x={40} y={104} size={15}>
          Friday, 8 PM
        </T>
        <g className="fxOut">
          <T x={16} y={139} size={14} c={accent}>
            Finding a table…
          </T>
          <Progress x={16} y={149} w={140} />
        </g>
        <Reveal>
          <rect x="15" y="122" width="160" height="39" rx="6" fill={accent} />
          <g className="fxUntil">
            <T x={95} y={147} center c={white} size={15}>
              Reserve
            </T>
          </g>
          <Reveal late>
            <Done x={44} y={141} c={mint} />
            <T x={61} y={147} size={15} c={white}>
              Confirmed
            </T>
          </Reveal>
        </Reveal>
      </g>
    </>
  );
}
