import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MAX_PARTICLES = 20;

const SmokeCursor = () => {
  const [particles, setParticles] = useState([]);
  const lastMoveTime = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const now = Date.now();

      // throttle particle creation
      // prevents too many rerenders
      if (now - lastMoveTime.current < 25) return;

      lastMoveTime.current = now;

      const newParticle = {
        id: crypto.randomUUID(),
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 20 + 10,
        xOffset: (Math.random() - 0.5) * 60,
        yOffset: (Math.random() - 0.5) * 60,
      };

      setParticles((prev) => {
        const updated = [...prev, newParticle];

        // keep only latest particles
        if (updated.length > MAX_PARTICLES) {
          updated.shift();
        }

        return updated;
      });

      // auto remove particle
      setTimeout(() => {
        setParticles((prev) =>
          prev.filter((p) => p.id !== newParticle.id)
        );
      }, 1000);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{
              opacity: 0.5,
              scale: 0.5,
              x: particle.x,
              y: particle.y,
            }}
            animate={{
              opacity: 2,
              scale: 5,
              x: particle.x + particle.xOffset,
              y: particle.y + particle.yOffset,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 2,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              width: particle.size,
              height: particle.size,
              borderRadius: "9999px",
              background:
                "radial-gradient(circle, rgba(180,180,180,0.35), transparent 50%)",
              filter: "blur(7px)",
              willChange: "transform, opacity",
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default SmokeCursor;
