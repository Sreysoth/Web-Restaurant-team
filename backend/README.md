# Restaurant Management System — Backend

Laravel REST API backend for the Cambodian Restaurant Management System.

## Tech Stack

- **PHP** `^8.3`
- **Laravel Framework** `^13.17`
- **Laravel Sanctum** `^4.0` (API token authentication)
- **Database**: MySQL (default local `.env`) or PostgreSQL (via root `docker-compose.yml`)

## Requirements

- PHP 8.3+
- Composer
- MySQL (or Docker)

## Setup & Installation

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Configure your database settings in `backend/.env` (for example, MySQL):

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=restuarant
DB_USERNAME=root
DB_PASSWORD=rootpassword
```

Run migrations and seeders:

```bash
php artisan migrate --seed
```

To re-run only the menu items seeder (for example, after updating food image URLs):

```bash
php artisan db:seed --class=MenuItemSeeder
```

## Running the Server

```bash
cd backend
php artisan serve
```

The API will be available at `http://127.0.0.1:8000` (all API routes are prefixed with `/api`).

If routes or configuration are cached, clear caches with:

```bash
php artisan optimize:clear
```

## Running Tests

```bash
cd backend
php artisan test
```

## Project Structure

- `app/Http/Controllers/` — API controllers (`AuthController`, `CategoryController`, `MenuItemController`, `OrderController`, `OrderItemController`, `PaymentController`, `TableController`, `user_loginController`, `ImageController`, `R2FileController`, `NotificationController`)
- `app/Models/` — Eloquent models (`User` using `user_login` table, `Category`, `MenuItem`, `RestaurantTable`, `Order`, `OrderItem`, `Payment`)
- `database/migrations/` — Database schema migrations
- `database/seeders/` — Seeders (`DatabaseSeeder`, `UserSeeder`, `CategorySeeder`, `MenuItemSeeder`, `RestaurantTableSeeder`, `OrderSeeder`, `OrderItemSeeder`, `PaymentSeeder`)
- `routes/api.php` & `routes/apis/` — API route definitions

## Main API Endpoints

All endpoints below are prefixed with `/api`:

| Resource | Endpoints | Notes |
| --- | --- | --- |
| **Auth** | `POST /register`, `POST /login`, `GET /me`, `POST /logout` | Sanctum bearer token auth |
| **Users** | `GET /users`, `POST /users`, `PUT /users/{id}`, `DELETE /users/{id}` | Stored in `user_login` table |
| **Categories** | `GET /categories`, `GET /categories/{id}`, `POST /categories`, `PUT /categories/{id}`, `DELETE /categories/{id}` | Menu categories |
| **Menu Items** | `GET /menuItems`, `GET /menuItems/{id}`, `POST /menuItems`, `PUT /menuItems/{id}`, `DELETE /menuItems/{id}` | Supports search, sort, and image URLs |
| **Tables** | `GET /tables`, `POST /tables`, `PUT /tables/{id}`, `DELETE /tables/{id}` | Restaurant tables (`available`, `occupied`, `reserved`) |
| **Orders** | `GET /order`, `GET /order/{id}`, `POST /order`, `PUT /order/{id}`, `DELETE /order/{id}` | Syncs `payments` table when marked `Paid`/`Unpaid` |
| **Order Items** | `GET /orderItem`, `GET /orderItem/{id}`, `POST /orderItem`, `PUT /orderItem/{id}`, `DELETE /orderItem/{id}` | Line items belonging to an order |
| **Payments** | `GET /payment`, `GET /payment/{id}`, `POST /payment`, `PUT /payment/{id}`, `DELETE /payment/{id}` | Methods: `Cash`, `ABA`, `ACLEDA`, `KHQR`; auto-generates `TXN-...` IDs and syncs parent order status |
| **Files / Mail** | `POST /images`, `DELETE /images/{filename}`, `POST /r2/files`, `GET /r2/files/{name}`, `POST /send-mail` | Image/file storage and email notification |
