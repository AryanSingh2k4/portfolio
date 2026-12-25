"use client";

import { useSceneChoice } from "./use-scene-choice";

const motifs = {
  temple: (
    <g>
      <path fill="currentColor" d="M15 26l1-7-10 3 2-4-7-5 6-1-1-8 7 6L16 0l3 9 8-6-2 9 6 1-7 5 2 4-9-3Z"/>
      <path d="M16 11v11l-3 9m3-13L9 13m7 5 7-6" stroke="currentColor" fill="none"/>
    </g>
  ),
  knight: (
    <g>
      {[0, 72, 144, 216, 288].map(angle => (
        <path key={angle} transform={"rotate(" + angle + " 16 16)"}
          d="M16 17C6 12 8 0 16 4c7-5 12 5 0 13" fill="currentColor" opacity=".9"/>
      ))}
      <circle cx="16" cy="16" r="3" fill="var(--ink)" />
    </g>
  ),
  ronin: (
    <g fill="currentColor">
      <path d="M4 23Q5 5 20 5l-2 5 7-3Q21 21 4 23" />
      <path d="M19 29q1-12 11-12-2 10-11 12" opacity=".66" />
    </g>
  ),
  alchemist: (
    <g stroke="currentColor" strokeWidth="1.6" fill="none">
      <circle cx="13" cy="20" r="10" /><path d="M6 20q0-5 6-6M24 1v11m-5-5h11"/>
      <circle cx="28" cy="17" r="2" fill="currentColor"/>
    </g>
  ),
  winterfell: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      {[0, 60, 120, 180, 240, 300].map(angle => (
        <path key={angle} transform={"rotate(" + angle + " 16 16)"}
          d="M16 16V2m-4 3 4 4 4-4" />
      ))}
    </g>
  ),
  orbit: (
    <path fill="currentColor" d="M16 0q1 15 13 16Q17 17 16 32 14 17 2 16 15 15 16 0"/>
  ),
  beacon: (
    <path fill="currentColor" d="M0 11q10-4 16 6Q23 7 32 9 22 12 16 23 10 13 0 11" />
  ),
  coder: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
      <path d="M1 11 30 3 21 28l-9-7-6 4 2-10Z" fill="var(--paper)"/>
      <path d="M8 15 30 3 12 21M6 25l6-8 9 11"/>
    </g>
  ),
};

function Constellation({ mirror }: { mirror: boolean }) {
  return (
    <svg className="constellation" viewBox="0 0 60 600" preserveAspectRatio="none">
      <g transform={mirror ? "translate(60 0) scale(-1 1)" : undefined}>
        <path d="M34 0 12 81 39 119 21 250 47 302 24 356 14 445 46 487 25 600"
          stroke="currentColor" strokeWidth="1" opacity=".5" fill="none" pathLength="1" />
        {[[12,81],[39,119],[21,250],[47,302],[24,356],[14,445],[46,487]].map(([x,y],i) =>
          <circle key={x} cx={x} cy={y} fill="currentColor" r={i%2 ? 3 : 2} />
        )}
      </g>
    </svg>
  );
}

export default function LivingMargins() {
  const [scene] = useSceneChoice();
  return (
    <div className="margins" aria-hidden="true">
      {[0,1].map(side => (
        <div key={side} className="marginArt">
          {scene === "orbit" && <Constellation mirror={!!side} />}
          {[0,1,2,3,4].map(i => (
            <div key={i} className="drifter">
              <svg viewBox="0 0 32 32">{motifs[scene]}</svg>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
