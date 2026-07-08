import React, { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function Cart() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
    totalPrice,
    totalItems,
  } = useCart()

  const [orderPlaced, setOrderPlaced] = useState(false)

  function handleCheckout() {
    setOrderPlaced(true)
    clearCart()
    // reset back to normal cart view after a few seconds
    setTimeout(() => setOrderPlaced(false), 4000)
  }

  return (
    <>
      {/* dark overlay behind the drawer, clicking it closes the cart */}
      {isCartOpen && <div className="overlay" onClick={() => setIsCartOpen(false)} />}

      <aside className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-drawer__header">
          <h3>Your Order</h3>
          <button className="close-btn" onClick={() => setIsCartOpen(false)} aria-label="Close cart">
            ✕
          </button>
        </div>

        {orderPlaced ? (
          <div className="order-placed">
            <span className="order-placed__emoji">✅</span>
            <h4>Order placed!</h4>
            <p>Your food is on its way. Vanakkam and enjoy your meal!</p>
          </div>
        ) : cart.length === 0 ? (
          <div className="cart-empty">
            <span>🍽️</span>
            <p>Your cart is empty. Go add something tasty!</p>
          </div>
        ) : (
          <>
            <div className="cart-drawer__items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <span className="cart-item__emoji">{item.emoji}</span>
                  <div className="cart-item__info">
                    <p className="cart-item__name">{item.name}</p>
                    <p className="cart-item__price">₹{item.price} x {item.qty} = ₹{item.price * item.qty}</p>
                  </div>
                  <div className="qty-control">
                    <button onClick={() => decreaseQty(item.id)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => increaseQty(item.id)}>+</button>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)} aria-label="Remove item">
                    🗑
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-drawer__footer">
              <div className="cart-total">
                <span>Total ({totalItems} items)</span>
                <strong>₹{totalPrice}</strong>
              </div>
              <button className="btn btn--primary btn--full" onClick={handleCheckout}>
                Place Order
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
