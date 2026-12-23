export default function Loader({ size = 36, fullScreen = false }) {
  const bars = Array.from({ length: 8 });

  const spinner = (
    <div
      role="status"
      aria-label="Loading"
      className="relative inline-block"
      style={{ width: size, height: size }}
    >
      <style>{`
        @keyframes radialBarFade {
          0% { opacity: 1; }
          100% { opacity: 0.15; }
        }
      `}</style>
      {bars.map((_, index) => {
        const angle = index * 45;
        const delay = -((8 - index) * 0.1);
        return (
          <span
            key={index}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: `${Math.max(2.5, size * 0.1)}px`,
              height: `${size * 0.28}px`,
              marginLeft: `-${Math.max(1.25, size * 0.05)}px`,
              marginTop: `-${size * 0.45}px`,
              borderRadius: '9999px',
              backgroundColor: 'currentColor',
              transformOrigin: `50% ${size * 0.45}px`,
              transform: `rotate(${angle}deg)`,
              animation: 'radialBarFade 0.8s linear infinite',
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-slate-950 text-white">
        {spinner}
      </div>
    );
  }

  return <div className="flex items-center justify-center text-white">{spinner}</div>;
}
