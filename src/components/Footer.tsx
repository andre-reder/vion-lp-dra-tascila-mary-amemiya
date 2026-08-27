import { Phone, MessageCircle, MapPin, Camera, ArrowUp } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/5512997317929';
const TEL_URL = 'tel:+5512997317929';
const FACEBOOK_URL = 'https://www.facebook.com/101465608673181';

export default function Footer() {
  return (
    <footer className="surface-light paper-grain relative border-t border-[#E2DBCD]">
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="grid gap-10 sm:gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1F4E4C]/30 bg-[#1F4E4C]/8">
                <span className="font-display text-[#1F4E4C] text-lg leading-none">T</span>
              </span>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-[#15302E] text-[15px]">Tascila Mary Amemiya</span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#B8956A]">
                  Odontologia
                </span>
              </div>
            </div>
            <p className="text-[14px] leading-relaxed text-[#5C6B6A] max-w-sm">
              Cuidado odontológico artesanal em São José dos Campos. Tempo, escuta e técnica —
              nessa ordem, para cada sorriso.
            </p>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-display text-[#15302E] text-sm mb-4 uppercase tracking-[0.16em]">
              Contato
            </h3>
            <ul className="flex flex-col gap-3 text-[14px]">
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2.5 text-[#2A3A39] hover:text-[#1F4E4C] transition-colors cursor-pointer">
                  <MessageCircle size={16} className="text-[#1F4E4C]" />
                  WhatsApp · (12) 99731-7929
                </a>
              </li>
              <li>
                <a href={TEL_URL} className="group flex items-center gap-2.5 text-[#2A3A39] hover:text-[#1F4E4C] transition-colors cursor-pointer">
                  <Phone size={16} className="text-[#1F4E4C]" />
                  Telefone · (12) 99731-7929
                </a>
              </li>
              <li>
                <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2.5 text-[#2A3A39] hover:text-[#1F4E4C] transition-colors cursor-pointer">
                  <Camera size={16} className="text-[#1F4E4C]" />
                  Facebook
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-[#2A3A39]">
                <MapPin size={16} className="text-[#1F4E4C]" />
                São José dos Campos · SP
              </li>
            </ul>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="font-display text-[#15302E] text-sm mb-4 uppercase tracking-[0.16em]">
              Navegação
            </h3>
            <ul className="flex flex-col gap-3 text-[14px]">
              {[
                { l: 'Filosofia', h: '#filosofia' },
                { l: 'Serviços', h: '#servicos' },
                { l: 'Diferenciais', h: '#diferenciais' },
                { l: 'Processo', h: '#processo' },
                { l: 'Avaliações', h: '#avaliacoes' },
                { l: 'Dúvidas', h: '#duvidas' },
              ].map((n) => (
                <li key={n.h}>
                  <a href={n.h} className="text-[#2A3A39] hover:text-[#1F4E4C] transition-colors cursor-pointer">
                    {n.l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 pt-6 border-t border-[#E2DBCD] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12px] text-[#5C6B6A]/80 max-w-xl leading-relaxed">
            © {new Date().getFullYear()} Dra. Tascila Mary Amemiya · Proposta conceitual não
            oficial. Conteúdo e dados podem ser fictícios e devem ser confirmados antes da
            publicação.
          </p>
          <a
            href="#topo"
            className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-[#1F4E4C] font-semibold hover:text-[#15302E] transition-colors cursor-pointer"
          >
            Voltar ao topo
            <ArrowUp size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
