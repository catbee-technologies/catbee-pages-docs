import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { themes as prismThemes } from 'prism-react-renderer';
import { createNavbar, createFooter, headTags } from '@catbee-internal/shared-pages/config';

const navbar = createNavbar('/docs/');
const footer = createFooter('/docs/');

const config: Config = {
  title: 'CatBee',
  tagline: 'Production-Grade Utilities for Angular & TypeScript',
  favicon: 'media/favicon/favicon.ico',
  url: 'https://catbee.in',
  baseUrl: '/docs/',
  organizationName: 'catbee-technologies',
  projectName: 'catbee-pages-docs',
  onBrokenLinks: 'warn',
  markdown: { hooks: { onBrokenMarkdownLinks: 'warn' } },
  headTags,
  i18n: {
    defaultLocale: 'en',
    locales: ['en']
  },
  plugins: ['docusaurus-plugin-sass'],
  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs',
          routeBasePath: '/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
          editUrl: 'https://github.com/catbee-technologies/catbee-pages-docs/tree/main/',
          sidebarPath: './sidebars.ts'
        },
        blog: false,
        theme: {
          customCss: [
            require.resolve('@catbee-internal/shared-pages/style.css'),
            require.resolve('@catbee-internal/shared-pages/theme')
          ]
        }
      } satisfies Preset.Options
    ]
  ],
  themeConfig: {
    colorMode: { defaultMode: 'dark', respectPrefersColorScheme: true },
    navbar,
    footer,
    algolia: {
      appId: process.env.ALGOLIA_APP_ID ?? 'SULA4ODR5K',
      apiKey: process.env.ALGOLIA_SEARCH_API_KEY ?? 'c1ca6b1bdecb0c04ec41317e3e0983dc',
      indexName: 'catbee_docs',
      externalUrlRegex: '^https?://[^/]+/(?!docs(?:/|$))',
      contextualSearch: false
    },
    prism: {
      theme: prismThemes.vsLight,
      darkTheme: prismThemes.dracula,
      magicComments: [
        {
          className: 'code-block-diff-old',
          line: 'code-block-diff-old',
          block: { start: 'code-block-diff-old-start', end: 'code-block-diff-old-end' }
        },
        {
          className: 'code-block-diff-new',
          line: 'code-block-diff-new',
          block: { start: 'code-block-diff-new-start', end: 'code-block-diff-new-end' }
        }
      ]
    }
  } satisfies Preset.ThemeConfig
};

export default config;
