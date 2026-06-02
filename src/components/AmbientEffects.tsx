import { motion } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

// Floating gold particles throughout the page
export function GoldParticles({ count = 25 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 20 + 15,
        delay: Math.random() * 20,
        opacity: Math.random() * 0.4 + 0.1,
        drift: (Math.random() - 0.5) * 60,
      })),
    [count]
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            bottom: "-10px",
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, rgba(212,175,55,${p.opacity}) 0%, rgba(201,168,76,0) 70%)`,
            boxShadow: `0 0 ${p.size * 3}px rgba(212,175,55,${p.opacity * 0.5})`,
          }}
          animate={{
            y: [0, -window.innerHeight * 1.3],
            x: [0, p.drift],
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

// Ambient warm glow orbs
export function AmbientGlow({
  color = "gold",
  className = "",
}: {
  color?: "gold" | "emerald";
  className?: string;
}) {
  const colors = {
    gold: "rgba(201, 168, 76, 0.06)",
    emerald: "rgba(45, 106, 79, 0.05)",
  };

  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      animate={{
        scale: [1, 1.15, 1],
        opacity: [0.4, 0.8, 0.4],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        width: "40vw",
        height: "40vw",
        borderRadius: "50%",
        background: `radial-gradient(circle, ${colors[color]} 0%, transparent 70%)`,
        filter: "blur(40px)",
      }}
    />
  );
}

// Mist/steam rising effect
export function MistEffect({ className = "" }: { className?: string }) {
  const layers = useMemo(
    () =>
      Array.from({ length: 5 }).map((_, i) => ({
        id: i,
        x: 15 + Math.random() * 70,
        width: 100 + Math.random() * 200,
        duration: 6 + Math.random() * 6,
        delay: Math.random() * 4,
      })),
    []
  );

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      {layers.map((l) => (
        <motion.div
          key={l.id}
          className="absolute"
          style={{
            left: `${l.x}%`,
            bottom: "0%",
            width: l.width,
            height: l.width * 0.6,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(201,168,76,0.03) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
          animate={{
            y: [0, -120, -200],
            scaleX: [1, 1.3, 0.7],
            opacity: [0.06, 0.03, 0],
          }}
          transition={{
            duration: l.duration,
            repeat: Infinity,
            delay: l.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

// Water ripple animation
export function WaterRipple({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute pointer-events-none ${className}`}>
      {[0, 2, 4].map((delay) => (
        <motion.div
          key={delay}
          className="absolute inset-0"
          style={{
            border: "1px solid rgba(201,168,76,0.1)",
            borderRadius: "50%",
          }}
          animate={{
            scale: [0.8, 2.5],
            opacity: [0.3, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

// Cursor-following warm glow (subtle)
export function CursorGlow() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return (
    <motion.div
      className="fixed pointer-events-none z-[2]"
      animate={{ x: mouse.x - 150, y: mouse.y - 150 }}
      transition={{ type: "spring", damping: 30, stiffness: 100 }}
      style={{
        width: 300,
        height: 300,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(212,175,55,0.03) 0%, transparent 60%)",
        filter: "blur(20px)",
      }}
    />
  );
}

// Horizontal decorative scroll line that draws on scroll
export function ScrollProgressLine() {
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[1px] z-[60] origin-left"
      style={{
        background:
          "linear-gradient(90deg, transparent, #d4af37, #f0d77b, #d4af37, transparent)",
        scaleX: 0,
      }}
      whileInView={{ scaleX: 1 }}
    />
  );
}
