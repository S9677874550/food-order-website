import React from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function MenuCard({ item }) {
  const { cart, addToCart, increaseQty, decreaseQty } = useCart()

  // check if this item is already in the cart, and if so, how many
  const cartItem = cart.find((i) => i.id === item.id)

  return (
    <div className="menu-card">
      <div className="menu-card__top">
        <span className="menu-card__emoji">{item.emoji}</span>
        <span className={`veg-dot ${item.veg ? 'veg' : 'non-veg'}`} title={item.veg ? 'Veg' : 'Non-veg'} />
      </div>

      <h3>{item.name}</h3>
      <p className="menu-card__desc">{item.desc}</p>

      <div className="menu-card__footer">
        <span className="menu-card__price">₹{item.price}</span>

        {!cartItem ? (
          <button className="btn btn--small" onClick={() => addToCart(item)}>
            Add
          </button>
        ) : (
          <div className="qty-control">
            <button onClick={() => decreaseQty(item.id)} aria-label="Decrease quantity">−</button>
            <span>{cartItem.qty}</span>
            <button onClick={() => increaseQty(item.id)} aria-label="Increase quantity">+</button>
          </div>
        )}
      </div>
    </div>
  )
}
