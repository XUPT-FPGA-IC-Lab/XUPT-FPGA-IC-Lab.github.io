
import { defineConfig } from 'vitepress'

const labSidebar = [
  {
    text: '导航',
    items: [
      { text: '总目录', link: '/labs/' }
    ]
  },
  {
    text: '零基础学习',
    items: [
      { text: '软件安装与使用', link: '/labs/basics/software' },
      { text: '数字电路基础', link: '/labs/basics/digital-logic' },
      { text: 'Verilog 与 FPGA 开发流程', link: '/labs/basics/verilog-fpga' }
    ]
  },
  {
    text: 'RTL 基础设计',
    items: [
      { text: '基础电路设计', link: '/labs/basic-circuit' },
      { text: '流水灯实验', link: '/labs/led' },
      { text: '数码管驱动与按键消抖', link: '/labs/second-task' }
    ]
  },
  {
    text: '基础综合实践',
    items: [
      { text: '小课设', link: '/labs/mini-project' }
    ]
  },
  {
    text: '数字系统进阶',
    items: [
      { text: 'UART 串口通信', link: '/labs/uart' },
      { text: '模块间握手与数据传输', link: '/labs/valid-ready' },
      { text: '同步 FIFO 设计', link: '/labs/sync-fifo' },
      { text: 'AXI4-Lite 总线设计', link: '/labs/axi-lite' },
      { text: '流水线设计与性能分析', link: '/labs/pipeline' },
      { text: '存储器与数据访问', link: '/labs/memory' },
      { text: '跨时钟域设计', link: '/labs/cdc' }
    ]
  },
  {
    text: 'FPGA 专项实践',
    items: [
      { text: 'VGA 图像显示实验', link: '/labs/vga' }
    ]
  },
  {
    text: '进阶综合实践',
    items: [
      { text: '进阶综合课设', link: '/labs/advanced-project' }
    ]
  },
  {
    text: '开发工具',
    items: [
      { text: 'Git 基础使用', link: '/labs/tools/git' },
      { text: 'Linux 命令行基础', link: '/labs/tools/linux' }
    ]
  },
  {
    text: '参考资料',
    items: [
      { text: '学习资源与工具', link: '/labs/resources/' }
    ]
  }
]

export default defineConfig({
  lang: 'zh-CN',
  title: 'FPGA & IC 创新实验室',
  description: '西安邮电大学 FPGA & IC 创新实验室',

  // 组织主页仓库：<组织名>.github.io
  base: '/',
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'FPGA & IC 创新实验室' }],
    ['meta', { property: 'og:title', content: 'FPGA & IC 创新实验室' }],
    ['meta', { property: 'og:description', content: '西安邮电大学 FPGA & IC 创新实验室' }],
    ['meta', { property: 'og:image', content: 'https://xupt-fpga-ic-lab.github.io/og-image.png' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],

  themeConfig: {
    footer: {
      message: '西安邮电大学 FPGA & IC 创新实验室'
    },

    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '回到顶部',

    notFound: {
      title: '页面不存在',
      quote: '这个地址没有对应内容，可能是文档已经调整或链接有误。',
      linkLabel: '返回首页',
      linkText: '回到首页'
    },

    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/XUPT-FPGA-IC-Lab/XUPT-FPGA-IC-Lab.github.io',
        ariaLabel: '本网站 GitHub 仓库'
      }
    ],

    nav: [
      { text: '实验任务', link: '/labs/' },
      { text: '项目与竞赛', link: '/projects/' },
      { text: '加入我们', link: '/join/' },
      { text: '关于我们', link: '/about/' }
    ],

    sidebar: {
      '/labs/': labSidebar
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除搜索',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到相关结果',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: '回车',
              navigateText: '切换',
              navigateUpKeyAriaLabel: '上方向键',
              navigateDownKeyAriaLabel: '下方向键',
              closeText: '关闭',
              closeKeyAriaLabel: 'esc'
            }
          }
        }
      }
    },

    outline: {
      label: '本页目录'
    },

    lastUpdated: {
      text: '最后更新',
      formatOptions: {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        forceLocale: true
      }
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    }
  }
})

