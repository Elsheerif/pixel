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
- [NextAuth.js](https://next-auth.js.org/) for credential-based authentication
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

### Configure environment variables

Create a `.env.local` file in the project root and set a secret for NextAuth:

```env
NEXTAUTH_SECRET=replace-with-a-long-random-secret
```

For production deployments, also set `NEXTAUTH_URL` to the public URL of your app. Keep secrets out of source control.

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

Deploy Pixel to a host that supports Next.js server features, such as Vercel. Configure `NEXTAUTH_SECRET` and `NEXTAUTH_URL` in the host's environment settings before deploying. The app uses server-side authentication and cart routes, which require a server-capable deployment.
