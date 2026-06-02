import { motion } from "framer-motion";

// Sunburst SVG pattern
export function Sunburst({ className = "" }: { className?: string }) {
  const rays = 24;
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {Array.from({ length: rays }).map((_, i) => {
        const angle = (i * 360) / rays;
        const rads = (angle * Math.PI) / 180;
        const x2 = 200 + Math.cos(rads) * 200;
        const y2 = 200 + Math.sin(rads) * 200;
        return (
          <line
            key={i}
            x1="200"
            y1="200"
            x2={x2}
            y2={y2}
            stroke="url(#goldGrad)"
            strokeWidth="0.5"
            opacity="0.3"
          />
        );
      })}
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c9a84c" />
          <stop offset="50%" stopColor="#f0d77b" />
          <stop offset="100%" stopColor="#c9a84c" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Art Deco Fan/Shell motif
export function FanMotif({ className = "", size = 120 }: { className?: string; size?: number }) {
  const arcs = 7;
  return (
    <svg
      width={size}
      height={size / 2}
      viewBox="0 0 120 60"
      className={className}
      fill="none"
    >
      {Array.from({ length: arcs }).map((_, i) => {
        const r = 15 + i * 7;
        return (
          <path
            key={i}
            d={`M ${60 - r} 60 A ${r} ${r} 0 0 1 ${60 + r} 60`}
            stroke="#c9a84c"
            strokeWidth="0.75"
            opacity={0.2 + i * 0.1}
            fill="none"
          />
        );
      })}
      {/* Radial lines */}
      {Array.from({ length: 9 }).map((_, i) => {
        const angle = (i * 180) / 8;
        const rads = (angle * Math.PI) / 180;
        const x2 = 60 + Math.cos(rads) * 57;
        const y2 = 60 - Math.sin(rads) * 57;
        return (
          <line
            key={i}
            x1="60"
            y1="60"
            x2={x2}
            y2={y2}
            stroke="#c9a84c"
            strokeWidth="0.5"
            opacity="0.3"
          />
        );
      })}
    </svg>
  );
}

// Chevron divider
export function ChevronDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-1 ${className}`}>
      <div className="deco-line flex-1 max-w-32" />
      <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
        <path d="M0 12 L12 0 L24 12" stroke="#c9a84c" strokeWidth="1" fill="none" opacity="0.6" />
      </svg>
      <div className="h-2 w-2 rotate-45 border border-gold-400/60" />
      <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
        <path d="M0 12 L12 0 L24 12" stroke="#c9a84c" strokeWidth="1" fill="none" opacity="0.6" />
      </svg>
      <div className="deco-line flex-1 max-w-32" />
    </div>
  );
}

// Geometric diamond ornament
export function DiamondOrnament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <div className="deco-line flex-1 max-w-40" />
      <div className="relative">
        <div className="h-3 w-3 rotate-45 border border-gold-400" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-1.5 w-1.5 rotate-45 bg-gold-400" />
        </div>
      </div>
      <div className="deco-line flex-1 max-w-40" />
    </div>
  );
}

// Corner ornament for cards
export function CornerOrnament({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const rotations = {
    tl: "",
    tr: "scale(-1, 1)",
    bl: "scale(1, -1)",
    br: "scale(-1, -1)",
  };

  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      className={`absolute ${
        position === "tl"
          ? "top-2 left-2"
          : position === "tr"
          ? "top-2 right-2"
          : position === "bl"
          ? "bottom-2 left-2"
          : "bottom-2 right-2"
      }`}
      style={{ transform: rotations[position] }}
    >
      <path d="M0 0 L15 0 L15 3 L3 3 L3 15 L0 15 Z" fill="#c9a84c" opacity="0.4" />
      <path d="M0 0 L8 0 L8 1 L1 1 L1 8 L0 8 Z" fill="#c9a84c" opacity="0.6" />
    </svg>
  );
}

// Stepped Art Deco border top pattern
export function SteppedBorder({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 20"
      className={`w-full ${className}`}
      fill="none"
      preserveAspectRatio="none"
    >
      <pattern id="steppedPattern" x="0" y="0" width="40" height="20" patternUnits="userSpaceOnUse">
        <rect x="0" y="16" width="40" height="4" fill="#c9a84c" opacity="0.3" />
        <rect x="8" y="12" width="24" height="4" fill="#c9a84c" opacity="0.2" />
        <rect x="14" y="8" width="12" height="4" fill="#c9a84c" opacity="0.15" />
      </pattern>
      <rect width="1200" height="20" fill="url(#steppedPattern)" />
    </svg>
  );
}

// Animated section reveal wrapper
export function RevealSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Large geometric background pattern
export function GeometricBackground({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`absolute inset-0 w-full h-full ${className}`}
      viewBox="0 0 800 800"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="bgGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#d4af37" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {/* Large diamond grid */}
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 5 }).map((_, col) => (
          <rect
            key={`${row}-${col}`}
            x={col * 180 + 40}
            y={row * 180 + 40}
            width="100"
            height="100"
            transform={`rotate(45 ${col * 180 + 90} ${row * 180 + 90})`}
            stroke="#c9a84c"
            strokeWidth="0.5"
            opacity="0.08"
            fill="none"
          />
        ))
      )}
    </svg>
  );
}
