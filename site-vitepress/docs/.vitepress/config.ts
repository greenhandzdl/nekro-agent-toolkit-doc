import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Nekro Agent Toolkit',
  description: 'Documentation',
  locales: {
    '/': {
      lang: 'zh-CN',
      title: 'Nekro Agent Toolkit',
      description: '工具文档（中文）'
    },
    '/en/': {
      lang: 'en-US',
      title: 'Nekro Agent Toolkit',
      description: 'Documentation (English)'
    },
    '/ja/': {
      lang: 'ja-JP',
      title: 'Nekro Agent Toolkit',
      description: 'ドキュメント (日本語)'
    }
  },
  themeConfig: {
    logo: '/logo.png',
    // default nav/sidebar
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Docs', link: '/Use-direct-download' }
    ],
    sidebar: {
      '/': [
        { text: 'Home', link: '/' },
        { text: 'Install & Download', link: '/Use-direct-download' },
        { text: 'Backup & Restore', link: '/Use-backup-restore' },
        { text: 'Docker-in-Docker', link: '/Use-docker-in-docker' }
      ],
      '/en/': [
        { text: 'Home', link: '/en/' },
        { text: 'Install & Download', link: '/en/Use-direct-download' },
        { text: 'Backup & Restore', link: '/en/Use-backup-restore' },
        { text: 'Docker-in-Docker', link: '/en/Use-docker-in-docker' }
      ],
      '/ja/': [
        { text: 'ホーム', link: '/ja/' },
        { text: 'インストールとダウンロード', link: '/ja/Use-direct-download' },
        { text: 'バックアップとリストア', link: '/ja/Use-backup-restore' },
        { text: 'Docker-in-Docker', link: '/ja/Use-docker-in-docker' }
      ]
    },
    locales: {
      '/': {
        label: '简体中文',
        selectText: '选择语言'
      },
      '/en/': {
        label: 'English',
        selectText: 'Languages'
      },
      '/ja/': {
        label: '日本語',
        selectText: '言語'
      }
    }
  }
})
