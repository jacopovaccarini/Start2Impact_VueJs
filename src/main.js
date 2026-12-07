import { createApp } from 'vue'
import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'
import App from './App.vue'
import router from './router'
import session from './session'

const app = createApp(App)

app.use(router)

app.config.globalProperties.$swal = Swal.fire.bind(Swal) // Per i messaggi a schermo
app.config.globalProperties.$session = session // Per lo storage dei dati durante la partita

app.mount('#app')

// per nascondere la barra di scorrimento laterale
document.body.style.overflow = 'hidden'
