import {
  BriefcaseBusiness,
  FileCode2,
  GitBranch,
  GitMerge,
  Layers,
  Mic,
  SquareTerminal,
  CodeXml,
  ListChecks,
  Braces,
  UserRound,
  LockKeyhole,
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
  Ring,
  Route,
  gray,
  ink,
  mint,
  shade,
  white,
  soft,
  amber,
  accent,
  tint,
} from "./drawing";
import { Phone } from "./devices";

export function Dictate() {
  return (
    <>
      <g transform="rotate(6 208 126)">
        <Surface x={62} y={43} w={278} h={164} c={tint} r={11} />
      </g>
      <Surface x={48} y={37} w={300} h={163} />
      <Mic x={69} y={54} size={17} color={accent} />
      <T x={94} y={68} size={14} c={accent}>
        Offline dictation
      </T>
      <T x={280} y={68} size={12} mono c={gray}>
        00:03
      </T>
      <Rule x={69} y={80} w={256} />
      <T x={70} y={108} size={17} c={gray} weight={500}>
        “um send it today”
      </T>
      <path
        className="fxStrike"
        d="M77 103h24"
        stroke="#ba3e2b"
        strokeWidth="1.7"
        pathLength="1"
      />
      <g className="fxOut">
        <path
          d="M72 131v24"
          stroke={accent}
          strokeWidth="2"
          className="fxBlink"
        />
      </g>
      <Reveal>
        <g className="fxWrite">
          <T x={70} y={153} size={30} serif>
            Send it today.
          </T>
        </g>
        <path
          d="M232 130v26"
          stroke={accent}
          strokeWidth="2"
          className="fxCaret"
        />
      </Reveal>
      <Surface x={76} y={176} w={248} h={49} r={24.5} c={shade} />
      <circle cx="103" cy="200" r="6" fill="#ff785d" />
      <circle cx="103" cy="200" r="10" stroke="#ff785d" strokeOpacity=".4" />
      <Wave x={126} y={200} height={17} count={40} step={4.5} />
    </>
  );
}

export function Agents({ mobile }: { mobile: boolean }) {
  if (mobile)
    return (
      <>
        <Surface x={38} y={57} w={168} h={136} c={shade} />
        <SquareTerminal x={56} y={77} size={19} color={mint} />
        <T x={82} y={92} size={16} c={white}>
          OpenCode
        </T>
        <Rule x={39} y={106} w={166} c={white} />
        <T x={56} y={132} size={13} mono c={soft}>
          $ agent
        </T>
        <g className="fxUntil">
          <T x={56} y={164} size={14} c={mint}>
            Editing files…
          </T>
        </g>
        <Reveal late>
          <Done x={66} y={159} c={mint} />
          <T x={82} y={164} size={14} c={mint}>
            Synced
          </T>
        </Reveal>
        <Flow d="M206 124h42" />
        <Phone x={237} y={19}>
          <T x={14} y={43} size={14}>
            Fix the layout
          </T>
          <Rule x={14} y={56} w={96} />
          <T x={14} y={82} c={gray} size={12} mono>
            view.css
          </T>
          <g className="fxOut">
            <Progress x={14} y={108} w={86} />
          </g>
          <Reveal>
            <T x={14} y={108} c={accent} mono size={12.8}>
              + gap: 8px
            </T>
            <T x={14} y={128} c={accent} mono size={12.8}>
              + flex: 1
            </T>
          </Reveal>
          <Reveal late>
            <Done x={24} y={167} />
            <T x={40} y={172} size={14}>
              Applied
            </T>
          </Reveal>
        </Phone>
      </>
    );
  return (
    <>
      <Surface x={32} y={30} w={280} h={173} c={shade} />
      <SquareTerminal x={51} y={46} size={19} color={amber} />
      <T x={78} y={61} size={14.5} c={white}>
        Agent workspace
      </T>
      <Rule x={33} y={76} w={278} c={white} />
      <T x={51} y={102} size={16} c={white}>
        Build a sign-in form
      </T>
      <g className="fxOut">
        <T x={51} y={137} mono size={14} c={amber}>
          Writing files…
        </T>
        <Progress x={51} y={160} w={126} c={amber} />
      </g>
      <Reveal>
        {["Login.tsx", "form.css"].map((s, i) => (
          <g key={s} transform={`translate(51 ${124 + i * 29})`}>
            <FileCode2 size={16} color={soft} />
            <T x={23} y={14} size={14} c={mint} mono>
              + {s}
            </T>
          </g>
        ))}
      </Reveal>
      <g transform="translate(208 114)">
        <Surface x={0} y={0} w={162} h={111} />
        <g className="fxUntil">
          <Layers x={67} y={28} size={28} strokeWidth={1.45} color={gray} />
          <T x={81} y={79} size={14} center c={gray}>
            Preview
          </T>
        </g>
        <Reveal late>
          <T x={16} y={28} size={17}>
            Welcome back
          </T>
          <rect x={16} y={41} width={130} height="21" fill="#e4e5e7" rx="4" />
          <UserRound x={22} y={45} size={13} color={gray} />
          <T x={43} y={55} size={11.5} c={gray}>
            Email address
          </T>
          <rect x={16} y={70} width="130" height="26" rx={5} fill={ink} />
          <LockKeyhole x={50} y={77} size={12} color={white} />
          <T x={68} y={87} c={white} size={12}>
            Sign in
          </T>
        </Reveal>
      </g>
    </>
  );
}

export function Jobs({ tour }: { tour: boolean }) {
  const Icon = tour ? ListChecks : BriefcaseBusiness;
  return (
    <>
      <g transform="rotate(-7 160 129)">
        <Surface x={53} y={40} w={253} h={176} r={8} c={tint} />
      </g>
      <Surface x={43} y={32} w={257} h={180} />
      <Icon x={62} y={50} size={17} color={accent} />
      <T x={88} y={64} c={accent} size={14}>
        {tour ? "Score breakdown" : "Local matches"}
      </T>
      <T x={61} y={94} size={20}>
        Frontend developer
      </T>
      <Rule x={61} y={107} w={211} />
      {(tour ? ["Skills", "Projects"] : ["React", "TypeScript"]).map((v, i) => (
        <g key={v} transform={`translate(63 ${128 + i * 27})`}>
          <T x={0} y={6} size={15} c={gray}>
            {v}
          </T>
          {tour ? (
            <>
              <Progress x={74} y={-1} w={i ? 38 : 67} />
              <Reveal>
                <T x={149} y={6} mono size={13}>
                  {i ? 32 : 60}
                </T>
              </Reveal>
            </>
          ) : (
            <Reveal>
              <Done x={118} y={0} r={8} />
            </Reveal>
          )}
        </g>
      ))}
      <g className="fxOut">
        <T x={62} y={191} c={accent} size={14.5}>
          {tour ? "Show breakdown" : "Compare résumé"}
        </T>
        <Route x={174} y={183} />
      </g>
      <Reveal>
        <T x={62} y={191} size={14.5} c={accent}>
          {tour ? "Total score" : "2 skills matched"}
        </T>
      </Reveal>
      <g transform={tour ? "translate(237 115)" : "translate(221 113)"}>
        <Surface x={0} y={0} w={128} h={110} r={14} c={shade} />
        <Ring x={64} y={50} r={33} c={mint} />
        <g className="fxUntil">
          <T x={64} y={57} center mono c={soft} size={15}>
            •••
          </T>
        </g>
        <Reveal late>
          <T x={64} y={57} center size={21} c={white}>
            92%
          </T>
        </Reveal>
        <T x={64} y={100} size={12} c={mint} mono center>
          MATCH
        </T>
      </g>
    </>
  );
}

export function Tree({ git }: { git: boolean }) {
  const Icon = git ? GitBranch : Braces;
  return (
    <>
      <Surface x={34} y={30} w={332} h={192} c={shade} />
      <Icon x={54} y={46} size={19} color={mint} />
      <T x={82} y={61} c={white} size={15}>
        {git ? "Commit history" : "Syntax tree"}
      </T>
      <T x={250} y={60} mono c={soft} size={13}>
        {git ? "index.html" : "update.ts"}
      </T>
      <Rule x={35} y={77} w={330} c={white} />
      {git ? (
        <>
          <T x={63} y={104} size={13} c={mint} mono>
            main
          </T>
          <path d="M65 121H326" stroke={mint} strokeWidth="2" />
          <path
            d="M119 121C153 121 139 165 175 165H220C258 165 240 121 283 121"
            pathLength="1"
            stroke={amber}
            strokeWidth="2.7"
            className="fxTrace"
          />
          {[67, 119, 204].map((x) => (
            <circle
              key={x}
              cx={x}
              cy="121"
              r="6"
              stroke={mint}
              strokeWidth="2.2"
              fill={ink}
            />
          ))}
          <Reveal>
            <circle cx="185" cy="165" r="7" fill={amber} />
            <T x={185} y={196} center mono size={13} c={amber}>
              Edit CSS
            </T>
          </Reveal>
          <Reveal late>
            <circle cx={283} cy={121} r={14} fill={mint} />
            <GitMerge x={274} y={112} size={18} color={ink} />
            <T x={291} y={163} size={15} c={mint} center>
              Merge
            </T>
          </Reveal>
        </>
      ) : (
        <>
          <CodeXml x={162} y={88} size={20} color={soft} />
          <T x={191} y={103} mono size={15} c={white}>
            Call
          </T>
          <Flow d="M196 111C196 128 115 109 115 133" c="#b9c4ff" />
          <Flow d="M196 111C196 128 269 109 269 133" c={mint} />
          <T x={115} y={154} center mono c="#c3ccff">
            save
          </T>
          <g className="fxOut">
            <T x={269} y={154} center mono c={amber}>
              data
            </T>
          </g>
          <Reveal>
            <T x={269} y={154} center mono c={mint}>
              clean(data)
            </T>
          </Reveal>
          <path d="M53 169h294" stroke="#ffffff21" />
          <T x={60} y={201} size={16} mono c={soft}>
            →
          </T>
          <g className="fxUntil">
            <T x={91} y={201} size={16} c={soft} mono>
              save(data)
            </T>
          </g>
          <Reveal late>
            <T x={91} y={201} size={16} c={mint} mono>
              save(clean(data))
            </T>
            <Done x={332} y={195} c={mint} />
          </Reveal>
        </>
      )}
    </>
  );
}
