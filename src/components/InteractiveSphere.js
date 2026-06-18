"use client";

import { useEffect, useRef } from "react";

export default function InteractiveSphere() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // ─── State ──────────────────────────────────────────────────────
    let W, H, cx, cy, radius;
    let rotX = 0.3, rotY = 0;
    let velX = 0, velY = 0.003;
    let isDragging = false;
    let lastX = 0, lastY = 0;
    let animFrame;

    let mouse = { x: -999, y: -999, active: false };

    // ─── Build points (Fibonacci lattice with spring offsets) ────────
    const NUM = 200;
    const PHI = Math.PI * (3 - Math.sqrt(5));
    const points = Array.from({ length: NUM }, (_, i) => {
      const y = 1 - (i / (NUM - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = PHI * i;
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        size: 0.8 + Math.random() * 0.7,
        ox: 0, oy: 0, oz: 0, // 3D offset
        vx: 0, vy: 0, vz: 0, // 3D velocity
      };
    });

    // ─── Resize ─────────────────────────────────────────────────────
    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.parentElement.getBoundingClientRect();
      W = rect.width; H = rect.height;
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width  = W + "px";
      canvas.style.height = H + "px";
      ctx.scale(dpr, dpr);
      cx = W / 2; cy = H / 2;
      radius = Math.min(W, H) * 0.43;
    }
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);
    resize();

    // ─── Rotate a 3D point ──────────────────────────────────────────
    function rotate(px, py, pz, rx, ry) {
      const x1 =  px * Math.cos(ry) + pz * Math.sin(ry);
      const z1 = -px * Math.sin(ry) + pz * Math.cos(ry);
      const y2 =  py * Math.cos(rx) - z1 * Math.sin(rx);
      const z2 =  py * Math.sin(rx) + z1 * Math.cos(rx);
      return { x: x1, y: y2, z: z2 };
    }

    // ─── Inverse Rotate (Viewport coordinates to sphere space) ──────
    function rotateBack(tx, ty, tz, rx, ry) {
      // 1. Inverse X-axis rotation
      const y1 = ty * Math.cos(rx) + tz * Math.sin(rx);
      const z1 = -ty * Math.sin(rx) + tz * Math.cos(rx);
      const x1 = tx;
      
      // 2. Inverse Y-axis rotation
      const px = x1 * Math.cos(ry) - z1 * Math.sin(ry);
      const pz = x1 * Math.sin(ry) + z1 * Math.cos(ry);
      return { x: px, y: y1, z: pz };
    }

    // ─── Draw ───────────────────────────────────────────────────────
    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Project + sort back-to-front
      const proj = points
        .map((p) => {
          // Rotate displaced point
          const r = rotate(p.x + p.ox, p.y + p.oy, p.z + p.oz, rotX, rotY);
          return {
            px: cx + r.x * radius,
            py: cy + r.y * radius,
            z:  r.z,
            size: p.size,
          };
        })
        .sort((a, b) => a.z - b.z);

      for (const p of proj) {
        const depth = (p.z + 1) / 2;          // 0 = back, 1 = front
        const size  = p.size * (0.3 + depth * 1.1);
        const alpha = 0.08 + depth * 0.82;

        // Soft glow on the brightest front dots
        if (depth > 0.8) {
          const g = ctx.createRadialGradient(p.px, p.py, 0, p.px, p.py, size * 5);
          g.addColorStop(0, `rgba(200,184,154,${(depth - 0.8) * 0.25})`);
          g.addColorStop(1, "rgba(200,184,154,0)");
          ctx.beginPath();
          ctx.arc(p.px, p.py, size * 5, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
        }

        // Dot
        ctx.beginPath();
        ctx.arc(p.px, p.py, size, 0, Math.PI * 2);
        ctx.fillStyle = depth > 0.65
          ? `rgba(240,235,220,${alpha})`
          : `rgba(200,184,154,${alpha * 0.65})`;
        ctx.fill();
      }
    }

    // ─── Loop ───────────────────────────────────────────────────────
    function loop() {
      if (!isDragging) {
        rotY += velY;
        rotX += velX;
        velX *= 0.96;
        velY *= 0.96;
      }

      // Calculate local mouse position on sphere
      let localMouse = null;
      if (mouse.active) {
        const lmx = (mouse.x - cx) / radius;
        const lmy = (mouse.y - cy) / radius;
        const dist2 = lmx * lmx + lmy * lmy;
        if (dist2 <= 1.2) {
          const lmz = Math.sqrt(Math.max(0, 1 - dist2));
          localMouse = rotateBack(lmx, lmy, lmz, rotX, rotY);
        }
      }

      // Update point dynamics (spring & water physics)
      points.forEach((p) => {
        // Pull back to base position (spring force)
        p.vx += -p.ox * 0.04;
        p.vy += -p.oy * 0.04;
        p.vz += -p.oz * 0.04;

        // Damping
        p.vx *= 0.88;
        p.vy *= 0.88;
        p.vz *= 0.88;

        // Push away from hover/mouse
        if (localMouse) {
          const dx = (p.x + p.ox) - localMouse.x;
          const dy = (p.y + p.oy) - localMouse.y;
          const dz = (p.z + p.oz) - localMouse.z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          const threshold = 0.45;
          if (dist < threshold && dist > 0.01) {
            const force = (1 - dist / threshold) * 0.14;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
            p.vz += (dz / dist) * force;
          }
        }

        // Apply velocity to offset
        p.ox += p.vx;
        p.oy += p.vy;
        p.oz += p.vz;
      });

      draw();
      animFrame = requestAnimationFrame(loop);
    }
    loop();

    // ─── Mouse / Touch ──────────────────────────────────────────────
    const updateMousePos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.clientX ?? (e.touches && e.touches[0] ? e.touches[0].clientX : null);
      const clientY = e.clientY ?? (e.touches && e.touches[0] ? e.touches[0].clientY : null);
      if (clientX !== null && clientY !== null) {
        mouse.x = clientX - rect.left;
        mouse.y = clientY - rect.top;
        mouse.active = true;
      }
    };

    const onDown = (e) => {
      isDragging = true;
      const clientX = e.clientX ?? e.touches[0].clientX;
      const clientY = e.clientY ?? e.touches[0].clientY;
      lastX = clientX;
      lastY = clientY;
      updateMousePos(e);
    };

    const onMove = (e) => {
      updateMousePos(e);
      if (!isDragging) return;
      const clientX = e.clientX ?? e.touches[0].clientX;
      const clientY = e.clientY ?? e.touches[0].clientY;
      const dx = clientX - lastX;
      const dy = clientY - lastY;
      rotY += dx * 0.006; rotX += dy * 0.006;
      velY = dx * 0.003;  velX = dy * 0.002;
      lastX = clientX; lastY = clientY;
    };

    const onUp = () => { isDragging = false; };
    const onLeave = () => { mouse.active = false; };

    canvas.addEventListener("mousedown",  onDown);
    canvas.addEventListener("mousemove",  onMove);
    canvas.addEventListener("mouseleave", onLeave);
    window.addEventListener("mouseup",    onUp);
    
    canvas.addEventListener("touchstart", onDown, { passive: true });
    canvas.addEventListener("touchmove",  onMove, { passive: true });
    canvas.addEventListener("touchend",   onUp);

    return () => {
      cancelAnimationFrame(animFrame);
      ro.disconnect();
      canvas.removeEventListener("mousedown",  onDown);
      canvas.removeEventListener("mousemove",  onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mouseup",    onUp);
      
      canvas.removeEventListener("touchstart", onDown);
      canvas.removeEventListener("touchmove",  onMove);
      canvas.removeEventListener("touchend",   onUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full cursor-grab active:cursor-grabbing"
      aria-hidden="true"
    />
  );
}

