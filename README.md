# The GenZ Shore — E-Commerce Project (React + Node.js)

Simple full-stack e-commerce website.

- **Frontend:** React (Vite), plain CSS, responsive
- **Backend:** Node.js + Express (data saved in JSON files)

## Folder structure

```
genz-shore/
├── backend/            Node.js + Express API
│   ├── server.js
│   └── data/           products.js, orders.json, subscribers.json
└── frontend/           React app
    ├── public/images/  <- apni saari product images yahan daalo
    └── src/            App.jsx, components/, api.js, index.css
```

## Images

Apni website ki saari images (pant.jpg, shirt.jpg, perfume.jpg, belt.jpg,
watch.jpeg, shoes.jpg, jacket.jpg, combo.jpg, interface.png, shirt1.jpg,
"Korean pant.jpg", jack.jpg, hoodies.jpg, "perfume 2.jpg") ko
`frontend/public/images/` folder me copy kar do. Naam same hone chahiye.

## How to run

Do terminals kholo.

**Terminal 1 — backend**
```
cd backend
npm install
npm start
```
Server `http://localhost:5000` par chalega.

**Terminal 2 — frontend**
```
cd frontend
npm install
npm run dev
```
Browser me `http://localhost:5173` kholo.

## API

| Method | URL                 | Kaam                                   |
|--------|---------------------|----------------------------------------|
| GET    | /api/products       | Saare products (?category= &search=)   |
| GET    | /api/products/:id   | Ek product                             |
| POST   | /api/orders         | Order place karna (orders.json me save)|
| POST   | /api/subscribe      | Newsletter email save karna            |

## Features

- Products backend se aate hain, category filter aur search
- Quick view popup
- Shopping bag (refresh karne par bhi save rehta hai)
- Checkout form, order backend me save hota hai (price server par calculate hota hai)
- Newsletter subscribe
- Mobile, tablet aur desktop par responsive
