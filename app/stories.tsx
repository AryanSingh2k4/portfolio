"use client";
import { useEffect, useRef } from "react";
import { ArrowUpRight, CodeXml } from "lucide-react";
import { info } from "./data";
import { github } from "./social";
import repos from "./repos.json";
import ProjectArt from "./projects/project-art";
import "./projects/gallery.css";
const featured = ["careflow", "sentinel", "AICTE-Scrutiny-Dashboard"].map(
  (id) => repos.find((r) => r.name === id)!,
);
type Project = (typeof repos)[number];
function Links({ project }: { project: Project }) {
  const [name] = info[project.name];
  return (
    <div className="out">
      <a
        href={github + "/" + project.name}
        target="_blank"
        aria-label={"Source for " + name}
      >
        <CodeXml />
        Source
      </a>
      {project.homepage && (
        <a
          href={project.homepage}
          target="_blank"
          aria-label={"Website for " + name}
        >
          Website <ArrowUpRight />
        </a>
      )}
    </div>
  );
}

export function Stories({ items = featured }: { items?: typeof repos }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) =>
        e.target.classList.toggle("playing", e.isIntersecting),
      ),
    );
    ref.current
      ?.querySelectorAll("article")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);
  return (
    <div className="stories" ref={ref}>
      {items.map((r) => {
        const [name, type, body, stack] = info[r.name];
        return (
          <article key={r.name}>
            <a
              href={r.homepage || github + "/" + r.name}
              className="artLink"
              target="_blank"
              aria-label={"Open " + name + (r.homepage ? "" : " on GitHub")}
            >
              <ProjectArt id={r.name} />
            </a>
            <small>
              {type === "Forks" ? "Fork" : type}
              {(stack || r.language) && "  /  " + (stack || r.language)}
            </small>
            <h3>{name}</h3>
            <p>{body}</p>
            <Links project={r} />
          </article>
        );
      })}
    </div>
  );
}
