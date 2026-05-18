import { createApp } from 'vue'
// @ts-ignore: Vue single-file component declaration
import App from './App.vue'
import ContactUs from './components/ContactUs.vue'

const app = createApp(App)

app.component("Contactus", ContactUs)

app.mount('#app')
