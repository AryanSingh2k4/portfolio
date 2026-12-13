"use client";
import { useRef, useEffect } from "react";

// Coordinates follow the illustrated canopy and the knight's right shoulder.
function blossoms(
  ctx: CanvasRenderingContext2D,
  seeds: number[][],
  w: number,
  h: number,
  time: number,
  night: boolean,
  px: number,
  py: number,
  sakura: boolean,
) {
  const scale = w / 1942;
  for (const [i, [a, b, z, tilt]] of seeds.entries()) {
    if (i >= (sakura ? 32 : 62)) break;
    const phase = (a + time * (0.07 + 0.065 * z)) % 1;
    const resting = !sakura && i % 8 === 0;
    const travel = resting ? Math.min(1, phase / 0.76) : phase;
    const sway =
      Math.sin(phase * 10 + tilt * 32) * 0.029 +
      Math.sin(time * 0.9 + a * 20) * 0.017;
    const x = resting
      ? 0.846 + 0.048 * b + (0.13 + sway * 2) * (1 - travel)
      : sakura
        ? 0.72 +
          b * 0.32 -
          travel * 0.31 +
          sway * 1.6 +
          Math.sin(time * 0.55) * 0.045
        : 0.56 + b * 0.47 - 0.15 * travel + sway;
    const y = resting
      ? 0.115 + travel * (0.282 + b * 0.058)
      : sakura
        ? 0.06 + travel * 0.88 + 0.036 * Math.sin(a * 17 + time * 1.7)
        : 0.08 + 0.13 * (1 - b) + travel * 0.84;
    const dx = (x - px) * w,
      dy = (y - py) * h;
    const wind =
      Math.exp(-(dx * dx + dy * dy) / 12000) * (resting ? 1 - travel : 1);
    ctx.save();
    ctx.translate(w * x + dx * wind, h * y + dy * wind);
    ctx.rotate(tilt * 6 + travel * (4 + z * 9));
    const r = (3 + z * z * 9) * scale;
    ctx.scale(r, r * (0.22 + 0.78 * Math.abs(Math.sin(travel * 9 + a * 12))));
    ctx.globalAlpha =
      Math.min(1, phase * 9, (1 - phase) * 9) * (0.48 + 0.5 * z);
    const count = !sakura && i % 6 === 0 ? 5 : 1;
    for (let k = 0; k < count; k++) {
      ctx.rotate((Math.PI * 2) / count);
      ctx.fillStyle = sakura
        ? tilt > 0.55
          ? "#ff6332"
          : night
            ? "#ffaa65"
            : "#e4451b"
        : tilt > 0.52
          ? night
            ? "#fb3846"
            : "#f04020"
          : night
            ? "#c51431"
            : "#b11715";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-0.93, -0.58, -0.62, -1.72, 0.02, -1.39);
      ctx.bezierCurveTo(0.86, -1.77, 0.85, -0.34, 0, 0);
      ctx.fill();
      ctx.strokeStyle = sakura ? "#551909cf" : "#590c1b88";
      ctx.lineWidth = 0.075;
      ctx.stroke();
    }
    if (count > 1) {
      ctx.fillStyle = "#522024";
      ctx.beginPath();
      ctx.arc(0, 0, 0.29, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
// Draw the bubbles in the same coordinate system as the printed flask and wick.
function alchemy(
  ctx: CanvasRenderingContext2D,
  seeds: number[][],
  w: number,
  h: number,
  t: number,
  night: boolean,
  mx: number,
  my: number,
) {
  ctx.save();
  ctx.scale(w / 1944, h / 809);
  const mouth = 1379;
  for (let i = 0; i < 10; i++) {
    const [a, b, z] = seeds[i];
    const u = (i / 10 + t * 0.17) % 1;
    const x =
      mouth +
      (b - 0.5) * (7 + u * 44) +
      Math.sin(10 * u + a * 7) * 9 * u -
      96 * u * u;
    const y = 438 - 200 * u;
    const dx = x - 1944 * mx,
      dy = y - 809 * my;
    const push = u * Math.exp(-(dx * dx + dy * dy) / 7800);
    const r = 2 + 5 * z;
    ctx.save();
    ctx.translate(x + dx * push, y + dy * push);
    ctx.globalAlpha = Math.min(1, u * 8, (1 - u) * 4);
    ctx.fillStyle = night ? "#c6f6a1" : "#ffe1b5";
    ctx.strokeStyle = "#1d241d";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(
      0,
      0,
      r,
      r * (1 + 0.09 * Math.sin(t * 3 + i)),
      a * 4,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-0.3 * r, -0.34 * r, r * 0.24, 0, Math.PI * 2);
    ctx.fillStyle = "#fff9dc";
    ctx.fill();
    ctx.restore();
  }
  if (night) {
    ctx.translate(1114, 644);
    const flicker = Math.sin(t * 6) + 0.4 * Math.cos(t * 13);
    ctx.fillStyle = "#ffd879";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-9, -5, 0, -18, 4 * flicker, -28 + 3 * flicker);
    ctx.bezierCurveTo(2, -17, 10, -4, 0, 0);
    ctx.fill();
  }
  ctx.restore();
}
export default function Scene() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      ctx = c.getContext("2d")!,
      reduce = matchMedia("(prefers-reduced-motion:reduce)");
    let frame = 0,
      last = 0,
      visible = true,
      mx = 0.7,
      my = 0.5,
      vx = 0,
      vy = 0;
    const observer = new IntersectionObserver(
      ([e]) => (visible = e.isIntersecting),
    );
    observer.observe(c);
    function point(e: PointerEvent) {
      const box = c.getBoundingClientRect();
      mx = (e.clientX - box.left) / box.width;
      my = (e.clientY - box.top) / box.height;
    }
    window.addEventListener("pointermove", point);
    const sparks = Array.from({ length: 94 }, () => [
      Math.random(),
      Math.random(),
      Math.random(),
      Math.random(),
    ]);
    function paint(t: number) {
      frame = requestAnimationFrame(paint);
      if (!visible || t - last < 32) return;
      last = t;
      if (reduce.matches) {
        ctx.clearRect(0, 0, c.width, c.height);
        return;
      }
      const w = c.clientWidth,
        h = c.clientHeight,
        d = Math.min(devicePixelRatio, 2);
      if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) {
        c.width = Math.round(w * d);
        c.height = Math.round(h * d);
      }
      ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const night = document.documentElement.dataset.sky === "night",
        s = t * 0.001;
      vx += (mx - vx) * 0.045;
      vy += (my - vy) * 0.045;
      const scene = document.documentElement.dataset.scene;
      if (scene === "alchemist")
        return alchemy(ctx, sparks, w, h, s, night, vx, vy);
      if (scene === "knight" || scene === "ronin") {
        blossoms(ctx, sparks, w, h, s, night, vx, vy, scene === "ronin");
        return;
      }
      // Motes bend around the pointer, with nearer flecks moving faster.
      for (const [a, b, z, f] of sparks) {
        const x = ((a + s * (0.009 + 0.029 * z)) % 1) * w,
          y = (b + 0.04 * Math.sin(s * z + a * 18)) * h;
        const dx = x - vx * w,
          dy = y - vy * h,
          push = Math.exp(-(dx * dx + dy * dy) / 6800);
        ctx.save();
        ctx.translate(x + dx * push, y + dy * push);
        ctx.rotate(s * (0.6 + z) + a * 18);
        ctx.fillStyle = night ? "#ffbf68" : f > 0.47 ? "#ff6826" : "#fff8d7";
        ctx.globalAlpha =
          (0.5 + 0.4 * Math.sin(s * 2 + f * 20)) * (x < w * 0.46 ? 0.27 : 1);
        ctx.beginPath();
        ctx.ellipse(0, 0, 1 + z * 3, 0.55 + z, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      // Three animated ink strokes carry the steam above the coffee cup.
      for (let i = 0; i < 3; i++) {
        const phase = (s * 0.32 + i / 3) % 1;
        ctx.beginPath();
        for (let j = 0; j <= 26; j++) {
          const q = j / 26;
          ctx.lineTo(
            w *
              (0.575 +
                0.005 * Math.sin(q * 6 + s * 2 + phase * 8) +
                phase * 0.012),
            h * (0.81 - phase * 0.155 - q * 0.079),
          );
        }
        ctx.strokeStyle = night ? "#ffac65" : "#fff6d7";
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.45 * Math.sin(phase * Math.PI);
        ctx.stroke();
      }
      // Each pair of wings banks independently.
      for (let i = 0; i < 6; i++) {
        const u = (s * 0.043 + i * 0.022) % 1;
        const x = w * (0.4 + 0.54 * u),
          y = h * (0.36 - 0.26 * u + 0.037 * Math.sin(i * 7.6 + u * 9));
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(w / 1800, w / 1800);
        ctx.globalAlpha = Math.min(1, u * 7, (1 - u) * 5) * 0.8;
        ctx.fillStyle = night ? "#ffcc83" : "#231b17";
        const flap = 5 * Math.sin(s * 5 + i) + 2;
        ctx.beginPath();
        ctx.moveTo(0, 2);
        ctx.quadraticCurveTo(-4, -flap, -12, -flap - 1);
        ctx.quadraticCurveTo(-4, -flap - 2, 0, 0);
        ctx.quadraticCurveTo(4, -flap - 3, 10, -flap - 3);
        ctx.quadraticCurveTo(5, -flap, 0, 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    }
    frame = requestAnimationFrame(paint);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", point);
    };
  }, []);
  return (
    <div className="scene" aria-hidden>
      <div className="land">
        <div className="sunset" />
        <div className="midnight" />
        <canvas ref={ref} />
      </div>
    </div>
  );
}
