import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, X } from "lucide-react";
import { useSceneChoice } from "./use-scene-choice";
import "./secrets.css";

const programs = {
  matrix: "Make it rain",
  ascii: "Print the current scene as text",
  snake: "Play a round of Snake",
};
type Program = keyof typeof programs;
export function isSecret(name?: string): name is Program {
  return !!name && Object.hasOwn(programs, name);
}

export function HiddenFiles() {
  return (
    <div className="secrets">
      <b># You found the hidden commands.</b>
      {Object.entries(programs).map(([cmd, label]) => (
        <div key={cmd}>
          <button data-command={cmd}>{cmd}</button> {label}
        </div>
      ))}
    </div>
  );
}

export function Secret({ name, quit }: { name: Program; quit: () => void }) {
  return (
    <div className="hiddenProgram" role="region" aria-label={programs[name]}>
      <button onClick={quit} className="quitProgram" aria-label="Exit program"><X size={17} /></button>
      {name === "snake" ? <Snake /> : name === "matrix" ? <Rain /> : <PrintScene />}
    </div>
  );
}

function Rain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const color = getComputedStyle(c).color;
    const glyphs = "0123456789アイウエオカキクケコサシスセソ{}<>/#$";
    const drops = Array.from({ length: 54 }, () => Math.random() * 31);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function draw() {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.font = "16px monospace";
      drops.forEach((y, x) => {
        for (let tail = 0; tail < 12; tail++) {
          const row = Math.floor(y) - tail;
          if (row < 0 || row > 17) continue;
          ctx.fillStyle = tail ? color : "white";
          ctx.globalAlpha = (1 - tail / 12) ** 2;
          ctx.fillText(glyphs[(row * 13 + x * 7) % glyphs.length], x * 16, row * 17);
        }
        drops[x] = (y + 0.36 + (x % 5) * 0.16) % 31;
      });
    }
    draw();
    const timer = window.setInterval(() => {
      if (!motion.matches && !document.hidden) draw();
    }, 85);
    return () => clearInterval(timer);
  }, []);
  return <canvas className="matrixRain" width="864" height="288" ref={ref} aria-label="Cascading columns of characters" />;
}

function PrintScene() {
  const [scene] = useSceneChoice();
  const [art, setArt] = useState("");
  useEffect(() => {
    const img = new Image();
    const night = document.documentElement.dataset.sky === "night";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = 112;
      canvas.height = 28;
      const ramp = " .:;!+*x&%@";
      ctx.drawImage(img, 0, 0, 112, 28);
      const { data } = ctx.getImageData(0, 0, 112, 28);
      let output = "";
      for (let i = 0; i < data.length; i += 4) {
        const brightness = (data[i] * 0.3 + data[i+1] * 0.6 + data[i+2] * 0.1) / 255;
        output += ramp[Math.round((night ? brightness : 1 - brightness) * (ramp.length - 1))];
        if ((i / 4 + 1) % 112 === 0) output += "\n";
      }
      setArt(output);
    };
    img.onerror = () => setArt("Couldn’t load the scene.");
    img.src = "/" + scene + (night ? "-night" : "") + "-thumb.webp";
    return () => { img.onload = img.onerror = null; };
  }, [scene]);
  return (
    <pre role="img" aria-label={scene + " rendered as ASCII art"} className="sceneProof">
      {art}
    </pre>
  );
}

const width = 24, height = 10;
const directions = { ArrowLeft: -1, ArrowUp: -width, ArrowDown: width, ArrowRight: 1 };
const icons = { ArrowLeft, ArrowUp, ArrowDown, ArrowRight };
const initial = { body: [126, 125, 124], food: 135, status: "ready" };

function Snake() {
  const [game, setGame] = useState(initial);
  const board = useRef<HTMLDivElement>(null);
  const direction = useRef(1), pending = useRef(1);
  const playing = game.status === "playing";
  const finished = game.status === "over" || game.status === "won";
  function turn(key: string) {
    const next = directions[key];
    if (next !== -direction.current) pending.current = next;
  }
  function toggle() {
    if (finished) direction.current = pending.current = 1;
    setGame({ ...(finished ? initial : game), status: playing ? "paused" : "playing" });
    board.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      direction.current = pending.current;
      const delta = direction.current;
      const rand = Math.random();
      setGame(g => {
        if (g.status !== "playing") return g;
        const [head] = g.body;
        const next = head + delta;
        const eating = next === g.food;
        const body = eating ? g.body : g.body.slice(0, -1);
        if (next < 0 || next >= width * height || body.includes(next) ||
            (Math.abs(delta) === 1 && Math.floor(head / width) !== Math.floor(next / width))) {
          return { ...g, status: "over" };
        }
        const moved = [next, ...body];
        if (!eating) return { ...g, body: moved };
        const free = Array.from({ length: width * height }, (_, i) => i).filter(i => !moved.includes(i));
        return { body: moved, food: free[Math.floor(rand * free.length)], status: free.length ? "playing" : "won" };
      });
    }, 190);
    return () => clearInterval(interval);
  }, [playing]);
  return (
    <div className="snakeGame" ref={board} tabIndex={0} role="group" aria-label="Snake. Use arrow keys to move and space to pause."
      onBlur={e => {
        if (playing && !e.currentTarget.contains(e.relatedTarget as Node))
          setGame(g => ({ ...g, status: "paused" }));
      }}
      onKeyDown={e => {
        if (Object.hasOwn(directions, e.key)) {
          e.preventDefault();
          turn(e.key);
        } else if (e.key === " " && e.target === e.currentTarget) {
          e.preventDefault();
          toggle();
        }
      }}>
      <div className="snakeStatus" role="status">
        {game.status === "won" ? "You won!" : finished ? "Game over" : "Snake"} · {game.body.length - initial.body.length} pts
      </div>
      <svg viewBox="0 0 240 100" aria-hidden="true">
        {game.body.map((id, i) => <rect x={(id % width)*10+1} y={Math.floor(id / width)*10+1}
          key={id} width="8" height="8" rx="1" fill={i ? "currentColor" : "white"} />)}
        {game.status !== "won" && <circle cx={(game.food % width)*10+5} cy={Math.floor(game.food / width)*10+5} r="4" fill="var(--dir)" />}
      </svg>
      <div className="gameKeys">
        <button onClick={toggle}>{playing ? "Pause" : finished ? "Retry" : game.status === "ready" ? "Start" : "Resume"}</button>
        {Object.entries(icons).map(([key, Icon]) => (
          <button key={key} aria-label={key.replace("Arrow", "Move ")} onClick={() => {
            turn(key);
            board.current?.focus({ preventScroll: true });
          }}><Icon size={17}/></button>
        ))}
      </div>
    </div>
  );
}
