import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[70] pointer-events-none"
    >
      <div className="h-full w-full bg-gradient-to-r from-[#1F4E4C] via-[#B8956A] to-[#1F4E4C]" />
    </motion.div>
  );
}
