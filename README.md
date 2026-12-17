# 🍕 PizzaHub Client

PizzaHub is a neighborhood-focused pizza marketplace where customers discover local menu items, vendors publish their pizzas and sides, and administrators review platform activity.

This repository contains the **Next.js client and server-side API routes** for PizzaHub. It connects to MongoDB for authentication and profile data, and to a separate PizzaHub API server for menu items, users, transactions, and admin actions.

---

## ✨ Features

### 👥 Customer experience

- Browse approved menu items from local pizzerias
- Search pizzas, sides, and desserts by name or description
- Filter by location and category
- Sort by featured status or price
- Register and sign in with a customer account
- View a personalized dashboard and profile
- Update profile name and profile image

### 🍕 Vendor experience

- Register with a vendor account
- Submit menu items for administrator approval
- Manage a vendor menu
- View customer-order workspace
- Update profile and vendor subscription plan
- Switch between free and premium plan states

### 🛡️ Administrator experience

- View platform statistics
- Review recently submitted menu items
- Approve, reject, or delete menu items
- View registered customer and vendor accounts
- Block or unblock users
- Monitor transaction records

### 🔐 Authentication and security

- MongoDB-backed user registration and login
- Password hashing with bcrypt
- Signed JWT sessions stored in an HTTP-only cookie
- Role-based access for customers, vendors, and administrators
- Protected API routes with server-side role checks

---

## 🧰 Technology Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 App Router |
| UI library | React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 + custom CSS |
| Components | Base UI, shadcn-style components, Lucide icons |
| Database | MongoDB |
| Authentication | JWT (`jose`) + bcrypt |
| Charts/UI utilities | Recharts, date-fns, embla-carousel |
| Linting | ESLint 10 |

---

## 📁 Project Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── auth/                 # Register, login, logout, session, profile
│   │   ├── admin/                # Admin stats, users, menu, transactions
│   │   ├── menu-items/           # Public and vendor menu item endpoints
│   │   └── vendor/menu-items/    # Vendor-owned menu items
│   ├── admin/                    # Admin dashboard pages
│   ├── browse-menu/              # Customer menu discovery
│   ├── dashboard/                # Role-aware dashboard
│   ├── register/                 # Account registration
│   ├── sign-in/                  # Account login
│   ├── profile/                  # Profile editing
│   ├── add-menu-item/            # Vendor menu submission
│   ├── my-menu/                  # Vendor menu list
│   ├── my-orders/                # Customer order page
│   ├── customer-orders/          # Vendor order workspace
│   └── subscription/             # Vendor plan management
├── components/
│   ├── ui/                       # Reusable UI primitives
│   ├── admin-shell.tsx           # Admin navigation/layout
│   ├── browse-menu-client.tsx    # Search/filter/sort UI
│   ├── site-header.tsx           # Global navigation
│   └── site-footer.tsx           # Global footer
└── lib/
    ├── auth.ts                    # JWT session helpers
    ├── mongodb.ts                 # MongoDB connection
    ├── pizzahub-api.ts           # External API configuration
    └── utils.ts                  # Shared utilities
```

---

## 🚀 Getting Started

### 1. Requirements

- Node.js 20 or newer
- npm, pnpm, yarn, or bun
- A MongoDB database
- A running PizzaHub API server for menu, admin, and vendor operations

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
# MongoDB authentication database
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=pizzahub

# Required for signing and verifying session cookies
BETTER_AUTH_SECRET=replace-with-a-long-random-secret

# Separate PizzaHub API server
PIZZAHUB_SERVER_URL=http://localhost:7000
PIZZAHUB_API_KEY=replace-with-your-api-key
```

> ⚠️ The current authentication code reads `BETTER_AUTH_SECRET`. Use that exact variable name.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 🔧 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

---

## 🗺️ Main Routes

### Public pages

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/browse-menu` | Search and filter approved menu items |
| `/register` | Create customer or vendor account |
| `/sign-in` | Sign in to an existing account |

### Authenticated pages

| Route | Purpose |
| --- | --- |
| `/dashboard` | Role-aware customer/vendor overview |
| `/profile` | Update name and profile image |
| `/my-orders` | Customer order history workspace |
| `/my-menu` | Vendor menu items |
| `/add-menu-item` | Submit a menu item for review |
| `/customer-orders` | Vendor customer-order workspace |
| `/subscription` | Manage vendor plan |

### Administrator pages

| Route | Purpose |
| --- | --- |
| `/admin` | Platform overview |
| `/admin/users` | View and block/unblock accounts |
| `/admin/menu-items` | Approve, reject, or delete submissions |
| `/admin/transactions` | View transaction records |

---

## 🔌 API Routes

### Authentication

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Create a customer or vendor account |
| `POST` | `/api/auth/login` | Sign in and create a session cookie |
| `POST` | `/api/auth/logout` | Clear the session cookie |
| `GET` | `/api/auth/me` | Return the current session user |
| `GET` | `/api/auth/profile` | Return the current profile |
| `PATCH` | `/api/auth/profile` | Update profile or vendor plan |

### Menu items

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/menu-items` | Fetch menu items from the PizzaHub server |
| `POST` | `/api/menu-items` | Submit a vendor menu item |
| `GET` | `/api/vendor/menu-items` | Fetch the signed-in vendor's items |

### Administration

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/admin/stats` | Fetch platform statistics |
| `GET` | `/api/admin/users` | Fetch platform users |
| `PATCH` | `/api/admin/users/[id]/status` | Block or unblock a user |
| `GET` | `/api/admin/menu-items` | Fetch menu items for review |
| `PATCH` | `/api/admin/menu-items/[id]/status` | Approve or reject an item |
| `DELETE` | `/api/admin/menu-items/[id]` | Delete a menu item |
| `GET` | `/api/admin/transactions` | Fetch transaction records |   

---

## 🔄 Core Workflows

### Account registration

1. A user selects a customer or vendor role.
2. Registration validates the name, email, and password.
3. The password is hashed with bcrypt.
4. The user record is stored in MongoDB.
5. A seven-day JWT session cookie is created.

### Vendor menu submission

1. A vendor enters the item name, category, description, price, location, and image URL.
2. The client sends the data to `/api/menu-items`.
3. The route verifies that the session role is `vendor`.
4. The request is forwarded to the external PizzaHub API with the user ID and API key.
5. The item remains pending until an administrator approves it.

### Menu discovery

1. `/browse-menu` requests approved menu items from the external API.
2. The client provides text search, category filters, location filters, and sorting.
3. Featured items are prioritized by default.

### Admin moderation

1. An administrator signs in with the `admin` role.
2. Admin routes verify the session role before forwarding requests.
3. Administrators can approve, reject, delete, block, or unblock platform records.

---

## 🌐 External API Integration

The app uses `PIZZAHUB_SERVER_URL` to connect to the separate PizzaHub API server.

External API requests include:

```http
x-pizzahub-api-key: <PIZZAHUB_API_KEY>
x-user-id: <authenticated MongoDB user ID>
```

The default server URL is `http://localhost:7000`.

Make sure the external server expects the same API key and supports the routes listed above.

---

## 🏗️ Production Build

```bash
npm run build
npm run start
```

Before deploying:

- Set all required environment variables in your hosting provider
- Use a strong, unique `BETTER_AUTH_SECRET`
- Use a production MongoDB connection string
- Set `PIZZAHUB_SERVER_URL` to the deployed API server
- Configure `PIZZAHUB_API_KEY` securely
- Confirm that the external API server is reachable from the Next.js deployment

---

## 🧪 Quality Checks

Run the lint check before committing changes:

```bash
npm run lint
```

Create a production build to verify compilation:

```bash
npm run build
```

---

## 🤝 Contributing

1. Create a feature branch.
2. Make focused changes.
3. Run `npm run lint`.
4. Run `npm run build`.
5. Open a pull request with a clear summary and test notes.

---

## 📄 License

No license file is currently included in this repository. Add a license before distributing the project publicly.
