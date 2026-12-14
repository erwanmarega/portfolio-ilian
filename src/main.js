import '@fontsource/tilt-neon'
import '@fontsource/anton'
import '@fontsource/pirata-one'
import '@fontsource-variable/familjen-grotesk'
import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import magnetic from './directives/magnetic'
import tilt from './directives/tilt'

createApp(App).directive('magnetic', magnetic).directive('tilt', tilt).mount('#app')
