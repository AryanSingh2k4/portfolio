"use client";
import { useState } from "react";
import repos from "../repos.json";
import { info } from "../data";
import { Links } from "../stories";
import { Search, Plus } from "lucide-react";
import ProjectArt from "./project-art";
export default function Archive() {
  const [q, set] = useState(""),
    [filter, pick] = useState("All");
  const items = repos.filter(
    (r) =>
      info[r.name] &&
      (filter === "All" || filter === info[r.name][1]) &&
      [...info[r.name], r.name, r.language]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase().trim()),
  );
  return (
    <div className="archive">
      <h2>
        Archive <sup>{items.length}</sup>
      </h2>
      <div className="filters">
        <div>
          {["All", "AI", "Security", "Web", "Mobile", "Forks"].map((f) => (
            <button key={f} onClick={() => pick(f)} aria-pressed={f === filter}>
              {f}
            </button>
          ))}
        </div>
        <label>
          <Search size={19} />
          <input
            type="search"
            value={q}
            onChange={(e) => set(e.target.value)}
            placeholder="Search projects"
            aria-label="Search projects"
          />
        </label>
      </div>
      {items.map((r) => {
        const [name, category, desc, stack] = info[r.name];
        return (
          <details key={r.name} name="archive">
            <summary>
              <ProjectArt id={r.name} />
              <span>{name}</span>
              <small>{category}</small>
              <Plus />
            </summary>
            <div className="archiveInfo">
              <small>{stack || r.language || category}</small>
              {desc && <p>{desc}</p>}
              <Links item={r} />
            </div>
          </details>
        );
      })}
      {!items.length && (
        <button
          onClick={() => {
            set("");
            pick("All");
          }}
        >
          No matches. Clear filters
        </button>
      )}
    </div>
  );
}
