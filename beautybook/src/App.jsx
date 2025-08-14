import { NavLink, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import Booking from './pages/Booking'
import Confirmation from './pages/Confirmation'
import Admin from './pages/Admin'

export default function App() {
  return (
    <>
      <header className="header">
        <div className="container nav">
          <div className="brand">BEAUTY HOUSE </div>
          <nav className="menu">
            <NavLink to="/" end>Accueil</NavLink>
            <NavLink to="/prestations">Prestations</NavLink>
            <NavLink to="/reservation">Réserver</NavLink>
            <NavLink to="/admin">Admin</NavLink>
          </nav>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/prestations" element={<Services />} />
            <Route path="/reservation" element={<Booking />} />
            <Route path="/confirmation" element={<Confirmation />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </div>
      </main>

      <footer className="footer">
        <div className="footer_container">© {new Date().getFullYear()} BeautyBook</div>
      </footer>
    </>
  )
}
