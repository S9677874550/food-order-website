# 🍱 OoruEats - Food Ordering App

A responsive food ordering website built with **React + Vite**. Browse a South
Indian food menu, filter by category, search dishes, add items to a cart,
and place an order — all client-side, no backend needed.

## Tech used
- React 18 (functional components + hooks)
- React Context API for global cart state (`useState`, `useContext`, `useMemo`)
- Vite as the build tool
- Plain CSS (custom, no framework) — fully responsive with media queries

## Features
- Category tabs + live search to filter the menu
- Add to cart / increase / decrease quantity / remove item
- Slide-in cart drawer with live total price
- "Place Order" checkout flow with confirmation message
- Fully responsive: mobile, tablet, desktop
- Veg / non-veg indicator dots

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This creates a `dist/` folder with the production-ready static site.

## Deploy to Netlify

1. Push this project to a GitHub repository.
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import an
   existing project** → connect your GitHub repo.
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Click **Deploy** — done!

(Or drag-and-drop the `dist` folder directly into Netlify's dashboard for a
quick manual deploy.)

## Deploy to GitHub Pages / Vercel

Works the same way — build command `npm run build`, output folder `dist`.

## Project structure

```
src/
  components/     -> Navbar, Hero, MenuGrid, MenuCard, CategoryTabs, Cart, Footer
  context/        -> CartContext.jsx (global cart state)
  data/           -> menuData.js (menu items)
  App.jsx         -> assembles all sections
  main.jsx        -> React entry point
  index.css       -> all styling
```

## How to explain this in an interview (quick points)

- **Component-based architecture**: each UI piece (navbar, menu card, cart)
  is its own reusable component.
- **State management**: cart data lives in one place (`CartContext`) using
  React's Context API, so any component can read or update it without
  prop-drilling.
- **Derived state**: total price and total item count are calculated with
  `useMemo` instead of being stored separately, so they can never go out of
  sync with the cart.
- **Controlled inputs**: the search box is a controlled component tied to
  `useState`.
- **Responsive design**: CSS Grid/Flexbox with media queries at 960px and
  640px breakpoints for tablet and mobile.
