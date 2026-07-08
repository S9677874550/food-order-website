import React, { createContext, useContext, useState, useMemo } from 'react'

// 1. Create the context object
const CartContext = createContext(null)

// 2. Provider component - holds the actual cart state and logic
export function CartProvider({ children }) {
  // cart = array of { id, name, price, image, qty }
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  function addToCart(item) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        // item already in cart -> just bump the quantity
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        )
      }
      // new item -> add it with qty 1
      return [...prev, { ...item, qty: 1 }]
    })
    setIsCartOpen(true) // open the drawer so the user sees what they added
  }

  function increaseQty(id) {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
    )
  }

  function decreaseQty(id) {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0) // remove item completely if qty hits 0
    )
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((i) => i.id !== id))
  }

  function clearCart() {
    setCart([])
  }

  // derived values, recalculated only when cart changes (useMemo = performance optimization)
  const totalItems = useMemo(
    () => cart.reduce((sum, i) => sum + i.qty, 0),
    [cart]
  )
  const totalPrice = useMemo(
    () => cart.reduce((sum, i) => sum + i.qty * i.price, 0),
    [cart]
  )

  const value = {
    cart,
    addToCart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// 3. Custom hook so components just call useCart() instead of useContext(CartContext)
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside a CartProvider')
  return ctx
}
