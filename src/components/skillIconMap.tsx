import type { ComponentType, SVGProps } from 'react';
import { BarChart3, Cable, FileInput, MessageSquareText, Workflow } from 'lucide-react';
import { SiPydantic, SiPytest } from 'react-icons/si';
import { OracleMark, TableauPlus } from './SkillMarks';
import {
  Canva,
  ClaudeAI,
  CodexDark,
  CSS,
  CursorDark,
  Docker,
  ExpressjsDark,
  FastAPI,
  Figma,
  Git,
  Google,
  HTML5,
  Java,
  JavaScript,
  Kubernetes,
  MicrosoftAzure,
  MicrosoftExcel,
  MySQLDark,
  Nodejs,
  PostgreSQL,
  Python,
  ReactDark,
  TypeScript,
  Vite,
  XD,
} from '@ridemountainpig/svgl-react';

export type SkillIconComponent = ComponentType<{ className?: string; size?: number | string }>;

type SvglIcon = ComponentType<SVGProps<SVGSVGElement>>;

const svglIcon = (Icon: SvglIcon): SkillIconComponent => {
  const Wrapped: SkillIconComponent = ({ className, size = 22 }) => (
    <Icon className={className} width={size} height={size} aria-hidden />
  );
  return Wrapped;
};

export const skillIconMap: Record<string, SkillIconComponent> = {
  'LLM APIs': Cable,
  'Agentic AI Workflows': Workflow,
  'Prompt Engineering': MessageSquareText,
  'OpenAI Codex': svglIcon(CodexDark),
  Claude: svglIcon(ClaudeAI),
  Cursor: svglIcon(CursorDark),

  // DEVELOPMENT
  Python: svglIcon(Python),
  FastAPI: svglIcon(FastAPI),
  Pydantic: (props) => <SiPydantic {...props} color="#e92063" />,
  Java: svglIcon(Java),
  SQL: svglIcon(MySQLDark),
  HTML: svglIcon(HTML5),
  CSS: svglIcon(CSS),
  JavaScript: svglIcon(JavaScript),
  NodeJS: svglIcon(Nodejs),
  ReactJS: svglIcon(ReactDark),
  Express: svglIcon(ExpressjsDark),
  Vite: svglIcon(Vite),
  TypeScript: svglIcon(TypeScript),

  // DATA & ANALYTICS
  'Oracle ERP Cloud': OracleMark,
  PostgreSQL: svglIcon(PostgreSQL),
  'File-Based Data Import (FBDI)': FileInput,
  'BI Reporting Tools': BarChart3,
  Tableau: TableauPlus,
  'MS Excel': svglIcon(MicrosoftExcel),
  'Azure Data Studio': svglIcon(MicrosoftAzure),

  // DESIGN & TOOLS
  Figma: svglIcon(Figma),
  'Adobe XD': svglIcon(XD),
  Canva: svglIcon(Canva),
  'Google Stitch': svglIcon(Google),
  Git: svglIcon(Git),
  Docker: svglIcon(Docker),
  Kubernetes: svglIcon(Kubernetes),
  Pytest: (props) => <SiPytest {...props} color="#66b9e8" />,
};
