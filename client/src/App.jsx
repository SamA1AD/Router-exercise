import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Navbar from "./Navbar.jsx"
import Home from "./Home.jsx"
import Wallets from "./Wallets.jsx"
import Details from "./Details.jsx"




const App = () => {



  return (

    <div>
      <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/wallets" element={<Wallets />} />
      <Route path="/wallets/:id" element={<Details />} />
    </Routes>
  </div>
  )
}

export default App