"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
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

function Preview({
  items,
  initialIndex,
  onClose,
  startPaused,
}: {
  items: Project[];
  initialIndex: number;
  onClose: () => void;
  startPaused: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const touch = useRef<React.Touch | null>(null);
  const [index, setIndex] = useState(initialIndex);
  const [paused, pause] = useState(startPaused),
    [run, replay] = useState(0);
  const project = items[index];
  const [name, , description] = info[project.name];
  const total = items.length;
  function step(delta: number) {
    setIndex((i) => (i + delta + total) % total);
  }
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
      onKeyDown={(e) => {
        if (total < 2 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey)
          return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          step(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div>
        <div className="previewTitle">
          <h3 id="previewName" aria-live="polite" aria-atomic="true">
            {name}
          </h3>
          {total > 1 && (
            <div
              className="previewSteps"
              role="group"
              aria-label="Browse projects"
            >
              <button
                type="button"
                aria-label="Previous project"
                aria-keyshortcuts="ArrowLeft"
                title="Previous project (←)"
                onClick={() => step(-1)}
              >
                <ArrowLeft size={18} />
              </button>
              <span>
                {index + 1} / {total}
              </span>
              <button
                type="button"
                aria-label="Next project"
                aria-keyshortcuts="ArrowRight"
                title="Next project (→)"
                onClick={() => step(1)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          )}
          <button
            type="button"
            autoFocus
            aria-label="Close preview"
            onClick={() => ref.current?.close()}
          >
            <X size={21} />
          </button>
        </div>
        <div
          key={project.name}
          className={paused ? "previewFrame paused" : "previewFrame"}
          onTouchStart={(e) => {
            touch.current = e.touches.length === 1 ? e.touches[0] : null;
          }}
          onTouchEnd={(e) => {
            const start = touch.current;
            touch.current = null;
            if (!start || total < 2) return;
            const end = e.changedTouches[0];
            const dx = end.clientX - start.clientX;
            const dy = end.clientY - start.clientY;
            if (Math.abs(dx) > Math.max(50, 2 * Math.abs(dy)))
              step(dx < 0 ? 1 : -1);
          }}
        >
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
  const [preview, setPreview] = useState<number | null>(null);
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
      {items.map((r, index) => {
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
                onClick={() => setPreview(index)}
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
      {preview !== null && (
        <Preview
          items={items}
          initialIndex={preview}
          startPaused={paused}
          onClose={() => setPreview(null)}
        />
      )}
    </div>
  );
}
