//Request Logging Middleware

const metrics = require("../services/metrics");

module.exports = (req, res, next) => {
  const startTime = Date.now();

  //Triggering after response is sent
  res.on("finish", () => {
    const duration = Date.now() - startTime;
    const timestamp = new Date().toISOString();

    console.log(
      `[${timestamp}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
    );

    //Record metrics for monitoring
    metrics.recordRequest(res.statusCode, duration);
  });

  next();
};