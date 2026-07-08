import React from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { totalItems, setIsCartOpen } = useCart()

  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <a href="#top" className="navbar__logo">
          🍱 <span>Ooru</span>Eats
        </a>

        <nav className="navbar__links">
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#footer">Contact</a>
        </nav>

        <button
          className="navbar__cart-btn"
          onClick={() => setIsCartOpen(true)}
          aria-label="Open cart"
        >
          🧺 Cart
          {totalItems > 0 && <span className="badge">{totalItems}</span>}
        </button>
      </div>
    </header>
  )
}
