import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'BrewKits',
  tagline: 'Open-source libraries for Flutter and Kotlin Multiplatform, and the LAM film camera app',
  favicon: 'img/icon-64.png',

  // Cấu hình URL quan trọng
  url: 'https://brewkits.dev',
  baseUrl: '/',

  // Cấu hình GitHub Deployment
  organizationName: 'brewkits',
  projectName: 'brewkits.github.io',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  // /prep only: apply the saved reading theme and font size before first paint, so the page does not flash dark then light.
  headTags: [
    {
      tagName: 'script',
      attributes: {},
      innerHTML: "(function(){try{var p=location.pathname;if(p!=='/prep'&&p.indexOf('/prep/')!==0)return;var d=document.documentElement;d.setAttribute('data-prep-page','true');var t=localStorage.getItem('brewkits_prep_theme_v1');if(t!=='light'&&t!=='dark'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}d.setAttribute('data-prep-theme',t);var f=localStorage.getItem('brewkits_prep_font_v1');d.setAttribute('data-prep-font',f==='sm'||f==='lg'?f:'md');}catch(e){}})();",
    },
  ],
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  themes: ['@docusaurus/theme-mermaid'],

  // Cấu hình ngôn ngữ (mặc định tiếng Anh)
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [
    './plugins/libraries-routes.ts',
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'prep',
        path: 'prep',
        routeBasePath: 'prep',
        sidebarPath: './sidebarsPrep.ts',
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: {
          showReadingTime: true,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        // Thin generated pages (tag lists, archive, author index), sponsor CTA, and private interview prep stay out of the sitemap.
        sitemap: {
          ignorePatterns: ['/blog/tags/**', '/blog/tags', '/blog/archive', '/blog/authors', '/blog/authors/**', '/sponsors', '/prep', '/prep/**'],
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Ảnh đại diện khi share link lên Facebook/Twitter
    image: 'img/og-brewkits.jpg',
    // Bing Webmaster Tools site verification (29/11/2026). Keep it: removing the tag un-verifies the site.
    metadata: [{ name: 'msvalidate.01', content: '04B3EC6718CDA589DCE447B04C22BFB6' }],
    navbar: {
      title: 'BrewKits',
      logo: {
        alt: 'BrewKits Logo',
        src: 'img/logo-256.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {to: '/libraries', label: 'Libraries', position: 'left'},
        {to: '/blog', label: 'Blog', position: 'left'},
        {to: '/about', label: 'About', position: 'left'},
        {href: 'https://brewkits.dev/lam/', label: 'LAM App', position: 'left'},
        {
          href: 'https://github.com/brewkits',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Products',
          items: [
            {
              label: 'LAM · Film Camera',
              href: 'https://brewkits.dev/lam/',
            },
            {
              label: 'LAM Guides',
              href: 'https://brewkits.dev/lam/guides/',
            },
          ],
        },
        {
          title: 'Libraries',
          items: [
            {label: 'All libraries', to: '/libraries'},
            {label: 'Docs', to: '/docs/intro'},
            {label: 'Blog', to: '/blog'},
          ],
        },
        {
          title: 'Project',
          items: [
            {label: 'About', to: '/about'},
            {label: 'Security', to: '/security'},
            {label: 'Contributing', to: '/contributing'},
            {label: 'GitHub', href: 'https://github.com/brewkits'},
            {label: 'LAM privacy policy', href: 'https://brewkits.dev/lam/privacy.html'},
          ],
        },
        {
          title: 'Support',
          items: [
            {
              label: 'Buy Me a Coffee',
              href: 'https://www.buymeacoffee.com/brewkits',
            },
            {
              label: 'Patreon',
              href: 'https://www.patreon.com/brewkits',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} BrewKits. Library licenses are shown on each library page.`,
    },
    prism: {
      theme: prismThemes.dracula, // the site is black in both color modes (src/css/custom.css)
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['dart', 'yaml', 'kotlin', 'java', 'glsl', 'swift', 'groovy', 'bash'],
    },
    mermaid: {
      theme: {light: 'dark', dark: 'dark'},
      options: {
        themeVariables: {
          primaryColor: '#171a1f',
          primaryTextColor: '#e7e9ee',
          primaryBorderColor: '#ffc107',
          lineColor: '#9aa0ab',
          secondaryColor: '#111317',
          tertiaryColor: '#23262d',
          background: '#0b0c0f',
          mainBkg: '#111317',
          nodeBorder: '#ffc107',
        },
      },
    },
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true, // the site is dark only (see src/css/custom.css)
      respectPrefersColorScheme: false,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;