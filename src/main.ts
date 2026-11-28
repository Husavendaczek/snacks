import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { CCard, CCardImage, CCardBody, CCardTitle, CButton, CCardText } from '@coreui/vue'
import '@coreui/coreui/dist/css/coreui.min.css'
import './assets/theme.css'

const app = createApp(App)

app.use(router)

app.component('CCard', CCard)
app.component('CCardImage', CCardImage)
app.component('CCardBody', CCardBody)
app.component('CCardTitle', CCardTitle)
app.component('CButton', CButton)
app.component('CCardText', CCardText)

app.mount('#app')
