import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Couverture from './pages/Couverture'
import Accueil from './pages/Accueil'
import TodoList from './pages/TodoList'
import APropos from './pages/APropos'
import Blagues from './pages/Blagues'
import Meteo from './pages/Meteo'
import { POLICE_TEXTE } from './utils/theme'

function App() {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: POLICE_TEXTE }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Couverture />} />
          <Route path="/accueil-app" element={<Accueil />} />
          <Route path="/todo" element={<TodoList />} />
          <Route path="/apropos" element={<APropos />} />
          <Route path="/blagues" element={<Blagues />} />
          <Route path="/meteo" element={<Meteo />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
