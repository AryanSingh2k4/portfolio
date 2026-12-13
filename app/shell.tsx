"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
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
} from "lucide-react";
import Sound from "./sound";
import { Socials, mail } from "./social";
const pages = ["Home", "Projects", "Experience", "Skills", "About"];
export function changeTheme() {
  const root = document.documentElement;
  function flip() {
    root.dataset.sky = root.dataset.sky === "night" ? "day" : "night";
    try {
      localStorage.sky = root.dataset.sky;
    } catch {}
  }
  if (
    document.startViewTransition &&
    !matchMedia("(prefers-reduced-motion:reduce)").matches
  ) {
    // Resizing the window can cancel the animation after the theme changes.
    const transition = document.startViewTransition(flip);
    void transition.ready.catch(() => {});
  } else flip();
}
export function Navigation() {
  const path = usePathname(),
    [open, set] = useState(false);
  useEffect(() => set(false), [path]);
  return (
    <header
      className={path === "/" || path === "/contact" ? "floating" : ""}
      onKeyDown={(e) => e.key === "Escape" && set(false)}
    >
      <Link
        href="/"
        className="sign"
        aria-label="Aryan Singh home"
        onClick={() => set(false)}
      >
        AS<span>.</span>
      </Link>
      <nav className={open ? "expanded" : ""}>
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
      <Link href="/contact" className="invite">
        Let’s talk <ArrowUpRight />
      </Link>
      <div className="footbar">
        <Socials />
        <small>© {new Date().getFullYear()} Aryan Singh</small>
        <button onClick={() => window.scrollTo({ top: 0 })}>
          Back to top <ArrowUp size={17} />
        </button>
      </div>
    </footer>
  );
}
