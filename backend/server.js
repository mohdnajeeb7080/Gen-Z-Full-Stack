const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const products = require("./data/products");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// ---- chhota helper: JSON file me data save/read karne ke liye ----
function readFile(name) {
  const file = path.join(__dirname, "data", name);
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf-8") || "[]");
}

function writeFile(name, data) {
  const file = path.join(__dirname, "data", name);
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// ---- GET /api/products?category=Fashion&search=shirt ----
app.get("/api/products", (req, res) => {
  const { category, search } = req.query;
  let list = products;

  if (category && category !== "All") {
    list = list.filter((p) => p.category === category);
  }
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }
  res.json(list);
});

// ---- GET /api/products/:id ----
app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// ---- POST /api/orders ----
// Total price server par calculate hota hai, taaki koi frontend se price change na kar sake
app.post("/api/orders", (req, res) => {
  const { items, customer } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Your bag is empty." });
  }
  if (!customer || !customer.name || !customer.phone || !customer.address) {
    return res.status(400).json({ message: "Please fill name, phone and address." });
  }
  if (!/^\d{10}$/.test(customer.phone)) {
    return res.status(400).json({ message: "Phone number must be 10 digits." });
  }

  let total = 0;
  const orderItems = [];
  for (const item of items) {
    const product = products.find((p) => p.id === item.id);
    const qty = Number(item.qty);
    if (!product || !qty || qty < 1) {
      return res.status(400).json({ message: "Invalid item in bag." });
    }
    total += product.price * qty;
    orderItems.push({ id: product.id, name: product.name, price: product.price, qty });
  }

  const orders = readFile("orders.json");
  const order = {
    orderId: "GZ" + Date.now(),
    customer,
    items: orderItems,
    total,
    date: new Date().toISOString()
  };
  orders.push(order);
  writeFile("orders.json", orders);

  res.status(201).json({ message: "Order placed!", orderId: order.orderId, total });
});

// ---- POST /api/subscribe ----
app.post("/api/subscribe", (req, res) => {
  const { email } = req.body;

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ message: "Please enter a valid email." });
  }

  const list = readFile("subscribers.json");
  if (list.includes(email.toLowerCase())) {
    return res.status(409).json({ message: "You are already subscribed." });
  }
  list.push(email.toLowerCase());
  writeFile("subscribers.json", list);

  res.status(201).json({ message: "Thanks for subscribing!" });
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
