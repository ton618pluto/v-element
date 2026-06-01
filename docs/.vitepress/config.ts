import { defineConfig } from 'vitepress'
import { containerPreview, componentPreview } from '@vitepress-demo-preview/plugin'
import { fileURLToPath, URL } from 'node:url'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "My Awesome Project",
  description: "A VitePress Site",
  markdown:{
    config(md){
      md.use(containerPreview)
      md.use(componentPreview)
    }
  },
  vite:{
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('../../src', import.meta.url))
      },
    },
  },
  // srcDir:'components',
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Examples', link: '/markdown-examples' }
    ],

    sidebar: [
      {
        text: 'Examples',
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' }
        ]
      },
      {
        text:'Basic',
        items:[
          {text:'Button',link:'/components/button'},
          {text:'Collapse',link:'/components/Collapse'},
          {text:'Tooltip',link:'/components/Tooltip'},
          {text:'Input',link:'/components/input'},
          {text:'Switch',link:'/components/Switch'},
          {text:'Select',link:'/components/Select'},
          {text:'Form',link:'/components/Form'},
          {text:'VirtualList',link:'/components/virtual-list'},
        ]
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
