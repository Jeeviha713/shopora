# 🛍 Meesho E-Commerce Dashboard

A full-stack MERN e-commerce dashboard inspired by Meesho, featuring role-based access for Admin, Owner, and Client users.

---

## 🚀 Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React 18 + Vite + React Router v6 |
| Backend    | Node.js + Express.js              |
| Database   | MongoDB + Mongoose                |
| Auth       | JWT + bcryptjs                    |
| Uploads    | Multer (local `/uploads` folder)  |

---

## 📁 Project Structure

```
meesho-dashboard/
├── backend/
│   ├── controllers/         # (logic is inline in routes for simplicity)
│   ├── middleware/
│   │   ├── auth.js          # JWT verify + role guard
│   │   └── upload.js        # Multer config
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Cart.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── orders.js
│   │   ├── cart.js
│   │   └── admin.js
│   ├── uploads/             # Static image storage (auto-created)
│   ├── server.js
│   ├── seed.js              # Seeds admin user
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ProductCard.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── ToastContext.jsx
    │   ├── pages/
    │   │   ├── Landing.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── owner/
    │   │   │   ├── AddProduct.jsx
    │   │   │   ├── MyProducts.jsx
    │   │   │   └── Orders.jsx
    │   │   ├── client/
    │   │   │   ├── Products.jsx
    │   │   │   ├── MyOrders.jsx
    │   │   │   └── Cart.jsx
    │   │   └── admin/
    │   │       ├── Users.jsx
    │   │       ├── Products.jsx
    │   │       ├── Orders.jsx
    │   │       └── Carts.jsx
    │   ├── utils/
    │   │   └── api.js        # Axios instance with JWT interceptor
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    └── vite.config.js
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB running locally (or a MongoDB Atlas URI)

### 1. Clone & Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment

Edit `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/meesho_dashboard
JWT_SECRET=meesho_super_secret_jwt_key_2024
```

### 3. Seed Admin User

```bash
cd backend
npm run seed
```

This creates: `admin@gmail.com` / `admin@123`

### 4. Start the Backend

```bash
cd backend
npm run dev     # with nodemon (auto-restart)
# or
npm start       # plain node
```

### 5. Start the Frontend

```bash
cd frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 👥 User Roles

| Role   | Credentials              | Access                                      |
|--------|--------------------------|---------------------------------------------|
| Admin  | admin@gmail.com / admin@123 | Users, All Products, All Orders, All Carts |
| Owner  | Self-register (role: Owner) | Add Products, My Products, Orders          |
| Client | Self-register (role: Client) | Browse Products, My Orders, Cart          |

---

## 🔑 API Endpoints

### Auth
| Method | Route               | Description        |
|--------|---------------------|--------------------|
| POST   | /api/auth/register  | Register new user  |
| POST   | /api/auth/login     | Login + get JWT    |

### Products
| Method | Route                | Auth    | Description           |
|--------|----------------------|---------|-----------------------|
| GET    | /api/products        | Any     | Get all products      |
| GET    | /api/products/my     | Owner   | Get owner's products  |
| POST   | /api/products        | Owner   | Add product           |
| PUT    | /api/products/:id    | Owner   | Update product        |
| DELETE | /api/products/:id    | Owner   | Delete product        |

### Orders
| Method | Route              | Auth   | Description                 |
|--------|--------------------|--------|-----------------------------|
| POST   | /api/orders        | Client | Place order                 |
| GET    | /api/orders/my     | Client | Get client's orders         |
| DELETE | /api/orders/:id    | Client | Delete order                |
| GET    | /api/orders/owner  | Owner  | Get orders for owner's products |

### Cart
| Method | Route                      | Auth   | Description       |
|--------|----------------------------|--------|-------------------|
| GET    | /api/cart                  | Client | Get cart          |
| POST   | /api/cart/add              | Client | Add to cart       |
| DELETE | /api/cart/item/:productId  | Client | Remove from cart  |
| POST   | /api/cart/buy/:productId   | Client | Buy now from cart |

### Admin
| Method | Route              | Auth  | Description      |
|--------|--------------------|-------|------------------|
| GET    | /api/admin/users   | Admin | All users        |
| GET    | /api/admin/products| Admin | All products     |
| GET    | /api/admin/orders  | Admin | All orders       |
| GET    | /api/admin/carts   | Admin | All carts        |

---

## ✨ Features

- **JWT Authentication** — Tokens stored in localStorage, auto-attached via Axios interceptor. 401 responses auto-logout.
- **Role-Based Guards** — Frontend `ProtectedRoute` + backend `requireRole` middleware.
- **Image Uploads** — Multer stores images in `backend/uploads/`, served statically.
- **Stock Management** — Orders atomically deduct product quantity. Prevents over-ordering with client-side + server-side validation.
- **Cart → Order Flow** — Buy Now moves cart item to orders and clears it from cart.
- **Toast Notifications** — Global toast system for success/error/info feedback.
- **Responsive Design** — Mobile-friendly grid layouts and adaptive navbar.
- **Meesho-Inspired UI** — Pink/purple palette, Syne + DM Sans typography, card-based product layout.

---

## 🎨 Design Decisions

- **Color palette:** `#f43397` (Meesho pink) + `#7b2ff7` (purple accent)
- **Typography:** Syne (headings, bold UI) + DM Sans (body text)
- **Product cards:** Hover zoom on image, stock badge, quantity stepper
- **Admin dashboard:** Stats cards + data tables with gradient headers
- **Empty states:** Friendly icons + contextual CTAs

---

## 📝 Notes

- The `backend/uploads/` folder is created automatically by Multer on first upload.
- For production, replace `localStorage` JWT storage with httpOnly cookies.
- For production image hosting, swap Multer local storage for S3/Cloudinary.
- Admin cannot be self-registered — only seeded via `npm run seed`.
