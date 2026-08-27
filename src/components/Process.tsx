import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { MessageCircle, Search, ClipboardList, Smile } from 'lucide-react';

const STEPS = [
  {
    icon: MessageCircle,
    title: 'Primeiro contato',
    desc: 'Você envia uma mensagem pelo WhatsApp ou liga. Conversamos sobre o que está sentindo, dúvidas e disponibilidade, e agendamos a melhor data para você.',
  },
  {
    icon: Search,
    title: 'Avaliação clínica',
    desc: 'No consultório, fazemos o exame, radiografias quando necessário e uma conversa franca sobre o que incomoda e o que você espera. Sem compromisso antes de entender.',
  },
  {
    icon: ClipboardList,
    title: 'Plano de tratamento',
    desc: 'Com o diagnóstico em mãos, apresento as opções em linguagem clara: o que é urgente, o que pode esperar, custos e etapas. Você decide com informação, não com pressão.',
  },
  {
    icon: Smile,
    title: 'Cuidado e retorno',
    desc: 'Conduzimos o tratamento no ritmo do seu caso, com retornos programados para acompanhar a evolução. O sorriso não termina no procedimento — ele se mantém no cuidado contínuo.',
  },
];

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.4'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      ref={ref}
      id="processo"
      className="surface-dark relative py-24 sm:py-32 lg:py-40 overflow-hidden"
      aria-label="Como funciona o atendimento"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D9B98A]/40 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-16 sm:mb-24">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-[#D9B98A]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#D9B98A] font-semibold">
              Processo
            </span>
          </div>
          <h2 className="font-display text-[#F7F3EC] text-[2rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.05] tracking-[-0.02em]">
            Do primeiro oi
            <span className="block italic font-light text-[#D9B98A]">ao sorriso cuidado.</span>
          </h2>
          <p className="mt-6 text-[15px] sm:text-[17px] leading-relaxed text-[#EDE7DA]/85">
            Quatro etapas simples, sem surpresas. Você sempre sabe onde está, o que vem a seguir e
            por quê. A transparência é parte do tratamento.
          </p>
        </div>

        <div className="relative">
          {/* Linha vertical de progresso */}
          <div
            aria-hidden="true"
            className="absolute left-[27px] sm:left-[31px] top-2 bottom-2 w-px bg-[#D9B98A]/15"
          />
          <motion.div
            aria-hidden="true"
            style={{ height: prefersReduced ? '100%' : lineHeight }}
            className="absolute left-[27px] sm:left-[31px] top-2 w-px bg-gradient-to-b from-[#D9B98A] to-[#B8956A]"
          />

          <ol className="flex flex-col gap-10 sm:gap-14">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 1, x: 24 }}
                  whileInView={{ x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex gap-6 sm:gap-8 pl-0"
                >
                  <div className="relative shrink-0 z-10 flex items-center justify-center h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-[#15302E] border-2 border-[#D9B98A]/40">
                    <Icon size={22} className="text-[#D9B98A]" />
                    <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#D9B98A] text-[#15302E] text-[11px] font-bold tabular-nums">
                      {i + 1}
                    </span>
                  </div>
                  <div className="pt-2 sm:pt-3 max-w-xl">
                    <h3 className="font-display text-[#F7F3EC] text-xl sm:text-[1.6rem] leading-snug mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-[14px] sm:text-[16px] leading-relaxed text-[#EDE7DA]/80">
                      {step.desc}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
