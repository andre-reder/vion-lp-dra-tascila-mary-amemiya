import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { MessageCircle, Phone, Star, ArrowRight } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/5512997317929';
const TEL_URL = 'tel:+5512997317929';
const PEXELS_IMG = 'https://images.pexels.com/photos/10820349/pexels-photo-10820349.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const orbY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      ref={ref}
      className="surface-dark relative min-h-[calc(100svh-5.25rem)] overflow-hidden paper-grain"
      aria-label="Apresentação"
    >
      {/* Orbe ambiente que respira — assinatura da página */}
      <motion.div
        aria-hidden="true"
        style={{ y: prefersReduced ? 0 : orbY }}
        className="pointer-events-none absolute -top-[20%] -right-[10%] sm:right-[8%] z-0"
      >
        <motion.div
          animate={prefersReduced ? {} : { scale: [1, 1.08, 1], opacity: [0.55, 0.75, 0.55] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="h-[460px] w-[460px] sm:h-[620px] sm:w-[620px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(217,185,138,0.55), rgba(31,78,76,0.25) 55%, transparent 70%)',
          }}
        />
      </motion.div>

      {/* Grade decorativa sutil */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D9B98A 1px, transparent 1px), linear-gradient(to bottom, #D9B98A 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <motion.div
        style={{ opacity: heroOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 min-h-[calc(100svh-5.25rem)] flex items-center pt-4 pb-6 sm:pt-12"
      >
        <div className="grid md:grid-cols-[1.05fr_0.95fr] gap-6 md:gap-12 lg:gap-16 items-center w-full">
          {/* Coluna texto */}
          <motion.div style={{ y: prefersReduced ? 0 : textY }} className="flex flex-col">
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#D9B98A]/40 bg-white/5 backdrop-blur-sm px-3.5 py-1.5 mb-4 sm:mb-6"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D9B98A]" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#EDE7DA]/90 font-medium">
                Cuidado odontológico autoral
              </span>
            </motion.div>

            <h1 className="font-display text-[#F7F3EC] leading-[1.0] tracking-[-0.02em] text-[1.875rem] sm:text-[3rem] lg:text-[3.75rem] xl:text-[4rem]">
              <motion.span
                initial={false}
                className="block"
              >
                Cada sorriso
              </motion.span>
              <span className="block">
                é desenhado
              </span>
              <span className="block italic font-light text-[#D9B98A]">
                com precisão
              </span>
              <span className="block">e calma.</span>
            </h1>

            <p className="mt-4 sm:mt-7 max-w-xl text-[14px] sm:text-[17px] leading-relaxed text-[#EDE7DA]/85">
              Odontologia que une técnica apurada e acolhimento genuíno em São José dos Campos.
              Da consulta de rotina à reabilitação completa, cada etapa é conduzida com tempo,
              escuta e atenção aos detalhes que fazem o seu sorriso parecer — e sentir — seu.
            </p>

            <div className="mt-5 sm:mt-8 flex flex-row flex-wrap items-center gap-3">
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-2 rounded-full bg-[#D9B98A] px-5 py-3 sm:px-6 sm:py-3.5 text-[14px] sm:text-[15px] font-semibold text-[#15302E] hover:bg-[#E9CFA3] transition-colors cursor-pointer shadow-lg shadow-black/20"
              >
                <MessageCircle size={17} />
                Agendar avaliação
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>
              <motion.a
                href={TEL_URL}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#D9B98A]/50 bg-white/10 backdrop-blur-sm px-5 py-3 sm:px-6 sm:py-3.5 text-[14px] sm:text-[15px] font-medium text-[#EDE7DA] hover:bg-white/15 hover:border-[#D9B98A]/80 transition-all cursor-pointer"
              >
                <Phone size={16} className="text-[#D9B98A]" />
                (12) 99731-7929
              </motion.a>
            </div>

            {/* Prova social */}
            <div className="hidden sm:flex items-center gap-3 mt-8 sm:mt-10">
              <div className="flex items-center gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={15} className="fill-[#D9B98A] text-[#D9B98A]" />
                ))}
              </div>
              <span className="text-[12px] text-[#EDE7DA]/80">
                Acolhimento reconhecido por pacientes em São José dos Campos
              </span>
            </div>
          </motion.div>

          {/* Coluna imagem */}
          <motion.div
            initial={{ opacity: 1 }}
            style={{ y: prefersReduced ? 0 : imgY }}
            className="relative order-first md:order-last"
          >
            <div className="relative max-h-[26vh] md:max-h-[68vh] overflow-hidden rounded-[var(--radius-stage)] shadow-2xl shadow-black/40 ring-1 ring-[#D9B98A]/20">
              <img
                src={PEXELS_IMG}
                alt="Dentista de luvas preparando instrumentos odontológicos em clínica moderna"
                className="w-full h-full object-cover aspect-[4/5] md:aspect-[3/4]"
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#15302E]/55 via-transparent to-transparent" />
            </div>

            {/* Card flutuante — detalhe */}
            <motion.div
              initial={false}
              className="absolute -bottom-3 -left-2 sm:-left-5 max-w-[210px] rounded-2xl bg-[#F7F3EC] text-[#15302E] px-4 py-3 shadow-xl border border-[#E2DBCD]"
            >
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#1F4E4C] font-semibold">Atendimento</p>
              <p className="font-display text-[15px] leading-snug mt-0.5">Tempo, escuta e técnica — nessa ordem.</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
