import type {ReactNode, SVGProps} from 'react';
import {
  Activity,
  BookOpen,
  Braces,
  CheckCheck,
  CirclePlay,
  Cpu,
  Database,
  GitPullRequest,
  KeyRound,
  MessageCircle,
  Rocket,
  ScrollText,
  Server,
  ShieldCheck,
  Smartphone,
  SquareTerminal,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

function GitHubMark(props: SVGProps<SVGSVGElement>): ReactNode {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

const ICONS: Record<string, LucideIcon> = {
  rocket: Rocket,
  book: BookOpen,
  server: Server,
  cpu: Cpu,
  braces: Braces,
  phone: Smartphone,
  shield: ShieldCheck,
  git: GitPullRequest,
  users: Users,
  terminal: SquareTerminal,
  database: Database,
  key: KeyRound,
  check: CheckCheck,
  activity: Activity,
  workflow: Workflow,
  logs: ScrollText,
  play: CirclePlay,
  message: MessageCircle,
};

type Props = {name: string; size?: number; className?: string};

/** One icon set for the whole site: Lucide line icons plus the GitHub mark. */
export default function Icon({name, size = 20, className}: Props): ReactNode {
  if (name === 'github') {
    return <GitHubMark width={size} height={size} className={className} />;
  }
  const Glyph = ICONS[name] ?? BookOpen;
  return <Glyph size={size} strokeWidth={1.75} className={className} aria-hidden="true" />;
}
