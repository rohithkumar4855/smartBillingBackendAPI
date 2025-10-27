import express from "express";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";
dotenv.config();
const app = express();

app.use(express.json());

// Routes
app.use("/api/products", productRoutes);
app.use("/api/products/:storeId", productRoutes);
app.use("/api/products/details/:productId", productRoutes);
app.use("/api/products/:productId", productRoutes);
app.use("/api/products/stock/:productId", productRoutes);

app.use("/api/invoices", invoiceRoutes);
app.get("/api/invoices/:invoiceId", invoiceRoutes);
app.get("/api/invoices/:invoiceId/pdf", invoiceRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("🚀 Product API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
