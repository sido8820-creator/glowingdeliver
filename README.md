# Glowing Delivered

A Kenyan fashion e-commerce storefront for **Glowing Delivered** — selling shoes, clothes, jewellery, and bags with same-day delivery across Nairobi. Ordering is done via WhatsApp and payment via M-Pesa; there is no on-site payment processing.

## Key Technologies

- **TanStack Start** — full-stack React meta-framework with file-based routing
- **TanStack Router** — type-safe client-side routing
- **Tailwind CSS v4** — utility-first styling
- **Vite** — build tool
- **Netlify** — hosting and serverless functions

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`.

To use Netlify-specific features locally (functions, edge, etc.):

```bash
netlify dev --port 8889
```

## Ordering Flow

1. Customer browses products and clicks **Order via WhatsApp**
2. A pre-filled WhatsApp message (product, size, colour) opens in the customer's WhatsApp app
3. The store owner confirms availability and delivery fee via WhatsApp chat
4. Customer sends M-Pesa payment to `0796003185`
5. Rider dispatches same-day within Nairobi
