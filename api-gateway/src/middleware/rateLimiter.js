//Sliding Window Rate Limiter Middleware

const { RATE_LIMIT } = require("../config");

const requestCounts = {}; //In-memory store for tracking request timestamps per user

const WINDOW_SIZE_MS = 60 * 1000; //For storing request in last 60 seconds only

module.exports = (req, res, next) => {
  
  if (!req.user || !req.user.id) {
    return res.status(400).json({ message: "User context missing" });
  }

  const userId = req.user.id;
  const currentTime = Date.now();

  if (!requestCounts[userId]) {
    requestCounts[userId] = [];
  }

  //Remove timestamps older than the sliding window
  requestCounts[userId] = requestCounts[userId].filter(
    (timestamp) => currentTime - timestamp < WINDOW_SIZE_MS
  );

  //Checking if user exceeded request limit
  if (requestCounts[userId].length >= RATE_LIMIT) {
    return res.status(429).json({ message: "Too many requests" });
  }

  //Updating current request timestamp
  requestCounts[userId].push(currentTime);

  next();
};