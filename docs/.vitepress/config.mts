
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
    text: '基础训练',
    items: [
      { text: '基础电路学习', link: '/labs/basic-circuit' },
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
    text: '进阶：通信总线与外设',
    items: [
      { text: '串口协议学习与应用', link: '/labs/uart' },
      { text: 'AXI 握手（Git 协作版）', link: '/labs/axi-handshake' },
      { text: 'FIFO 与 AXI4-Lite RTL 补全', link: '/labs/axi-handshake-rtl' },
      { text: 'VGA 图像显示实验', link: '/labs/vga' }
    ]
  },
  {
    text: '工具使用',
    items: [
      { text: 'Git 基础使用', link: '/labs/tools/git' },
      { text: 'Linux 命令行基础', link: '/labs/tools/linux' }
    ]
  }
]

export default defineConfig({
  lang: 'zh-CN',
  title: 'FPGA & IC 创新实验室',
  description: '西安邮电大学 FPGA & IC 创新实验室',

  // 组织主页仓库：<组织名>.github.io
  base: '/',

  themeConfig: {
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
      provider: 'local'
    },

    outline: {
      label: '本页目录'
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    }
  }
})

