// All menu items live here. In a real project this would come from an API,
// but for a portfolio project a static file keeps things simple to explain.

export const categories = ['Tiffin', 'Meals', 'Biryani', 'Snacks', 'Beverages', 'Sweets']

export const menuItems = [
  // ---------- Tiffin ----------
  { id: 1, name: 'Ghee Podi Idli', category: 'Tiffin', price: 60, veg: true, desc: 'Soft idlis tossed in ghee and gunpowder podi.', emoji: '🍚' },
  { id: 2, name: 'Masala Dosa', category: 'Tiffin', price: 90, veg: true, desc: 'Crispy dosa stuffed with spiced potato masala.', emoji: '🥞' },
  { id: 3, name: 'Medu Vada', category: 'Tiffin', price: 55, veg: true, desc: 'Crunchy on the outside, fluffy inside, served with sambar.', emoji: '🍩' },
  { id: 4, name: 'Ven Pongal', category: 'Tiffin', price: 65, veg: true, desc: 'Comforting rice and moong dal pongal with cashews.', emoji: '🍲' },

  // ---------- Meals ----------
  { id: 5, name: 'Veg Meals', category: 'Meals', price: 130, veg: true, desc: 'Full plate with rice, sambar, rasam, poriyal and curd.', emoji: '🍛' },
  { id: 6, name: 'Chicken Chettinad Meals', category: 'Meals', price: 190, veg: false, desc: 'Spicy Chettinad chicken curry with rice and sides.', emoji: '🍛' },
  { id: 7, name: 'Curd Rice Combo', category: 'Meals', price: 100, veg: true, desc: 'Cooling curd rice with pickle and fryums.', emoji: '🥣' },

  // ---------- Biryani ----------
  { id: 8, name: 'Chicken Biryani', category: 'Biryani', price: 220, veg: false, desc: 'Slow-cooked seeraga samba rice with tender chicken.', emoji: '🍗' },
  { id: 9, name: 'Mutton Biryani', category: 'Biryani', price: 280, veg: false, desc: 'Rich and aromatic mutton biryani, a weekend favourite.', emoji: '🍖' },
  { id: 10, name: 'Veg Biryani', category: 'Biryani', price: 160, veg: true, desc: 'Fragrant biryani loaded with fresh vegetables.', emoji: '🍚' },

  // ---------- Snacks ----------
  { id: 11, name: 'Sundal Chaat', category: 'Snacks', price: 50, veg: true, desc: 'Beach-style spiced chickpea sundal with onions and lime.', emoji: '🥗' },
  { id: 12, name: 'Bajji Platter', category: 'Snacks', price: 70, veg: true, desc: 'Mixed vegetable bajjis with coconut chutney.', emoji: '🍢' },
  { id: 13, name: 'Chicken 65', category: 'Snacks', price: 150, veg: false, desc: 'Spicy, deep-fried chicken bites, a Chennai classic.', emoji: '🍗' },

  // ---------- Beverages ----------
  { id: 14, name: 'Filter Coffee', category: 'Beverages', price: 30, veg: true, desc: 'Strong, frothy South Indian filter coffee.', emoji: '☕' },
  { id: 15, name: 'Sambaram', category: 'Beverages', price: 25, veg: true, desc: 'Spiced buttermilk with curry leaves and ginger.', emoji: '🥤' },
  { id: 16, name: 'Fresh Sugarcane Juice', category: 'Beverages', price: 40, veg: true, desc: 'Chilled sugarcane juice with a dash of lime.', emoji: '🧃' },

  // ---------- Sweets ----------
  { id: 17, name: 'Mysore Pak', category: 'Sweets', price: 45, veg: true, desc: 'Melt-in-the-mouth gram flour and ghee sweet.', emoji: '🍯' },
  { id: 18, name: 'Rava Kesari', category: 'Sweets', price: 40, veg: true, desc: 'Warm semolina kesari with cashews and saffron.', emoji: '🍮' },
]
