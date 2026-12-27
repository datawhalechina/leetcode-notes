import { defineConfig } from 'vitepress'
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'
import { sidebar } from './sidebar.ts'
import { solutionsSidebar } from './solutions.ts'

// GitHub Actions 上的 Pages 挂在仓库子路径；本地预览用根路径。
const base = process.env.GITHUB_ACTIONS ? '/leetcode-notes/' : '/'
const host = 'https://datawhalechina.github.io'
const siteName = 'LeetCode 算法笔记'
const siteDescription =
  '写给零基础读者的算法与数据结构教程：9 章 54 篇、500 幅手绘示意图、108 道练一练、113 篇高频热门题目题解。'
const siteUrl = `${host}${base}`
const ogImage = `${siteUrl}og-image.png`

export default defineConfig({
  lang: 'zh-CN',
  title: siteName,
  description: siteDescription,
  base,
  ignoreDeadLinks: false,
  lastUpdated: true,
  sitemap: {
    hostname: host,
    // hostname 里带不了子路径（URL 解析会把路径丢掉），这里手动补上 base
    transformItems: (items) =>
      items.map((item) => ({
        ...item,
        url: `${base}${item.url.replace(/^\//, '')}`,
      })),
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#2B4FD8' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { property: 'og:image', content: ogImage }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: ogImage }],
  ],
  transformHead({ pageData, description, page }) {
    const pageUrl = `${siteUrl}${page.replace(/(?:^|\/)index\.md$/, '').replace(/\.md$/, '.html')}`
    const title = pageData.title || siteName
    return [
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description || siteDescription }],
      ['meta', { property: 'og:url', content: pageUrl }],
      ['link', { rel: 'canonical', href: pageUrl }],
    ]
  },
  markdown: {
    math: true,
    config(md) {
      md.use(tabsMarkdownPlugin)
    },
  },
  themeConfig: {
    logo: '/favicon.svg',
    lastUpdated: {
      text: '最后更新于',
    },
    nav: [
      { text: '开始阅读', link: '/ch00/00_01_preface' },
      { text: '题解', link: '/solutions/' },
      { text: '附录', link: '/appendix/a_leetcode_guide' },
      { text: 'GitHub', link: 'https://github.com/datawhalechina/leetcode-notes' },
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索',
            buttonAriaLabel: '搜索',
          },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除查询',
            footer: {
              selectText: '选择',
              navigateText: '切换',
            },
          },
        },
      },
    },
    sidebar: {
      '/solutions/': solutionsSidebar,
      '/': sidebar,
    },

    outline: {
      label: '本页目录',
      level: [2, 3],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/datawhalechina/leetcode-notes' },
    ],

    editLink: {
      pattern: 'https://github.com/datawhalechina/leetcode-notes/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页',
    },

    footer: {
      message: '本作品采用 <a href="http://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank">CC BY-NC-SA 4.0</a> 许可协议进行许可',
      copyright: 'Copyright © 2026 Datawhale',
    },
  },
})
