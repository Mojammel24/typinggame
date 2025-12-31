import React, { useState } from 'react'
import Home from './components/Home';
import Typer from './components/Typer';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
const App = () => {
  
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/typer' element={<Typer/>}/>
    </Routes>
    </BrowserRouter>  
  )
}

export default App