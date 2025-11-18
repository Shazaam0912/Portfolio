import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-16 px-6 overflow-hidden">
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-hero font-extrabold tracking-tighter leading-[0.85] text-foreground"
        style={{ letterSpacing: "-0.04em" }}
      >
        velvele
      </motion.h1>
    </section>
  );
};
