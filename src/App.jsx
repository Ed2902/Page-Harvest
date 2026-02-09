import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'
import { FloatingWhatsApp } from 'react-floating-whatsapp'
import harvesImg from './assets/harves.webp'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />

      <FloatingWhatsApp
        phoneNumber='+573028583784'
        accountName='Metal Harvest'
        statusMessage='Normalmente respondemos en pocas horas'
        chatMessage='¡Hola! ¿Cómo podemos ayudarte?'
        placeholder='Escribe tu mensaje...'
        allowEsc
        allowClickAway
        notification
        notificationSound
        avatar={harvesImg}
      />
    </BrowserRouter>
  )
}

export default App
