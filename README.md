# e-plantShopping — Paradise Nursery

A React shopping application for the IBM Developing Front-End Apps with React final project. Built from the IBM Skills Network e-plantShopping starter repository.

## Features

- Landing page with a nursery background, company introduction, and Get Started button.
- Thirty plant cards in five categories, with photos, names, descriptions, and prices.
- Shared navigation for Home, Plants, and Cart, including the total plant count.
- Redux Toolkit cart slice with add, remove, and quantity update actions.
- Add buttons become disabled while a plant is in the cart, and become available after removal.
- Cart quantities, individual subtotals, and the order total update together.
- Continue Shopping returns to the catalogue. Checkout displays a Coming Soon message.
- Responsive layouts and keyboard-accessible controls.

## Run locally

```bash
npm ci
npm run dev
```

## Build and deployment

```bash
npm run build
```

The production files are generated in `docs/`. Configure GitHub Pages to deploy from the `main` branch and `/docs` folder. The Vite base path is `/e-plantShopping/`.

## Main files

`src/App.jsx`, `src/AboutUs.jsx`, `src/App.css`, `src/ProductList.jsx`, `src/CartSlice.jsx`, `src/CartItem.jsx`, `src/store.js`, and `src/main.jsx`.

## Credits

Starter code and catalogue image references: IBM Skills Network. Changes complete the shopping cart, responsive layout, and deployment configuration. The project retains the starter repository's Apache 2.0 license. This is a coursework demonstration; checkout does not process payments.
