import Cabecalho from './component/Cabecalho'
import IlusaoVisual from './component/IlusaoVisual'
import Rodape from './component/Rodape'
import Foto from  './assets/imagem.jpg'

function App() {
  return (
    <div>
      <Cabecalho />
      <IlusaoVisual />  <img src={Foto} alt="Projeto de Portfólio" />

      <Rodape />
    </div>
  )
}

export default App
