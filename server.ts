import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock API for the prototype
  let products = [
    { id: 1, sku: "PROD-001", name: "Caja de Clavos 2\"", category: "Ferretería", price: 15.50, stock: 120, minStock: 20 },
    { id: 2, sku: "PROD-002", name: "Martillo de Carpintero", category: "Herramientas", price: 25.00, stock: 15, minStock: 10 },
    { id: 3, sku: "PROD-003", name: "Pintura Blanca 1G", category: "Pinturas", price: 45.00, stock: 8, minStock: 15 },
  ];

  app.get("/api/products", (req, res) => {
    res.json(products);
  });

  app.post("/api/products", (req, res) => {
    const newProduct = { ...req.body, id: products.length + 1 };
    products.push(newProduct);
    res.status(201).json(newProduct);
  });

  app.get("/api/stats", (req, res) => {
    res.json({
      totalProducts: products.length,
      lowStock: products.filter(p => p.stock <= p.minStock).length,
      totalValue: products.reduce((acc, p) => acc + (p.price * p.stock), 0),
      recentMovements: [
        { id: 1, type: 'entry', product: 'Martillo', qty: 5, date: '2024-03-20' },
        { id: 2, type: 'exit', product: 'Clavos', qty: 20, date: '2024-03-21' },
      ]
    });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
