import { motion } from 'framer-motion';
import { Clock, HeartHandshake, ShieldCheck, Microscope, Languages, Leaf } from 'lucide-react';

const REASONS = [
  {
    icon: Clock,
    title: 'Consultas sem pressa',
    desc: 'A agenda é planejada para que cada paciente tenha tempo real de atendimento. Nada de salas lotadas e espera além do combinado.',
  },
  {
    icon: HeartHandshake,
    title: 'Acolhimento para ansiosos',
    desc: 'Se você tem medo de dentista, esse é o lugar certo. O ritmo é ditado pelo seu conforto, com pausas e explicação a cada etapa.',
  },
  {
    icon: ShieldCheck,
    title: 'Biossegurança rigorosa',
    desc: 'Protocolos de esterilização e descartáveis seguidos à risca. Materiais abertos e instrumentos autoclavados na sua frente, quando quiser ver.',
  },
  {
    icon: Microscope,
    title: 'Técnica atualizada',
    desc: 'Materiais e métodos contemporâneos, com escolha criteriosa do que de fato beneficia cada caso — sem modismos desnecessários.',
  },
  {
    icon: Languages,
    title: 'Explicação que faz sentido',
    desc: 'Você entende o que está sendo feito, por quê e quais as alternativas. Decisão compartilhada, nunca imposta sobre a cadeira.',
  },
  {
    icon: Leaf,
    title: 'Ambiente que respira',
    desc: 'A clínica foi pensada para acalmar, não intimidar. Luz natural, sons suaves e um espaço que parece mais uma sala de estar que um consultório.',
  },
];

export default function Differentials() {
  return (
    <section
      id="diferenciais"
      className="surface-light paper-grain relative py-24 sm:py-32 lg:py-40 overflow-hidden"
      aria-label="Por que escolher"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-20 items-start">
          {/* Coluna esquerda fixa */}
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#B8956A]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#1F4E4C] font-semibold">
                Diferenciais
              </span>
            </div>
            <h2 className="font-display text-[#15302E] text-[2rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.05] tracking-[-0.02em]">
              Por que confiar
              <span className="block italic font-light text-[#1F4E4C]">o seu sorriso aqui.</span>
            </h2>
            <p className="mt-6 text-[15px] sm:text-[17px] leading-relaxed text-[#5C6B6A] max-w-md">
              Não é sobre ter o equipamento mais novo ou a parede mais bonita. É sobre como você
              se sente da entrada à saída — e nos dias seguintes. Estes são os cuidados que fazem
              a diferença sentir.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-[#E2DBCD] bg-white/60 px-5 py-4 max-w-md">
              <span className="font-display text-[#1F4E4C] text-3xl leading-none">6</span>
              <span className="text-[13px] leading-snug text-[#5C6B6A]">
                pilares de cuidado que orientam cada atendimento, do primeiro contato ao retorno.
              </span>
            </div>
          </div>

          {/* Coluna direita — lista */}
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
            className="flex flex-col"
          >
            {REASONS.map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.li
                  key={r.title}
                  variants={{
                    hidden: { opacity: 1, y: 20 },
                    show: { y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
                  }}
                  className="group relative flex gap-5 sm:gap-6 py-7 border-t border-[#E2DBCD] first:border-t-0 first:pt-0"
                >
                  <div className="shrink-0 flex flex-col items-center">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-[#1F4E4C]/8 border border-[#1F4E4C]/15 group-hover:bg-[#1F4E4C]/12 transition-colors duration-300">
                      <Icon size={20} className="text-[#1F4E4C]" />
                    </div>
                    <span className="mt-2 font-display text-[#1F4E4C] text-xs tabular-nums">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="pt-1.5">
                    <h3 className="font-display text-[#15302E] text-xl sm:text-[1.4rem] leading-snug mb-2">
                      {r.title}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#5C6B6A]">
                      {r.desc}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
