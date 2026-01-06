const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

const products = [
  { id: 1, name: "Milk", price: 1.2, quantity: 20 },
  { id: 2, name: "Bread", price: 0.6, quantity: 35 },
  { id: 3, name: "Cheese", price: 4.5, quantity: 10 },
  { id: 4, name: "Butter", price: 2.8, quantity: 15 },
  { id: 5, name: "Eggs", price: 3.0, quantity: 30 },
  { id: 6, name: "Apple", price: 0.5, quantity: 50 },
  { id: 7, name: "Banana", price: 0.7, quantity: 40 },
  { id: 8, name: "Chicken", price: 6.2, quantity: 12 },
  { id: 9, name: "Rice", price: 2.1, quantity: 25 },
  { id: 10, name: "Oil", price: 5.0, quantity: 18 }
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Məhsul tapılmadı" });
  }

  res.json(product);
});

app.listen(PORT, () => {
  console.log(`Server işləyir: http://localhost:${PORT}`);
});
