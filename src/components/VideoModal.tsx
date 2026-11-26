import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { PortfolioProject } from '../data/projects';

interface VideoModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function VideoModal({ project, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const embedUrl = `https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0&playsinline=1`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05050A]/90 p-4 backdrop-blur-xl"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="glass-panel relative flex flex-col items-center gap-3.5 rounded-3xl border border-white/15 p-4 sm:p-5 max-w-full"
      >
        {/* Top bar above vertical 9:16 player */}
        <div className="flex w-full max-w-[390px] items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#38BDF8]">{project.code} · Vertical 9:16</p>
            <h3
              id="video-modal-title"
              className="truncate font-display text-xl font-bold uppercase tracking-wide text-white"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar vídeo"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-150 hover:border-[#00D4FF] hover:bg-[#00D4FF]/20 focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Strict 9:16 vertical player container */}
        <div className="relative aspect-[9/16] h-[min(74vh,660px)] max-w-[88vw] w-auto overflow-hidden rounded-2xl border border-[#00D4FF]/45 bg-black shadow-[0_0_55px_rgba(0,212,255,0.28)]">
          <iframe
            key={project.youtubeId}
            src={embedUrl}
            title={`${project.code} — ${project.title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        {/* Direct YouTube fallback link */}
        <a
          href={project.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-violet-300"
        >
          <span>Assistir diretamente no YouTube Shorts</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
