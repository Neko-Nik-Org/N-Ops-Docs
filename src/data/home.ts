/**
 * Everything the home page says lives here, so copy changes never touch
 * the components. Paths starting with "/" are docs pages; full URLs open
 * the main site or GitHub.
 */

export const LINKS = {
  site: 'https://nops.app',
  github: 'https://github.com/Neko-Nik-Org/N-Ops-Main-API',
  issues: 'https://github.com/Neko-Nik-Org/N-Ops-Main-API/issues',
  releases: 'https://github.com/Neko-Nik-Org/N-Ops-Main-API/releases',
  demo: 'https://www.youtube.com/watch?v=ljCA4-unSYY',
  waitlist: 'https://nops.app/waitlist',
  contact: 'https://nops.app/contact',
  vulnerability: 'https://nops.app/security',
  nekonik: 'https://nekonik.org',
  yspl: 'https://yukthi.com',
};

/* ---------------------------------- Hero ---------------------------------- */

export const HERO = {
  eyebrow: 'N-Ops documentation',
  titleTop: 'Every server, secret and job.',
  titleAccent: 'One place to learn it.',
  lead:
    'Guides and references for N-Ops, the open-source control plane for Linux servers, secrets, containers and jobs. Run it yourself with Docker or Podman, or let us host it.',
  badges: ['GNU GPL v3.0', 'Self-host or managed', 'Docker & Podman', 'No feature walls'],
};

/** The "request trace" window in the hero. One line per step of a request. */
export type TraceLine = {
  who: 'nops' | 'agent' | 'you';
  step: string;
  text: string;
  tone?: 'ok' | 'warn' | 'violet' | 'muted';
  meta?: string;
};

export const TRACE: TraceLine[] = [
  {who: 'you', step: 'ask', text: 'restart container api-gateway on web-03', meta: 'arjun'},
  {who: 'nops', step: 'check', text: 'role ops · mfa ✓ · ip ✓ · server policy ✓', tone: 'ok'},
  {who: 'nops', step: 'hold', text: 'sensitive action, waiting for approval', tone: 'warn'},
  {who: 'nops', step: 'approve', text: 'priya approved in 42s', tone: 'violet', meta: '#a-1093'},
  {who: 'nops', step: 'queue', text: 'web-03 · fifo position 1', tone: 'muted'},
  {who: 'agent', step: 'run', text: 'docker restart api-gateway', tone: 'ok', meta: '1.2s'},
  {who: 'nops', step: 'audit', text: 'recorded · secrets redacted', tone: 'ok', meta: '#48213'},
];

/* -------------------------------- Sections -------------------------------- */

export type SectionCard = {
  id: string;
  title: string;
  description: string;
  to: string;
  icon: string;
  links?: {label: string; to: string}[];
};

export const START_STEPS = [
  {label: 'What N-Ops is', to: '/get-started', time: '2 min'},
  {label: 'Self-host or managed?', to: '/get-started/self-host-or-managed', time: '3 min'},
  {label: 'Quickstart', to: '/get-started/quickstart', time: '10 min'},
  {label: 'How a request flows', to: '/get-started/concepts/architecture', time: '5 min'},
];

export const SECTIONS: SectionCard[] = [
  {
    id: 'guides',
    title: 'Guides',
    description:
      'Day-to-day use of all nine modules, from inviting people to running commands on fifty servers at once.',
    to: '/guides',
    icon: 'book',
    links: [
      {label: 'Servers & access', to: '/guides/servers-and-access'},
      {label: 'Vault', to: '/guides/vault'},
      {label: 'Approvals', to: '/guides/approvals'},
      {label: 'Workflows', to: '/guides/workflows'},
    ],
  },
  {
    id: 'self-hosting',
    title: 'Self-Hosting',
    description: 'Run the control plane on your own machines with Docker or Podman. Upgrades and backups included.',
    to: '/self-hosting',
    icon: 'server',
  },
  {
    id: 'agent',
    title: 'Agent',
    description: 'The small program on each Linux server. Install it, join it to N-Ops and keep it healthy.',
    to: '/agent',
    icon: 'cpu',
  },
  {
    id: 'api',
    title: 'API',
    description: 'Read-only API keys, scoped to the secrets an app needs. Pull config into CI and services.',
    to: '/api',
    icon: 'braces',
  },
  {
    id: 'mobile',
    title: 'Mobile',
    description: 'The N-Ops app for iOS and Android. Link it with a QR code and approve on the go.',
    to: '/mobile',
    icon: 'phone',
  },
  {
    id: 'security',
    title: 'Security',
    description: 'Sign-in rules, encryption, approvals and the audit log, and how to report a vulnerability.',
    to: '/security',
    icon: 'shield',
  },
  {
    id: 'contributing',
    title: 'Contributing',
    description: 'GPL-3.0 and built in the open. Find the right repo, set up locally, and improve these docs.',
    to: '/contributing',
    icon: 'git',
  },
];

/* --------------------------------- Modules -------------------------------- */

export type Module = {
  title: string;
  tagline: string;
  features: string[];
  to: string;
  icon: string;
  planned?: boolean;
};

export const MODULES: Module[] = [
  {
    title: 'People, roles & audit',
    tagline: 'People, roles, keys and audit',
    features: ['RBAC roles', 'API keys', 'Tags', 'MFA', 'Audit log'],
    to: '/guides/people-roles-and-audit',
    icon: 'users',
  },
  {
    title: 'Server inventory & access',
    tagline: 'One view of every machine',
    features: ['Inventory by tag', 'Join ID', 'Access policies', 'Offline alerts'],
    to: '/guides/servers-and-access',
    icon: 'server',
  },
  {
    title: 'Terminal, containers & files',
    tagline: 'Pick servers, then act on them',
    features: ['Browser terminal', 'Parallel commands', 'Docker & Podman', 'File manager'],
    to: '/guides/terminal-containers-and-files',
    icon: 'terminal',
  },
  {
    title: 'Databases & services',
    tagline: 'PostgreSQL first, more to come',
    features: ['PostgreSQL', 'Browser queries', 'System services'],
    to: '/guides/databases-and-services',
    icon: 'database',
  },
  {
    title: 'Secrets & config vault',
    tagline: 'Secrets and config, versioned',
    features: ['AES-256-GCM', 'Versioning', 'Tag-based reveal', '.env import'],
    to: '/guides/vault',
    icon: 'key',
  },
  {
    title: 'Approvals & sign-off',
    tagline: 'Ask first, decide together',
    features: ['Pending → final', '@mentions', 'Expiry', 'Locked decisions'],
    to: '/guides/approvals',
    icon: 'check',
  },
  {
    title: 'Metrics & monitoring',
    tagline: 'Built-in and custom metrics',
    features: ['CPU, RAM, disk', 'Custom metrics', 'Trends', 'Export'],
    to: '/guides/metrics-and-monitoring',
    icon: 'activity',
  },
  {
    title: 'Automation workflows',
    tagline: 'Automation you can see',
    features: ['Visual canvas', 'Schedules', 'Triggers', 'Ansible'],
    to: '/guides/workflows',
    icon: 'workflow',
  },
  {
    title: 'Custom service logs',
    tagline: 'Your own logs, in one place',
    features: ['Define logs', 'Filter', 'Export'],
    to: '/guides/service-logs',
    icon: 'logs',
    planned: true,
  },
];

/* ------------------------------ Architecture ------------------------------ */

export const FLOW = [
  {
    title: 'You ask',
    text: 'Someone asks for something in the web app, the browser terminal, the file manager or through an API key.',
  },
  {
    title: 'N-Ops checks',
    text: 'Identity, role, MFA, IP and geo rules, and the server’s own policy. Sensitive actions wait for approval.',
  },
  {
    title: 'The work is queued',
    text: 'Each server has its own first-in, first-out queue. Jobs for offline servers wait until they return.',
  },
  {
    title: 'Your server does it',
    text: 'The agent picks up the job and runs it: a command, a script, a playbook or a container change.',
  },
  {
    title: 'Everything is recorded',
    text: 'Results come back to the screen and every step lands in a searchable audit log, secrets redacted.',
  },
];

/* ---------------------------------- Help ---------------------------------- */

export const HELP = [
  {
    title: 'Ask on GitHub',
    text: 'Found a bug or a gap in the docs? Open an issue and we will pick it up.',
    href: LINKS.issues,
    cta: 'Open an issue',
    icon: 'github',
  },
  {
    title: 'Watch the demo',
    text: 'See the web app end to end, from first sign-in to an approved restart.',
    href: LINKS.demo,
    cta: 'Watch on YouTube',
    icon: 'play',
  },
  {
    title: 'Report a vulnerability',
    text: 'Please tell us privately first, before posting anything in public.',
    href: LINKS.vulnerability,
    cta: 'Security contact',
    icon: 'shield',
  },
  {
    title: 'Talk to us',
    text: 'Questions about the managed cloud, pricing or running N-Ops at work.',
    href: LINKS.contact,
    cta: 'Contact the team',
    icon: 'message',
  },
];
