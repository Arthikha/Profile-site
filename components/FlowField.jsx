"use client";
// The animated background of the hero: a grid of little motion vectors,
// like the output of an optical flow algorithm. Moving the pointer pushes
// the vectors in the direction you move; they then relax back to a gentle
// drifting field. Drawn on a <canvas> for speed.

import { useEffect, useRef } from "react";

const SPACING = 30; // distance between arrows, in CSS pixels
const RADIUS = 150; // how far a pointer movement reaches
const DECAY = 0.93; // how quickly pushed arrows relax each frame

// Reads a colour like "#f2b33d" from a CSS variable and returns [r, g, b].
function readColor(name) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const hex = value.replace("#", "");
  const n = parseInt(hex.length === 3 ? hex.replace(/./g, "$&$&") : hex, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export default function FlowField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const host = canvas.parentElement;
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0, height = 0, cols = 0, rows = 0;
    let vx = new Float32Array(0), vy = new Float32Array(0);
    let low = [0, 0, 0], high = [0, 0, 0];
    let frame = 0, running = false, visible = true;
    let last = null; // last pointer position
    const start = performance.now();

    // Re-reads theme colours (called at start and on theme change).
    function loadColors() {
      low = readColor("--flow-low");
      high = readColor("--flow-high");
      if (!running) draw(performance.now());
    }

    // Matches the canvas to its box and rebuilds the vector grid.
    function resize() {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / SPACING) + 1;
      rows = Math.ceil(height / SPACING) + 1;
      vx = new Float32Array(cols * rows);
      vy = new Float32Array(cols * rows);
      if (!running) draw(performance.now());
    }

    // Adds a push (dx, dy) to every arrow near (x, y), strongest at the centre.
    function push(x, y, dx, dy) {
      const sigma2 = 2 * (RADIUS / 2) ** 2;
      const c0 = Math.max(0, Math.floor((x - RADIUS) / SPACING));
      const c1 = Math.min(cols - 1, Math.ceil((x + RADIUS) / SPACING));
      const r0 = Math.max(0, Math.floor((y - RADIUS) / SPACING));
      const r1 = Math.min(rows - 1, Math.ceil((y + RADIUS) / SPACING));
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const ex = c * SPACING - x, ey = r * SPACING - y;
          const w = Math.exp(-(ex * ex + ey * ey) / sigma2);
          const i = r * cols + c;
          vx[i] += dx * w * 0.5;
          vy[i] += dy * w * 0.5;
        }
      }
    }

    // Draws one frame: each arrow = slow ambient drift + any pushes.
    function draw(now) {
      const t = now - start;
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = c * SPACING, y = r * SPACING;
          // Ambient field: a slowly turning pattern so the page never looks dead.
          const angle = Math.sin(x * 0.0045 + t * 0.00035) * Math.cos(y * 0.006 - t * 0.00025) * Math.PI;
          let ux = Math.cos(angle) * 5 + vx[i];
          let uy = Math.sin(angle) * 5 + vy[i];
          const pushed = Math.min(Math.hypot(vx[i], vy[i]) / 22, 1); // 0..1
          const len = Math.hypot(ux, uy) || 1;
          const maxLen = SPACING * 0.95;
          if (len > maxLen) { ux *= maxLen / len; uy *= maxLen / len; }
          const rr = Math.round(low[0] + (high[0] - low[0]) * pushed);
          const gg = Math.round(low[1] + (high[1] - low[1]) * pushed);
          const bb = Math.round(low[2] + (high[2] - low[2]) * pushed);
          ctx.strokeStyle = ctx.fillStyle = `rgba(${rr},${gg},${bb},${0.28 + pushed * 0.72})`;
          ctx.lineWidth = 1.2 + pushed * 1.3;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + ux, y + uy);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(x, y, 1.3 + pushed, 0, Math.PI * 2);
          ctx.fill();
          vx[i] *= DECAY;
          vy[i] *= DECAY;
        }
      }
    }

    // The animation loop; stops itself when the hero is off screen.
    function loop(now) {
      if (!visible || document.hidden) { running = false; return; }
      ghost(now);
      draw(now);
      frame = requestAnimationFrame(loop);
    }
    function startLoop() {
      if (running || reduceMotion) return;
      running = true;
      frame = requestAnimationFrame(loop);
    }

    // On first load, an invisible "ghost" pointer sweeps across once,
    // so visitors can see that the field reacts to movement.
    let ghostPrev = null;
    function ghost(now) {
      const p = (now - start - 500) / 2200; // runs from 0.5 s to 2.7 s
      if (p < 0 || p > 1 || last) return;
      const x = width * (0.35 + 0.6 * p);
      const y = height * (0.55 + 0.22 * Math.sin(p * Math.PI * 2));
      if (ghostPrev) push(x, y, (x - ghostPrev.x) * 1.4, (y - ghostPrev.y) * 1.4);
      ghostPrev = { x, y };
    }

    // Pointer movement pushes the arrows.
    function onMove(e) {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      if (last) push(x, y, x - last.x, y - last.y);
      last = { x, y };
      startLoop();
    }
    function onLeave() { last = null; }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    const visObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) startLoop();
    });
    visObserver.observe(host);
    const onVisibility = () => !document.hidden && startLoop();

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    window.addEventListener("themechange", loadColors);
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    loadColors();
    startLoop();

    // Cleans everything up if the component is removed.
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visObserver.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("themechange", loadColors);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="flow-field" aria-hidden="true" />;
}
