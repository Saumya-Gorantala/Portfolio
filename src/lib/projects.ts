interface ProjectLink {
  label: string;
  url: string;
  icon?: 'external' | 'github' | 'figma';
}

export type Project = {
  title: string;
  shortDescription: string;
  detailedDescription: string;
  tags: string[];
  image: string;
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    title: 'Property Management System',
    shortDescription: 'Full-stack property & payment management',
    detailedDescription:
      'A comprehensive property management system developed with SQL Server and Node.js. Implemented a normalized SQL Server database with stored procedures, triggers, and UDFs to manage properties, tenants, leases, maintenance, requests, and payments, eliminating data redundancy through structured ER design. Developed RESTful APIs using Node.js and Express to support complex CRUD operations, automate workflows, and enable real-time analytics across a fully integrated full-stack system, reducing manual data handling and improving overall system responsiveness.',
    tags: ['SQL Server', 'Azure Data Studio', 'Node.js', 'React', 'Express.js', 'Database Design'],
    image: `${import.meta.env.BASE_URL}assets/property-management.jpg`,
    links: [
      { label: 'View Project', url: 'https://github.com/Saumya-Gorantala/property-tenant-management-system', icon: 'github' },
    ],
  },
  {
    title: 'Job Tracker',
    shortDescription: 'Full-stack application tracking and analytics',
    detailedDescription:
      'Built a job application tracker with Kanban workflows, analytics dashboards, and a calendar for deadlines and interviews. The full-stack version integrates a React and TypeScript frontend with Python FastAPI services that manage application records. The public GitHub Pages demo runs without the FastAPI backend.',
    tags: ['React', 'TypeScript', 'FastAPI', 'Python', 'Vite', 'Analytics'],
    image: `${import.meta.env.BASE_URL}assets/job-tracker.jpg`,
    links: [
      { label: 'Open Frontend Demo', url: 'https://saumya-gorantala.github.io/Job-Tracker/', icon: 'external' },
      { label: 'GitHub Repository', url: 'https://github.com/Saumya-Gorantala/Job-Tracker', icon: 'github' },
    ],
  },
  {
    title: 'LingoQuest',
    shortDescription: 'Gamified scenario-based language practice',
    detailedDescription:
      'Designed a scenario-based language learning app in Figma using interactive storytelling and gamification mechanics to improve practical communication skills through real-world context, resulting in a more intuitive and motivating learning experience. Conducted end-to-end UX research, including usability testing, JTBD framework analysis, and SUS scoring, iterating on high-fidelity prototypes to refine navigation, clarify key user flows, feedback loops, and enhance progress tracking.',
    tags: ['Figma', 'UX Research', 'Usability Testing', 'Prototyping', 'User Interviews', 'Interaction Design'],
    image: `${import.meta.env.BASE_URL}assets/lingo-quest.jpg`,
    links: [
      { label: 'View High-Fidelity Prototype', url: 'https://www.figma.com/proto/LTgKvSJoccEZV5QGa9tPUF/LanguageLearningApp_SaumyaG?node-id=1-2&t=093xczAFn5jGGhkB-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2&show-proto-sidebar=1', icon: 'figma' },
      { label: 'View on Behance', url: 'https://www.behance.net/saumyagorantala6', icon: 'external' },
    ],
  },
  {
    title: 'AptEase',
    shortDescription: 'Rental and roommate-matching platform',
    detailedDescription:
      'Created a comprehensive rental and roommate-matching app in Figma, leveraging user personas, empathy maps, and end-to-end journey flows, simplifying the apartment search process and improving compatibility matching between potential roommates. Delivered high-fidelity interactive wireframes and clickable prototypes, resulting in improved design coherence and a more intuitive, seamless experience across the full user journey from onboarding to final roommate selection.',
    tags: ['Figma', 'Behance', 'UX Strategy', 'Wireframing', 'Personas', 'Journey Mapping'],
    image: `${import.meta.env.BASE_URL}assets/apt-ease.png`,
    links: [
      { label: 'View on Behance', url: 'https://www.behance.net/saumyagorantala6', icon: 'external' },
      { label: 'View Design System', url: 'https://www.behance.net/saumyagorantala6', icon: 'figma' },
    ],
  },
  {
    title: 'Bakle',
    shortDescription: 'Mobile ordering interface design',
    detailedDescription:
      'Bakle is a meticulously designed mobile ordering platform that simplifies the bakery product purchase journey. The interface prioritizes intuitive product discovery through category navigation and search functionality, with high-quality product imagery and detailed descriptions. The checkout experience is optimized for mobile usage with one-touch payments, address autofill, and delivery scheduling. Special attention was paid to visual hierarchy and brand consistency throughout the user flow. The design system ensures scalability for future feature expansion while maintaining design coherence across all screens.',
    tags: ['Figma', 'Behance', 'UI Design', 'Prototyping', 'Mobile Design', 'Visual Design'],
    image: `${import.meta.env.BASE_URL}assets/bakle.png`,
    links: [
      { label: 'View on Behance', url: 'https://www.behance.net/saumyagorantala6', icon: 'external' },
      { label: 'View Design Prototype', url: 'https://www.behance.net/saumyagorantala6', icon: 'figma' },
    ],
  },
];
