import { useState } from 'react';
import { Film, Play } from 'lucide-react';
import { EDITOR_PROFILE, getWhatsAppUrl } from '../data/editorProfile';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Headline with warm amber-gold highlight & reference-matched buttons */}
          <div className="relative z-10 flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300/90">
              {EDITOR_PROFILE.roleLabel}
            </p>

            <h1 className="font-display text-[clamp(2.15rem,3.8vw,3.55rem)] font-extrabold italic uppercase leading-[1.1] tracking-[0.02em] text-white [text-wrap:balance]">
              EDIÇÃO QUE TRANSFORMA CULTURA POP EM CONTEÚDO QUE{' '}
              <span className="text-amber-highlight">
                PRENDE A ATENÇÃO.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
              Vídeos curtos, edição dinâmica e storytelling visual para o universo geek, cinema,
              séries, super-heróis e entretenimento.
            </p>

            {/* Dark amber-rimmed VER PORTFÓLIO + flame-gradient FALE COMIGO */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="btn-amber-outline inline-flex min-h-[52px] items-center gap-2.5 rounded-full px-6 py-3 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                <Play className="h-4 w-4 fill-white text-white" />
                <span>VER PORTFÓLIO</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neon-flame inline-flex min-h-[52px] items-center gap-3 rounded-full px-7 py-3 text-sm font-bold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                <WhatsAppIcon className="h-6 w-6 text-white" />
                <span>FALE COMIGO</span>
              </a>
            </div>
          </div>

          {/* Right column: Hero studio visual framed with cyan-to-orange glowing border */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            <div className="relative w-full rounded-3xl bg-gradient-to-br from-[#00D4FF]/65 via-[#6366F1]/40 to-[#FF7B00]/65 p-[1.5px] shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
              <div className="relative overflow-hidden rounded-[22px] bg-[#07070D] p-2">
                <div className="relative overflow-hidden rounded-2xl bg-[#05050A]">
                  {!heroImgFailed ? (
                    <img
                      src={EDITOR_PROFILE.heroImageUrl}
                      alt="Estúdio neon de edição de vídeos com monitor exibindo timeline e personagens de cultura pop, cinema, anime e séries"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="aspect-video w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#0B0B14] p-8 text-center">
                      <Film className="mb-3 h-12 w-12 text-cyan-400" />
                      <p className="font-display text-2xl font-bold text-white">
                        Cinema &amp; Pós-Produção
                      </p>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050A]/35 via-transparent to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
