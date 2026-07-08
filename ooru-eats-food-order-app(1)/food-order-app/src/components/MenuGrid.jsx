import React, { useState } from 'react'
import { menuItems } from '../data/menuData.js'
import CategoryTabs from './CategoryTabs.jsx'
import MenuCard from './MenuCard.jsx'

export default function MenuGrid() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  // filter logic: match category (or 'All') AND match the search text
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <section id="menu" className="menu-section">
      <div className="container">
        <div className="menu-section__header">
          <h2>Our Menu</h2>
          <input
            type="text"
            placeholder="Search for idli, biryani, coffee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <CategoryTabs activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

        {filteredItems.length > 0 ? (
          <div className="menu-grid">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <p className="empty-state">No dishes match "{search}". Try another search.</p>
        )}
      </div>
    </section>
  )
}
