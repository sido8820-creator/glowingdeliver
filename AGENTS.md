# AGENTS — Glowing Delivered

Architecture and conventions guide for AI agents working in this repo.

## Project Type

TanStack Start (React, SSR-capable) deployed on Netlify. File-based routing under `src/routes/`.

## Key Directories

```
src/
  data/          Static data files (products, delivery areas, reviews, settings)
  components/    Shared UI components
  routes/        TanStack Router file-based routes
  styles.css     Global CSS (Tailwind v4 + custom variables + Google Fonts)
public/          Static assets (placeholder images, favicon)
```

## Data Layer

All data lives in `src/data/` as plain TypeScript arrays — no database. This is intentional for a small catalogue that rarely changes. To add products, edit `src/data/products.ts`.

- `products.ts` — Product catalogue (name, price in KES, category, sizes, colors, inStock)
- `delivery.ts` — Delivery areas and fees for Nairobi
- `reviews.ts` — Customer reviews with avatar initials
- `settings.ts` — Store name, WhatsApp number, M-Pesa number

## Payment & Ordering

**No Stripe or payment processing on-site.** All orders go through WhatsApp. `WhatsAppOrderButton` builds a pre-filled `wa.me` link that opens a WhatsApp chat with a formatted order message. Payment is M-Pesa only, handled offline.

The `src/lib/stripe.ts` and `src/components/BuyButton.tsx` files are stubs — do not use them.

## Routing

| Route | Purpose |
|-------|---------|
| `/` | Homepage: hero, product grid with category filter, reviews, M-Pesa banner |
| `/products/$productId` | Product detail: size/colour selection, WhatsApp order button |
| `/delivery` | Delivery areas, fees, FAQ |
| `/checkout/*` | Redirect to `/` (Stripe removed, kept for clean routing) |

## Styling Conventions

- Colour palette via CSS variables in `src/styles.css` (`--cream`, `--terracotta`, `--espresso`, etc.)
- Inline Tailwind classes use raw hex values that map to the palette (e.g. `text-[#c9714e]` = terracotta)
- `font-display` class = Playfair Display (serif, used for headings and prices)
- Body font = DM Sans (loaded from Google Fonts in `styles.css`)
- Product cards use `.product-card.animate-fade-up` with `animation-delay` stagger via nth-child CSS

## Adding Products

Edit `src/data/products.ts`. Each product needs: `id` (unique integer), `name`, `image` (path under `public/`), `description`, `shortDescription`, `price` (KES integer), `category`, optional `sizes[]`, optional `colors[]`, `inStock`.

## Non-Obvious Decisions

- WhatsApp number is stored without `+` prefix (`254796003185`) — the `wa.me` URL requires this format.
- Delivery fees for outside Nairobi are stored as `fee: 0` with the time field set to a prose note; the table renders `"Quoted on request"` when fee is 0.
- The root layout (`__root.tsx`) uses `shellComponent` (not `component`) as required by TanStack Start for the document shell (html/head/body).
- The `Footer` component is defined inline in `__root.tsx` since it is only ever used there.
