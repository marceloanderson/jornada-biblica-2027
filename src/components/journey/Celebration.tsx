import { AnimatePresence, motion } from "framer-motion";

const PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  return { x: Math.cos(angle) * (70 + (i % 3) * 25), y: Math.sin(angle) * (70 + (i % 3) * 25), c: i % 2 === 0 ? "var(--primary)" : "oklch(0.68 0.16 15)" };
});

export function Celebration({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          {PARTICLES.map((p, i) => (
            <motion.span
              key={i}
              className="absolute size-2 rounded-full"
              style={{ backgroundColor: p.c }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{ x: p.x, y: p.y, opacity: 0, scale: 0.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
