import { defineUserConfig } from 'vuepress';
import { viteBundler } from '@vuepress/bundler-vite';
import { hopeTheme } from 'vuepress-theme-hope';

export default defineUserConfig({
  head: [
    ['link', { rel: 'icon', href: '/favicon.jpg' }],
  ],

  bundler: viteBundler(),

  locales: {
    '/zh/': {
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
      '/zh/': {
        navbar: [
          { text: '首页', link: '/zh/' },
          { text: '快速开始', link: '/zh/guide/' },
          { text: '价格说明', link: '/zh/pricing/' },
          { text: 'API 接口', link: '/zh/api/' },
          { text: '模型广场', link: 'https://api.quickapi.store' },
        ],
        sidebar: {
          '/zh/guide/': [
            {
              text: '使用指南',
              children: [
                '/zh/guide/README.md',
                '/zh/guide/quickstart.md',
                '/zh/guide/one-click-config.md',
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
                '/zh/api/responses.md',
                '/zh/api/responses-compact.md',
                '/zh/api/messages.md',
                '/zh/api/models.md',
                '/zh/api/gemini.md',
                '/zh/api/rerank.md',
                '/zh/api/images.md',
                '/zh/api/embeddings.md',
                '/zh/api/user.md',
              ],
            },
          ],
          '/zh/pricing/': [
            {
              text: '价格说明',
              children: [
                '/zh/pricing/README.md',
              ],
            },
          ],
        },
      },
      '/en/': {
        navbar: [
          { text: 'Home', link: '/en/' },
          { text: 'Quick Start', link: '/en/guide/' },
          { text: 'Pricing', link: '/en/pricing/' },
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
                '/en/api/responses.md',
                '/en/api/responses-compact.md',
                '/en/api/messages.md',
                '/en/api/models.md',
                '/en/api/gemini.md',
                '/en/api/rerank.md',
                '/en/api/images.md',
                '/en/api/embeddings.md',
                '/en/api/user.md',
              ],
            },
          ],
          '/en/pricing/': [
            {
              text: 'Pricing',
              children: [
                '/en/pricing/README.md',
              ],
            },
          ],
        },
      },
    },

    markdown: {
      tabs: true,
    },
  }),

  port: 8080,
  host: '0.0.0.0',
});
