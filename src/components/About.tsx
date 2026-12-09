import React from 'react';
import { BarChart3, BrainCircuit, Code2, PenTool } from 'lucide-react';
import { FadeIn, SlideIn } from './animations';

const About: React.FC = () => {
  const capabilityCards = [
    {
      title: 'Data Analysis',
      description: 'Turning data into insights to drive better decisions.',
      icon: BarChart3,
    },
    {
      title: 'Full Stack Dev',
      description: 'Building scalable web applications end-to-end.',
      icon: Code2,
    },
    {
      title: 'UX Design',
      description: 'Designing intuitive experiences that users love.',
      icon: PenTool,
    },
    {
      title: 'AI Engineering',
      description: 'Building AI agents and LLM-powered workflows for enterprise automation.',
      icon: BrainCircuit,
    },
  ];

  return (
    <section id="about-section" className="relative overflow-hidden section-padding section-background">
      <div className="container-custom relative z-10">
        <div className="about-layout">
          <SlideIn direction="left">
            <FadeIn>
              <div className="about-left-column">
                <div>
                  <p className="label-caps mb-3">01 / ABOUT</p>
                  <h2 className="about-title heading-display xl:whitespace-nowrap">
                    A little about me
                  </h2>
                  <span className="section-header-line" />
                  <p className="about-copy mt-6 text-cream-muted">
                    I work at the intersection of AI engineering, data, and design. I build AI agents, LLM-powered workflows, and data-driven applications that simplify complex tasks. I draw on data analytics, full-stack development, and UX design to make those tools easy to use.
                  </p>
                </div>
                <a
                  href="https://www.linkedin.com/in/saumya-gorantala/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-semibold text-brand-bright transition-colors hover:text-[#E14A64]"
                >
                  Read more about me <span aria-hidden="true">→</span>
                </a>
              </div>
            </FadeIn>
          </SlideIn>

          <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 xl:contents">
            {capabilityCards.map((card) => {
              const Icon = card.icon;
              return (
                <SlideIn direction="right" key={card.title}>
                  <article className="glass-card about-card h-full">
                    <div className="about-card-icon flex items-center justify-center border border-[rgba(197,31,70,0.3)] bg-[rgba(128,0,32,0.1)] text-[#E14A64]">
                      <Icon size={32} />
                    </div>
                    <h3 className="about-card-title">{card.title}</h3>
                    <p className="about-card-description">{card.description}</p>
                  </article>
                </SlideIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
