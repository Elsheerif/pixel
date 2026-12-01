# Pixel

Pixel is a responsive online storefront built with Next.js. Browse products, categories, and brands, create an account, and manage a shopping cart connected to the Route Academy e-commerce API.

## Features

- Browse product, category, and brand listings with grid and list views
- View individual product details
- Create an account and sign in with email and password
- Add products to a personal cart, update quantities, and remove items
- Responsive pages with loading and error states

## Tech stack

- [Next.js 15](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- Client-side credential authentication with a session-scoped browser token
- [Lucide](https://lucide.dev/) icons and Radix UI primitives
- [Route Academy e-commerce API](https://ecommerce.routemisr.com/) for product, account, and cart data

## Getting started

### Prerequisites

- Node.js 20 or later
- npm

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Application routes

| Route | Description |
| --- | --- |
| `/` | Storefront home page |
| `/products` | Product catalog |
| `/products/[id]` | Product details |
| `/categories` | Category catalog |
| `/brands` | Brand catalog |
| `/cart` | Signed-in user's cart |
| `/auth/signin` | Sign-in form |
| `/auth/signup` | Account registration form |

The cart requires a signed-in session. Product, category, brand, account, and cart data are provided by the external Route Academy API, so those features depend on that service being available.

## Project structure

```text
src/
|-- app/          # App Router pages and API routes
|-- components/   # Layout, product, category, brand, and UI components
|-- contexts/     # Shared client state, including the cart
|-- helpers/      # Formatting and display helpers
|-- interfaces/   # Data interfaces
|-- services/     # External API client
`-- types/        # Shared TypeScript types
```

## Deployment

The app is configured for static export and can be deployed to GitHub Pages. Authentication and cart requests run in the browser and use the Route Academy API. The sign-in token is kept in `sessionStorage` for the current browser tab.
