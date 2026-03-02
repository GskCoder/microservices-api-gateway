//User Microservice

const express = require("express");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());

//Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "UP", port: PORT });
});

//Users endpoint
app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Gaurav" },
    { id: 2, name: "Satyam" },
  ]);
});

app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});