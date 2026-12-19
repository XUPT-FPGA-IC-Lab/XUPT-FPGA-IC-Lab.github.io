import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import '@fontsource-variable/noto-sans-sc'
import '@fontsource-variable/ibm-plex-sans'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './custom.css'
import NavLogo from './NavLogo.vue'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-title-before': () => h(NavLogo)
    })
  }
}
