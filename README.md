# ALISHOP.E

A premium men's fashion e-commerce frontend built with React, Tailwind CSS, and Stripe-ready checkout.

---

## Tech stack

- **React** (latest, with Vite)
- **JavaScript** (no TypeScript)
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Context API** for state (Cart, Products, Auth)
- **Axios** / **Fetch** for API (services layer)
- **Stripe** (frontend integration; backend creates Checkout Session)
- **Responsive** (mobile, tablet, desktop)

---

## Installation

### Prerequisites

- Node.js 18+ and npm

### Steps

1. Clone or download the project and open a terminal in the project root.

2. Install dependencies:

   ```bash
   npm install
   ```

3. (Optional) Create a `.env` file for API and Stripe:

   ```env
   VITE_API_URL=http://localhost:5000
   ```

   If you skip this, the app runs in **demo mode**: checkout simulates success and redirects to the success page without calling a backend.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Run commands

| Command           | Description                |
|------------------|----------------------------|
| `npm run dev`     | Start dev server (Vite)    |
| `npm run build`   | Production build          |
| `npm run preview` | Preview production build  |
| `npm run lint`    | Run ESLint                |

---

## Dependencies

### Production (exact from package.json)

| Package             | Version   | Purpose                     |
|---------------------|-----------|-----------------------------|
| `react`             | ^19.2.0   | UI library                  |
| `react-dom`         | ^19.2.0   | React DOM renderer          |
| `react-router-dom`  | ^7.13.1   | Routing                     |
| `axios`             | ^1.13.6   | HTTP client (API layer)     |
| `@stripe/stripe-js` | ^8.9.0    | Stripe.js (Checkout)        |

### Dev dependencies

| Package                  | Version   | Purpose              |
|--------------------------|-----------|----------------------|
| `vite`                   | ^7.3.1    | Build tool           |
| `@vitejs/plugin-react`   | ^5.1.1    | React + Vite         |
| `tailwindcss`            | ^3.4.19   | CSS framework        |
| `postcss`                | ^8.5.8    | CSS pipeline         |
| `autoprefixer`           | ^10.4.27  | CSS prefixes         |
| `eslint`                 | ^9.39.1   | Linting              |
| `@eslint/js`             | ^9.39.1   | ESLint config        |
| `eslint-plugin-react-hooks`    | ^7.0.1    | React hooks rules    |
| `eslint-plugin-react-refresh`  | ^0.4.24   | Fast refresh         |
| `globals`                | ^16.5.0   | ESLint env           |
| `@types/react`           | ^19.2.7   | React types          |
| `@types/react-dom`       | ^19.2.3   | React DOM types      |

---

## Project structure (final)

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── ProductCard.jsx
│   ├── ProductCardSkeleton.jsx
│   ├── ProductGrid.jsx
│   ├── CartItem.jsx
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Modal.jsx
│   ├── Loader.jsx
│   └── ProtectedRoute.jsx
├── pages/
│   ├── Home.jsx
│   ├── Shop.jsx
│   ├── ProductDetail.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── CheckoutSuccess.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Profile.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── NotFound.jsx
│   └── index.js
├── layout/
│   └── MainLayout.jsx
├── context/
│   ├── CartContext.jsx    # Cart state + localStorage sync
│   ├── ProductsContext.jsx
│   └── AuthContext.jsx
├── services/
│   ├── api.js
│   └── stripe.js
├── hooks/
│   ├── useLocalStorage.js
│   └── index.js           # Re-exports: useCart, useAuth, useProducts, useLocalStorage
├── utils/
│   ├── index.js
│   └── constants.js
├── assets/
├── App.jsx
├── main.jsx
└── index.css
```

---

## Features

- **Home**: Hero, Featured, Best Sellers, New Arrivals, promo banner, category tiles, newsletter.
- **Shop**: Product grid, search, filters (category, price, size), sort, pagination (8 per page).
- **Product detail**: Image gallery (main + thumbnails), size selector, quantity, add to cart, description, reviews, related products.
- **Cart**: Item list, quantity controls, remove, total; dynamic updates via Context; persisted in `localStorage`.
- **Checkout**: Customer & address form, order summary, Stripe Checkout (redirect or demo success).
- **Auth**: Login, Register; AuthContext; **Protected routes** (e.g. Profile requires login).
- **Profile**: Order history, profile details, addresses (mock).
- **About** / **Contact**: Content and contact form.
- **404**: Not Found page.

## UX

- **Loading skeletons**: ProductCardSkeleton on Shop and Home grids.
- **Page transitions**: Fade-in on route change (MainLayout + key).
- **Hover animations**: Cards, buttons, nav links (Tailwind transitions).
- **Responsive**: Mobile-first; Navbar mobile menu; Shop filters drawer; grid breakpoints.

---

## Stripe integration

- Frontend calls your backend to create a [Stripe Checkout Session](https://stripe.com/docs/payments/checkout).
- Set `VITE_API_URL` to your backend. Backend should expose e.g. `POST /api/create-checkout-session` with body `{ items, customerEmail, shippingAddress }` and return `{ url }` (Stripe Checkout URL).
- If `VITE_API_URL` is not set, clicking “Pay with Stripe” simulates success and redirects to `/checkout/success`.

---

## License

Private / project use.
