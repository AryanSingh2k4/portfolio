import Link from "next/link";
import { ArrowUpRight, ArrowDown, ArrowRight } from "lucide-react";
import { Location, Resume } from "./shell";
import { Socials } from "./social";
import Title from "./title";
import Scene from "./scene";
import { Stories } from "./stories";
import Terminal from "./terminal";
export default function Home() {
  return (
    <>
      <section className="cover">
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
            AI <i /> Cybersecurity <i /> Web Development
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
      <section className="personal panel">
        <div className="hand">A little about me</div>
        <h2>
          I build AI tools and web apps in Mumbai, with a focus on security.
        </h2>
        <div className="buttons">
          <Link href="/about">
            My story <ArrowUpRight />
          </Link>
          <Link href="/experience">
            Experience <ArrowUpRight />
          </Link>
          <Link href="/skills">
            Skills <ArrowUpRight />
          </Link>
        </div>
      </section>
    </>
  );
}
