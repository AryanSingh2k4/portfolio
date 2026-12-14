"use client";
import { useEffect, useState } from "react";
import { Search, Pause, Play } from "lucide-react";
import { Stories } from "../stories";
import { info } from "../data";
import repos from "../repos.json";
const categories = ["All", "AI", "Security", "Web", "Mobile", "Forks"];
const catalogue = Object.keys(info).map((id) =>
  repos.find((r) => r.name === id)!,
);
export default function Gallery() {
  const [q, set] = useState(""),
    [filter, pick] = useState("All"),
    [paused, pause] = useState(false);
  useEffect(() => {
    function readFilters() {
      const params = new URLSearchParams(location.search);
      const type = params.get("type")?.toLowerCase();
      pick(categories.find((name) => name.toLowerCase() === type) ?? "All");
      set(params.get("q") ?? "");
    }
    readFilters();
    window.addEventListener("popstate", readFilters);
    return () => window.removeEventListener("popstate", readFilters);
  }, []);
  function update(type: string, query: string) {
    pick(type);
    set(query);
    const url = new URL(location.href);
    if (type === "All") url.searchParams.delete("type");
    else url.searchParams.set("type", type.toLowerCase());
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    history.replaceState(null, "", url);
  }
  const filtered = filter !== "All" || !!q;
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
          {categories.map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => update(f, q)}
            >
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
              onChange={(e) => update(filter, e.target.value)}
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
      <div className={filtered ? "filterSummary" : "projectStatus"}>
        <span role="status">
          {matches.length
            ? matches.length +
              " " +
              (matches.length === 1 ? "project" : "projects")
            : "No matching projects"}
        </span>
        {filtered && (
          <button onClick={() => update("All", "")}>Clear filters</button>
        )}
      </div>
      {!!matches.length && (
        <Stories key={filter + ":" + q} items={matches} paused={paused} />
      )}
    </div>
  );
}
