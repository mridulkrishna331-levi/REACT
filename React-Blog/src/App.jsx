import React, { Component } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Component/Home'
import Bollywood from './Component/Bollywood'
import Hollywood from './Component/Hollywood'
import Technology from './Component/Technology'
import Fitness from './Component/Fitness'
import Food from './Component/Food'
import Navbar from './Component/Navbar'



const App = () => {
  return (
    <div>
      
      <BrowserRouter>
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bollywood" element={<Bollywood />} />
          <Route path="/hollywood" element={<Hollywood />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/fitness" element={<Fitness />} />
          <Route path="/food" element={<Food />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App