import { CUSINES } from "../constants";
import { motion } from "framer-motion";

const Expertise = () => {
  return (
    <section id="expertise">
      <h2 className="my-8 text-center text-3xl tracking-tighter lg:text-4xl">
        Our Expertise
      </h2>
      <div className="container mx-auto px-4">
        {CUSINES.map((cusines, index) => (
          <div
            key={index}
            className="flex items-center border-b-4 border-dotted border-neutral-700/40 py-2"
          >
            <div className="shrink-0 pr-8 text-2xl">{cusines.number}</div>
            <motion.div
              initial={{
                opacity: 0,
                x: 50,
              }}
               whileInView={{opacity:1, x:0}}
               transition={{duration:0.8, delay:0.2}}
              className="w-1/3 shrink-0 "
            >
              <img
                src={cusines.image}
                alt={cusines.title}
                className="h-auto rounded-3xl"
              />
            </motion.div>
            <div className="pl-8">
              <h3 className="text-2xl uppercase tracking-tighter text-orange-300">
                {cusines.title}
              </h3>
              <p className="mt-4 text-lg tracking-tighter">
                {cusines.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Expertise;
