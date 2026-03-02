//Metrics Service

const startTime = Date.now();

let metrics = {
  totalRequests: 0,
  successfulRequests: 0,
  failedRequests: 0,
  totalResponseTime: 0,
};

//Function for recording request statistics after response is completed
function recordRequest(statusCode, responseTime) {
  metrics.totalRequests++;
  metrics.totalResponseTime += responseTime;

  if (statusCode >= 200 && statusCode < 400) {
    metrics.successfulRequests++;
  } else {
    metrics.failedRequests++;
  }
}

//Function that returns aggregated metrics snapshot
function getMetrics() {
  const averageResponseTime =
    metrics.totalRequests === 0
      ? 0
      : metrics.totalResponseTime / metrics.totalRequests;

  return {
    totalRequests: metrics.totalRequests,
    successfulRequests: metrics.successfulRequests,
    failedRequests: metrics.failedRequests,
    averageResponseTimeMs: Number(averageResponseTime.toFixed(2)),
    uptimeSeconds: Math.floor((Date.now() - startTime) / 1000),
  };
}

module.exports = {
  recordRequest,
  getMetrics,
};