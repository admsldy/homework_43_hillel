import './App.css'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router'
import { Home } from './components/Home'
import { About } from './components/About'
import { Contacts } from './components/Contacts'

function App() {

  return (
    <BrowserRouter>
      <div>
        <nav>
          <ul>
            <li><NavLink to="/" className="navlink">Головна</NavLink></li>
            <li><NavLink to="/about" className="navlink">Про нас</NavLink></li>
            <li><NavLink to="/contacts" className="navlink">Контакти</NavLink></li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
