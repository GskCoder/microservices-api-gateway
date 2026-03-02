//API Gateway Entry Point

const express = require("express");
const { PORT } = require("./config");
const routes = require("./routes");
const errorHandler = require("./middleware/errorHandler");
const app = express(); 

app.use(express.json());  //The middleware to parse incoming JSON requests

app.use("/", routes); //For mounting all API routes

app.use(errorHandler); //The middleware for handling all global errors

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});