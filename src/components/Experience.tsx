import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Calendar, MapPin } from 'lucide-react';
import { FadeIn, SlideIn } from './animations';
import { RESUME_FILENAME, RESUME_PDF_URL } from '../lib/resume';
import { experiences } from '../lib/experience';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative overflow-hidden section-padding section-background">
      <div className="container-custom relative z-10">
        <div className="space-y-8">
          <div>
            <SlideIn direction="left">
              <FadeIn>
                <p className="label-caps mb-3">02 / EXPERIENCE</p>
                <h2 className="heading-display text-[clamp(38px,4vw,52px)] font-medium leading-[1.05]">
                  Experience
                </h2>
                <span className="section-header-line" />
                <p className="mt-4 text-sm leading-relaxed text-cream-muted sm:text-base">
                  AI engineering and data consulting across automation, reporting, and migrations.
                </p>
                <a
                  href={RESUME_PDF_URL}
                  download={RESUME_FILENAME}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-medium tracking-wide text-cream-muted transition-colors hover:text-brand-bright"
                >
                  View full resume <ArrowUpRight size={14} />
                </a>
              </FadeIn>
            </SlideIn>
          </div>

          <ol aria-label="Professional experience, most recent first" className="relative min-w-0 space-y-5 pl-5 before:absolute before:bottom-0 before:left-1 before:top-8 before:w-px before:bg-gradient-to-b before:from-[#C51F46]/70 before:to-[#C51F46]/10 sm:pl-8">
            {experiences.map((experience) => (
              <motion.li
                key={experience.company + experience.role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span aria-hidden="true" className="absolute -left-5 top-8 h-[9px] w-[9px] rounded-full bg-[#C51F46] ring-4 ring-[#0d0e13] sm:-left-8 sm:top-10" />
                <article className="glass-card w-full rounded-2xl p-5 sm:p-6 md:p-8">
                  <div className="flex items-start gap-3 sm:gap-5 md:gap-6">
                    <div
                      aria-hidden="true"
                      className={`grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-white/10 sm:h-16 sm:w-16 ${
                        experience.logoBackground === 'light' ? 'bg-white p-1.5' : 'bg-black'
                      }`}
                    >
                      <img src={experience.logo} alt="" width={64} height={64} className="h-full w-full object-contain" />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <h3 className="heading-display text-[28px] font-medium leading-none text-cream sm:text-[34px] md:text-[40px]">
                          {experience.company}
                        </h3>
                        <p className="mt-2 text-[14px] font-medium tracking-wide text-brand-bright sm:text-[15px]">
                          {experience.role}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] text-cream-muted sm:text-[13px]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar size={13} className="text-brand-bright" />
                            {experience.dates}
                          </span>
                          {experience.location && (
                            <>
                              <span className="hidden h-3 w-px bg-white/20 sm:block" aria-hidden="true" />
                              <span className="inline-flex items-center gap-1.5">
                                <MapPin size={13} className="text-brand-bright" />
                                {experience.location}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[rgba(197,31,70,0.45)] px-3 py-1 text-[11px] font-medium tracking-wide text-cream">
                        <Briefcase size={12} className="text-brand-bright" />
                        {experience.employmentType}
                      </span>
                    </div>
                  </div>

                  <div className="my-5 h-px w-full bg-[rgba(255,255,255,0.08)] sm:my-6" />

                  <ul className="mb-5 space-y-3 sm:mb-6">
                    {experience.achievements.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[14px] leading-relaxed text-cream sm:text-[15px]">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C51F46]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {experience.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-[rgba(197,31,70,0.4)] px-3 py-1 text-[12px] font-medium tracking-wide text-cream"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
