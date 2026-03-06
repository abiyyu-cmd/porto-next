"use client";
import { motion } from "framer-motion";

const rectangleVariants = {
  initial: {
    y: "-100%",
    height: "100%",
  },
  animate: {
    y: "0%",
    height: "0%",
  },
  exit: {
    y: ["0%", "-100%"],
    height: ["0%", "100%"],
  },
};

const Rectangle = () => {
  return (
    <>
      <motion.div
        variants={rectangleVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ delay: 0, duration: 0.6, ease: [0.63, 0, 0.17, 1] }}
        className="h-screen w-screen fixed top-full bg-[#1b162b] z-30"
      />

      <motion.div
        variants={rectangleVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ delay: 0.25, duration: 0.8, ease: [0.63, 0, 0.17, 1] }}
        className="h-screen w-screen fixed top-full bg-[#241e36] z-20"
      />

      <motion.div
        variants={rectangleVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ delay: 0.35, duration: 1, ease: [0.63, 0, 0.17, 1] }}
        className="h-screen w-screen fixed top-full bg-[#241e36] z-10"
      />

      <motion.div
        variants={rectangleVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ delay: 0.45, duration: 1, ease: [0.63, 0, 0.17, 1] }}
        className="h-screen w-screen fixed top-full bg-[#2e2743] z-10"
      />
    </>
  );
};

export default Rectangle;
