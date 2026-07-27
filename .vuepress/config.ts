import { defineUserConfig } from 'vuepress';
import { viteBundler } from '@vuepress/bundler-vite';
import { hopeTheme } from 'vuepress-theme-hope';

export default defineUserConfig({
  head: [
    ['link', { rel: 'icon', href: '/favicon.jpg' }],
  ],

  bundler: viteBundler(),

  locales: {
    '/': {
      lang: 'zh-CN',
      title: 'QuickAPI_快快API网络商店 官方文档',
      description: 'QuickAPI 官方文档 - 快速接入 AI 大模型能力',
    },
    '/en/': {
      lang: 'en-US',
      title: 'QuickAPI Network Store Official Docs',
      description: 'QuickAPI Official Docs - Quick Access to AI LLM Capabilities',
    },
  },

  theme: hopeTheme({
    logo: '/logo.png',
    logoDark: '/logo-dark.png',
    logoText: 'QuickAPI_快快API网络商店',
    repo: '',
    docsDir: '.',

    locales: {
      '/': {
        navbar: [
          { text: '首页', link: '/' },
          { text: '快速开始', link: '/guide/' },
          { text: 'API 接口', link: '/api/' },
          { text: '模型广场', link: 'https://api.quickapi.store' },
        ],
        sidebar: {
          '/guide/': [
            {
              text: '使用指南',
              children: [
                '/guide/README.md',
                '/guide/quickstart.md',
                '/guide/one-click-config.md',
                '/guide/manual-config.md',
                '/guide/skills.md',
                '/guide/authentication.md',
                '/guide/errors.md',
              ],
            },
          ],
          '/api/': [
            {
              text: 'API 接口',
              children: [
                '/api/README.md',
                '/api/chat.md',
                '/api/models.md',
                '/api/user.md',
              ],
            },
          ],
        },
      },
      '/en/': {
        navbar: [
          { text: 'Home', link: '/en/' },
          { text: 'Quick Start', link: '/en/guide/' },
          { text: 'API Reference', link: '/en/api/' },
          { text: 'Model Square', link: 'https://api.quickapi.store' },
        ],
        sidebar: {
          '/en/guide/': [
            {
              text: 'Guide',
              children: [
                '/en/guide/README.md',
                '/en/guide/quickstart.md',
                '/en/guide/one-click-config.md',
                '/en/guide/manual-config.md',
                '/en/guide/skills.md',
                '/en/guide/authentication.md',
                '/en/guide/errors.md',
              ],
            },
          ],
          '/en/api/': [
            {
              text: 'API Reference',
              children: [
                '/en/api/README.md',
                '/en/api/chat.md',
                '/en/api/models.md',
                '/en/api/user.md',
              ],
            },
          ],
        },
      },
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
