import Hero from "./components/Hero"
import Servicios from "./components/Servicios"
import MainLayout from "./layouts/MainLayout"

const App = () => {
  return (
    <MainLayout>
      <Hero />
      <Servicios />
    </MainLayout>
  )
}

export default App