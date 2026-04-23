
import './App.css'
import Footer from './Footer'
import Header from './Header'
import SobreCetrogar from './SobreCetrogar'
import Equipo from './Equipo'
import Ubicacion from './Ubicacion'
import Contactanos from './Contactanos'
import Servicios from './Servicios'
import WhatsAppButton from './WhatsAppButton'

function App() {
  

  return (
    <>
    <Header></Header>
    <main>
    <SobreCetrogar></SobreCetrogar>
    <Servicios></Servicios>
    <Equipo></Equipo>
  
      <Contactanos></Contactanos>
      <Ubicacion></Ubicacion>
      
      </main>
      <WhatsAppButton></WhatsAppButton>
      <Footer></Footer>
    </>
  )
}

export default App
