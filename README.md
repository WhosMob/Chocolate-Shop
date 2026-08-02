# 🍫 The Chocolat Shop!

A bilingual (English / Persian) chocolate shop e-commerce demo built with React. Browse handcrafted chocolates, filter by category, search, and manage your cart with a fully responsive, themeable UI.

## ✨ Features

- **Bilingual EN / FA** — full translations with automatic RTL support for Persian
- **Light / Dark mode** — theme preference saved to `localStorage`
- **Product catalog** — 12 products across 3 categories (Dark, Milk, White) with search and category filtering
- **Shopping cart** — add, remove, update quantities; persists between sessions via `localStorage`
- **Responsive layout** — desktop navbar + footer, mobile bottom navigation and sticky checkout bars
- **Accessible touch targets** — 44px minimum tap areas throughout

## 🛠 Tech Stack

- [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Zustand](https://zustand-demo.pmnd.rs/) (state management)
- [react-i18next](https://react.i18next.com/) + [i18next-browser-languagedetector](https://github.com/i18next/i18next-browser-languagedetector)
- [React Router v7](https://reactrouter.com/)
- [React Icons](https://react-icons.github.io/react-icons/)

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

## 📦 Scripts

| Command            | Description                    |
| ------------------ | ------------------------------ |
| `npm run dev`      | Start the Vite dev server      |
| `npm run build`    | Build for production           |
| `npm run preview`  | Preview the production build   |
| `npm run lint`     | Run ESLint                     |

## 🌍 Localization

- English strings: `src/locales/en/translation.json`
- Persian strings: `src/locales/fa/translation.json`

The default language is English. Switching to Persian enables RTL and applies the Vazirmatn typeface.

## 📁 Project Structure

```
src/
├── components/   # Navbar, BottomNav, Footer, ProductCard, CartItem, LanguageSwitcher
├── data/         # Product catalog
├── hooks/        # useProducts, useTheme
├── layout/       # Shared app layout
├── locales/      # en / fa translations
├── pages/        # Home, Products, ProductDetail, Cart, AboutUs
├── store/        # Zustand cart store
└── utils/        # formatPrice, cn helpers
```

## 🔑 Environment Variables

None required. The app runs out of the box.
