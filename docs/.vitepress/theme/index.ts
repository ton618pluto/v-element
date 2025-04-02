import DefaultTheme from 'vitepress/theme'
import '../../../src/styles/index.css'
import { ElementPlusContainer } from '@vitepress-demo-preview/component'
import '@vitepress-demo-preview/component/dist/style.css'
import {library} from '@fortawesome/fontawesome-svg-core'
import {fas} from '@fortawesome/free-solid-svg-icons'
library.add(fas)
import './custom.css'

export default {
    ...DefaultTheme,
    enhanceApp({ app }) {
      app.component('demo-preview', ElementPlusContainer)
    }
  }