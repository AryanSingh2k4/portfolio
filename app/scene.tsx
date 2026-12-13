"use client";
import { useRef, useEffect } from "react";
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
        c.width = w * d;
        c.height = h * d;
      }
      ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const night = document.documentElement.dataset.sky === "night",
        s = t * 0.001;
      vx += (mx - vx) * 0.045;
      vy += (my - vy) * 0.045;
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
