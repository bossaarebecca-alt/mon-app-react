import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Fond from './components/Fond'
import Navbar from './components/Navbar'
import Couverture from './pages/Couverture'
import Accueil from './pages/Accueil'
import TodoList from './pages/TodoList'
import APropos from './pages/APropos'
import Blagues from './pages/Blagues'
import Meteo from './pages/Meteo'

function App() {
  return (
    <BrowserRouter>
      <Fond />
      <Navbar />
      <Routes>
        <Route path="/" element={<Couverture />} />
        <Route path="/accueil-app" element={<Accueil />} />
        <Route path="/todo" element={<TodoList />} />
        <Route path="/apropos" element={<APropos />} />
        <Route path="/blagues" element={<Blagues />} />
        <Route path="/meteo" element={<Meteo />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
