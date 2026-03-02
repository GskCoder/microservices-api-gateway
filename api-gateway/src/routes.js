//API Gateway Routing Layer

const express = require("express");
const logger = require("./middleware/logger");
const auth = require("./middleware/auth");
const rateLimiter = require("./middleware/rateLimiter");
const metrics = require("./services/metrics");
const healthService = require("./services/health");
const { createProxyMiddleware } = require("http-proxy-middleware");

const router = express.Router();

router.use(logger); // global request logger


router.get("/metrics", (req, res) => {
  res.json(metrics.getMetrics());   // Metrics endpoint for monitoring traffic statistics
});

router.get("/health", async (req, res) => {
  const health = await healthService.checkHealth(); //Health check endpoint to verify service availability
  res.json(health);
});


router.use(auth);  // authentication and rate limiting middleware
router.use(rateLimiter);

// Using Round Robin Load Balancing for User Service
const userServiceInstances = [
  "http://localhost:5001",
  "http://localhost:5003",
];

let currentIndex = 0;

function getNextUserService() {
  const target = userServiceInstances[currentIndex];
  currentIndex = (currentIndex + 1) % userServiceInstances.length;
  return target;
}


// Proxy /users requests to selected user-service instance
router.use("/users", (req, res, next) => {
  const target = getNextUserService();

  createProxyMiddleware({
    target,
    changeOrigin: true,
  })(req, res, next);
});


router.use(
  "/orders",
  createProxyMiddleware({
    target: "http://localhost:5002",
    changeOrigin: true,
  })
);

module.exports = router;


