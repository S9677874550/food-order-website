import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import MenuGrid from './components/MenuGrid.jsx'
import About from './components/About.jsx'
import Cart from './components/Cart.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <MenuGrid />
      <About />
      <Footer />
      <Cart />
    </div>
  )
}
