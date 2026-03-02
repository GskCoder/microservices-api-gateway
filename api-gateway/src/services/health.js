//Health Monitoring Service

const axios = require("axios");

//Backend services to monitor
const services = {
  "user-service-5001": "http://localhost:5001",
  "user-service-5003": "http://localhost:5003",
  "order-service": "http://localhost:5002",
};

async function checkHealth() {
  const results = {};
  let overallStatus = "UP";

  //Performing parallel health checks
  await Promise.all(
    Object.entries(services).map(async ([name, url]) => {
      try {
        //Ideally services expose their own /health endpoint
        await axios.get(url, { timeout: 2000 });
        results[name] = "UP";
      } catch (error) {
        results[name] = "DOWN";
        overallStatus = "DEGRADED";
      }
    })
  );

  return {
    status: overallStatus,
    services: results,
  };
}

module.exports = { checkHealth };