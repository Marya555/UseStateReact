import './App.css'

import city from './assets/city.jpg'
import Data from './components/Data'

function App() {

  return (
    <div>
      <h1>Avançando no React</h1>
      {/* Trabalhando com imagens no React */}
      <img src = {city} alt="imagem do assents"/>

      <img src="/img1.jpg" alt="Imagem em public"/>

      <Data/>
    </div>
  )
}

export default App
