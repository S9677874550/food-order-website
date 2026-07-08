import React from 'react'
import { categories } from '../data/menuData.js'

export default function CategoryTabs({ activeCategory, setActiveCategory }) {
  return (
    <div className="tabs">
      <button
        className={`tabs__pill ${activeCategory === 'All' ? 'active' : ''}`}
        onClick={() => setActiveCategory('All')}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          className={`tabs__pill ${activeCategory === cat ? 'active' : ''}`}
          onClick={() => setActiveCategory(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
