import { motion } from 'framer-motion';
import {
  Stethoscope,
  Sparkles,
  Smile,
  AlignHorizontalJustifyCenter,
  Anchor,
  Sun,
  ArrowRight,
} from 'lucide-react';

const SERVICES = [
  {
    icon: Stethoscope,
    title: 'Consulta e diagnóstico',
    desc: 'Avaliação completa com exame clínico, radiografias quando necessário e um plano de tratamento claro, explicado em linguagem acessível. Você sai sabendo exatamente o que precisa, o que é urgente e o que pode esperar.',
    tag: 'Primeiro passo',
  },
  {
    icon: Sparkles,
    title: 'Limpeza e prevenção',
    desc: 'Profilaxia, raspagem e polimento que removem tártaro e manchas sem agredir o esmalte. Inclui orientação de escovação e uso de fio personalizada para o seu formato de arcada — porque prevenir custa menos e dói menos.',
    tag: 'Roteina saudável',
  },
  {
    icon: Smile,
    title: 'Estética e clareamento',
    desc: 'Clareamento supervisionado, facetas de porcelana e restaurações estéticas que respeitam a anatomia natural do seu rosto. O objetivo não é um sorriso padrão, mas o seu sorriso — em sua melhor versão.',
    tag: 'Sorriso autoral',
  },
  {
    icon: AlignHorizontalJustifyCenter,
    title: 'Ortodontia e alinhamento',
    desc: 'Acompanhamento de casos de alinhamento com aparelhos fixos e alinhadores, sempre atrelado à saúde da gengiva e à mordida. O alinhamento não é só estética: é função, conforto e durabilidade dos dentes.',
    tag: 'Função e estética',
  },
  {
    icon: Anchor,
    title: 'Implantes e reabilitação',
    desc: 'Reabilitação de dentes perdidos com implantes planejados caso a caso. Da extração à coroa definitiva, cada etapa é conduzida com tempo e cuidado para devolver função e confiança ao mastigar e sorrir.',
    tag: 'Reconstrução completa',
  },
  {
    icon: Sun,
    title: 'Tratamento de canal',
    desc: 'Endodontia com técnica moderna e anestesia eficaz para tratar a polpa inflamada preservando o dente natural. Sem o trauma que esse procedimento costuma carregar na memória de quem já passou por ele antes.',
    tag: 'Preservar o natural',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 1, y: 24 },
  show: { y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Services() {
  return (
    <section
      id="servicos"
      className="surface-dark relative py-24 sm:py-32 lg:py-40 overflow-hidden"
      aria-label="Serviços odontológicos"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D9B98A]/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full blur-3xl opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(217,185,138,0.4), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-14 sm:mb-20">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-[#D9B98A]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#D9B98A] font-semibold">
              Serviços
            </span>
          </div>
          <h2 className="font-display text-[#F7F3EC] text-[2rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.05] tracking-[-0.02em]">
            Tudo o que o seu sorriso precisa,
            <span className="block italic font-light text-[#D9B98A]">em um só cuidado.</span>
          </h2>
          <p className="mt-6 text-[15px] sm:text-[17px] leading-relaxed text-[#EDE7DA]/85 max-w-2xl">
            Da primeira avaliação à reabilitação completa, cada serviço é conduzido com a mesma
            premissa: entender antes de intervir, explicar antes de executar, e nunca apressar o
            que merece atenção. Conheça o que oferecemos.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                variants={item}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group flex flex-col h-full rounded-[var(--radius-card)] bg-[#1F4E4C]/60 border border-[#D9B98A]/15 p-6 sm:p-7 hover:border-[#D9B98A]/40 hover:bg-[#1F4E4C]/80 transition-colors duration-300 cursor-default"
              >
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-[#D9B98A]/15 border border-[#D9B98A]/25 mb-5">
                  <Icon size={20} className="text-[#D9B98A]" />
                </div>
                <h3 className="font-display text-[#F7F3EC] text-xl sm:text-[1.35rem] leading-snug mb-3">
                  {s.title}
                </h3>
                <p className="flex-1 text-[14px] leading-relaxed text-[#EDE7DA]/80 mb-6">
                  {s.desc}
                </p>
                <span className="self-start inline-flex items-center gap-1.5 rounded-full border border-[#D9B98A]/30 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#D9B98A] font-medium">
                  {s.tag}
                  <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
