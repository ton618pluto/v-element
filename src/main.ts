// import './assets/main.css'
import './styles/index.css'
import {library} from '@fortawesome/fontawesome-svg-core'
import {fas} from '@fortawesome/free-solid-svg-icons'
// import {FontAwesomeIcon} from '@fortawesome/vue-fontawesome'
import { createApp } from 'vue'
import App from './App.vue'
// import App from './App2.vue'

library.add(fas)

// console.log(App.render?.toString())

createApp(App)
// .component('font-awesome-icon',FontAwesomeIcon)
.mount('#app')
