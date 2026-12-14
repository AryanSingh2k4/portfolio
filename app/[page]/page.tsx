import { experience, skills } from "../data";
import { CopyEmail, Resume } from "../shell";
import ContactForm from "../contact-form";
import { motto } from "../notes";
import { Socials, mail } from "../social";
import Title from "../title";
import Scene from "../scene";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { notFound } from "next/navigation";
const names = {
  about: "About me",
  experience: "Experience",
  skills: "Skills",
  contact: "Contact",
};
type Props = { params: Promise<{ page: keyof typeof names }> };
export function generateStaticParams() {
  return Object.keys(names).map((page) => ({ page }));
}
export async function generateMetadata({ params }: Props) {
  return { title: names[(await params).page] };
}
export default async function Page({ params }: Props) {
  const { page } = await params;
  if (!Object.hasOwn(names, page)) notFound();
  if (page === "contact")
    return (
      <section className="cover contact">
        <Scene />
        <div className="correspondence">
          <div className="hand lead">
            Have a project in mind?
            <svg viewBox="0 0 110 56" aria-hidden="true">
              <path d="M4 19C71 -9 60 47 42 29S93 7 100 47M84 38L101 49L106 29" />
            </svg>
          </div>
          <Title text="Let’s talk" />
          <ContactForm />
        </div>
        <div className="strip">
          <Socials />
          <div className="directLine">
            <a href={"mailto:" + mail}>{mail}</a>
            <CopyEmail />
          </div>
        </div>
      </section>
    );
  return (
    <section className={"inner " + page}>
      <Title text={names[page]} />
      {page === "experience" && (
        <div className="timeline">
          {experience.map(([dates, org, title, body]) => (
            <article
              className="panel"
              key={org}
              id={title === "Design Head" ? "design" : undefined}
            >
              <small>{dates}</small>
              <div>
                <h3>{org}</h3>
                <strong>{title}</strong>
                <p>{body}</p>
              </div>
            </article>
          ))}
          <Resume />
        </div>
      )}
      {page === "skills" && (
        <div className="toolkit">
          {skills.map(([name, list, example, description, href], i) => (
            <details key={name} open={i === 0} className="panel">
              <summary>
                <small>0{i + 1}</small>
                {name}
                <Plus />
              </summary>
              <div>
                {list.split(",").map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
              <Link className="skillExample" href={href}>
                <strong>
                  {example} <ArrowUpRight size={17} />
                </strong>
                {description}
              </Link>
            </details>
          ))}
        </div>
      )}
      {page === "about" && (
        <div className="story">
          <figure className="lead">
            <div />
            <figcaption className="hand" lang="la">
              {motto}
            </figcaption>
          </figure>
          <article className="lead">
            <h3>Hi, I’m Aryan.</h3>
            <p>
              I’m a full-stack developer and computer science student. I run
              technical operations at Phasecor Healthcare and build websites for
              clients.
            </p>
            <p>
              My favorite part comes right after “it works.” That’s when I get
              to ask, “Okay, what breaks it?” What happens when a patient asks
              CareFlow something the clinic never wrote down? Can ScrutiniX
              still check a document if the model times out?
            </p>
            <p>
              I’m the kind of developer who gives the underline beneath his name
              its own animation. In 2026, I led a team of eight designers for
              Model Business Summit and Zephyr.
            </p>
            <Resume />
          </article>
          <div className="panel education">
            <h2>
              Education<span>.</span>
            </h2>
            <h3>Lokmanya Tilak College of Engineering</h3>
            <p>
              B.E. in Computer Science and Engineering, specializing in IoT and
              Cyber Security including Blockchain Technology · Expected 2027
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
