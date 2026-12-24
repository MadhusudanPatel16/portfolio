import { useEffect, useRef } from "react";

export default function WormholeCanvas({ active = true, mode = "ambient" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let width = 0;
    let height = 0;
    const mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e) => {
      mouse.targetX = e.clientX / (window.innerWidth || 1);
      mouse.targetY = e.clientY / (window.innerHeight || 1);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // Soft floating AI dust / token particles (no connecting lines)
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vy: -(0.00025 + Math.random() * 0.0005),
      r: 1 + Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
      color:
        Math.random() > 0.6
          ? "52, 211, 153"
          : Math.random() > 0.3
            ? "56, 189, 248"
            : "167, 139, 250",
    }));

    // Smooth AI Voice / Neural Waveform Ribbons
    const waves = [
      { amp: 36, freq: 0.0032, speed: 1.1, color: "rgba(52, 211, 153, 0.22)", yRatio: 0.52 },
      { amp: 28, freq: 0.0044, speed: -0.85, color: "rgba(56, 189, 248, 0.18)", yRatio: 0.5 },
      { amp: 22, freq: 0.0056, speed: 1.45, color: "rgba(167, 139, 250, 0.15)", yRatio: 0.48 },
    ];

    let time = 0;
    const render = () => {
      time += 0.018;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.fillStyle = "#0A0B0E";
      ctx.fillRect(0, 0, width, height);

      // Subtle AI Intelligence Ambient Glow following cursor gently
      const gx = width * (0.35 + mouse.x * 0.3);
      const gy = height * (0.35 + mouse.y * 0.3);
      const glow = ctx.createRadialGradient(
        gx,
        gy,
        10,
        gx,
        gy,
        Math.max(width, height) * 0.48
      );
      glow.addColorStop(
        0,
        mode === "transition"
          ? "rgba(52, 211, 153, 0.22)"
          : "rgba(52, 211, 153, 0.08)"
      );
      glow.addColorStop(0.5, "rgba(56, 189, 248, 0.04)");
      glow.addColorStop(1, "rgba(10, 11, 14, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // AI Flowing Waveform Ribbons (no spider-web lines)
      for (const w of waves) {
        ctx.beginPath();
        const baseY = height * w.yRatio;
        const boost = mode === "transition" ? 1.8 : 1;
        for (let x = 0; x <= width; x += 12) {
          const envelope = Math.sin((x / width) * Math.PI);
          const y =
            baseY +
            Math.sin(x * w.freq + time * w.speed) * w.amp * boost * envelope +
            Math.cos(x * w.freq * 0.5 - time * w.speed * 0.7) * 12 * envelope;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Floating AI Bokeh / Token Particles
      for (const p of particles) {
        p.y += p.vy;
        if (p.y < -0.05) {
          p.y = 1.05;
          p.x = Math.random();
        }
        const alpha = 0.2 + 0.35 * Math.sin(time * 1.8 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${Math.max(0.08, alpha)})`;
        ctx.fill();
      }

      // Clean AI Pulse Halo on Chapter Transition
      if (mode === "transition") {
        const pulseR = ((time * 260) % (Math.max(width, height) * 0.45)) + 40;
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.5, pulseR, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(52, 211, 153, 0.28)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [active, mode]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  );
}

