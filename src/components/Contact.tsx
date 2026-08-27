import { motion } from 'framer-motion';
import { MessageCircle, Phone, MapPin, Camera, Clock, ArrowRight } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/5512997317929';
const TEL_URL = 'tel:+5512997317929';
const FACEBOOK_URL = 'https://www.facebook.com/101465608673181';

export default function Contact() {
  return (
    <section
      id="contato"
      className="surface-dark relative py-24 sm:py-32 lg:py-40 overflow-hidden"
      aria-label="Agende sua avaliação"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D9B98A]/40 to-transparent"
      />
      {/* Orbe ambiente final */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-40 -right-32 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle at 40% 40%, rgba(217,185,138,0.5), transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center">
          {/* Coluna mensagem */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#D9B98A]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#D9B98A] font-semibold">
                Vamos conversar
              </span>
            </div>
            <h2 className="font-display text-[#F7F3EC] text-[2.25rem] sm:text-[3.25rem] lg:text-[4rem] leading-[1.02] tracking-[-0.02em]">
              O seu sorriso
              <span className="block italic font-light text-[#D9B98A]">merece tempo.</span>
            </h2>
            <p className="mt-6 text-[15px] sm:text-[17px] leading-relaxed text-[#EDE7DA]/85 max-w-xl">
              Agende uma avaliação sem compromisso. Conversemos sobre o que você busca, o que
              incomoda e o que é possível — com clareza, sem pressa e sem pressão. Esse é o
              começo de todo cuidado aqui.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3">
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#D9B98A] px-7 py-4 text-[16px] font-semibold text-[#15302E] hover:bg-[#E9CFA3] transition-colors cursor-pointer shadow-xl shadow-black/25"
              >
                <MessageCircle size={18} />
                Agendar pelo WhatsApp
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>
              <motion.a
                href={TEL_URL}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D9B98A]/55 bg-white/10 backdrop-blur-sm px-7 py-4 text-[16px] font-medium text-[#EDE7DA] hover:bg-white/15 hover:border-[#D9B98A]/80 transition-all cursor-pointer"
              >
                <Phone size={17} className="text-[#D9B98A]" />
                (12) 99731-7929
              </motion.a>
            </div>
          </div>

          {/* Coluna contatos */}
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {[
              {
                icon: Phone,
                label: 'Telefone',
                value: '(12) 99731-7929',
                href: TEL_URL,
                note: 'Ligações e mensagens',
              },
              {
                icon: MessageCircle,
                label: 'WhatsApp',
                value: 'Iniciar conversa',
                href: WHATSAPP_URL,
                note: 'Resposta mais ágil',
              },
              {
                icon: MapPin,
                label: 'Atendimento',
                value: 'São José dos Campos',
                href: null,
                note: 'São Paulo · Brasil',
              },
              {
                icon: Camera,
                label: 'Facebook',
                value: 'Página oficial',
                href: FACEBOOK_URL,
                note: 'Novidades e bastidores',
              },
            ].map((c, i) => {
              const Icon = c.icon;
              const inner = (
                <>
                  <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-[#D9B98A]/15 border border-[#D9B98A]/25 mb-4">
                    <Icon size={18} className="text-[#D9B98A]" />
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#D9B98A]/90 font-semibold mb-1">
                    {c.label}
                  </p>
                  <p className="font-display text-[#F7F3EC] text-[1.15rem] leading-snug mb-1.5">
                    {c.value}
                  </p>
                  <p className="text-[12.5px] text-[#EDE7DA]/70">{c.note}</p>
                </>
              );
              return (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 1, y: 18 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl bg-[#1F4E4C]/50 border border-[#D9B98A]/15 p-5 sm:p-6 hover:border-[#D9B98A]/35 transition-colors duration-300"
                >
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="block cursor-pointer"
                    >
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Horário ilustrativo */}
        <div className="mt-12 sm:mt-16 flex items-center gap-3 rounded-2xl border border-[#D9B98A]/20 bg-[#1F4E4C]/40 px-5 py-4 max-w-2xl">
          <Clock size={18} className="shrink-0 text-[#D9B98A]" />
          <p className="text-[13px] leading-relaxed text-[#EDE7DA]/85">
            Horários de atendimento confirmados no momento do agendamento. Envie uma mensagem e
            combinamos o melhor para a sua rotina.
          </p>
        </div>
      </div>
    </section>
  );
}
