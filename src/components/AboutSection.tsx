import { useState } from 'react';
import { EDITOR_PROFILE } from '../data/editorProfile';

export function AboutSection() {
  const [aboutImgFailed, setAboutImgFailed] = useState(false);

  return (
    <section id="sobre" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Cyan-to-orange glowing gradient rim frame matching reference */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#00D4FF]/65 via-[#3B82F6]/30 to-[#FF7B00]/75 p-[1.5px] shadow-[0_24px_65px_rgba(0,0,0,0.72)]">
          <div className="glass-panel relative overflow-hidden rounded-[22px] p-7 sm:p-12">
            {/* Subtle cyan & amber atmospheric glows inside obsidian card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-16 h-64 w-64 rounded-full bg-[#00D4FF]/14 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-[#FF6B00]/16 blur-[110px]"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left column: TIAGO (white) EDITOR (cyan) + studio visual */}
              <div className="flex flex-col justify-center gap-6 lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
                    {EDITOR_PROFILE.aboutEyebrow}
                  </p>

                  <h2 className="mt-1.5 font-display text-[clamp(1.75rem,7vw,2.75rem)] lg:text-[clamp(2.3rem,3.2vw,3.35rem)] font-extrabold italic uppercase leading-[1.04] tracking-[0.02em] text-white whitespace-nowrap">
                    TIAGO <span className="text-cyan-highlight">EDITOR</span>
                  </h2>

                  <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold italic uppercase leading-snug tracking-[0.015em] text-white">
                    {EDITOR_PROFILE.aboutHeadline}
                  </h3>
                </div>

                {!aboutImgFailed && (
                  <div className="relative overflow-hidden rounded-2xl border border-white/15 shadow-[0_18px_42px_rgba(0,0,0,0.65)]">
                    <img
                      src={EDITOR_PROFILE.aboutImageUrl}
                      alt="Estúdio colorido de edição e cinema com claquete Por trás de cada edição, uma história e rolo de filme com cultura pop"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setAboutImgFailed(true)}
                      className="aspect-video w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050A]/30 via-transparent to-transparent"
                    />
                  </div>
                )}
              </div>

              {/* Right column: Biography paragraphs */}
              <div className="space-y-4 text-base leading-relaxed text-slate-200 lg:col-span-7">
                {EDITOR_PROFILE.aboutParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? 'font-medium text-white'
                        : index === EDITOR_PROFILE.aboutParagraphs.length - 1
                          ? 'border-t border-white/15 pt-4 font-medium text-[#67E8F9]'
                          : 'text-slate-300'
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
