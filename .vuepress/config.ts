import { defineUserConfig } from 'vuepress';
import { viteBundler } from '@vuepress/bundler-vite';
import { hopeTheme } from 'vuepress-theme-hope';

export default defineUserConfig({
  lang: 'zh-CN',
  title: 'QuickAPI_快快API网络商店 官方文档 | QuickAPI Network Store Official Docs',
  description: 'QuickAPI_快快API网络商店 官方文档 - 快速接入 AI 大模型能力',

  head: [
    ['link', { rel: 'icon', href: '/favicon.jpg' }],
  ],

  bundler: viteBundler(),

  theme: hopeTheme({
    logo: '/logo.png',
    logoDark: '/logo-dark.png',
    logoText: 'QuickAPI_快快API网络商店',
    repo: '',
    docsDir: '.',

    navbar: [
      { text: '首页', link: '/zh/' },
      { text: '快速开始', link: '/zh/guide/' },
      { text: 'AI 技能', link: '/zh/guide/skills.html' },
      { text: 'API 接口', link: '/zh/api/' },
      { text: '模型列表', link: '/zh/api/models/' },
      { text: '价格说明', link: '/zh/pricing/' },
      { text: '模型广场', link: 'https://api.quickapi.store' },
      {
        text: '🌐 语言',
        children: [
          { text: '中文', link: '/zh/' },
          { text: 'English', link: '/en/' },
        ],
      },
    ],

    sidebar: {
      '/zh/guide/': [
        {
          text: '使用指南',
          children: [
            '/zh/guide/README.md',
            '/zh/guide/quickstart.md',
            '/zh/guide/cc-switch.md',
            '/zh/guide/manual-config.md',
            '/zh/guide/skills.md',
            '/zh/guide/authentication.md',
            '/zh/guide/errors.md',
          ],
        },
      ],
      '/zh/api/': [
        {
          text: 'API 接口',
          children: [
            '/zh/api/README.md',
            '/zh/api/chat.md',
            '/zh/api/models.md',
            '/zh/api/user.md',
          ],
        },
      ],

      '/en/': [
        {
          text: 'Guide',
          children: [
            '/en/guide/README.md',
            '/en/guide/quickstart.md',
            '/en/guide/cc-switch.md',
            '/en/guide/manual-config.md',
            '/en/guide/skills.md',
            '/en/guide/authentication.md',
            '/en/guide/errors.md',
          ],
        },
        {
          text: 'API',
          children: [
            '/en/api/README.md',
            '/en/api/chat.md',
            '/en/api/models.md',
            '/en/api/user.md',
          ],
        },
        {
          text: 'Model Plaza',
          children: [],
          link: 'https://api.quickapi.store',
        },
      ],
    },

    plugins: {
      mdEnhance: {
        tabs: true,
        codetabs: true,
        demo: true,
        chart: true,
        mermaid: true,
      },
    },
  }),

  port: 8080,
  host: '0.0.0.0',
});
