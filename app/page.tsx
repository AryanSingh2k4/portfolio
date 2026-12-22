import Link from "next/link";
import { ArrowUpRight, ArrowDown, ArrowRight } from "lucide-react";
import { Location, Resume } from "./shell";
import { Socials } from "./social";
import Title from "./title";
import Scene from "./scene";
import { Stories } from "./stories";
import { WorkPreview } from "./work";
import Terminal from "./terminal";
import { larpNote } from "./notes";
export default function Home() {
  return (
    <>
      <section className="cover" tabIndex={-1} aria-label="Introduction">
        <Scene />
        <div className="hero">
          <div className="hand lead">
            Hey, I’m{" "}
            <svg viewBox="0 0 110 56">
              <path d="M4 19C71 -9 60 47 42 29S93 7 100 47M84 38L101 49L106 29" />
            </svg>
          </div>
          <Title text="Aryan Singh" />
          <svg
            className="slash"
            viewBox="0 0 340 30"
            preserveAspectRatio="none"
          >
            <path d="M4 22Q95 1 331 9Q196 8 72 24" />
          </svg>
          <div className="role lead">
            I work across AI, cybersecurity and web development, and contribute to open source.
          </div>
          <div className="buttons lead">
            <Link className="btn" href="/projects">
              View projects <ArrowUpRight size={20} />
            </Link>
            <Resume />
          </div>
        </div>
        <div className="strip">
          <Socials />
          <a className="scroll" href="#terminal">
            <ArrowDown size={17} /> Scroll to explore
          </a>
          <Location />
        </div>
      </section>
      <Terminal />
      <section id="selected" className="inner">
        <div className="heading">
          <h2>
            Selected work<span>.</span>
          </h2>
          <Link href="/projects">
            All projects <ArrowRight />
          </Link>
        </div>
        <Stories />
      </section>
      <WorkPreview />
      <section className="personal panel">
        <div>
          <div className="hand">Note to self</div>
          <h2>
            {larpNote.opening}
            <br />
            the{" "}
            <em>
              {larpNote.emphasis}
              <svg
                viewBox="0 0 122 24"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 15Q48 3 117 9Q78 8 35 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </em>{" "}
            {larpNote.ending}
          </h2>
          <p>
            I set out to build a simple portfolio. Somewhere along the way, I
            hid a game inside a terminal and taught flower petals how to land
            on a knight’s shoulder.
          </p>
          <div className="buttons">
            <Link href="/about">
              My story <ArrowUpRight />
            </Link>
            <Link href="/skills">
              Skills <ArrowUpRight />
            </Link>
          </div>
        </div>
        <PaperPlane />
      </section>
    </>
  );
}
function PaperPlane() {
  return (
    <svg
      className="paperPlane"
      viewBox="0 0 440 330"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        className="flightPath"
        d="M8 280C137 343 230 219 150 185C84 157 83 284 205 224Q233 211 257 174"
        stroke="currentColor"
        strokeDasharray="7 10"
        strokeWidth="2.5"
      />
      <g className="planeFold">
        <g stroke="var(--pencil)" strokeWidth="3.4">
          <path
            d="M173 114Q270 87 412 31L355 194 290 151 259 185 256 137Z"
            fill="var(--ink)"
          />
          <path
            d="M174 114L413 30 256 137ZM270 145L412 31Q382 114 356 195Z"
            fill="var(--pencil)"
          />
          <path d="M255 137L258 185 272 145 409 34M269 146l22 6M178 111 406 30" />
          <path d="M235 148l-53 28m48-9-18 14m27 6-13 11" />
          <path d="M335 52l-19-12m38 0-8-16m28 10 2-22M379 165l-6 23" />
        </g>
        <g stroke="var(--ink)" strokeWidth="2.4">
          <path d="M243 110l42-15m-34 20 23-8m-10 11 26-12" />
          <path
            d="M319 126l-13 5 6 10m25-8-6 19 12-5m-9-30-18 36"
            transform="translate(6 2) rotate(6 329 134)"
          />
          <path
            d="M309 125l4 2m19 20 4-2M356 169l6-19m-12 17 4-13"
            opacity=".65"
          />
        </g>
        <path
          d="M263 174l19-21m-16 14 9-16m-13 6 4-18"
          stroke="var(--pencil)"
          strokeWidth="1.4"
        />
      </g>
    </svg>
  );
}
