import type { ReactNode } from "react";
import "./process-sketch.css";

const accent = "var(--lit)";
const paper = "var(--paper)";
const wash = "color-mix(in srgb, var(--lit) 18%, var(--paper))";

function Page({ children }: { children: ReactNode }) {
  return (
    <>
      <path d="M-29-36h39l17 17v56h-56Z" fill={paper} />
      <path d="M10-36v17h17Z" fill={wash} />
      {children}
    </>
  );
}
function Notes() {
  return (
    <>
      <path d="M-28-28l-12 4 9 51M-28-34l-6 2 4 61" />
      <Page>
        <path d="M-18-21h15M-18-6h34M-18 3h27M-18 12h34M-18 21H2" />
        <path d="M-18 3h28" stroke={accent} strokeWidth="5" opacity=".6" />
      </Page>
    </>
  );
}
function Window({ children }: { children: ReactNode }) {
  return (
    <>
      <rect x="-42" y="-31" width="84" height="62" rx="6" fill={paper} />
      <path d="M-42-17h84M-34-24h1m6 0h1m6 0h1" />
      {children}
    </>
  );
}
const check = <path d="M-12 2l8 8 18-21" stroke={accent} strokeWidth="4" />;
const panes = <Window>
  <path d="M-34-9h24v32h-24ZM-2 15 8 2l7 9 6-5 12 14H-2Z" fill={wash}/>
  <path d="M-29-3h14m-14 6h9m-9 6h12M-2-9h35" />
</Window>;

const drawings: Record<string, ReactNode[]> = {
  ai: [
    <Notes key="notes" />,
    <g key="vectors">
      {Array.from({ length: 63 }, (_, n) => {
        const x = (n % 9 - 4) * 10;
        const y = (Math.floor(n / 9) - 3) * 10;
        const close = Math.hypot(x - 10, y + 10) < 15;
        return <circle key={n} cx={x} cy={y} r={close ? 3 : 1.8}
          fill={close ? accent : "currentColor"} opacity={close ? 1 : 0.48} stroke="none" />;
      })}
      <g className="lens">
        <circle cx="10" cy="-10" r="22" stroke={accent} />
        <path d="M26 6l16 16" stroke={accent} strokeWidth="5" />
      </g>
    </g>,
    <g key="answer">
      <path d="M-31-31h57q11 0 11 11v29q0 11-11 11H-8l-18 15V20h-5q-11 0-11-11v-29q0-11 11-11Z" fill={paper}/>
      <path d="M-27-17h48M-27-5h37M-27 7h19" />
      <circle cx="26" cy="18" r="18" fill={wash} stroke={accent} />
      <g transform="translate(26 18) scale(.7)">{check}</g>
    </g>,
  ],
  security: [
    <Window key="finding">
      <path d="M-29-6H8m-37 11h17m-17 11h23"/>
      <path d="M20-3l24 39H-4Z" fill={wash} stroke={accent} />
      <path d="M20 10v10m0 7v1" stroke={accent} strokeWidth="4" />
    </Window>,
    <Window key="patch">
      <path d="M-30-4h10m8 0h37"/>
      <path d="M-30 13h10m-5-5v10m13-5h44" stroke={accent} strokeWidth="3.5"/>
    </Window>,
    <g key="review">
      <path d="M-22-24v48M20 24V-8q0-14-14-14H0M9-31l-10 9 10 9"/>
      <circle cx="-22" cy="-28" r="7" fill={paper}/>
      <circle cx="-22" cy="28" r="7" fill={paper}/>
      <circle cx="20" cy="22" r="17" fill={wash} stroke={accent}/>
      <g transform="translate(20 22) scale(.65)">{check}</g>
    </g>,
  ],
  web: [
    <Window key="browser">
      <path d="M-23-5h16l5 6h25v21h-46Z" fill={wash} />
      <path d="M-23 6h46" />
    </Window>,
    <g key="peer">
      <ellipse cx="0" cy="0" rx="35" ry="35" fill={paper} />
      <ellipse cx="0" cy="0" rx="18" ry="35"/>
      <path d="M-30-18h60M-30 18h60M0-35v70"/>
      <path d="M-45 0h90m-8-8 8 8-8 8" stroke={accent} strokeWidth="4"/>
    </g>,
    <g key="phone">
      <rect x="-21" y="-38" width="42" height="76" rx="7" fill={paper} />
      <path d="M-6-31H6M-5 31H5"/>
      {check}
    </g>,
  ],
  backend: [
    <Page key="scan">
      <path d="M-18-20H0m-18 10h27M-18 9h31m-31 9h22"/>
      <path d="M-38 0h76" stroke={accent} strokeWidth="4" className="scanBar"/>
    </Page>,
    <g key="rules">
      {[-24, 0, 24].map((y) =>
        <g key={y} transform={"translate(0 " + y + ")"}>
          <rect x="-34" y="-8" width="16" height="16" rx="2" fill={wash}/>
          <g transform="translate(-25 0) scale(.55)">{check}</g>
          <path d="M-6-4h38M-6 4h25"/>
        </g>)}
    </g>,
    <g key="fields">
      <path d="M0-38q14 10 33 12v26Q31 23 0 39Q-31 23-33 0v-26Q-14-28 0-38Z" fill={wash}/>
      <path d="M0-30q14 8 26 9v20Q24 18 0 31Q-24 18-26-1v-20Q-14-22 0-30Z" fill={paper}/>
      {check}
    </g>,
  ],
  design: [
    <g key="identity">
      <path d="M-42-28h84M-42 28h84M-28-40v80M28-40v80" opacity=".55" strokeDasharray="4 5"/>
      <circle r="28" fill={wash}/>
      <path d="M-20 15 0-22 20 15M-12 6H12" stroke={accent} strokeWidth="4"/>
    </g>,
    <g key="layouts">{panes}</g>,
    <g key="prints">
      <path d="M-25-29l-15 4 15 61 35-8" fill={wash}/>
      <g transform="rotate(9)">
        <path d="M-25-36h56v68h-56Z" fill={paper}/>
        <path d="M-17-26h40M-17-19H8M-17 24h40"/>
        <path d="M4-13l5 10 12 2-9 8 2 10-10-5-10 5 2-10-9-8 12-2Z" fill={accent} stroke={accent}/>
      </g>
    </g>,
  ],
};

export default function ProcessSketch({ id, steps }: { id: string; steps: string[] }) {
  return (
    <div className="process">
      <svg className="processSketch" viewBox="0 0 600 108" fill="none" stroke="currentColor"
        strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {[0, 200].map(x => (
          <g key={x} transform={"translate(" + x + " 0)"} stroke={accent}>
            <path d="M159 57q39-21 81 0" strokeDasharray="4 6" />
            <path d="M231 47l10 10-14 4" />
            <circle className="signal" r="4.5" fill={accent} stroke="none"/>
          </g>
        ))}
        {drawings[id].map((icon, i) => (
          <g key={steps[i]} transform={"translate(" + (100 + 200 * i) + " 54)"}>{icon}</g>
        ))}
      </svg>
      <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
    </div>
  );
}
