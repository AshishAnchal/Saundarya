# Saundarya

A responsive React storefront homepage for face, body and hair care. The homepage is a client side app; it does not need Express or a database to render the product catalog and bag interactions.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build` and serve it with `npm run preview`.

## Catalog shape

The starter catalog lives in `src/data/products.js`. Each item has an `id`, `name`, `category`, `size`, `price` in INR, `image`, `alt`, and `imagePosition`. The shopping bag is kept in local storage for this homepage prototype. Connect the catalog to an API and replace the local bag state when you add inventory and checkout.

The product names and prices are starter content. The Unsplash photos are visual stand-ins; replace them with Saundarya product photography before launch.
