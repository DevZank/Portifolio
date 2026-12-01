import Header from "./components/Header/Header"
import Carrossel from "./components/Carrossel/Carrossel"

function App() {
  return (
    <main>
      <Header />
      <Carrossel />
      <div className="background"><img src="./background.jpg" alt="Background" /></div>
    </main>
  )
}

export default App
