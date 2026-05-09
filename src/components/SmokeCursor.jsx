import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SmokeCursor = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const id = Date.now(); // unique id
      setParticles((prev) => [
        ...prev,
        { id, x: e.clientX, y: e.clientY }
      ]);

      // remove after 1s
      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== id));
      }, 1000);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.6, scale: 0.8 }}
            animate={{
              opacity: 0,
              scale: 6,
              x: p.x + (Math.random() - 0.5) * 40,
              y: p.y + (Math.random() - 0.5) * 40
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{
              position: "absolute",
              left: p.x,
              top: p.y,
              width: 20,
              height: 20,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(150,150,150,0.5), transparent)",
              filter: "blur(5px)"
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default SmokeCursor;
