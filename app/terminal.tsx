"use client";
import {
  useRef,
  useState,
  useLayoutEffect,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  CornerDownLeft,
  Folder,
  Terminal as Icon,
  Maximize2,
  Minimize2,
  Minus,
  X,
} from "lucide-react";
import { commands, projectFilters, response } from "./commands";
import { notes } from "./notes";
import { changeTheme } from "./shell";
import { themeOptions } from "./themes";
import { useSceneChoice } from "./use-scene-choice";
import { info } from "./data";
import { github } from "./social";
import "./terminal.css";

const home = "/home/aryan/portfolio";
const homeDepth = home.split("/").length - 1;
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
  // The portfolio is the root of this virtual file system. Accept both ~/
  // and the full ~/portfolio/ path shown at the prompt.
  const absolute = arg.replace(/^~(?:\/portfolio)?(?=\/|$)/, home);
  const parts = absolute.startsWith("/") ? [] : cwd.split("/").filter(Boolean);
  for (const part of absolute.split("/")) {
    if (part === "..") {
      if (parts.length > homeDepth) parts.pop();
    } else if (part && part !== ".") parts.push(part);
  }
  return "/" + parts.join("/");
}
const scenes = [...themeOptions, "day", "night"];

function complete(input: string, cwd: string) {
  const start = input.slice(0, input.lastIndexOf(" ") + 1);
  const token = input.slice(start.length).toLowerCase();
  const cmd = start.trim().toLowerCase().split(/\s+/)[0];
  let options: string[];
  if (!start) options = commands;
  else if (cmd === "theme") options = scenes;
  else if (cmd === "projects") options = projectFilters;
  else if (["cd", "ls", "cat"].includes(cmd)) {
    const prefix = token.slice(0, token.lastIndexOf("/") + 1);
    const dir = resolve(cwd, prefix);
    if (dir !== home && dir !== directory) return input;
    const files =
      cmd === "cd" || cmd === "ls"
        ? dir === home
          ? ["projects/"]
          : ["../"]
        : contents(dir);
    options = files.map((name) => prefix + name);
  } else return input;

  const matches = options.filter((name) => name.startsWith(token));
  return matches.length === 1 ? start + matches[0] : input;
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
            "var(--glow,#f27660)",
            "#95c793",
            "var(--dirTint,#efbd63)",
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
function WindowFrame({
  mode,
  modal,
  restore,
  children,
}: {
  mode: string;
  modal: React.RefObject<HTMLDialogElement | null>;
  restore: () => void;
  children: ReactNode;
}) {
  if (mode === "max")
    return (
      <dialog
        ref={modal}
        className="shellWindow max"
        aria-label="Portfolio terminal"
        onCancel={restore}
      >
        {children}
      </dialog>
    );
  return <div className={"shellWindow " + mode}>{children}</div>;
}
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
    reopen = useRef<HTMLButtonElement>(null),
    resize = useRef<HTMLButtonElement>(null),
    modal = useRef<HTMLDialogElement>(null),
    screen = useRef<HTMLDivElement>(null);
  const [active, select] = useSceneChoice();
  const expanded = mode === "max";
  const previousMode = useRef(mode);
  useLayoutEffect(() => {
    const previous = previousMode.current;
    previousMode.current = mode;
    const dialog = modal.current;
    if (dialog) {
      dialog.showModal();
      field.current?.focus();
      return () => dialog.close();
    }
    if (mode === "closed") reopen.current?.focus();
    else if (previous === "max") resize.current?.focus({ preventScroll: true });
    else if (previous === "closed")
      field.current?.focus({ preventScroll: true });
  }, [mode]);
  useLayoutEffect(() => {
    const el = screen.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries, mode]);
  function listing(path: string) {
    if (path !== home && path !== directory)
      return "ls: " + display(path) + ": No such directory";
    return (
      <div className="dirList">
        {contents(path).map((name) => (
          <button
            key={name}
            className={name.endsWith("/") ? "folder" : ""}
            data-command={
              (name.endsWith("/") ? "ls " : "cat ") + display(path) + "/" + name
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
          select(choice);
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
                {scenes.map((name) => (
                  <button key={name} data-command={name}>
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
  function recall(direction: -1 | 1) {
    if (index.current === history.current.length) draft.current = input;
    index.current = Math.min(
      history.current.length,
      Math.max(0, index.current + direction),
    );
    setInput(history.current[index.current] ?? draft.current);
    field.current?.focus({ preventScroll: true });
  }
  function keydown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.ctrlKey && e.key === "l") {
      e.preventDefault();
      update([]);
      welcome(false);
      return;
    }
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (
      e.key === "Tab" &&
      input &&
      e.currentTarget.selectionStart === input.length
    ) {
      const completion = complete(input, cwd);
      if (completion !== input) {
        e.preventDefault();
        setInput(completion);
      }
    }
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      recall(e.key === "ArrowUp" ? -1 : 1);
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
              className={name}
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
        <button
          ref={reopen}
          className="reopen"
          onClick={() => setMode("normal")}
        >
          <Icon />
          Open terminal
        </button>
      ) : (
        <WindowFrame
          mode={mode}
          modal={modal}
          restore={() => setMode("normal")}
        >
          <div
            className="shellBar"
            onDoubleClick={(event) => {
              if (!(event.target as Element).closest(".lights"))
                setMode(expanded ? "normal" : "max");
            }}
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
                ref={resize}
                aria-label={expanded ? "Restore window" : "Maximize terminal"}
                title={expanded ? "Restore" : "Maximize"}
                onClick={() => setMode(expanded ? "normal" : "max")}
              >
                {expanded ? <Minimize2 /> : <Maximize2 />}
              </button>
            </div>
            <button
              className="shellTitle"
              title={mode === "min" ? "Restore terminal" : "Focus command line"}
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
              // Commands in older output should run in the current directory.
              const target = e.target as Element;
              const command = target.closest<HTMLButtonElement>(
                "button[data-command]",
              )?.dataset.command;
              if (command) return run(command);
              if (
                !target.closest("a,button,input") &&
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
                  Type <button data-command="help">help</button> for commands or{" "}
                  <button data-command="theme">theme</button> to choose a scene.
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
                  aria-keyshortcuts="ArrowUp ArrowDown Control+L"
                  placeholder=" "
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
              <div className="shellKeys">
                <button
                  type="button"
                  aria-label="Previous command"
                  onClick={() => recall(-1)}
                  disabled={!index.current}
                >
                  <ArrowUp />
                </button>
                <button
                  type="button"
                  aria-label="Next command"
                  onClick={() => recall(1)}
                  disabled={index.current === history.current.length}
                >
                  <ArrowDown />
                </button>
                <button
                  type="submit"
                  aria-label="Run command"
                  disabled={!input.trim()}
                >
                  <CornerDownLeft />
                </button>
              </div>
            </form>
          </div>
        </WindowFrame>
      )}
    </section>
  );
}
