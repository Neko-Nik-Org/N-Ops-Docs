import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type {Options as DocsOptions} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/* -------------------------------------------------------------------------- */
/*  Links used across the site. Change them here, once.                       */
/* -------------------------------------------------------------------------- */
const SITE = 'https://nops.app';
const GITHUB = 'https://github.com/Neko-Nik-Org/N-Ops-Main-API';
// TODO: confirm the docs repo name. Used for "Edit this page" links.
const DOCS_REPO = 'https://github.com/Neko-Nik-Org/docs.nops.app';
const YOUTUBE_DEMO = 'https://www.youtube.com/watch?v=ljCA4-unSYY';

/* -------------------------------------------------------------------------- */
/*  Docs sections. Each one is its own docs plugin instance:                  */
/*  its own folder under /docs, its own URL, its own sidebar, its own menu,   */
/*  and it can be versioned on its own (npm run docusaurus docs:version:api). */
/*  To add a section: add a line here, create the folder, done.               */
/* -------------------------------------------------------------------------- */
type Section = {id: string; label: string};

// The first section is the preset's default docs instance.
const SECTIONS: Section[] = [
  {id: 'get-started', label: 'Get Started'},
  {id: 'guides', label: 'Guides'},
  {id: 'self-hosting', label: 'Self-Hosting'},
  {id: 'agent', label: 'Agent'},
  {id: 'api', label: 'API'},
  {id: 'mobile', label: 'Mobile'},
  {id: 'security', label: 'Security'},
  {id: 'contributing', label: 'Contributing'},
];

const docsOptions = (id: string): DocsOptions => ({
  path: `docs/${id}`,
  routeBasePath: id,
  sidebarPath: './sidebars.ts',
  editUrl: `${DOCS_REPO}/edit/main/`,
  breadcrumbs: true,
});

const [defaultSection, ...otherSections] = SECTIONS;

// The default instance has the plugin id "default".
const pluginId = (id: string) => (id === defaultSection.id ? 'default' : id);

const navSection = (id: string, label: string) => ({
  type: 'docSidebar' as const,
  sidebarId: 'main',
  docsPluginId: pluginId(id),
  label,
});

const config: Config = {
  title: 'N-Ops Docs',
  tagline:
    'Guides and references for N-Ops, the open-source control plane for Linux servers, secrets, containers and jobs.',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    // shortcut: SWC's native addon can't load on Cloudflare's build machines (ERR_SWC_NATIVE_CACHE),
    // so use the slower default tools. Try removing this when SWC or the build image fixes it.
    faster: false,
  },

  url: 'https://docs.nops.app',
  baseUrl: '/',

  organizationName: 'Neko-Nik-Org',
  projectName: 'docs.nops.app',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // Self-hosted brand fonts (Space Grotesk, Inter, JetBrains Mono).
  clientModules: ['./src/clientModules/fonts.ts'],

  headTags: [
    {tagName: 'meta', attributes: {name: 'theme-color', content: '#0B1118'}},
    // Proves domain ownership to the Algolia crawler. Keep it in place.
    {tagName: 'meta', attributes: {name: 'algolia-site-verification', content: '9219278F7AA54119'}},
    {
      tagName: 'link',
      attributes: {rel: 'icon', type: 'image/svg+xml', href: '/img/logo.svg'},
    },
    {
      tagName: 'link',
      attributes: {rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png'},
    },
  ],

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      {
        docs: docsOptions(defaultSection.id),
        blog: {
          path: 'changelog',
          routeBasePath: 'changelog',
          blogTitle: 'Changelog',
          blogDescription: 'What changed in N-Ops and in these docs.',
          blogSidebarTitle: 'All updates',
          blogSidebarCount: 'ALL',
          showReadingTime: false,
          feedOptions: {
            type: ['rss', 'atom'],
            title: 'N-Ops changelog',
            xslt: true,
          },
          editUrl: `${DOCS_REPO}/edit/main/`,
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: otherSections.map(({id}) => [
    '@docusaurus/plugin-content-docs',
    {id, ...docsOptions(id)},
  ]),

  themeConfig: {
    // Algolia DocSearch. This is the search-only key, which is safe to commit.
    algolia: {
      appId: '8G98IXBNN7',
      apiKey: '6bdcc65c4b60459765a5116997eaa087',
      indexName: 'N-Ops Docs',
      contextualSearch: true,
    },
    image: 'img/social-card.png',
    metadata: [
      {
        name: 'keywords',
        content:
          'N-Ops, infrastructure control plane, self-hosted, open source, secrets vault, server management, docs',
      },
    ],
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    announcementBar: {
      id: 'early-access-2026',
      content: `<span class="ab-dot"></span><b>N-Ops is in active development.</b> Managed Cloud is in early access. <a target="_blank" rel="noopener" href="${SITE}/waitlist">Join the waitlist →</a>`,
      isCloseable: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    navbar: {
      title: 'N-Ops',
      hideOnScroll: false,
      logo: {
        alt: 'N-Ops',
        src: 'img/logo.svg',
        width: 32,
        height: 32,
      },
      items: [
        ...SECTIONS.filter((s) => s.id !== 'contributing').map(({id, label}) => ({
          ...navSection(id, label),
          position: 'left' as const,
        })),
        {
          type: 'dropdown',
          label: 'Community',
          position: 'right',
          items: [
            navSection('contributing', 'Contributing'),
            {label: 'Changelog', to: '/changelog'},
            {label: 'Releases', href: `${GITHUB}/releases`},
            {label: 'Report an issue', href: `${GITHUB}/issues`},
            {label: 'Watch the demo', href: YOUTUBE_DEMO},
            {label: 'nops.app', href: SITE},
          ],
        },
        {type: 'search', position: 'right'},
        {
          href: GITHUB,
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'N-Ops on GitHub',
        },
      ],
    },
    footer: {
      style: 'dark',
      logo: {
        alt: 'N-Ops',
        src: 'img/logo.svg',
        href: SITE,
        width: 40,
        height: 40,
      },
      links: [
        {
          title: 'Docs',
          items: [
            {label: 'Get Started', to: '/get-started'},
            {label: 'Guides', to: '/guides'},
            {label: 'Self-Hosting', to: '/self-hosting'},
            {label: 'Agent', to: '/agent'},
            {label: 'API', to: '/api'},
          ],
        },
        {
          title: 'More docs',
          items: [
            {label: 'Mobile app', to: '/mobile'},
            {label: 'Security', to: '/security'},
            {label: 'Contributing', to: '/contributing'},
            {label: 'Changelog', to: '/changelog'},
          ],
        },
        {
          title: 'Product',
          items: [
            {label: 'Features', href: `${SITE}/#chapters`},
            {label: 'Pricing', href: `${SITE}/pricing`},
            {label: 'FAQ', href: `${SITE}/faq`},
            {label: 'Waitlist', href: `${SITE}/waitlist`},
            {label: 'Contact', href: `${SITE}/contact`},
          ],
        },
        {
          title: 'Community',
          items: [
            {label: 'GitHub', href: GITHUB},
            {label: 'Releases', href: `${GITHUB}/releases`},
            {label: 'YouTube', href: YOUTUBE_DEMO},
            {label: 'Report a vulnerability', href: `${SITE}/security`},
            {label: 'nekonik.org', href: 'https://nekonik.org'},
            {label: 'YSPL', href: 'https://yukthi.com'},
          ],
        },
      ],
      copyright: `© 2024–${new Date().getFullYear()} Neko Nik · Powered by YSPL · Licensed under <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank" rel="noopener">GNU GPL v3.0</a>`,
    },
    prism: {
      theme: {
        ...prismThemes.oneLight,
        plain: {...prismThemes.oneLight.plain, backgroundColor: '#FFFFFF'},
      },
      darkTheme: {
        ...prismThemes.oneDark,
        plain: {...prismThemes.oneDark.plain, backgroundColor: '#0E1620'},
      },
      additionalLanguages: ['bash', 'toml', 'ini', 'docker', 'nginx', 'sql', 'rust'],
    },
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
