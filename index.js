import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let drinks = [
  { id: 1, name: "Cucumber Lemonade", price: 25, stock: 20 },
  { id: 2, name: "Mango Shake", price: 45, stock: 12 },
  { id: 3, name: "Buko Pandan", price: 35, stock: 8 },
];

let orders = [];
let nextOrderId = 1;

// GET /drinks (with optional ?maxStock= filter)
app.get("/drinks", (req, res) => {
  if (req.query.maxStock !== undefined && req.query.maxStock !== "") {
    const maxStock = Number(req.query.maxStock);
    if (Number.isNaN(maxStock)) {
      return res.status(400).json({ error: "maxStock must be a valid number" });
    }
    return res.status(200).json(drinks.filter((d) => d.stock <= maxStock));
  }
  res.status(200).json(drinks);
});

// GET /drinks/:id
app.get("/drinks/:id", (req, res) => {
  const id = Number(req.params.id);
  const target = drinks.find((d) => d.id === id);

  if (!target) {
    return res.status(404).json({ error: "Drink not found" });
  }

  res.status(200).json(target);
});

// POST /orders
app.post("/orders", (req, res) => {
  const id = Number(req.body.id);
  const qty = Number(req.body.qty);
  const target = drinks.find((d) => d.id === id);

  if (!target) {
    return res.status(404).json({ error: "drink id not found." });
  }

  if (!Number.isInteger(qty) || qty <= 0) {
    return res.status(400).json({ error: "quantity must be greater than 0" });
  }

  if (qty > target.stock) {
    return res.status(400).json({ error: "not enough stock" });
  }

  target.stock -= qty;

  const order = {
    orderId: nextOrderId++,
    drinkId: target.id,
    drinkName: target.name,
    qty,
    unitPrice: target.price,
    total: target.price * qty,
  };

  orders.push(order);

  res.status(201).json({
    order,
    remainingStocks: target.stock,
  });
});

// GET /orders (with optional ?drinkId= filter)
app.get("/orders", (req, res) => {
  if (req.query.drinkId !== undefined && req.query.drinkId !== "") {
    const drinkId = Number(req.query.drinkId);
    return res.status(200).json(orders.filter((o) => o.drinkId === drinkId));
  }

  res.status(200).json(orders);
});

app.post("/drinks", (req, res) => {
  const { name, price, stock } = req.body;

  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ error: "name cannot be empty and include letters only " })
  }

  if (Number.isNaN(price) || price <= 0) {
    return res.status(400).json({ error: "Price must be a valid number greater than 0" })
  }

  if (!Number.isInteger(stock) || stock < 0) {
    return res.status(400).json({ error: "stock must be a valid whole number 0 or greater" })
  }

  const nextId = drinks.length > 0 ? Math.max(...drinks.map((d) => d.id)) + 1 : 1;
  const nextItem = { id: nextId, name: name, price: price, stock: stock };

  drinks.push(nextItem);

  res.status(201).json("item added");
})

app.patch(`/drinks/:id`, (req, res) => {
  const id = Number(req.params.id);
  const target = drinks.find((d) => d.id === id);


  if (req.body.price !== undefined) {
    const newPrice = Number(req.body.price);
    
    if (Number.isNaN(newPrice) || newPrice <= 0) {
      return res.status(400).json({ error: "price must be greater than 0" });
    }

    target.price = newPrice;
  }

  if (req.body.stock !== undefined) {
    const newStock = Number(req.body.stock);
    console.log(newStock);
    if (!Number.isInteger(newStock) || newStock < 0) {
      return res.status(400).json({ error: "Stock must be a whole number of 0 or more" });
    }

    target.stock = newStock;
  }

  res.status(200).json(target);

});

app.listen(PORT, () => {
  console.log(`MD Refreshments server running at http://localhost:${PORT}`);
});