import { useState } from 'react';
import { ArrowUpRight, Film, Play } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/projects';
import { VideoModal } from './VideoModal';

interface ProjectCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
}

function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-label={`Reproduzir ${project.code} — ${project.title}`}
      className="glass-card group flex flex-col text-left rounded-3xl p-3.5 transition-all duration-200 hover:-translate-y-1.5 hover:border-[#00D4FF]/65 hover:shadow-[0_20px_48px_rgba(0,212,255,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
    >
      {/* 16:9 Horizontal Thumbnail Container (representing 9:16 vertical short) */}
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/12 bg-[#07070D]">
        {!imageError ? (
          <img
            src={project.thumbnailUrl}
            alt={`Thumbnail 16:9 do projeto ${project.code} — ${project.title}`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#0D0E18] p-4 text-center">
            <Film className="mb-2 h-8 w-8 text-cyan-400" />
            <span className="font-mono-code text-xs text-slate-300">{project.thumbnailFile}</span>
          </div>
        )}

        {/* Measured contrast scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050A]/75 via-[#05050A]/15 to-transparent transition-opacity duration-200 group-hover:opacity-70"
        />

        {/* Top-right frosted action icon */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#080810]/70 text-white backdrop-blur-md transition-all duration-200 group-hover:border-[#00D4FF] group-hover:bg-[#00D4FF] group-hover:text-[#05050A]"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>

        {/* Centered Frosted Glass Play Button */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/35 bg-[#080810]/65 text-white shadow-[0_0_24px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all duration-200 group-hover:scale-110 group-hover:border-[#00D4FF] group-hover:bg-[#00D4FF] group-hover:text-[#05050A] group-hover:shadow-[0_0_32px_rgba(0,212,255,0.6)]">
            <Play className="ml-0.5 h-6 w-6 fill-current" />
          </span>
        </div>
      </div>

      {/* Clean unboxed metadata & project title */}
      <div className="mt-4 px-1 pb-1">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
          <span className="font-mono-code text-[#38BDF8]">{project.code}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{project.category}</span>
        </div>

        <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-white transition-colors duration-150 group-hover:text-[#67E8F9]">
          {project.title}
        </h3>
      </div>
    </button>
  );
}

export function PortfolioSection() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  return (
    <section id="portfolio" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section Header with electric cyan highlight */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
              Portfólio Selecionado
            </p>

            <h2 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold italic uppercase leading-[1.05] tracking-[0.02em] text-white">
              MEUS <span className="text-cyan-highlight">PROJETOS</span>
            </h2>

            <p className="mt-3 text-base text-slate-300 sm:text-lg">
              Uma seleção de vídeos sobre o universo geek, cinema, séries e entretenimento.
            </p>
          </div>

          <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-slate-200 backdrop-blur-md">
            Shorts Verticais 9:16
          </span>
        </div>

        {/* 6-Card Obsidian Glass Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Exclusive single-video vertical 9:16 modal */}
      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
