import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from './components/navbar.jsx'
import Homepage from './components/homepage.jsx'
import Card from './components/cardsdetails.jsx'
import About from './components/about.jsx'
import Contact from './components/contact.jsx'
import Info from './components/infopage.jsx'

function App() {
  return (
    <BrowserRouter>
    <div className="bg-black min-h-screen">

      <Navbar />

      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <Homepage/>
          }
          />

        {/* DETAILS PAGE */}
        <Route
          path="/:type/:id"
          element={<Card />}
          />

        {/* About */}
        <Route
          path="/about"
          element={<About />}
          />

        {/* Contact */}
        <Route
          path="/contact"
          element={<Contact />}
          />
        {/* Info Page */}
        <Route
          path='/info/:type/:id'
          element={<Info />}
        />

      </Routes>

          </div>
    </BrowserRouter>
  )
}

export default App
