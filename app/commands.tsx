import Link from "next/link";
import { info, skills, experience } from "./data";
import { mail, github, linkedin } from "./social";
import { themeOptions } from "./themes";

export const commands = [
  "ls",
  "cd",
  "pwd",
  "cat",
  "history",
  "neofetch",
  "github",
  "about",
  "help",
  "whoami",
  "projects",
  "skills",
  "experience",
  "contact",
  "resume",
  "theme",
  ...themeOptions,
  "day",
  "night",
  "time",
  "quote",
  "clear",
];
const featured = ["careflow", "sentinel", "AICTE-Scrutiny-Dashboard"];
export const projectFilters = Array.from(
  new Set(Object.values(info).map(([, category]) => category.toLowerCase())),
);

export function response(command: string) {
  switch (command) {
    case "help":
      return (
        <>
          {commands.join("  ")}
          <br />
          Try cd projects, ls, cat careflow.md or projects ai.
          <br />
          Type theme to see the scenes, or enter a name like temple. Use day or
          night to change the light.
          <br />
          Use ↑ and ↓ for history and Tab to complete a command.
        </>
      );
    case "about":
    case "whoami":
      return (
        <>
          I’m Aryan Singh, a full-stack developer working on AI, cybersecurity,
          and web apps. <Link href="/about">About me ↗</Link>
        </>
      );
    case "skills":
      return (
        <>
          {skills.slice(0, 3).map(([group, tools]) => (
            <div key={group}>
              <b>{group}</b> {tools.split(",").slice(0, 5).join(", ")}
            </div>
          ))}
          <Link href="/skills">All skills ↗</Link>
        </>
      );
    case "experience":
      return (
        <>
          {experience.map(([, org, title]) => (
            <div key={org}>
              <b>{org}</b> — {title}
            </div>
          ))}
          <Link href="/experience">Full timeline ↗</Link>
        </>
      );
    case "contact":
      return (
        <>
          <Link href="/contact">Write to me ↗</Link>
          <br />
          <a href={"mailto:" + mail}>{mail}</a>
          <br />
          <a href={github} target="_blank">
            GitHub ↗
          </a>{" "}
          ·{" "}
          <a href={linkedin} target="_blank">
            LinkedIn ↗
          </a>
        </>
      );
    case "github":
      return (
        <a href={github} target="_blank">
          github.com/AryanSingh2k4 ↗
        </a>
      );
    case "resume":
      return (
        <a href="/Aryan-Singh-Resume.pdf" download>
          Download Aryan’s résumé (PDF) ↓
        </a>
      );
    case "time":
      return (
        "Local time · " +
        new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" }) +
        " IST"
      );
  }
  if (command === "projects" || command.startsWith("projects ")) {
    const q = command.slice(8).trim().replace("cybersecurity", "security");
    const category = projectFilters.includes(q);
    const results = q
      ? Object.keys(info).filter((k) =>
          category
            ? info[k][1].toLowerCase() === q
            : [k, ...info[k]].join(" ").toLowerCase().includes(q),
        )
      : featured;
    return (
      <>
        {!results.length
          ? "No matches. Try “projects ai”."
          : results.map((k) => (
              <div key={k}>
                <a href={github + "/" + k} target="_blank">
                  {info[k][0]} ↗
                </a>{" "}
                · {info[k][3] || info[k][1]}
              </div>
            ))}
        <Link
          href={
            q && results.length
              ? "/projects?" +
                new URLSearchParams(category ? { type: q } : { q })
              : "/projects"
          }
        >
          {q && results.length
            ? "View matching projects"
            : "Explore all projects"}{" "}
          ↗
        </Link>
      </>
    );
  }
  return (
    <>
      Unknown command. Type <b>help</b> for the list.
    </>
  );
}
