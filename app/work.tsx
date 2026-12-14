import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experience, skills } from "./data";
import SkillIndex from "./skill-index";
import ProcessSketch from "./process-sketch";
import "./work.css";

export function WorkPreview() {
  return (
    <section className="workPreview panel">
      <div>
        <h2>Beyond GitHub<span>.</span></h2>
        <p>
          At Phasecor Healthcare, I build the storefront customers see and
          automate the work that follows an order. I’ve also built HR tools at
          Purplotus and led a team of eight designers across two college events.
        </p>
        <Link className="workNext" href="/experience">
          See my experience <ArrowUpRight size={19} />
        </Link>
      </div>
      <div className="printStack">
        {experience.map(job => (
          <Link key={job.id} href={"/experience#" + job.id}
            aria-label={job.role + " at " + job.company}
            className={"jobArt print-" + job.id}>
            <span className="perforation"><span className="engraving" /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Career() {
  return (
    <div className="career">
      {experience.map((job) => (
        <article key={job.id} id={job.id} className="panel position">
          <div className="jobArt" aria-hidden="true">
            <div className="perforation">
              <div className="engraving" />
            </div>
            <svg viewBox="0 0 148 77" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="37" cy="38" r="34" />
              <circle cx="37" cy="38" r="29" />
              <path d="M10 28h54M10 48h54M33 18h8m-4-4v8M33 58h8" />
              <text x="37" y="43" fill="currentColor" stroke="none" textAnchor="middle">
                {job.dates.match(/20\d\d/)?.[0]}
              </text>
              {[22, 32, 42, 52].map(y => (
                <path key={y} transform={"translate(0 " + y + ")"}
                  d="M66 0Q80 -7 102 0T146 0" />
              ))}
            </svg>
          </div>
          <div className="jobText">
            <div className="jobMeta">
              <small>{job.dates}</small>
              <small>{job.arrangement}</small>
            </div>
            <h2>{job.company}</h2>
            <h3>{job.role}</h3>
            <p>{job.detail}</p>
            <p>{job.result}<strong>{job.emphasis}</strong>{job.end}</p>
          </div>
        </article>
      ))}
      <Link className="workNext" href="/skills">Explore my skills <ArrowUpRight size={19} /></Link>
    </div>
  );
}

export function Toolkit() {
  return (
    <div className="skillsLayout">
      <SkillIndex />
      <div className="disciplines">
        {skills.map(({ id, name, example, href, tools, steps, description }) => (
          <article key={id} id={id} className="discipline panel">
            <h2>{name}</h2>
            <dl>
              {tools.map(([group, list]) => (
                <div key={group}><dt>{group}</dt><dd>{list}</dd></div>
              ))}
            </dl>
            <div className="application">
              <Link href={href}>{example}<ArrowUpRight size={18} /></Link>
              <p>{description}</p>
              <ProcessSketch id={id} steps={steps} />
            </div>
          </article>
        ))}
        <Link className="workNext" href="/projects">Browse all projects <ArrowUpRight size={19} /></Link>
      </div>
    </div>
  );
}
