# Foodpanda Backend API Documentation

This backend powers the Foodpanda clone project. Below is a detailed list of all available API endpoints, their methods, authentication requirements, and descriptions.

---

## User Routes

| Method | Path                | Auth | Description                             |
| ------ | ------------------- | ---- | --------------------------------------- |
| POST   | /signup             | No   | Register a new user                     |
| POST   | /login              | No   | User login                              |
| POST   | /logout             | User | User logout (clears token)              |
| GET    | /me                 | User | Get current user profile                |
| POST   | /checkout           | User | Place an order and clear cart           |
| POST   | /track              | User | Track an order by ID or tracking number |
| POST   | /add-to-cart        | User | Add a product to user's cart            |
| GET    | /get-cart/:userId   | User | Get all items in user's cart            |
| DELETE | /remove-from-cart   | User | Remove a product from user's cart       |
| GET    | /products           | No   | Get all products                        |
| GET    | /products/:id       | No   | Get product details by ID               |
| GET    | /category/:category | No   | Get products by category                |
| GET    | /featured           | No   | Get featured products                   |
| GET    | /my-orders          | User | Get all orders for current user         |
| DELETE | /cart/:userId/clear | User | Clear all items in user's cart          |

---

## Admin Routes

| Method | Path             | Auth         | Description                        |
| ------ | ---------------- | ------------ | ---------------------------------- |
| POST   | /signup          | No           | Register a new admin               |
| POST   | /login           | No           | Admin login                        |
| GET    | /orders          | User + Admin | Get all orders (with stats)        |
| PATCH  | /orders/:orderId | User + Admin | Update order status                |
| PATCH  | /products/:id    | User + Admin | Update product details             |
| GET    | /me              | User + Admin | Get current admin profile          |
| GET    | /products        | User + Admin | Get all products (admin view)      |
| POST   | /create-product  | User + Admin | Create a new product (with images) |

---

## Project Structure

- `index.js`: Entry point for the backend server
- `config/`: Database connection and configuration files
- `controllers/`: Route controllers for admin and user
- `middleware/`: Authentication, validation, and upload middleware
- `models/`: Mongoose models for User, Product, and Order
- `routes/`: Express route definitions for admin and user
- `uploads/`: Uploaded images and files
- `utills/`: Utility functions

## Setup

1. Install dependencies:
   ```sh
   npm install
   ```
2. Configure your environment variables and database connection in `config/connectDb.js`.
3. Start the backend server:
   ```sh
   node index.js
   ```

## Notes

- Ensure MongoDB is running before starting the backend.
- Uploaded images are stored in the `uploads/` directory.
