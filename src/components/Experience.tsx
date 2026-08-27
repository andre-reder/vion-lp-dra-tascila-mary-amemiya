import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Sun, Volume2, Sparkle, Wind } from 'lucide-react';

const PEXELS_IMG = 'https://images.pexels.com/photos/10820349/pexels-photo-10820349.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400';

const DETAILS = [
  { icon: Sun, label: 'Luz natural', note: 'Janelas amplas que evitam o ambiente frio de consultório.' },
  { icon: Volume2, label: 'Som ambiente', note: 'Playlist calma e volume baixo para relaxar desde a espera.' },
  { icon: Sparkle, label: 'Higiene à vista', note: 'Materiais esterilizados e organizados, sem mistério.' },
  { icon: Wind, label: 'Ventilação confortável', note: 'Ambiente arejado, sem o cheiro clínico que incomoda.' },
];

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const captionY = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);

  return (
    <section
      ref={ref}
      id="ambiente"
      className="surface-light paper-grain relative py-24 sm:py-32 lg:py-40 overflow-hidden"
      aria-label="O ambiente da clínica"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-14 sm:mb-20">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-[#B8956A]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#1F4E4C] font-semibold">
              Ambiente
            </span>
          </div>
          <h2 className="font-display text-[#15302E] text-[2rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.05] tracking-[-0.02em]">
            Um espaço pensado
            <span className="block italic font-light text-[#1F4E4C]">para acalmar.</span>
          </h2>
          <p className="mt-6 text-[15px] sm:text-[17px] leading-relaxed text-[#5C6B6A]">
            A arquitetura do consultório não é decoração — é parte do cuidado. Cada escolha, da luz
            ao som, foi feita para reduzir a tensão que tantos carregam ao entrar em uma clínica
            odontológica.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-12 items-stretch">
          {/* Imagem com parallax */}
          <div className="relative overflow-hidden rounded-[var(--radius-stage)] shadow-2xl shadow-[#15302E]/15 ring-1 ring-[#E2DBCD] min-h-[340px] sm:min-h-[480px] lg:min-h-[560px]">
            <motion.img
              src={PEXELS_IMG}
              alt="Dentista preparando instrumentos em clínica moderna e organizada"
              loading="lazy"
              style={{ y: prefersReduced ? 0 : imgY }}
              className="absolute inset-0 w-full h-[116%] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#15302E]/40 via-transparent to-transparent" />
            <motion.div
              style={{ y: prefersReduced ? 0 : captionY }}
              className="absolute bottom-5 left-5 right-5 rounded-2xl bg-[#F7F3EC]/90 backdrop-blur-sm px-5 py-4 border border-[#E2DBCD]"
            >
              <p className="font-display text-[#15302E] text-base sm:text-lg leading-snug">
                A cadeira não é o começo do medo. É o começo do cuidado.
              </p>
            </motion.div>
          </div>

          {/* Detalhes do ambiente */}
          <div className="flex flex-col justify-center gap-5 sm:gap-6">
            {DETAILS.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.label}
                  initial={{ opacity: 1, y: 18 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex gap-4 rounded-2xl border border-[#E2DBCD] bg-white/50 p-5 hover:bg-white/80 hover:border-[#B8956A]/40 transition-colors duration-300"
                >
                  <div className="shrink-0 flex items-center justify-center h-11 w-11 rounded-xl bg-[#1F4E4C]/8 border border-[#1F4E4C]/15">
                    <Icon size={18} className="text-[#1F4E4C]" />
                  </div>
                  <div>
                    <h3 className="font-display text-[#15302E] text-[1.05rem] mb-1">{d.label}</h3>
                    <p className="text-[13.5px] leading-relaxed text-[#5C6B6A]">{d.note}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Crédito da foto — irmão do grid */}
        <div className="mt-16 max-w-2xl w-full mx-auto px-4 relative z-10">
          <p className="text-[12px] text-[#5C6B6A]/80 text-center">
            Fotografia de Numan Gilgil · Pexels
          </p>
        </div>
      </div>
    </section>
  );
}
