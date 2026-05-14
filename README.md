# 🛍 Brand Ecommerce Website

A modern, fully responsive **ecommerce frontend** built with **React.js** and **React Router DOM**.  
This project replicates the experience of professional platforms like Amazon, Daraz, and Alibaba.

---

## ✨ Features

### 🏠 Home Page
- Hero banner with category sidebar and user join/login block
- Live countdown deals & offers timer
- Home & outdoor and electronics product grids
- Supplier quote inquiry form (controlled)
- Recommended items grid
- Extra services section
- Suppliers by region

### 🛒 Products Page
- Grid / List view toggle
- Sidebar filters: Brand, Feature, Price Range, Condition, Rating
- Active filter tag chips with individual remove and Clear All
- `useMemo` optimized filtering
- Sorting (Featured, Price Low–High, Price High–Low)
- Pagination system
- Add to cart from listing

### 📄 Product Detail Page
- Dynamic routing with `useParams` (`/product/:id`)
- Clickable thumbnail gallery
- Tiered pricing table
- Tabbed description / reviews / shipping / about seller
- Supplier info card
- Related products grid
- You may like sidebar

### 🔐 Authentication
- Login and Signup on a single `/auth` page (tab switcher)
- Form validation with descriptive error messages
- Success popup with auto-dismiss
- Connected to `AuthContext` (global user state)
- SectionMain **Join now** → `/auth?mode=signup`
- SectionMain **Log in** → `/auth?mode=login`
- Header shows user initial + Logout when signed in

### 🛍 Cart
- Quantity management per item
- Remove / Save for later
- Order summary: subtotal, discount, tax, total
- Coupon input
- Checkout button
- Payment icons
- Saved for later section
- Trust badges

---

## 🗂 Folder Structure

\`\`\`
src/
├── App.jsx
├── App.css
├── main.jsx
├── context/
│   ├── CartContext.jsx
│   └── AuthContext.jsx
├── data/
│   └── products.js
├── components/
│   ├── Header/
│   ├── Navbar/
│   ├── Footer/
│   ├── SectionMain/
│   ├── SectionSale/
│   ├── SectionGrid/
│   ├── SectionHome/
│   ├── ElectronicsSection/
│   ├── SectionInquiry/
│   ├── RecommendedItems/
│   ├── SectionService/
│   ├── SectionSuppliers/
│   └── SectionNewsletter/
└── pages/
    ├── Home/
    ├── Products/
    ├── ProductDetail/
    ├── Cart/
    └── Auth/
\`\`\`

---

## 🚀 Getting Started

### 1. Clone Repository

```bash
git clone https://github.com/ayeshaa007/Ecommerce-Website-Frontened.git
```

### 2. Navigate to Project Folder

```bash
cd brand-ecommerce
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

### 5. Open in Browser

```bash
http://localhost:5173
```

---

## 🧭 Routes

| Route | Page |
|-------|------|
| `/` | Home |
| `/products` | Product Listing |
| `/product/:id` | Product Detail |
| `/cart` | Shopping Cart |
| `/auth` | Login / Signup |

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| React.js 18 | UI framework |
| React Router DOM 6 | Client-side routing |
| Context API | Global state (cart + auth) |
| CSS3 | Component-scoped styling |
| Vite 5 | Build tool & dev server |

---

## 🔮 Future Improvements

- Backend API (Node.js/Express)
- Firebase authentication
- Payment gateway (Stripe)
- Mobile responsive design
- Dark mode
- Admin dashboard
- Order management
- Product reviews

---

## 👩‍💻 Author

**Ayesha**  
BS Computer Science Student  
Frontend Development Intern
