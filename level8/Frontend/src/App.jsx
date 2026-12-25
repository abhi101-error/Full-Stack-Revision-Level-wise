import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../Pagegs/Home'
import Singup from '../Pagegs/Singup'
import Navbar from '../Pagegs/Navbar'
import Footer from '../Pagegs/Footer'

const App = () => {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path='/signup' element={<Singup/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App