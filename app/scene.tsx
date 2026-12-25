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
function birds(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  s: number,
  night: boolean,
) {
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
}

// All coordinates in these three drawings use the same 1374 × 570 paper.
function waterfall(
  ctx: CanvasRenderingContext2D,
  seeds: number[][],
  t: number,
) {
  ctx.save();
  ctx.strokeStyle = "#fff9e5";
  ctx.lineCap = "round";
  for (const [a, b, z] of seeds) {
    const f = (a + t * (0.8 + 0.5 * z)) % 1;
    const y = f * f;
    const x = 1165 + b * 44 - (29 + b * 5) * Math.sqrt(f);
    ctx.globalAlpha = Math.sin(f * Math.PI) * 0.55;
    ctx.lineWidth = 0.6 + z;
    ctx.beginPath();
    ctx.moveTo(x, 378 + y * 126);
    ctx.lineTo(x - 1.4, 381 + y * 126 + 11 * f);
    ctx.stroke();
    ctx.globalAlpha = 0.44 * Math.sin(f * Math.PI);
    ctx.fillStyle = "#fff8ee";
    ctx.beginPath();
    ctx.arc(
      1154 + (b - 0.5) * (45 + 45 * f),
      507 - Math.sin(f * Math.PI) * z * 18,
      1.6 * z,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
  ctx.restore();
}
function maples(
  ctx: CanvasRenderingContext2D,
  seeds: number[][],
  leaf: Path2D,
  t: number,
  mx: number,
  my: number,
) {
  for (let i = 0; i < 33; i++) {
    const [a, b, z, tilt] = seeds[i];
    const f = (a + t * (0.056 + 0.062 * z)) % 1;
    const x = 975 + 490 * b - 290 * f + 63 * Math.sin(11 * f + tilt * 17);
    const y = 14 + 540 * f + 17 * Math.sin(12 * f + tilt * 24);
    const dx = x - 1374 * mx,
      dy = y - 570 * my;
    const gust = Math.exp(-(dx * dx + dy * dy) / 13500);
    ctx.save();
    ctx.translate(x + dx * gust, y + dy * gust);
    ctx.rotate(tilt * 7 + f * (6 + 9 * z));
    const size = 0.3 + z * z * 0.77;
    ctx.scale(
      size,
      size * (0.18 + 0.82 * Math.abs(Math.sin(t * 1.4 + 11 * b))),
    );
    ctx.globalAlpha = Math.min(1, f * 9, (1 - f) * 8) * (0.55 + 0.45 * z);
    ctx.fillStyle = tilt > 0.5 ? "#e91020" : "#a10020";
    ctx.fill(leaf);
    ctx.restore();
  }
}
function lighthouse(ctx: CanvasRenderingContext2D, t: number, night: boolean) {
  ctx.save();
  ctx.translate(1060, 154);
  const sweep = Math.sin(t * 0.9);
  ctx.rotate(-0.045 + 0.08 * Math.cos(t * 0.9));
  if (night) {
    const length = 530 * sweep;
    if (Math.abs(length) > 1) {
      const beam = ctx.createLinearGradient(0, 0, length, 0);
      beam.addColorStop(0, "#ffda8c85");
      beam.addColorStop(1, "#ffdd9200");
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.lineTo(length, -57);
      ctx.lineTo(length, 57);
      ctx.lineTo(0, 5);
      ctx.fill();
    }
  }
  const glow = ctx.createRadialGradient(0, 0, 1, 0, 0, night ? 65 : 36);
  glow.addColorStop(0, "#ffffe9");
  glow.addColorStop(0.18, "#ffda7cbd");
  glow.addColorStop(1, "#ffae3700");
  ctx.globalAlpha = 0.24 + 0.76 * Math.pow(Math.max(0, Math.cos(t * 0.9)), 12);
  ctx.fillStyle = glow;
  ctx.fillRect(-66, -66, 132, 132);
  ctx.restore();
}
function starlight(
  ctx: CanvasRenderingContext2D,
  seeds: number[][],
  t: number,
  night: boolean,
) {
  ctx.save();
  ctx.fillStyle = "#fff8dc";
  for (const [a, b, z] of seeds) {
    const x = 470 + 650 * a,
      y = 10 + b * (265 - 182 * a);
    const twinkle = Math.max(0, Math.sin(t * (1 + z) + a * 75)) ** 6;
    const r = 1 + z * 5 * twinkle;
    ctx.globalAlpha = (night ? 1 : 0.67) * twinkle;
    ctx.beginPath();
    ctx.moveTo(x - r, y);
    ctx.lineTo(x - 1, y - 1);
    ctx.lineTo(x, y - r * 1.4);
    ctx.lineTo(x + 1, y - 1);
    ctx.lineTo(x + r, y);
    ctx.lineTo(x + 1, y + 1);
    ctx.lineTo(x, y + r * 1.4);
    ctx.lineTo(x - 1, y + 1);
    ctx.fill();
  }
  const u = (t % 9) / 1.5;
  if (u < 1) {
    ctx.globalAlpha = Math.sin(u * Math.PI);
    ctx.translate(914 - u * 332, 17 + 172 * u);
    const trail = ctx.createLinearGradient(0, 0, 120, -62);
    trail.addColorStop(0, "#fff8d8");
    trail.addColorStop(1, "#ffd9e800");
    ctx.fillStyle = trail;
    ctx.beginPath();
    ctx.moveTo(0, -1.8);
    ctx.lineTo(120, -62);
    ctx.lineTo(0, 1.8);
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
      visible = false,
      mx = 0.7,
      my = 0.5,
      vx = 0,
      vy = 0;
    if (!ctx) return;
    const leaf = new Path2D(
      "M0 7L-1 2L-6 3L-5 1L-10 -2L-5 -3L-7 -8L-2 -5L0 -12L2 -5L7 -8L5 -3L10 -2L5 1L6 3L0 2L1 7Z",
    );
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    observer.observe(c);
    // The gallery’s pause control also stops the footer landscape.
    const gallery = c.closest("footer") && document.querySelector(".collection .filters")?.parentElement;
    const pauseObserver = new MutationObserver(sync);
    if (gallery) pauseObserver.observe(gallery, { attributes: true, attributeFilter: ["class"] });
    function point(e: PointerEvent) {
      const box = c.getBoundingClientRect();
      mx = (e.clientX - box.left) / box.width;
      my = (e.clientY - box.top) / box.height;
    }
    function sync() {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", point);
      if (visible && !document.hidden && !reduce.matches && !gallery?.classList.contains("paused")) {
        window.addEventListener("pointermove", point);
        frame = requestAnimationFrame(paint);
      } else if (reduce.matches) ctx.clearRect(0, 0, c.width, c.height);
    }
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    const sparks = Array.from({ length: 94 }, () => [
      Math.random(),
      Math.random(),
      Math.random(),
      Math.random(),
    ]);
    function paint(t: number) {
      frame = requestAnimationFrame(paint);
      if (t - last < 32) return;
      last = t;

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
      if (scene === "temple" || scene === "beacon" || scene === "orbit") {
        ctx.save();
        ctx.scale(w / 1374, h / 570);
        if (scene === "temple") {
          waterfall(ctx, sparks, s);
          maples(ctx, sparks, leaf, s, vx, vy);
        } else if (scene === "beacon") {
          lighthouse(ctx, s, night);
          birds(ctx, 1374, 570, s * 0.7, night);
        } else {
          // The stream runs a little further left beneath the observatory.
          ctx.translate(-28, 0);
          waterfall(ctx, sparks, s);
          ctx.translate(28, 0);
          starlight(ctx, sparks, s, night);
        }
        ctx.restore();
        return;
      }
      if (scene === "winterfell") {
        ctx.save();
        ctx.fillStyle = "#fff";
        for (const [a, b, z, f] of sparks) {
          const x = a + 0.02 * Math.sin(s * (0.4 + z) + f * 12) + vx * z * 0.03;
          const y = (b + s * (0.035 + z * 0.07)) % 1;
          ctx.globalAlpha = (0.3 + 0.6 * z) * (x < 0.46 ? 0.3 : 1);
          ctx.beginPath();
          ctx.arc(x * w, y * h, 0.6 + z * 1.7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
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
      birds(ctx, w, h, s, night);
      ctx.globalAlpha = 1;
    }
    return () => {
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
      observer.disconnect();
      pauseObserver.disconnect();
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
