import Link from "next/link";
import { info, skills, experience } from "./data";
import { mail, github, linkedin } from "./social";
import { changeTheme } from "./shell";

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
  "time",
  "clear",
];
const featured = ["careflow", "sentinel", "AICTE-Scrutiny-Dashboard"];
export const themeOptions = ["coder", "knight"];

export function response(command: string) {
  switch (command) {
    case "help":
      return (
        <>
          {commands.join("  ")}
          <br />
          Try cd projects, ls, cat careflow.md or projects ai.
          <br />
          Switch scenes with theme knight or theme coder. Use theme to toggle
          day and night.
          <br />
          Use ↑ and ↓ for history and Tab to complete a command.
        </>
      );
    case "about":
    case "whoami":
      return (
        <>
          I’m Aryan Singh, a full-stack developer in Mumbai working on AI,
          cybersecurity and web apps. <Link href="/about">About me ↗</Link>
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
    case "theme": {
      const night = document.documentElement.dataset.sky !== "night";
      changeTheme();
      return night ? "Night mode enabled." : "Day mode enabled.";
    }
    case "time":
      return (
        "Mumbai, India · " +
        new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" }) +
        " IST"
      );
  }
  if (command === "projects" || command.startsWith("projects ")) {
    const q = command.slice(8).trim().replace("cybersecurity", "security");
    const category = Object.values(info).some(
      ([, type]) => type.toLowerCase() === q,
    );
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
        <Link href="/projects">Explore all projects ↗</Link>
      </>
    );
  }
  return (
    <>
      Unknown command. Type <b>help</b> for the list.
    </>
  );
}
