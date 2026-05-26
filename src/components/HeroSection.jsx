import video from "../assets/hero.mp4";
import remberio from "../assets/Rimberio.png";
import hero from "../assets/hero.jpeg";
import { easeInOut, motion } from "framer-motion";
import { useState } from "react";

const HeroSection = () => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    // Normalize between -1 and 1
    const rotateY = (x / width - 0.5) * 30; // tilt left/right
    const rotateX = (y / height - 0.5) * -30; // tilt up/down

    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 }); // reset when cursor leaves
  };
  return (
    <section className="relative flex min-h-screen items-center justify-center">
      <div className="absolute inset-0 -z-20 h-full w-full overflow-hidden">
        <video
          src={video}
          className="h-full w-full object-cover"
          muted
          autoPlay
          loop
          playsInline
          poster={hero}
        ></video>
      </div>
      <div className=" absolute inset-0 -z-10 bg-linear-to-b from-transparent from-70% to-black"></div>
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 100,
        }}
        transition={{
          duration: 5,
          ease: "easeInOut",
        }}
        className="relative z-20 flex h-screen flex-col justify-end pb-20"
      >
        <motion.img
          src={remberio}
          alt="remberio"
          className="w-360 px-4 pt-5"
          style={{ perspective: 1000 }}
          animate={{ rotateX: rotation.x, rotateY: rotation.y }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        />
        <p className=" px-27 text-lg tracking-tighter">Paris</p>
      </motion.div>
    </section>
  );
};

export default HeroSection;
