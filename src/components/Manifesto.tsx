import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'framer-motion';

const PHRASE =
  'A odontologia não deveria ser uma ansiedade a ser suportada. Deveria ser um cuidado calmo, no tempo certo, com mãos que enxergam cada detalhe.';

function Word({
  word,
  index,
  total,
  progress,
  prefersReduced,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  prefersReduced: boolean;
}) {
  const revealEnd = 0.72;
  const start = (index / total) * revealEnd;
  const end = ((index + 1) / total) * revealEnd;
  const y = useTransform(progress, [start, end], ['110%', '0%']);

  return (
    <span
      className="inline-block overflow-hidden align-top mr-[0.28em] pb-[0.14em]"
      style={{ lineHeight: 'inherit' }}
    >
      <motion.span
        data-reveal-word
        style={prefersReduced ? undefined : { y }}
        className="inline-block"
      >
        {word}
      </motion.span>
    </span>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'end 0.65'],
  });

  const words = PHRASE.split(' ');

  return (
    <section
      ref={ref}
      id="filosofia"
      className="surface-light paper-grain relative py-24 sm:py-36 lg:py-44 overflow-hidden"
      aria-label="Filosofia de cuidado"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 -left-10 sm:left-12 font-display text-[180px] sm:text-[280px] leading-none text-[#1F4E4C]/[0.04] select-none"
      >
        ma
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ y: -4 }}
          viewport={{ once: true, margin: '-80px' }}
          className="flex items-center gap-3 mb-8 sm:mb-12"
        >
          <span className="h-px w-10 bg-[#B8956A]" />
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#1F4E4C] font-semibold">
            Filosofia
          </span>
        </motion.div>

        <p
          data-word-reveal
          className="font-display text-[#15302E] text-[1.75rem] sm:text-[2.5rem] lg:text-[3.25rem] leading-[1.5] tracking-[-0.015em]"
        >
          {words.map((word, i) => (
            <Word
              key={i}
              word={word}
              index={i}
              total={words.length}
              progress={scrollYProgress}
              prefersReduced={!!prefersReduced}
            />
          ))}
        </p>

        <motion.div
          initial={{ opacity: 1, y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-16 grid sm:grid-cols-3 gap-8 sm:gap-10 max-w-4xl"
        >
          {[
            {
              k: 'Tempo',
              t: 'Cada consulta tem a duração que o caso pede. Nada de pressa, nada de etapas atropeladas.',
            },
            {
              k: 'Escuta',
              t: 'Antes do procedimento, a conversa. Entender o que incomoda, o que se espera, o que dói.',
            },
            {
              k: 'Precisão',
              t: 'Técnica apurada, materiais selecionados e acompanhamento de cada detalhe até o resultado.',
            },
          ].map((item) => (
            <div key={item.k} className="border-t border-[#E2DBCD] pt-5">
              <h2 className="font-display text-[#1F4E4C] text-xl mb-2">{item.k}</h2>
              <p className="text-[14px] leading-relaxed text-[#5C6B6A]">{item.t}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
