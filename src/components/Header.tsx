import { useState } from 'react';
import { Menu, Play, X } from 'lucide-react';
import { EDITOR_PROFILE, getWhatsAppUrl } from '../data/editorProfile';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05050A]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF2E93] via-[#A855F7] to-[#00D4FF] shadow-[0_0_16px_rgba(0,212,255,0.45)]"
          >
            <Play className="ml-0.5 h-3.5 w-3.5 fill-white text-white" />
          </span>
          <span>{EDITOR_PROFILE.brandName}</span>
        </a>

        {/* Zone 2: Centered clean flat text navigation links with cyan active bar */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 ${
                idx === 0 ? 'border-b-2 border-[#00D4FF] text-[#38BDF8]' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Fiery orange-magenta-violet WhatsApp CTA with white text & white icon */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon-flame hidden md:inline-flex items-center gap-2.5 rounded-full px-5 py-2 text-xs font-bold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            <WhatsAppIcon className="h-4 w-4 text-white" />
            <span>Falar Comigo</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white backdrop-blur-md transition-colors hover:border-cyan-400/60 focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menu mobile"
          className="md:hidden border-t border-white/10 bg-[#090912]/95 px-5 py-4 backdrop-blur-xl"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="btn-neon-flame mt-2 flex min-h-[46px] items-center justify-center gap-2.5 rounded-full px-4 text-sm font-bold text-white"
            >
              <WhatsAppIcon className="h-5 w-5 text-white" />
              <span>Falar Comigo</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
