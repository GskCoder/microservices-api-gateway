//Order Microservice

const express = require("express");

const app = express();
const PORT = 5002;

app.use(express.json());

//Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "UP" });
});

//Orders endpoint
app.get("/orders", (req, res) => {
  res.json([
    { orderId: 101, item: "Laptop", amount: 75000 },
    { orderId: 102, item: "Phone", amount: 30000 },
  ]);
});

app.listen(PORT, () => {
  console.log(`Order Service running on port ${PORT}`);
});