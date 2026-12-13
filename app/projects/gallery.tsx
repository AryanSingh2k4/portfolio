"use client";
import { useState } from "react";
import { Search, Pause, Play } from "lucide-react";
import { Stories } from "../stories";
import { info } from "../data";
import repos from "../repos.json";
const catalogue = Object.keys(info).map((id) =>
  repos.find((r) => r.name === id)!,
);
export default function Gallery() {
  const [q, set] = useState(""),
    [filter, pick] = useState("All"),
    [paused, pause] = useState(false);
  const matches = catalogue.filter(
    (r) =>
      (filter === "All" || info[r.name][1] === filter) &&
      [r.name, r.language, ...info[r.name]]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase().trim()),
  );
  return (
    <div className={paused ? "paused" : ""}>
      <div className="filters">
        <div>
          {["All", "AI", "Security", "Web", "Mobile", "Forks"].map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => pick(f)}>
              {f}
            </button>
          ))}
        </div>
        <div>
          <label>
            <Search size={18} />
            <input
              type="search"
              placeholder="Search projects"
              aria-label="Search projects"
              value={q}
              onChange={(e) => set(e.target.value)}
            />
          </label>
          <button
            className="motionSwitch"
            title={paused ? "Play animations" : "Pause animations"}
            aria-label={paused ? "Play animations" : "Pause animations"}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        </div>
      </div>
      <span role="status" className="projectStatus">
        {matches.length} {matches.length === 1 ? "project" : "projects"}
      </span>
      {matches.length ? (
        <Stories items={matches} paused={paused} />
      ) : (
        <p>
          No matching projects.{" "}
          <button
            onClick={() => {
              set("");
              pick("All");
            }}
          >
            Clear filters
          </button>
        </p>
      )}
    </div>
  );
}
