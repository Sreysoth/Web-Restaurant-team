<<<<<<< HEAD
# Restaurant Management System — Frontend
=======
 # Restaurant Management System — Frontend
>>>>>>> 3fbded2 (Initial commit)

React + Vite frontend for the Cambodian Restaurant Management System.

## Tech Stack

- **React** `^19.2`
- **Vite** `^8.3`
- **React Router** `^8.4`
- **Ant Design** (`antd` `^6.6`, `@ant-design/icons`)
- **Tailwind CSS** `^4.3`

## Requirements

- Node.js & npm
- Running backend API server (default: `http://127.0.0.1:8000`)

## Setup & Installation

```bash
cd frontend
npm install
```

Check `frontend/.env` and make sure it points to your Laravel backend API:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

## Available Scripts

Start the development server (`http://127.0.0.1:5173`):

```bash
cd frontend
npm run dev
```

Build for production:

```bash
cd frontend
npm run build
```

Run ESLint:

```bash
cd frontend
npm run lint
```

Preview the production build:

```bash
cd frontend
npm run preview
```

## Pages & Routes

| Route | Component | Description |
| --- | --- | --- |
| `/` | `src/pages/LoginPage.jsx` | Staff/admin login |
| `/dashboard` | `src/pages/Dashboard.jsx` | Today's paid sales, order counts, available tables, recent orders |
| `/menu` | `src/pages/MenuPage.jsx` | Menu items with images, category/search filters, add/edit/delete items, and order cart |
| `/category` | `src/pages/CategoriesPage.jsx` | Create, edit, and delete food categories |
| `/table` | `src/pages/TablePage.jsx` | Manage restaurant tables and seat capacities |
| `/orders-group/order` | `src/pages/OrderPage.jsx` | View and delete orders |
| `/orders-group/order/create` | `src/pages/CreateOrderPage.jsx` | Create an order for a table and staff member |
| `/orders-group/order/:id` | `src/pages/OrderDetailPage.jsx` | View order items and update order status and `Paid`/`Unpaid` status |
| `/payment` | `src/pages/PaymentPage.jsx` | View, record, edit, and delete payments (`Cash`, `ABA`, `ACLEDA`, `KHQR`) |
| `/report` | `src/pages/ReportPage.jsx` | Daily completed payments and order summary |

## Project Structure

- `src/api/` — Fetch client and API modules (`client.js`, `categoryApi.js`, `menuApi.js`, `orderApi.js`, `paymentApi.js`, `tableApi.js`, `userApi.js`)
- `src/components/` — Shared UI components (`Navigation.jsx`, `TableCard.jsx`, `Modal.jsx`, `StatusBadge.jsx`, `ImageUpload.jsx`, `Loading.jsx`)
- `src/layouts/MainLayout.jsx` — Sidebar layout wrapper
- `src/pages/` — Application pages
