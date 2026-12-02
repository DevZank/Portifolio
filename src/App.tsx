import Header from "./components/Header/Header"
import Carrossel from "./components/Carrossel/Carrossel"
import Hero from "./components/Hero/Hero"
import Explorar from "./components/Explorar/Explorar"

function App() {
  return (
    <main>
      <Header />
      <Carrossel />
      <Hero />
      <Explorar />
      <div className="background"><img src="./background.jpg" alt="Background" /></div>
    </main>
  )
}

export default App
