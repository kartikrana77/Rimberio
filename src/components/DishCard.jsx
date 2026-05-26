import { easeInOut, motion } from "framer-motion"

const DishCard = ({project}) => {
  return (
    <motion.div 
    whileHover={{
          rotateX: 25,
          rotateY: 10,
          boxShadow: "0px 20px 50px rgba(247, 55, 24,0.6)",
          y: -15,
        }}
        whileTap={{
          y: 0,
        }}
        style={{
          translateZ: 100,
        }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
        }}
        initial={{
          rotate: 0,
        }}
        animate={{
          rotate: [0, 10, 0],
        }}
    className="group relative  bg-black shadow-[0px_1px_4px_0px_rgba
      (255,255,255,0.1)_inset,0px_-1px_2px_0px_rgba(255,255,255,0.1)_inset">
        <img src={project.image}
        alt={project.title}
        className="rounded-3xl p-2"/>
        <div className="p-4">
            <h3 className="mb-2 text-2xl font-bold tracking-tighter">
                {project.title}
            </h3>
            <p className="text-sm">{project.description}</p>
        </div>
         <span
          className="absolute inset-x-0 bottom-px bg-linear-to-r from-transparent
      via-orange-500 to-transparent h-px w-3/4 mx-auto"
        ></span>
        <span
          className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 inset-x-0 bottom-px bg-linear-to-r from-transparent
      via-yellow-500 to-transparent h-2 w-full mx-auto blur-sm"
        ></span>
    </motion.div>
  )
}

export default DishCard