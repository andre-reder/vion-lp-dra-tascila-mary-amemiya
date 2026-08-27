import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

export default function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#1F2A2E] py-24 text-[#F1EDE4] sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2A6F6B]/25 blur-[160px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #F1EDE4 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8 lg:px-12">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.32em] text-[#C9A961]"
        >
          O próximo sorriso cuidado pode ser o seu
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-[Fraunces] text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem]"
        >
          Que tal a sua história
          <br />
          <span className="italic text-[#C9A961]">ser a próxima</span>?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, delay: 0.18 }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#F1EDE4]/75 sm:text-lg"
        >
          A primeira conversa não compromete e não custa. É só o começo de um
          cuidado pensado para durar — e para que você volte a sorrir sem
          pensar duas vezes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="https://wa.me/5512997317929"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-full bg-[#C9A961] px-8 py-4 text-sm font-medium text-[#1F2A2E] shadow-xl shadow-[#C9A961]/20 transition-all duration-300 hover:bg-[#D8B978] hover:shadow-2xl hover:shadow-[#C9A961]/30"
          >
            Agendar agora
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <a
            href="tel:+5512997317929"
            className="flex items-center gap-2 rounded-full border-2 border-white/40 bg-white/10 px-7 py-4 text-sm text-[#F1EDE4] backdrop-blur-sm transition-all duration-300 hover:border-[#C9A961]/70 hover:bg-white/15"
          >
            <Phone size={17} className="text-[#C9A961]" />
            (12) 99731-7929
          </a>
        </motion.div>
      </div>
    </section>
  );
}
