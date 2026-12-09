import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import SectionTitle from './SectionTitle';
import ProjectFlipModal from './ProjectFlipModal';
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

import { projects } from '../lib/projects';

const Projects: React.FC = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [openModalIndex, setOpenModalIndex] = useState<number | null>(null);
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);
  const dragStartX = useRef<number | null>(null);
  const didDrag = useRef(false);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeProject = openModalIndex !== null ? projects[openModalIndex] : null;

  const openProject = (index: number) => {
    if (didDrag.current) return;
    const rect = cardRefs.current[index]?.getBoundingClientRect() ?? null;
    setOriginRect(rect);
    setOpenModalIndex(index);
  };

  return (
    <section id="projects" className="relative overflow-hidden section-padding section-background">
      <div
        className="pointer-events-none absolute left-1/2 top-[46%] z-[1] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(128,0,32,0.14) 0%, transparent 72%)' }}
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <SectionTitle
          title="Selected Work"
          subtitle="03 / PROJECTS"
          alignment="left"
          action={(
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous projects"
                onClick={() => api?.scrollPrev()}
                className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/10 bg-[rgba(17,18,24,0.85)] text-brand-bright transition-all duration-200 hover:border-[rgba(197,31,70,0.45)] hover:bg-[#800020] hover:text-white"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Next projects"
                onClick={() => api?.scrollNext()}
                className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/10 bg-[rgba(17,18,24,0.85)] text-brand-bright transition-all duration-200 hover:border-[rgba(197,31,70,0.45)] hover:bg-[#800020] hover:text-white"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        />

        <Carousel setApi={setApi} opts={{ align: 'start', loop: true }} className="w-full">
          <CarouselContent className="-ml-5">
            {projects.map((project, index) => (
              <CarouselItem key={project.title} className="basis-full pl-5 md:basis-1/2 lg:basis-1/3">
                <article className="group relative h-full">
                  <button
                    ref={(el) => { cardRefs.current[index] = el; }}
                    type="button"
                    className="glass-card relative flex h-full min-h-[430px] w-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] text-left"
                    onPointerDown={(event) => {
                      dragStartX.current = event.clientX;
                      didDrag.current = false;
                    }}
                    onPointerMove={(event) => {
                      if (dragStartX.current === null) return;
                      if (Math.abs(event.clientX - dragStartX.current) > 8) didDrag.current = true;
                    }}
                    onPointerUp={() => {
                      dragStartX.current = null;
                    }}
                    onClick={() => openProject(index)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        openProject(index);
                      }
                    }}
                  >
                    <div className="relative h-[220px] w-full overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <span className="absolute inset-x-0 bottom-4 text-center text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        Click to explore
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="mb-3 flex flex-wrap gap-2">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[rgba(197,31,70,0.38)] bg-[rgba(128,0,32,0.16)] px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#d68da0]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="mb-2 text-[21px] font-semibold leading-tight text-white">{project.title}</h3>
                      <p className="line-clamp-2 text-sm leading-relaxed text-cream-muted">
                        {project.shortDescription}
                      </p>
                      <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="text-xs text-cream-dim">{project.tags.length} technologies</span>
                        <ExternalLink size={16} className="text-brand-bright" />
                      </div>
                    </div>
                  </button>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

      </div>

      {activeProject && (
        <ProjectFlipModal
          isOpen={openModalIndex !== null}
          onClose={() => setOpenModalIndex(null)}
          originRect={originRect}
          project={activeProject}
        />
      )}
    </section>
  );
};

export default Projects;
