export type ExperienceItem = {
  company: string;
  role: string;
  logo: string;
  logoBackground: 'light' | 'dark';
  dates: string;
  location: string;
  employmentType: string;
  achievements: string[];
  tools: string[];
};

export const experiences: ExperienceItem[] = [
  {
    company: 'CoreWeave',
    role: 'AI Engineer Co-op',
    logo: `${import.meta.env.BASE_URL}assets/coreweave-mark.png`,
    logoBackground: 'light',
    dates: 'Sep 2026 – Present',
    location: 'Bellevue, WA',
    employmentType: 'Co-op',
    achievements: [
      'Built an AI-powered SaaS license optimization platform to analyze usage, flag underused licenses, and surface potential cost savings.',
      'Contributed dashboards and automated workflows for Finance teams to spot missing invoices, handle exceptions, and streamline reconciliation.',
      'Implemented agentic workflows that combine LLM classification and summarization with rule-based validation and enterprise API integrations.',
      'Worked with teams to define automation requirements and used Claude, OpenAI Codex, and Cursor to prototype and develop solutions.',
    ],
    tools: ['Python', 'LLM APIs', 'REST APIs', 'Pydantic', 'PostgreSQL', 'Pytest', 'Docker'],
  },
  {
    company: 'Deloitte',
    role: 'Data Consulting Analyst',
    logo: `${import.meta.env.BASE_URL}assets/deloitte-dark.jpg`,
    logoBackground: 'dark',
    dates: 'Oct 2023 – Jun 2024',
    location: 'Hyderabad, IN',
    employmentType: 'Full-time',
    achievements: [
      'Led end-to-end legacy-to-Oracle Fusion Cloud data migrations across WMS, Sales Orders, and BPA using FBDI, validating and reconciling source and target records for accurate migration.',
      'Automated BI Publisher reports and ERP reporting workflows using SQL, reducing manual reconciliation effort and improving reporting turnaround.',
      'Designed and validated data transformation logic and mapping documentation, bridging structural gaps between legacy systems and Oracle Fusion.',
      'Investigated and resolved data discrepancies through root-cause analysis, while performing post-migration validation using SQL, Excel, and ERP dashboards to ensure clean, reconciled client handoffs.',
    ],
    tools: ['SQL', 'Oracle', 'BI Publisher', 'FBDI', 'Tableau', 'Data Analytics'],
  },
];
