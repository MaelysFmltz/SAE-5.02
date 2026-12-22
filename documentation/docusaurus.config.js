export default {
  title: 'Pixora',
  tagline: 'Documentation officielle de Pixora',

  url: 'https://example.com',
  baseUrl: '/',

  organizationName: 'MaelysFmltz',
  projectName: 'SAE-5.02',

  onBrokenLinks: 'throw',

  // Distinction entre Markdown et MDX
  markdown: {
    format: 'detect',
  },

  // Langue de la documentation
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },

        blog: false,

        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'Pixora',

      items: [
        {
          type: 'docSidebar',
          sidebarId: 'documentation',
          position: 'left',
          label: 'Documentation',
        },
        {
          href: '/api-reference/index.html',
          label: 'JSDoc',
          position: 'left',
        },
        {
          href: 'https://github.com/MaelysFmltz/SAE-5.02',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'dark',
      copyright: 'Pixora — SAÉ 5.02 — BUT Réseaux et Télécommunications',
    },
  },
};
