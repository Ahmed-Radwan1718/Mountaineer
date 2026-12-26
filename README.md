# Mountaineer

A single-page kitchenware storefront built with Next.js and TypeScript. Styling uses plain CSS.

## Run locally

Use Node.js 22 or 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run typecheck` and `npm run build` to check the app.

## Edit the homepage

- `app/products.ts` contains sample products, prices in EGP and image paths.
- `public/` contains generated product illustrations in WebP format.
- `app/globals.css` controls typography, colors and layouts.

The cart stores product quantities in the current browser only. There is no checkout, payment processing or order submission.
