import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'Como faço para agendar uma consulta?',
    a: 'O caminho mais rápido é pelo WhatsApp ou telefone. Você envia uma mensagem com o que está sentindo ou buscando, e combinamos o melhor dia e horário. Não há formulário complicado — a conversa já é o começo do atendimento.',
  },
  {
    q: 'Atende com hora marcada ou por ordem de chegada?',
    a: 'Sempre com hora marcada. A agenda é planejada para respeitar o seu tempo e o de cada paciente, evitando esperas longas na recepção. Pontualidade é parte do cuidado.',
  },
  {
    q: 'Tenho medo de dentista. Como é o atendimento?',
    a: 'Esse é um dos focos do consultório. O ritmo é ditado pelo seu conforto, com pausas quando precisar, explicação de cada etapa antes de executá-la e anestesia sempre que houver desconforto. Nada é feito sem você saber o que está acontecendo.',
  },
  {
    q: 'Quais formas de pagamento são aceitas?',
    a: 'As formas de pagamento habituais do segmento são aceitas, e o plano de tratamento sempre apresenta os custos de forma clara antes de qualquer procedimento. Para casos mais longos, é possível conversar sobre parcelamento.',
  },
  {
    q: 'Atende crianças ou apenas adultos?',
    a: 'O atendimento é voltado principalmente a adultos e adolescentes, mas casos de crianças podem ser avaliados caso a caso. Quando o melhor para o pequeno paciente é um especialista em odontopediatria, faremos a orientação.',
  },
  {
    q: 'Tem estacionamento no local?',
    a: 'A clínica fica em São José dos Campos, em região com opções de estacionamento próximo e acesso fácil de transporte. Ao agendar, enviamos as instruções de como chegar para que você chegue tranquilo.',
  },
  {
    q: 'Faz atendimento a domicílio ou de emergência fora do horário?',
    a: 'O atendimento é realizado no consultório, em ambiente controlado e seguro. Para situações de urgência, entre em contato pelo WhatsApp que orientaremos sobre os próximos passos.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="duvidas"
      className="surface-light paper-grain relative py-24 sm:py-32 lg:py-40 overflow-hidden"
      aria-label="Perguntas frequentes"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#B8956A]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#B8956A] font-semibold">
                Dúvidas
              </span>
            </div>
            <h2 className="font-display text-[#15302E] text-[2rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.05] tracking-[-0.02em]">
              Perguntas que
              <span className="block italic font-light text-[#1F4E4C]">costumam aparecer.</span>
            </h2>
            <p className="mt-6 text-[15px] sm:text-[17px] leading-relaxed text-[#5C6B6A] max-w-md">
              Se a sua dúvida não está aqui, mande uma mensagem. Respondemos com o mesmo cuidado
              que conduzimos o atendimento.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-[#E2DBCD] bg-white/60 px-5 py-4 max-w-md">
              <HelpCircle size={20} className="shrink-0 text-[#1F4E4C]" />
              <span className="text-[13px] leading-snug text-[#5C6B6A]">
                Respostas gerais do segmento. Detalhes específicos são confirmados no atendimento.
              </span>
            </div>
          </div>

          <ul className="flex flex-col">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={i} className="border-b border-[#E2DBCD] first:border-t">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-4 py-5 sm:py-6 text-left cursor-pointer"
                  >
                    <span className="font-display text-[#15302E] text-[1.05rem] sm:text-[1.25rem] leading-snug pr-2">
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="shrink-0 flex items-center justify-center h-9 w-9 rounded-full border border-[#1F4E4C]/20 text-[#1F4E4C] group-hover:bg-[#1F4E4C]/8 transition-colors"
                    >
                      <Plus size={16} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-12 text-[14px] sm:text-[15px] leading-relaxed text-[#5C6B6A]">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
