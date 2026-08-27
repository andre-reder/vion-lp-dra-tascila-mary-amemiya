import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X, MessageCircle, Phone } from "lucide-react";

const LINKS = [
  { label: 'Filosofia', href: '#filosofia' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Processo', href: '#processo' },
  { label: 'Ambiente', href: '#ambiente' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Dúvidas', href: '#duvidas' },
];

const WHATSAPP_URL = 'https://wa.me/5512997317929';
const TEL_URL = 'tel:+5512997317929';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [1, 1]);
  const blur = useTransform(scrollY, [0, 80], [6, 14]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0.3, 0.5]);
  const bgColor = useTransform(bgOpacity, (v) => `rgba(21, 48, 46, ${v})`);
  const backdropBlur = useTransform(blur, (v) => `blur(${v}px)`);
  const borderColor = useTransform(borderOpacity, (v) => `rgba(217, 185, 138, ${v})`);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        style={{
          backgroundColor: bgColor,
          backdropFilter: backdropBlur,
          borderBottomColor: borderColor,
        }}
        className="sticky top-0 z-50 border-b border-[#D9B98A]/30 backdrop-blur-md bg-[#15302E]"
      >
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[5.25rem] flex items-center justify-between gap-4">
          <a href="#topo" className="group flex items-center gap-3 cursor-pointer text-[#F7F3EC]" aria-label="Dra. Tascila Mary Amemiya — início">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B98A] bg-[#15302E]">
              <span className="font-display text-[#D9B98A] text-lg leading-none">T</span>
              <span className="absolute inset-0 rounded-full ring-1 ring-[#D9B98A]/20 group-hover:ring-[#D9B98A]/50 transition-all duration-300" />
            </span>
            <span className="flex flex-col leading-tight text-[#F7F3EC]">
              <span className="font-display text-[#F7F3EC] text-[15px] tracking-tight">Tascila Mary Amemiya</span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D9B98A]/90">Odontologia · São José dos Campos</span>
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative px-3 py-2 text-[13px] font-medium text-[#EDE7DA]/90 hover:text-white transition-colors cursor-pointer"
                >
                  {l.label}
                  <span className="absolute left-3 right-3 -bottom-0.5 h-px origin-left scale-x-0 bg-[#D9B98A] transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-2">
            <a
              href={TEL_URL}
              className="flex items-center gap-2 rounded-full border border-[#D9B98A] px-4 py-2 text-[13px] font-medium text-[#EDE7DA] hover:bg-white/10 hover:border-[#E9CFA3] transition-all duration-300 cursor-pointer"
            >
              <Phone size={14} className="text-[#D9B98A]" />
              Ligar
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-[#D9B98A] px-4 py-2 text-[13px] font-semibold text-[#15302E] hover:bg-[#E9CFA3] transition-all duration-300 cursor-pointer shadow-sm"
            >
              <MessageCircle size={14} />
              Agendar
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            className="flex lg:hidden items-center justify-center h-10 w-10 rounded-full border border-[#D9B98A] text-[#EDE7DA] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Menu size={18} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] lg:hidden"
          >
            <div className="absolute inset-0 bg-[#15302E]/98 backdrop-blur-xl" onClick={() => setMenuOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              className="absolute right-0 top-0 h-full w-[88%] max-w-[380px] bg-[#15302E] border-l border-[#D9B98A]/20 flex flex-col"
            >
              <div className="flex items-center justify-between px-6 h-[5.25rem] border-b border-[#D9B98A]/15">
                <span className="font-display text-[#F7F3EC] text-lg">Menu</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Fechar menu"
                  className="flex items-center justify-center h-10 w-10 rounded-full border border-[#D9B98A]/40 text-[#EDE7DA] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
              <ul className="flex flex-col px-3 py-4 overflow-y-auto">
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between px-4 py-4 text-[#EDE7DA] text-lg font-display border-b border-[#D9B98A]/10 hover:text-[#D9B98A] transition-colors cursor-pointer"
                    >
                      {l.label}
                      <span className="text-[#D9B98A]/50 text-xs">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto p-6 flex flex-col gap-3 border-t border-[#D9B98A]/15">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-[#D9B98A] px-5 py-3.5 text-[15px] font-semibold text-[#15302E] hover:bg-[#E9CFA3] transition-colors cursor-pointer"
                >
                  <MessageCircle size={16} />
                  Agendar pelo WhatsApp
                </a>
                <a
                  href={TEL_URL}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#D9B98A]/50 px-5 py-3.5 text-[15px] font-medium text-[#EDE7DA] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Phone size={16} className="text-[#D9B98A]" />
                  (12) 99731-7929
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
