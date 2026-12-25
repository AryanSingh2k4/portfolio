"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import {
  Moon,
  Sun,
  Menu,
  X,
  ArrowUpRight,
  ArrowUp,
  Download,
  Copy,
  Check,
  MapPin,
  Images,
  Link2,
  Dices,
} from "lucide-react";
import Sound from "./sound";
import Scene from "./scene";
import { themeOptions, thumbnail } from "./themes";
import {
  transition,
  useSceneChoice,
  updateSharedUrl,
} from "./use-scene-choice";
import { Socials, mail } from "./social";
const pages = ["Home", "Projects", "Experience", "Skills", "About"];
function changeTheme() {
  const root = document.documentElement;
  function flip() {
    root.dataset.sky = root.dataset.sky === "night" ? "day" : "night";
    try {
      localStorage.sky = root.dataset.sky;
    } catch {}
    updateSharedUrl();
  }
  transition(flip);
}
function SceneShare() {
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function copy() {
    const link = new URL(location.href);
    const { scene, sky } = document.documentElement.dataset;
    link.searchParams.set("scene", scene || "coder");
    link.searchParams.set("sky", sky || "day");
    try {
      await navigator.clipboard.writeText(link.href);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2300);
    } catch {
      setManual(link.href);
    }
  }
  return (
    <>
      <button type="button" onClick={copy}>
        {copied ? <Check size={16} /> : <Link2 size={17} />}
        <span aria-live="polite">
          {copied ? "Link copied" : "Copy page with scene"}
        </span>
      </button>
      {manual && (
        <input
          aria-label="Page link"
          readOnly
          autoFocus
          onFocus={(e) => e.target.select()}
          value={manual}
        />
      )}
    </>
  );
}
function ScenePicker() {
  const [active, select] = useSceneChoice();
  const trigger = useRef<HTMLButtonElement>(null);
  const popover = useRef<HTMLDivElement>(null);
  function choose(name: string) {
    select(name);
    popover.current?.hidePopover();
    trigger.current?.focus({ preventScroll: true });
  }
  return (
    <>
      <button
        className="artSwitch"
        ref={trigger}
        title="Change scene"
        aria-label="Change scene"
        popoverTarget="sceneMenu"
      >
        <Images size={21} />
      </button>
      <div
        id="sceneMenu"
        ref={popover}
        popover="auto"
        aria-label="Scenes"
        role="group"
      >
        <div className="pickerHeading">
          Choose a scene
          <button
            popoverTarget="sceneMenu"
            popoverTargetAction="hide"
            aria-label="Close scenes"
          >
            <X size={19} />
          </button>
        </div>
        <div className="pickerGrid">
          {["temple", ...themeOptions.filter((name) => name !== "temple")].map(
            (name) => (
              <button
                key={name}
                className={"choice " + name}
                aria-pressed={active === name}
                style={thumbnail(name)}
                onClick={() => choose(name)}
              >
                {name === "winterfell" ? "Game of Thrones" : name}
                {active === name && <Check size={16} />}
              </button>
            ),
          )}
        </div>
        <div className="sceneTools">
          <button
            type="button"
            onClick={() => {
              const others = themeOptions.filter((item) => item !== active);
              choose(others[Math.floor(Math.random() * others.length)]);
            }}
          >
            <Dices size={17} /> Surprise me
          </button>
          <SceneShare key={active} />
        </div>
      </div>
    </>
  );
}
export function Navigation() {
  const path = usePathname(),
    [open, set] = useState(false);
  useEffect(() => set(false), [path]);
  const menu = useRef<HTMLElement>(null),
    toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector("a")?.focus({ preventScroll: true });
    const outside = (e: Event) => {
      if (
        !menu.current?.contains(e.target as Node) &&
        !toggle.current?.contains(e.target as Node)
      )
        set(false);
    };
    const desktop = matchMedia("(min-width:901px)");
    const dismiss = () => set(false);
    desktop.addEventListener("change", dismiss);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      desktop.removeEventListener("change", dismiss);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  return (
    <header
      className={path === "/" || path === "/contact" ? "floating" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          set(false);
          toggle.current?.focus();
        }
      }}
    >
      <Link
        href="/"
        className="sign"
        aria-label="Aryan Singh home"
        onClick={() => set(false)}
      >
        AS<span>.</span>
      </Link>
      <nav
        ref={menu}
        id="mainNavigation"
        aria-label="Main"
        className={open ? "expanded" : ""}
      >
        {pages.map((p, i) => {
          const href = i ? "/" + p.toLowerCase() : "/";
          return (
            <Link
              key={p}
              href={href}
              aria-current={path === href ? "page" : undefined}
              onClick={() => set(false)}
            >
              {p}
              <svg viewBox="0 0 100 12" preserveAspectRatio="none">
                <path d="M2 9 Q47 1 98 4 L21 10" />
              </svg>
            </Link>
          );
        })}
      </nav>
      <div className="utilities">
        <Sound />
        <ScenePicker />
        <button
          className="switch"
          onClick={changeTheme}
          aria-label="Switch day and night"
        >
          <Moon />
          <Sun />
        </button>
        <Link className="talk" href="/contact" onClick={() => set(false)}>
          Let’s talk <ArrowUpRight size={18} />
        </Link>
        <button
          className="hamburger"
          ref={toggle}
          aria-controls="mainNavigation"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Resume() {
  return (
    <a className="btn ghost" href="/Aryan-Singh-Resume.pdf" download>
      <Download size={18} />
      Résumé
    </a>
  );
}
export function Location() {
  const [time, tick] = useState("");
  useEffect(() => {
    const update = () =>
      tick(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        }),
      );
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="location">
      <MapPin size={17} /> Mumbai, IN <span>{time}</span>
    </div>
  );
}
export function CopyEmail() {
  const [state, set] = useState("Copy email");
  return (
    <button
      className="copyAddress"
      aria-label={state}
      title={state}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(mail);
          set("Copied");
        } catch {
          set("Select the address to copy it");
        }
        setTimeout(() => set("Copy email"), 2400);
      }}
    >
      {state === "Copied" ? <Check size={17} /> : <Copy size={17} />}
      <span role="status">{state === "Copy email" ? "" : state}</span>
    </button>
  );
}
export function End() {
  const path = usePathname();
  if (path === "/contact") return null;
  return (
    <footer>
      <div className="closingScene">
        <Scene key={path} />
        <Link href="/contact" className="invite">
          Let’s talk <ArrowUpRight />
        </Link>
      </div>
      <div className="footbar">
        <Socials />
        <small>© {new Date().getFullYear()} Aryan Singh</small>
        <button
          onClick={() => {
            document
              .querySelector<HTMLElement>("header .sign")
              ?.focus({ preventScroll: true });
            window.scrollTo({ top: 0 });
          }}
        >
          Back to top <ArrowUp size={17} />
        </button>
      </div>
    </footer>
  );
}
