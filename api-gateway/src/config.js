require("dotenv").config();

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined in environment variables");
}

module.exports = {
  PORT: process.env.PORT || 4000,
  RATE_LIMIT: parseInt(process.env.RATE_LIMIT) || 100,
  JWT_SECRET: process.env.JWT_SECRET,
};