import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronRight, ChevronLeft, Quote } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Marina Oliveira',
    role: 'Paciente desde a primeira consulta',
    stars: 5,
    text: 'Sempre tive pavor de dentista. Aqui fui ouvida antes de qualquer coisa, e cada passo foi explicado. Saí da cadeira sem aquele aperto no peito que eu carregava há anos.',
  },
  {
    name: 'Rafael Tanaka',
    role: 'Tratamento ortodôntico',
    stars: 5,
    text: 'O acompanhamento é sério e ao mesmo tempo humano. Nunca me senti em uma esteira — cada retorno era uma conversa de verdade sobre o que estava acontecendo com meus dentes.',
  },
  {
    name: 'Juliana Mendes',
    role: 'Clareamento e estética',
    stars: 5,
    text: 'O resultado respeitou o meu rosto, não veio um sorriso de catálogo. Foi examente o que eu pedi: minha versão melhor, sem parecer que fiz alguma coisa.',
  },
  {
    name: 'Carlos Eduardo Lima',
    role: 'Implante dentário',
    stars: 4,
    text: 'Processo longo, mas cada etapa veio no tempo certo. O que mais me marcou foi a honestidade sobre o que esperar — nada de promessa milagrosa, só clareza.',
  },
  {
    name: 'Beatriz Carvalho',
    role: 'Limpeza e rotina',
    stars: 5,
    text: 'Marquei por indicação e virei paciente fixa. O ambiente é tranquilo, a espera é curta e a orientação sobre escovação mudou minha rotina em casa.',
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % REVIEWS.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [paused, next]);

  const current = REVIEWS[index];

  return (
    <section
      id="avaliacoes"
      className="surface-dark relative py-24 sm:py-32 lg:py-40 overflow-hidden"
      aria-label="Avaliações de pacientes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D9B98A]/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-24 h-[360px] w-[360px] rounded-full blur-3xl opacity-25"
        style={{ background: 'radial-gradient(circle, rgba(217,185,138,0.5), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#D9B98A]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#D9B98A] font-semibold">
                Avaliações
              </span>
            </div>
            <h2 className="font-display text-[#F7F3EC] text-[2rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.05] tracking-[-0.02em]">
              Quem já sentiu
              <span className="block italic font-light text-[#D9B98A]">a diferença.</span>
            </h2>
          </div>
          <p className="text-[12px] text-[#EDE7DA]/70 max-w-xs">
            Avaliações fictícias representativas do que pacientes do segmento relatam. Exemplos
            ilustrativos.
          </p>
        </div>

        <div className="relative">
          <Quote
            aria-hidden="true"
            className="absolute -top-6 -left-2 sm:-left-4 text-[#D9B98A]/15"
            size={72}
          />

          <div
            className="relative min-h-[260px] sm:min-h-[220px]"
            role="region"
            aria-roledescription="carrossel"
            aria-label="Avaliações de pacientes"
          >
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 max-w-4xl"
                aria-roledescription="slide"
                aria-label={`${index + 1} de ${REVIEWS.length}`}
              >
                <div className="flex items-center gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < current.stars ? 'fill-[#D9B98A] text-[#D9B98A]' : 'text-[#D9B98A]/25'}
                    />
                  ))}
                </div>
                <p className="font-display text-[#F7F3EC] text-[1.4rem] sm:text-[2rem] lg:text-[2.4rem] leading-[1.25] tracking-[-0.01em]">
                  “{current.text}”
                </p>
                <footer className="mt-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D9B98A]/15 border border-[#D9B98A]/30 font-display text-[#D9B98A] text-base">
                    {current.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-display text-[#F7F3EC] text-[15px] leading-tight">{current.name}</p>
                    <p className="text-[12px] text-[#EDE7DA]/70">{current.role}</p>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Controles */}
          <div className="mt-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar avaliação">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Avaliação ${i + 1}`}
                  aria-selected={i === index}
                  role="tab"
                  className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: i === index ? 28 : 8,
                    backgroundColor: i === index ? '#D9B98A' : 'rgba(217,185,138,0.3)',
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                aria-label="Avaliação anterior"
                className="flex items-center justify-center h-11 w-11 rounded-full border border-[#D9B98A]/40 text-[#EDE7DA] hover:bg-white/10 hover:border-[#D9B98A]/70 transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                aria-label="Próxima avaliação"
                className="flex items-center justify-center h-11 w-11 rounded-full border border-[#D9B98A]/40 text-[#EDE7DA] hover:bg-white/10 hover:border-[#D9B98A]/70 transition-colors cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
