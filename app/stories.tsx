"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CodeXml,
  Expand,
  Pause,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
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
  return (
    <div className="out">
      <a href={github + "/" + project.name} target="_blank">
        <CodeXml />
        Source
      </a>
      {project.homepage && (
        <a href={project.homepage} target="_blank">
          Website <ArrowUpRight />
        </a>
      )}
    </div>
  );
}

function Preview({
  project,
  onClose,
  startPaused,
}: {
  project: Project;
  onClose: () => void;
  startPaused: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [paused, pause] = useState(startPaused),
    [run, replay] = useState(0);
  const [name, , description] = info[project.name];
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      className="projectPreview"
      onClose={onClose}
      aria-labelledby="previewName"
      aria-describedby="previewDescription"
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div>
        <div className="previewTitle">
          <h3 id="previewName">{name}</h3>
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => ref.current?.close()}
          >
            <X size={21} />
          </button>
        </div>
        <div className={paused ? "previewFrame paused" : "previewFrame"}>
          <ProjectArt id={project.name} key={run} />
        </div>
        <p id="previewDescription">{description}</p>
        <div className="previewActions">
          <Links project={project} />
          <div className="playback">
            <button
              type="button"
              title="Replay illustration"
              aria-label="Replay illustration"
              onClick={() => {
                replay((n) => n + 1);
                pause(false);
              }}
            >
              <RotateCcw size={18} />
            </button>
            <button
              type="button"
              title={paused ? "Play illustration" : "Pause illustration"}
              aria-label={paused ? "Play illustration" : "Pause illustration"}
              onClick={() => pause((p) => !p)}
            >
              {paused ? <Play size={18} /> : <Pause size={18} />}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export function Stories({
  items = featured,
  paused = false,
}: {
  items?: typeof repos;
  paused?: boolean;
}) {
  const [preview, setPreview] = useState<Project | null>(null);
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
            <div className="artFrame">
              <a
                href={r.homepage || github + "/" + r.name}
                className="artLink"
                target="_blank"
                aria-label={"Open " + name + (r.homepage ? "" : " on GitHub")}
              >
                <ProjectArt id={r.name} />
              </a>
              <button
                type="button"
                className="expandArt"
                aria-label={"Enlarge " + name + " illustration"}
                aria-haspopup="dialog"
                title="Enlarge illustration"
                onClick={() => setPreview(r)}
              >
                <Expand size={16} />
              </button>
            </div>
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
      {preview && (
        <Preview
          project={preview}
          startPaused={paused}
          onClose={() => setPreview(null)}
        />
      )}
    </div>
  );
}
