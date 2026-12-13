"use client";
import {
  useRef,
  useState,
  useLayoutEffect,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import {
  Folder,
  Terminal as Icon,
  Maximize2,
  Minimize2,
  Minus,
  X,
} from "lucide-react";
import { commands, response } from "./commands";
import { notes } from "./notes";
import { changeTheme } from "./shell";
import { themeOptions } from "./themes";
import { Check, CornerDownLeft } from "lucide-react";
import { info } from "./data";
import { github } from "./social";
import "./terminal.css";

const home = "/home/aryan/portfolio";
const directory = home + "/projects";
const paths = [
  "about.txt",
  "contact.txt",
  "experience.txt",
  "projects/",
  "resume.pdf",
  "skills.txt",
];
const files = Object.keys(info).map((key) => ({
  key,
  name: info[key][0].toLowerCase().replaceAll(" ", "-") + ".md",
}));
const contents = (cwd: string) =>
  cwd === home ? paths : files.map((f) => f.name);
const display = (cwd: string) => cwd.replace("/home/aryan", "~");
function resolve(cwd: string, arg: string) {
  const absolute = arg.replace(/^~(?=\/|$)/, "/home/aryan");
  const parts = absolute.startsWith("/") ? [] : cwd.split("/").filter(Boolean);
  for (const part of absolute.split("/")) {
    if (part === "..") {
      if (parts.length > 3) parts.pop();
    } else if (part && part !== ".") parts.push(part);
  }
  return "/" + parts.join("/");
}
function read(path: string) {
  if (path === home || path === directory)
    return "cat: " + display(path) + ": Is a directory";
  const base = path.slice(0, path.lastIndexOf("/")),
    name = path.slice(path.lastIndexOf("/") + 1);
  if (base === home && paths.includes(name))
    return response(name.split(".")[0]);
  const file = files.find((f) => f.name === name);
  if (base !== directory || !file)
    return "cat: " + display(path) + ": No such file or directory";
  const [title, category, description, stack] = info[file.key];
  return (
    <>
      <b># {title}</b> {category}
      <br />
      {description && (
        <>
          {description}
          <br />
        </>
      )}
      {stack && (
        <>
          {stack}
          <br />
        </>
      )}
      <a href={github + "/" + file.key} target="_blank">
        {github}/{file.key}
      </a>
    </>
  );
}
function Fetch() {
  return (
    <div className="fetch">
      <pre aria-hidden>{String.raw`        ___   _____
       /   | / ___/
      / /| | \__ \
     / ___ |___/ /
    /_/  |_/____/
`}</pre>
      <div>
        <b>aryan</b>@<b>studio</b>
        <br />
        ────────────
        <br />
        <b>Name</b> Aryan Singh
        <br />
        <b>Role</b> Full-stack developer
        <br />
        <b>Focus</b> AI / Cybersecurity / Web
        <br />
        <b>Shell</b> zsh
        <div className="swatches" aria-hidden>
          {[
            "#534f50",
            "#f27660",
            "#95c793",
            "#efbd63",
            "#88adce",
            "#be9dd6",
            "#78c6bd",
            "#f5e8d6",
          ].map((color) => (
            <i key={color} style={{ background: color }} />
          ))}
        </div>
      </div>
    </div>
  );
}
function Prompt({ cwd }: { cwd: string }) {
  return (
    <span className="shellPrompt">
      <b>aryan@studio</b>:<em>{display(cwd)}</em> ${" "}
    </span>
  );
}
type Entry = { id: number; cwd: string; command: string; output: ReactNode };
export default function Terminal() {
  const [cwd, cd] = useState(home),
    [input, setInput] = useState(""),
    [intro, welcome] = useState(true);
  const [entries, update] = useState<Entry[]>([]),
    [mode, setMode] = useState("normal");
  const history = useRef<string[]>([]),
    index = useRef(0),
    draft = useRef(""),
    seq = useRef(0),
    noteIndex = useRef(0);
  const field = useRef<HTMLInputElement>(null),
    screen = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = screen.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);
  const [active, select] = useState("");
  useLayoutEffect(() => {
    select(document.documentElement.dataset.scene || "coder");
  }, []);
  const expanded = mode === "max";
  useLayoutEffect(() => {
    if (!expanded) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setMode("normal");
    };
    document.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);
  function listing(path: string) {
    if (path !== home && path !== directory)
      return "ls: " + display(path) + ": No such directory";
    return (
      <div className="dirList">
        {contents(path).map((name) => (
          <button
            key={name}
            className={name.endsWith("/") ? "folder" : ""}
            onClick={() =>
              run(
                (name.endsWith("/") ? "ls " : "cat ") +
                  display(path) +
                  "/" +
                  name,
              )
            }
          >
            {name}
          </button>
        ))}
      </div>
    );
  }
  function run(raw: string) {
    const command = raw.trim(),
      key = command.toLowerCase().replace(/\s+/g, " ");
    const [cmd, ...args] = key.split(" ");
    setInput("");
    if (command) history.current = [...history.current.slice(-99), command];
    index.current = history.current.length;
    draft.current = "";
    if (cmd === "clear") {
      update([]);
      welcome(false);
      return;
    }
    let output: ReactNode = null;
    const arg = args.join(" ");
    const choice = cmd === "theme" ? arg : cmd;
    switch (
      themeOptions.includes(cmd) || ["themes", "day", "night"].includes(cmd)
        ? "theme"
        : cmd
    ) {
      case "":
        break;
      case "pwd":
        output = cwd;
        break;
      case "history":
        output = history.current
          .map((s, i) => String(i + 1).padStart(4) + "  " + s)
          .join("\n");
        break;
      case "quote":
      case "larp": {
        const note =
          cmd === "larp" ? notes[0] : notes[noteIndex.current++ % notes.length];
        output = <>“{note}”</>;
        break;
      }
      case "neofetch":
        output = <Fetch />;
        break;
      case "ls":
        output = listing(
          resolve(cwd, args.filter((a) => !a.startsWith("-")).join(" ")),
        );
        break;
      case "cd": {
        const path = !arg || arg === "~" ? home : resolve(cwd, arg);
        if (path === home || path === directory) cd(path);
        else output = "cd: no such directory: " + arg;
        break;
      }
      case "cat":
        output = arg ? read(resolve(cwd, arg)) : "usage: cat <filename>";
        break;
      case "theme": {
        if (themeOptions.includes(choice)) {
          document.documentElement.dataset.scene = choice;
          select(choice);
          try {
            localStorage.scene = choice;
          } catch {}
          output = (
            <>
              Scene changed to <b>{choice}</b>.
            </>
          );
          field.current?.blur();
          setMode("normal");
          if (location.hash === "#terminal") {
            window.history.replaceState(
              null,
              "",
              location.pathname + location.search,
            );
          }
          requestAnimationFrame(() => {
            const cover = document.querySelector<HTMLElement>(".cover");
            cover?.focus({ preventScroll: true });
            cover?.scrollIntoView({ block: "start" });
          });
        } else if (choice === "day" || choice === "night") {
          if ((document.documentElement.dataset.sky || "day") !== choice)
            changeTheme();
          output =
            choice === "day" ? "Day mode enabled." : "Night mode enabled.";
        } else {
          output = (
            <>
              {arg ? "Unknown scene. " : ""}Choose a scene or type its name.
              <div className="dirList sceneList">
                {[...themeOptions, "day", "night"].map((name) => (
                  <button key={name} onClick={() => run(name)}>
                    {name}
                  </button>
                ))}
              </div>
            </>
          );
        }
        break;
      }
      default:
        output = commands.includes(cmd)
          ? response(key)
          : "zsh: command not found: " + cmd + "  (try help)";
    }
    const next = { id: ++seq.current, cwd, command, output };
    update((lines) => [...lines.slice(-59), next]);
  }
  function keydown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.ctrlKey && e.key === "l") {
      e.preventDefault();
      update([]);
      welcome(false);
      return;
    }
    if (e.key === "Tab" && input && !e.shiftKey) {
      const split = input.lastIndexOf(" ") + 1,
        token = input.slice(split).toLowerCase(),
        start = input.slice(0, split);
      const prefix = token.slice(0, token.lastIndexOf("/") + 1);
      const dir = resolve(cwd, prefix);
      const options =
        start.toLowerCase() === "theme "
          ? themeOptions
          : split
            ? [home, directory].includes(dir)
              ? contents(dir).map((s) => prefix + s)
              : []
            : commands;
      const matches = options.filter((s) => s.startsWith(token));
      if (matches.length === 1 && token !== matches[0]) {
        e.preventDefault();
        setInput(start + matches[0]);
      }
    }
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      if (index.current === history.current.length) draft.current = input;
      index.current = Math.min(
        history.current.length,
        Math.max(0, index.current + (e.key === "ArrowUp" ? -1 : 1)),
      );
      setInput(history.current[index.current] ?? draft.current);
    }
  }
  function shortcut(name: string) {
    setMode("normal");
    run(name);
    if (!themeOptions.includes(name)) {
      requestAnimationFrame(() =>
        screen.current?.scrollIntoView({ block: "nearest" }),
      );
    }
  }
  function close() {
    setMode("closed");
    welcome(true);
    update([]);
    cd(home);
    setInput("");
    noteIndex.current = 0;
    history.current = [];
    draft.current = "";
    index.current = 0;
  }
  return (
    <section
      id="terminal"
      className="terminalSection"
      aria-label="Interactive portfolio terminal"
    >
      <div className="shellGuide">
        <h2>
          Try the terminal<span>.</span>
        </h2>
        <p>
          Type a command and press <kbd>Enter</kbd>, or click one below to run
          it.
        </p>
        <div className="quickCommands">
          {[
            ["help", "List every command"],
            ["projects ai", "Browse my AI work"],
            ["whoami", "Get to know me"],
            ["quote", "Notes to self"],
          ].map(([cmd, desc]) => (
            <button key={cmd} onClick={() => shortcut(cmd)}>
              <code>{cmd}</code>
              <span>{desc}</span>
              <CornerDownLeft size={16} />
            </button>
          ))}
        </div>
        <div className="hand">
          Change the scene
          <svg viewBox="0 0 110 56" aria-hidden>
            <path d="M4 19C71 -9 60 47 42 29S93 7 100 47M84 38L101 49L106 29" />
          </svg>
        </div>
        <div className="sceneChoices">
          {themeOptions.map((name) => (
            <button
              key={name}
              aria-pressed={name === active}
              onClick={() => shortcut(name)}
            >
              <span
                style={{ backgroundImage: "url(/" + name + "-thumb.webp)" }}
              >
                {name === active && <Check size={16} />}
              </span>
              {name}
            </button>
          ))}
        </div>
      </div>
      {mode === "closed" ? (
        <button className="reopen" onClick={() => setMode("normal")}>
          <Icon />
          Open terminal
        </button>
      ) : (
        <div className={"shellWindow " + mode}>
          <div
            className="shellBar"
            onDoubleClick={() => setMode(expanded ? "normal" : "max")}
          >
            <div className="lights">
              <button
                aria-label="Close terminal"
                title="Close terminal"
                onClick={close}
              >
                <X />
              </button>
              <button
                aria-label={
                  mode === "min" ? "Restore terminal" : "Minimize terminal"
                }
                title={mode === "min" ? "Restore" : "Minimize"}
                onClick={() => setMode(mode === "min" ? "normal" : "min")}
              >
                <Minus />
              </button>
              <button
                aria-label={expanded ? "Restore window" : "Maximize terminal"}
                title={expanded ? "Restore" : "Maximize"}
                onClick={() => setMode(expanded ? "normal" : "max")}
              >
                {expanded ? <Minimize2 /> : <Maximize2 />}
              </button>
            </div>
            <button
              className="shellTitle"
              onClick={() =>
                mode === "min" ? setMode("normal") : field.current?.focus()
              }
            >
              <Folder size={16} fill="currentColor" />
              {cwd === home ? "portfolio" : "projects"} — zsh
            </button>
          </div>
          <div
            className="shellScreen"
            ref={screen}
            onClick={(e) => {
              if (
                !(e.target as Element).closest("a,button,input") &&
                !window.getSelection()?.toString()
              )
                field.current?.focus();
            }}
          >
            {intro && (
              <>
                <Prompt cwd={home} />
                neofetch
                <Fetch />
                <Prompt cwd={home} />
                ls{listing(home)}
                <div className="hint">
                  Type <button onClick={() => run("help")}>help</button> for
                  commands or{" "}
                  <button onClick={() => run("theme")}>theme</button> to choose
                  a scene.
                </div>
              </>
            )}
            <div role="log" aria-label="Terminal output">
              {entries.map((row) => (
                <div key={row.id} className="shellLine">
                  <Prompt cwd={row.cwd} />
                  {row.command}
                  {row.output != null && (
                    <div className="shellResult">{row.output}</div>
                  )}
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                run(input);
              }}
            >
              <Prompt cwd={cwd} />
              <span className="shellField">
                <input
                  aria-label="Terminal command"
                  ref={field}
                  onKeyDown={keydown}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  enterKeyHint="go"
                  spellCheck={false}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={180}
                />
                {!input && <i />}
              </span>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
