# RV Nutrifoods store: React + Express + Neon + Redis + Razorpay

Requires Node.js 18+. Neon, Redis, and Razorpay **test** keys are required only when starting the backend.

## Frontend-only development

The storefront can be run without starting the Express server:

    npm install
    npm run dev

The current frontend uses `src/data/productService.js` for local product and category data, the existing product descriptions/images, and clearly labeled development preview prices. Cart and wishlist state persist in browser local storage. Checkout, authentication, admin, order creation, and payment are informational/disabled in this mode; no API request, real order, or payment is made by the active storefront.

The Express integration remains in `src/store/api.js` and the existing account, checkout, and admin modules for later backend work. When re-enabling it, replace the product service's local source and reconnect those routes deliberately.

The `/api` Vite proxy is opt-in. To enable it later in PowerShell, set `$env:VITE_ENABLE_API_PROXY='true'` before `npm run dev`.

## Backend development (when ready)

Backend setup requires a Neon database, Redis, and Razorpay **test** keys:

    cd server
    npm install
    cp .env.example .env     # fill in your values
    npm run seed             # tables, products, admin. Add demo sales: npm run seed -- --demo
    npm start

In a second terminal, from the project root:

    npm install
    npm run dev

The storefront routes include `/`, `/shop`, `/products`, `/products/:slug`, `/categories`, `/categories/:slug`, `/cart`, `/wishlist`, `/checkout`, and informational account/support pages. Account, admin, order, and payment actions become available only after their backend integrations are deliberately enabled.

Before going live
- Set real prices in Admin > Products (the seeded ones are placeholders).
- Delete demo sales: `delete from orders where demo;`
- In Razorpay add a webhook to https://YOUR-DOMAIN/api/webhooks/razorpay for `payment.captured`, and enable automatic capture.
- Serve dist/ and /api from one domain, with all other paths falling back to index.html.
