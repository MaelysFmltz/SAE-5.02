// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Pixora Docs',
  tagline: 'Documentation technique de Pixora',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://your-docusaurus-site.example.com',
  // Le site est servi par Pixora sous /docs (voir src/app.js)
  baseUrl: '/docs/',

  organizationName: 'pixora',
  projectName: 'pixora',

  onBrokenLinks: 'ignore', // Évite de bloquer sur les liens générés par typedoc

  // Les pages générées par TypeDoc (.md) sont lues en Markdown simple et non en MDX :
  // sinon un commentaire contenant « < » ou « { » est pris pour du JSX et casse le build.
  markdown: {
    format: 'detect',
  },

  i18n: {
    defaultLocale: 'fr',
    locales: ['fr'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          // Les pages sont directement sous /docs (ex : /docs/intro, /docs/api/...)
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [
    [
      'docusaurus-plugin-typedoc',
      {
        entryPoints: ['../src'],
        entryPointStrategy: 'expand',
        tsconfig: './tsconfig.json',
        out: 'docs/api',
        cleanOutputDir: true,
        // Liens « Defined in » vers la branche main plutôt que vers le commit courant :
        // sinon toutes les pages changent à chaque commit.
        gitRevision: 'main',
        sidebar: {
          autoConfiguration: true,
          pretty: true,
        },
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Pixora',
        logo: {
          alt: 'Pixora Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentation',
          },
          {
            href: 'https://github.com',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentation',
            items: [
              {
                label: 'Introduction',
                to: '/intro',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Pixora. Built with Docusaurus & TypeDoc.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;