import { useEffect, useRef } from "react";

export default function OrbitalCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId;
    let width = 0;
    let height = 0;
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const stars = Array.from({ length: 130 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.3,
      alpha: Math.random() * 0.6 + 0.2,
      twinkleSpeed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
    }));

    const orbits = [
      { rx: 140, ry: 140, tilt: 0, color: "rgba(52, 211, 153, 0.35)", speed: 0.004, angle: 0.4, dot: "#34d399" },
      { rx: 210, ry: 185, tilt: 0.35, color: "rgba(34, 211, 238, 0.28)", speed: -0.003, angle: 1.8, dot: "#22d3ee" },
      { rx: 290, ry: 220, tilt: -0.45, color: "rgba(251, 146, 60, 0.24)", speed: 0.0022, angle: 3.1, dot: "#fb923c" },
      { rx: 370, ry: 270, tilt: 0.22, color: "rgba(96, 165, 250, 0.22)", speed: -0.0018, angle: 4.5, dot: "#60a5fa" },
      { rx: 460, ry: 320, tilt: -0.25, color: "rgba(52, 211, 153, 0.14)", speed: 0.0013, angle: 2.2, dot: "#34d399" },
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = ((e.clientX - rect.left) / width - 0.5) * 28;
      mouse.targetY = ((e.clientY - rect.top) / height - 0.5) * 28;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let time = 0;
    const render = () => {
      time += 1;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Draw drifting starfield
      for (const s of stars) {
        const twinkle = 0.5 + 0.5 * Math.sin(time * s.twinkleSpeed + s.phase);
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * twinkle})`;
        ctx.fill();
      }

      // Focal center (shifted slightly right on desktop, centered on mobile)
      const cx = (width >= 1024 ? width * 0.68 : width * 0.5) + mouse.x;
      const cy = height * 0.48 + mouse.y;

      // Soft central radial glow
      const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, 240);
      glow.addColorStop(0, "rgba(52, 211, 153, 0.22)");
      glow.addColorStop(0.4, "rgba(34, 211, 238, 0.08)");
      glow.addColorStop(1, "rgba(5, 8, 14, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, 240, 0, Math.PI * 2);
      ctx.fill();

      // Draw tilted orbital ellipses + orbiting glowing nodes
      for (const orb of orbits) {
        orb.angle += orb.speed;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(orb.tilt);

        // Orbit ring
        ctx.beginPath();
        ctx.ellipse(0, 0, orb.rx, orb.ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = orb.color;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Orbiting satellite node
        const dx = Math.cos(orb.angle) * orb.rx;
        const dy = Math.sin(orb.angle) * orb.ry;

        ctx.beginPath();
        ctx.arc(dx, dy, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = orb.dot;
        ctx.shadowColor = orb.dot;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.restore();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
