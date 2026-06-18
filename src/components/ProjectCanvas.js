"use client";

import { useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════════════
// SIMULATION 1: Spacecraft GNC — orbital mechanics + debris avoidance
// ═══════════════════════════════════════════════════════════════════
function runOrbit(canvas, ctx) {
  let W, H, cx, cy, animFrame;
  let mouse = { x: -999, y: -999, active: false };

  // Stars
  const STARS = Array.from({ length: 60 }, () => ({
    x: Math.random(), y: Math.random(),
    r: Math.random() * 0.8 + 0.2,
    a: Math.random() * 0.4 + 0.1,
  }));

  // Orbital parameters
  let angle = 0;
  const SPEED = 0.008;
  const TRAIL = [];
  const TRAIL_LEN = 55;

  // Obstacles (debris)
  const debris = Array.from({ length: 6 }, (_, i) => ({
    angle: (i / 6) * Math.PI * 2 + 1.2,
    orbitR: 0, phase: Math.random() * Math.PI * 2,
    vx: 0, vy: 0, dx: 0, dy: 0, // spring state
  }));

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    W = rect.width; H = rect.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.scale(dpr, dpr);
    cx = W / 2; cy = H / 2;
    debris.forEach((d, i) => {
      const minR = Math.min(W, H) * 0.28;
      d.orbitR = minR + (i % 3) * Math.min(W, H) * 0.06;
    });
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const R = Math.min(W, H) * 0.22; // main orbit radius

    // Stars
    for (const s of STARS) {
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240,235,220,${s.a + Math.sin(t * 0.001 + s.phase ?? 0) * 0.08})`;
      ctx.fill();
    }

    // Orbit path
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(200,184,154,0.08)";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 6]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Planet (Earth)
    const planetR = Math.min(W, H) * 0.1;
    const pg = ctx.createRadialGradient(cx - planetR * 0.3, cy - planetR * 0.3, 0, cx, cy, planetR);
    pg.addColorStop(0,   "rgba(80,120,180,0.9)");
    pg.addColorStop(0.6, "rgba(40,80,140,0.8)");
    pg.addColorStop(1,   "rgba(20,50,100,0.5)");
    ctx.beginPath(); ctx.arc(cx, cy, planetR, 0, Math.PI * 2);
    ctx.fillStyle = pg; ctx.fill();

    // Planet atmosphere glow
    const ag = ctx.createRadialGradient(cx, cy, planetR * 0.8, cx, cy, planetR * 1.5);
    ag.addColorStop(0, "rgba(60,100,200,0.12)");
    ag.addColorStop(1, "rgba(60,100,200,0)");
    ctx.beginPath(); ctx.arc(cx, cy, planetR * 1.5, 0, Math.PI * 2);
    ctx.fillStyle = ag; ctx.fill();

    // Spacecraft position
    angle += SPEED;
    const sx = cx + Math.cos(angle) * R;
    const sy = cy + Math.sin(angle) * R * 0.7; // slight ellipse

    // Water physics: mouse pulls spacecraft
    let sxD = sx, syD = sy;
    if (mouse.active) {
      const dx = mouse.x - sx, dy = mouse.y - sy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 80) {
        const force = (1 - dist / 80) * 12;
        sxD = sx + (dx / dist) * force;
        syD = sy + (dy / dist) * force;
      }
    }

    // Trail
    TRAIL.push({ x: sxD, y: syD });
    if (TRAIL.length > TRAIL_LEN) TRAIL.shift();

    // Draw trail
    for (let i = 1; i < TRAIL.length; i++) {
      const t0 = TRAIL[i - 1], t1 = TRAIL[i];
      const a = (i / TRAIL.length) * 0.6;
      ctx.beginPath();
      ctx.moveTo(t0.x, t0.y); ctx.lineTo(t1.x, t1.y);
      ctx.strokeStyle = `rgba(200,184,154,${a})`;
      ctx.lineWidth = 1 + (i / TRAIL.length) * 1.5;
      ctx.stroke();
    }

    // Debris particles
    debris.forEach((d, i) => {
      const dx = cx + Math.cos(d.angle + t * 0.0003 * (i % 2 === 0 ? 1 : -0.7)) * d.orbitR;
      const dy = cy + Math.sin(d.angle + t * 0.0003 * (i % 2 === 0 ? 1 : -0.7)) * d.orbitR * 0.6;
      // Pulse danger if near spacecraft
      const dist = Math.sqrt((dx - sxD) ** 2 + (dy - syD) ** 2);
      const danger = dist < 30;
      ctx.beginPath(); ctx.arc(dx, dy, danger ? 3 : 2, 0, Math.PI * 2);
      ctx.fillStyle = danger ? "rgba(239,68,68,0.9)" : "rgba(200,184,154,0.35)";
      ctx.fill();
      if (danger) {
        ctx.beginPath(); ctx.arc(dx, dy, 8, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(239,68,68,0.3)"; ctx.lineWidth = 1;
        ctx.stroke();
      }
    });

    // Spacecraft dot + glow
    const sg = ctx.createRadialGradient(sxD, syD, 0, sxD, syD, 10);
    sg.addColorStop(0, "rgba(200,184,154,0.4)");
    sg.addColorStop(1, "rgba(200,184,154,0)");
    ctx.beginPath(); ctx.arc(sxD, syD, 10, 0, Math.PI * 2);
    ctx.fillStyle = sg; ctx.fill();

    ctx.beginPath(); ctx.arc(sxD, syD, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#f0efe9"; ctx.fill();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement);
  resize();

  let tRef = 0;
  function loop(t) {
    tRef = t;
    draw(t);
    animFrame = requestAnimationFrame(loop);
  }
  animFrame = requestAnimationFrame(loop);

  const onMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
  };
  const onLeave = () => { mouse = { x: -999, y: -999, active: false }; };
  canvas.addEventListener("mousemove", onMove);
  canvas.addEventListener("mouseleave", onLeave);

  return () => {
    cancelAnimationFrame(animFrame);
    ro.disconnect();
    canvas.removeEventListener("mousemove", onMove);
    canvas.removeEventListener("mouseleave", onLeave);
  };
}

// ═══════════════════════════════════════════════════════════════════
// SIMULATION 2: Air Traffic Control — radar sweep + conflict resolve
// ═══════════════════════════════════════════════════════════════════
function runRadar(canvas, ctx) {
  let W, H, cx, cy, animFrame;
  let sweepAngle = 0;
  let mouse = { x: -999, y: -999 };

  // Aircraft
  const aircraft = [
    { angle: 0.5,  r: 0.55, speed: 0.004,  trail: [], vx: 0, vy: 0, dx: 0, dy: 0 },
    { angle: 2.8,  r: 0.4,  speed: -0.005, trail: [], vx: 0, vy: 0, dx: 0, dy: 0 },
    { angle: 4.2,  r: 0.65, speed: 0.003,  trail: [], vx: 0, vy: 0, dx: 0, dy: 0 },
    { angle: 1.1,  r: 0.3,  speed: 0.006,  trail: [], vx: 0, vy: 0, dx: 0, dy: 0 },
    { angle: 3.7,  r: 0.5,  speed: -0.004, trail: [], vx: 0, vy: 0, dx: 0, dy: 0 },
  ];

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    W = rect.width; H = rect.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.scale(dpr, dpr);
    cx = W / 2; cy = H / 2;
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    sweepAngle += 0.018;
    const radarR = Math.min(W, H) * 0.44;

    // Radar rings
    [0.25, 0.5, 0.75, 1].forEach(f => {
      ctx.beginPath();
      ctx.arc(cx, cy, radarR * f, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(200,184,154,0.07)";
      ctx.lineWidth = 0.5;
      ctx.stroke();
    });

    // Cross hairs
    ctx.strokeStyle = "rgba(200,184,154,0.06)";
    ctx.lineWidth = 0.5;
    ctx.beginPath(); ctx.moveTo(cx - radarR, cy); ctx.lineTo(cx + radarR, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy - radarR); ctx.lineTo(cx, cy + radarR); ctx.stroke();

    // Sweep gradient
    const sweepGrad = ctx.createConicalGradient
      ? null : null; // fallback — draw as arc wedge
    const SWEEP_ARC = Math.PI * 0.35;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radarR);
    grad.addColorStop(0, "rgba(200,184,154,0.15)");
    grad.addColorStop(1, "rgba(200,184,154,0.02)");

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radarR, sweepAngle - SWEEP_ARC, sweepAngle);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();

    // Sweep leading edge
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(sweepAngle) * radarR, cy + Math.sin(sweepAngle) * radarR);
    ctx.strokeStyle = "rgba(200,184,154,0.5)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Aircraft
    aircraft.forEach(ac => {
      ac.angle += ac.speed;
      const ax = cx + Math.cos(ac.angle) * radarR * ac.r;
      const ay = cy + Math.sin(ac.angle) * radarR * ac.r;

      // Water physics — mouse ripple
      const mdx = mouse.x - ax, mdy = mouse.y - ay;
      const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mdist < 60) {
        const f = (1 - mdist / 60) * 0.5;
        ac.vx -= (mdx / mdist) * f;
        ac.vy -= (mdy / mdist) * f;
      }
      ac.vx += -ac.dx * 0.15; ac.vy += -ac.dy * 0.15;
      ac.vx *= 0.75; ac.vy *= 0.75;
      ac.dx += ac.vx; ac.dy += ac.vy;

      const rxD = ax + ac.dx, ryD = ay + ac.dy;

      // Only show when sweep passes
      const da = ((sweepAngle - ac.angle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      if (da < SWEEP_ARC + 0.1) {
        ac.trail.push({ x: rxD, y: ryD, a: 1 });
      }
      if (ac.trail.length > 12) ac.trail.shift();

      // Fade trail
      for (let i = 0; i < ac.trail.length; i++) {
        ac.trail[i].a = (i / ac.trail.length) * 0.7;
      }

      // Draw trail
      ac.trail.forEach(tp => {
        ctx.beginPath(); ctx.arc(tp.x, tp.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,184,154,${tp.a})`;
        ctx.fill();
      });

      // Check conflict with other aircraft
      const conflict = aircraft.some(other => {
        if (other === ac) return false;
        const ox = cx + Math.cos(other.angle) * radarR * other.r;
        const oy = cy + Math.sin(other.angle) * radarR * other.r;
        return Math.sqrt((ox - ax) ** 2 + (oy - ay) ** 2) < radarR * 0.2;
      });

      // Draw aircraft blip
      if (conflict) {
        ctx.beginPath(); ctx.arc(rxD, ryD, 7, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(239,68,68,0.4)"; ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(rxD, ryD, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = conflict ? "rgba(239,68,68,0.9)" : "#f0efe9";
      ctx.fill();
    });

    // Center dot
    ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(200,184,154,0.5)"; ctx.fill();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement);
  resize();

  function loop(t) { draw(t); animFrame = requestAnimationFrame(loop); }
  animFrame = requestAnimationFrame(loop);

  const onMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };
  const onLeave = () => { mouse = { x: -999, y: -999 }; };
  canvas.addEventListener("mousemove", onMove);
  canvas.addEventListener("mouseleave", onLeave);

  return () => {
    cancelAnimationFrame(animFrame);
    ro.disconnect();
    canvas.removeEventListener("mousemove", onMove);
    canvas.removeEventListener("mouseleave", onLeave);
  };
}

// ═══════════════════════════════════════════════════════════════════
// SIMULATION 3: DME Navigation — water-wave signal rings + aircraft
// ═══════════════════════════════════════════════════════════════════
function runSignal(canvas, ctx) {
  let W, H, animFrame;
  let mouse = { x: -999, y: -999, active: false };

  // Ripple rings spawned over time
  const rings = [];
  let lastRing = 0;

  // Water height field (for real water ripple)
  const GRID = 60;
  let field = [], prev = [];

  function initField() {
    field = Array.from({ length: GRID }, () => new Float32Array(GRID));
    prev  = Array.from({ length: GRID }, () => new Float32Array(GRID));
  }

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    W = rect.width; H = rect.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.scale(dpr, dpr);
    initField();
  }

  // DME stations & aircraft
  const getStations = () => [
    { x: W * 0.22, y: H * 0.3  },
    { x: W * 0.78, y: H * 0.28 },
  ];

  function stepWater() {
    const next = Array.from({ length: GRID }, () => new Float32Array(GRID));
    for (let y = 1; y < GRID - 1; y++) {
      for (let x = 1; x < GRID - 1; x++) {
        next[y][x] =
          ((field[y][x - 1] + field[y][x + 1] + field[y - 1][x] + field[y + 1][x]) / 2) -
          prev[y][x];
        next[y][x] *= 0.985; // damping
      }
    }
    prev = field;
    field = next;
  }

  function disturbWater(wx, wy, amp) {
    const gx = Math.floor((wx / W) * GRID);
    const gy = Math.floor((wy / H) * GRID);
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const nx = gx + dx, ny = gy + dy;
        if (nx > 0 && nx < GRID - 1 && ny > 0 && ny < GRID - 1) {
          field[ny][nx] += amp * (1 - Math.sqrt(dx * dx + dy * dy) / 3);
        }
      }
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const stations = getStations();
    const cx = W / 2, cy = H * 0.58;

    // Step water simulation
    stepWater();

    // Disturb from stations (periodic)
    if (t - lastRing > 400) {
      lastRing = t;
      stations.forEach(s => disturbWater(s.x, s.y, 18));
    }

    // Mouse disturbance
    if (mouse.active) disturbWater(mouse.x, mouse.y, 8);

    // Draw water field as colored mesh
    const cellW = W / GRID, cellH = H / GRID;
    for (let y = 0; y < GRID - 1; y++) {
      for (let x = 0; x < GRID - 1; x++) {
        const h = field[y][x];
        if (Math.abs(h) < 0.08) continue;
        const alpha = Math.min(Math.abs(h) * 0.06, 0.22);
        ctx.fillStyle = h > 0
          ? `rgba(200,184,154,${alpha})`
          : `rgba(120,160,220,${alpha * 0.6})`;
        ctx.fillRect(x * cellW, y * cellH, cellW + 1, cellH + 1);
      }
    }

    // Expanding signal rings from stations
    stations.forEach((s, si) => {
      for (let r = 0; r < 4; r++) {
        const phase = ((t * 0.001 + si * 0.5 + r * 0.25) % 1);
        const ringR = phase * Math.min(W, H) * 0.55;
        const alpha = (1 - phase) * 0.25;
        ctx.beginPath();
        ctx.arc(s.x, s.y, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(200,184,154,${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Station triangle
      const ts = 8;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y - ts);
      ctx.lineTo(s.x + ts * 0.8, s.y + ts * 0.6);
      ctx.lineTo(s.x - ts * 0.8, s.y + ts * 0.6);
      ctx.closePath();
      ctx.fillStyle = "rgba(200,184,154,0.7)";
      ctx.fill();

      // Station label
      ctx.fillStyle = "rgba(200,184,154,0.5)";
      ctx.font = `bold 9px monospace`;
      ctx.fillText(`DME ${si + 1}`, s.x - 16, s.y + ts + 14);

      // Line from station to aircraft
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(cx, cy);
      ctx.strokeStyle = "rgba(200,184,154,0.12)";
      ctx.setLineDash([4, 6]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Aircraft position (intersection)
    const pulse = 0.7 + Math.sin(t * 0.003) * 0.3;
    const ag = ctx.createRadialGradient(cx, cy, 0, cx, cy, 22);
    ag.addColorStop(0, `rgba(200,184,154,${0.3 * pulse})`);
    ag.addColorStop(1, "rgba(200,184,154,0)");
    ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx.fillStyle = ag; ctx.fill();

    ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#f0efe9"; ctx.fill();

    // Uncertainty ring (RNP circle)
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(163,230,200,${0.5 * pulse})`;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "rgba(200,184,154,0.4)";
    ctx.font = `bold 8px monospace`;
    ctx.fillText("AIRCRAFT", cx - 22, cy + 26);
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement);
  resize();

  let lastT = 0;
  function loop(t) {
    if (t - lastT > 16) { draw(t); lastT = t; }
    animFrame = requestAnimationFrame(loop);
  }
  animFrame = requestAnimationFrame(loop);

  const onMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
  };
  const onLeave = () => { mouse = { x: -999, y: -999, active: false }; };
  canvas.addEventListener("mousemove", onMove);
  canvas.addEventListener("mouseleave", onLeave);

  return () => {
    cancelAnimationFrame(animFrame);
    ro.disconnect();
    canvas.removeEventListener("mousemove", onMove);
    canvas.removeEventListener("mouseleave", onLeave);
  };
}

// ═══════════════════════════════════════════════════════════════════
// Main export
// ═══════════════════════════════════════════════════════════════════
const sims = { orbit: runOrbit, radar: runRadar, signal: runSignal };

export default function ProjectCanvas({ type }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const run = sims[type];
    if (!run) return;
    return run(canvas, ctx);
  }, [type]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      aria-hidden="true"
    />
  );
}
