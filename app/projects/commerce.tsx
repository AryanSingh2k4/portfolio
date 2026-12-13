import {
  ShoppingBag,
  Truck,
  AudioLines,
  Camera,
  ArrowDownRight,
  Wallet,
  Music2,
} from "lucide-react";
import {
  T,
  Surface,
  Rule,
  Done,
  Reveal,
  Progress,
  Route,
  each,
  accent,
  tint,
  ink,
  mint,
  shade,
  white,
  soft,
  paper,
  steel,
  glass,
} from "./drawing";

function Headset() {
  return (
    <g transform="translate(106 132) rotate(-20) scale(.95)">
      <ellipse cx="-4" cy="66" rx="53" ry="9" opacity=".1" fill={ink} />
      <path
        d="M-56 9v-26C-56-90 56-90 56-17V9"
        fill="none"
        stroke={steel}
        strokeWidth={8}
      />
      <path d="M-56-17C-56-90 56-90 56-17" stroke={shade} strokeWidth={13} />
      <path d="M-59-19C-58-92 56-92 59-19" stroke={steel} strokeWidth={2} />
      {[-1, 1].map((s) => (
        <g key={s} transform={`scale(${s} 1) rotate(11 49 25)`}>
          <rect
            x="29"
            y="-6"
            width="28"
            height="70"
            rx="13"
            fill={shade}
            stroke="#4e5963"
          />
          <path
            d="M35 1Q31 10 34 52M41-3Q36 3 39 57"
            stroke="#ffffff3f"
            strokeDasharray="1 2"
          />
          <rect
            x="48"
            y="-10"
            width="24"
            height="73"
            rx="12"
            fill={steel}
            stroke="#adb3ba"
          />
          <rect x="53" y="-7" width="18" height="67" rx="9" fill={paper} />
          <rect
            x="55"
            y="-5"
            width="14"
            height="60"
            rx="7"
            fill={steel}
            opacity={0.6}
          />
          <path d="M48-17Q49-13 61-9V13" stroke={steel} strokeWidth="6" />
          <circle cx="61" cy="13" r="4.4" fill={ink} stroke={steel} />
          <path d="M60 36v9" stroke={ink} strokeWidth="2.5" />
        </g>
      ))}
    </g>
  );
}

function CameraBody() {
  return (
    <g transform="translate(105 128) rotate(-12)" filter="var(--lift)">
      <rect
        x="-67"
        y="-39"
        width="138"
        height="87"
        rx="10"
        fill={steel}
        stroke="#262930"
      />
      <rect x="-67" y="-21" width="138" height="63" fill={shade} />
      <path d="M-25-38l10-18h38l12 18" fill={steel} stroke="#747781" />
      <rect x="-9" y="-51" width="25" height="7" rx="2.5" fill={shade} />
      <rect
        x="-54"
        y="-46"
        width="20"
        height="7"
        rx="1"
        fill={steel}
        stroke={ink}
      />
      <rect
        x="-59"
        y="-16"
        width="30"
        height="52"
        rx="8"
        fill="#171922"
        stroke="#737886"
      />
      {each(9).map((i) => (
        <path
          key={i}
          d={`M${-55 + i * 2.6}-10v40`}
          stroke="#373b43"
          strokeWidth="1.4"
        />
      ))}
      <path d="M-64-23H68" stroke="#fcf7eb" />
      <rect x="40" y="-34" width="21" height="8" rx="2" fill={ink} />
      <circle cx="45" cy="-30" r="2.3" fill="#b4d3e7" />
      <circle cx="-37" cy="-30" r="3.5" fill="#ad4430" />
      <g transform="translate(13 9)">
        <circle r="43" fill={steel} stroke={ink} />
        <circle
          r="39"
          fill={shade}
          stroke="#5f6167"
          strokeWidth="5"
          strokeDasharray="1 2"
        />
        <circle r="33" fill={ink} stroke="#7c8187" />
        <circle r="29" fill="#112632" stroke="#6c929d" strokeWidth="1.4" />
        {each(7).map((i) => (
          <path
            key={i}
            transform={`rotate(${(i * 360) / 7})`}
            d="M-12-24Q0-31 11-25L18-8L5-14Z"
            fill="#285063"
            stroke="#0d1d23"
          />
        ))}
        <circle r="14" fill="#0a151d" stroke="#233443" />
        <ellipse
          rx="10.5"
          ry="4.3"
          cx="-5"
          cy="-16"
          transform="rotate(-20)"
          fill="#ffffff7d"
        />
        <circle cx="9" cy="9" r="4" fill="#7992a1" opacity=".7" />
      </g>
    </g>
  );
}
function Pizza() {
  return (
    <g transform="translate(113 127) rotate(-11)">
      <circle
        r="78"
        fill={paper}
        stroke="#cdc6b1"
        strokeWidth="1.2"
        filter="var(--lift)"
      />
      <circle r="72" stroke="#dad3c5" />
      <circle r="66" fill="#bb5e27" stroke="#8e421b" />
      <circle r="62" fill="#d44622" stroke="#f1b252" strokeWidth="8" />
      <circle r="54" stroke="#952c17" strokeWidth="3" strokeDasharray="18 6" />
      {each(31).map((i) => (
        <g key={i} transform={`rotate(${i * 137.51})`}>
          <ellipse
            cy={62 + (i % 5) - 2}
            rx={2 + (i % 3)}
            ry={1 + (i % 2)}
            fill="#8b3915"
            opacity=".6"
          />
          <circle
            cx="2"
            cy={13 + ((i * 6) % 33)}
            r={i % 2 ? 4 : 7}
            fill="#f9ae52"
            opacity=".78"
          />
        </g>
      ))}
      {each(9).map((i) => (
        <g
          key={i}
          transform={`rotate(${i * 140}) translate(${(i * 7) % 11} ${i * 5})`}
        >
          <path
            d="M-9-2Q-7-14 3-8T9 4Q4 11-7 9T-9-2"
            fill="#ffe3a8"
            stroke="#ebb160"
          />
          <path d="M4 3Q6-13 20-8Q19 7 4 3" fill="#497235" />
          <path d="M4 3l12-9" stroke="#729346" />
        </g>
      ))}
      {each(6).map((i) => (
        <path
          key={i}
          transform={`rotate(${60 * i})`}
          d="M0 0V-66"
          stroke="#65260e"
          strokeOpacity=".56"
          strokeWidth="1.4"
        />
      ))}
    </g>
  );
}

export function Shopping({ id }: { id: string }) {
  const food = id === "into-the-woods",
    deal = id === "PixelFinds",
    Icon = food ? ShoppingBag : deal ? AudioLines : Camera;
  return (
    <>
      {!food && (
        <>
          <g transform="rotate(-6 111 126)">
            <Surface x={32} y={39} w={160} h={175} r={18} c={glass} />
          </g>
          {deal ? <Headset /> : <CameraBody />}
        </>
      )}
      {food && <Pizza />}
      <Surface x={186} y={57} w={183} h={151} c={shade} r={13} />
      <Icon x={203} y={74} color={tint} size={17} />
      <T x={228} y={88} mono size={12.5} c={tint}>
        {food ? "ORDER  #041" : deal ? "DEAL FINDER" : "PHOTO  /  01"}
      </T>
      <T x={203} y={117} size={19} c={white}>
        {food ? "Margherita" : deal ? "Headphones" : "Film camera"}
      </T>
      <Rule x={203} y={129} w={147} c={white} />
      <g className="fxOut">
        <rect x={203} y={149} width={148} height={38} rx={6} fill={paper} />
        <T x={277} y={173} size={15} center>
          {food ? "Checkout" : deal ? "Find deals" : "View details"}
        </T>
        <Route x={318} y={174} />
      </g>
      <Reveal>
        <T x={203} y={155} size={15} c={soft}>
          {food ? "Order placed" : deal ? "₹2,499" : "35 mm · Manual"}
        </T>
        {deal && (
          <path
            d="M203 149h46"
            stroke="#f59d75"
            strokeWidth="2"
            className="fxStrike"
            pathLength="1"
          />
        )}
        <g className="fxUntil">
          <Progress x={204} y={178} w={126} c={mint} />
        </g>
        <Reveal late>
          {food ? (
            <>
              <Truck x={203} y={170} size={19} color={mint} />
              <T x={229} y={185} size={15} c={mint}>
                On the way
              </T>
            </>
          ) : deal ? (
            <>
              <ArrowDownRight x={202} y={168} size={20} color={mint} />
              <T x={228} y={185} size={19} c={mint}>
                ₹1,999
              </T>
            </>
          ) : (
            <>
              <T x={203} y={185} size={18} c={mint}>
                ₹4,499
              </T>
              {[paper, steel, "#3c4457"].map((c, i) => (
                <circle
                  key={i}
                  cx={299 + i * 19}
                  cy="178"
                  r="7"
                  fill={c}
                  stroke="#ffffff5f"
                />
              ))}
            </>
          )}
        </Reveal>
      </Reveal>
    </>
  );
}

export function Ticket() {
  return (
    <>
      <g transform="rotate(-9 159 114)">
        <Surface x={43} y={28} w={205} h={184} r={8} c={shade} />
        {each(21).map((i) => (
          <path
            key={i}
            d={`M44 ${89 + i * 3.9}C118 ${164 + i * 3} 151 ${24 + i * 3.4} 247 ${99 + i * 3}`}
            stroke={i % 2 ? "#bd8be6" : tint}
            opacity=".74"
          />
        ))}
        <Music2 x={62} y={46} size={18} color={tint} />
        <T x={90} y={60} c={tint} mono size={13}>
          LIVE / 8 PM
        </T>
        <T x={59} y={94} c={white} size={30} serif>
          Jazz Night
        </T>
        <T x={63} y={188} c={white} size={14}>
          Get ticket
        </T>
        <path d="M145 183h17l-6-5m6 5-6 5" stroke={white} />
        <Route x={136} y={184} />
      </g>
      <g transform="rotate(7 280 146)">
        <Surface x={203} y={44} w={145} h={173} c={paper} r={9} />
        <T x={219} y={70} size={12.5} mono c={accent}>
          ADMIT ONE
        </T>
        <T x={219} y={100} size={22}>
          #0185
        </T>
        <g className="fxOut">
          <Progress x={221} y={123} w={102} />
        </g>
        <Reveal>
          {each(28).map((i) => (
            <path
              key={i}
              strokeWidth={[1, 3, 1.7, 2, 3.3][i % 5]}
              d={`M${221 + i * 4} 114v34`}
              stroke={ink}
            />
          ))}
        </Reveal>
        <path
          d="M204 161H347"
          stroke={accent}
          strokeDasharray="3 4"
          strokeOpacity=".6"
        />
        <g className="fxUntil">
          <Wallet x={218} y={181} strokeWidth={1.6} size={18} color={accent} />
          <T x={244} y={195} size={14} c={accent}>
            Mint ticket
          </T>
        </g>
        <Reveal late>
          <Done x={228} y={189} r={9} c={accent} />
          <T x={245} y={194} size={14} c={accent}>
            Collectible
          </T>
        </Reveal>
      </g>
    </>
  );
}
