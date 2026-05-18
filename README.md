# Inventory Management System API

A RESTful API built with **Node.js**, **Express**, and **MongoDB (Mongoose)** for managing product inventory. It supports full CRUD operations, advanced filtering/search, aggregation analytics, pagination, and bulk inserts.

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express v5
- **Database:** MongoDB via Mongoose
- **Environment Config:** dotenv
- **Dev Tool:** Nodemon

---

## Project Structure

```
inventory-system/
├── config/
│   └── db.js                  # MongoDB connection setup
├── controllers/
│   └── productController.js   # Route handler logic
├── models/
│   └── products.js            # Mongoose product schema
├── routes/
│   └── products.js            # API route definitions
├── postman/
│   └── MongoDB Inventory Management API.postman_collection.json
├── server.js                  # App entry point
├── package.json
└── .env                       # Environment variables (not committed)
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- MongoDB Atlas account or local MongoDB instance

### Installation

```bash
git clone https://github.com/onGod-dot/inventory-system.git
cd inventory-system
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### Running the Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server runs at `http://localhost:5000`

---

## API Endpoints

Base URL: `/api/products`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/` | Create a single or bulk products |
| `GET` | `/` | Get all products |
| `PATCH` | `/:id` | Update a product by ID |
| `DELETE` | `/:id` | Delete a product by ID |
| `GET` | `/search` | Search/filter products |
| `GET` | `/total-stock` | Get total quantity across all products |
| `GET` | `/average-price-per-category` | Get average price grouped by category |
| `GET` | `/most-expensive` | Get the most expensive product |
| `GET` | `/paginate` | Get paginated and sorted products |
| `POST` | `/bulk-insert` | Bulk insert an array of products |

---

## Product Schema

```json
{
  "name": "string (required, min 2 chars)",
  "category": "string (required)",
  "price": "number (required, >= 0)",
  "quantity": "number (default: 0, >= 0)",
  "tags": ["array of strings"],
  "createdAt": "date (auto-generated)"
}
```

---

## Search & Filter

`GET /api/products/search`

Supports the following query parameters:

| Param | Description |
|-------|-------------|
| `name` | Case-insensitive name search (regex) |
| `category` | Filter by exact category |
| `tag` | Filter by tag |
| `minPrice` | Minimum price filter |
| `maxPrice` | Maximum price filter |

Example: `GET /api/products/search?category=Electronics&minPrice=100&maxPrice=500`

---

## Pagination

`GET /api/products/paginate`

| Param | Default | Description |
|-------|---------|-------------|
| `page` | `1` | Page number |
| `limit` | `5` | Items per page |
| `sort` | `createdAt` | Field to sort by |
| `order` | `asc` | Sort order (`asc` or `desc`) |

Example: `GET /api/products/paginate?page=2&limit=10&sort=price&order=desc`

---

## Postman Collection

A ready-to-use Postman collection is included in the `postman/` folder. Import it into Postman to test all endpoints immediately.

---

## License

ISC
