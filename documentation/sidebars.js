export default {
  documentation: [
    'intro',

    {
      type: 'category',
      label: 'Documentation utilisateur',
      items: [
        'utilisateur/installation',
        'utilisateur/utilisation',
      ],
    },

    {
      type: 'category',
      label: 'Documentation technique',
      items: [
        'technique/architecture',
        'technique/base-de-donnees',

        {
          type: 'category',
          label: 'Fonctionnalités',
          items: [
            'technique/authentification',
            'technique/profil',
            'technique/publications',
            'technique/interactions',
            'technique/messagerie',
            'technique/moderation',
          ],
        },

        'technique/api',
        'technique/securite',
        'technique/tests',

        {
          type: 'category',
          label: 'Production',
          items: [
            'technique/cicd',
            'technique/deploiement',
          ],
        },
      ],
    },
  ],
};
