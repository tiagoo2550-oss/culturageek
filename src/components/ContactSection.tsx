import { useState } from 'react';
import { EDITOR_PROFILE, getWhatsAppUrl } from '../data/editorProfile';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ContactSection() {
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <section id="contato" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#00D4FF]/50 via-[#7C3AED]/35 to-[#FF7B00]/65 p-[1.5px] shadow-[0_24px_65px_rgba(0,0,0,0.75)]">
          <div className="glass-panel relative overflow-hidden rounded-[22px] px-6 py-16 text-center sm:px-14 sm:py-24">
            {!bgFailed && (
              <img
                src={EDITOR_PROFILE.contactImageUrl}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setBgFailed(true)}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
              />
            )}

            {/* Balanced cyan/amber atmospheric scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05050A]/80 via-[#05050A]/65 to-[#05050A]/85"
            />

            <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.26em] text-slate-300">
                Contato Direto
              </p>

              <h2 className="font-display text-[clamp(2.2rem,4.3vw,3.75rem)] font-extrabold italic uppercase leading-[1.08] tracking-[0.02em] text-white [text-wrap:balance]">
                VAMOS TRANSFORMAR IDEIAS EM VÍDEOS{' '}
                <span className="text-amber-highlight">INCRÍVEIS?</span>
              </h2>

              <p className="mt-5 max-w-2xl text-base text-slate-200 sm:text-xl">
                Seu conteúdo merece uma edição que valorize cada segundo.
              </p>

              {/* Centered flame-gradient WhatsApp button with white text & white icon */}
              <div className="mt-9 flex w-full justify-center sm:mt-10">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Falar pelo WhatsApp diretamente com Tiago Editor"
                  className="btn-neon-flame inline-flex min-h-[50px] max-w-full items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-bold tracking-wide text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:min-h-[64px] sm:gap-3.5 sm:px-11 sm:py-4 sm:text-lg"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0 text-white sm:h-7 sm:w-7" />
                  <span>FALAR PELO WHATSAPP</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
