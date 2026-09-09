import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from './components/navbar.jsx'
import Homepage from './components/homepage.jsx'
import Card from './components/cardsdetails.jsx'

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

      </Routes>

          </div>
    </BrowserRouter>
  )
}

export default App
