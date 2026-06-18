import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Projects from './components/Projects'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
       <Home />
       <Projects />
    </>
  )
}

export default App
