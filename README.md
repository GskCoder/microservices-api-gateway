
# Microservices API Gateway

A scalable API Gateway built using Node.js and Express that demonstrates core backend architecture concepts including authentication, rate limiting, load balancing, health monitoring, and metrics tracking.

##  Features
- Centralized API Gateway (Reverse Proxy)
- JWT-based Authentication
- Sliding Window Rate Limiting
- Round Robin Load Balancing
- Health Check Monitoring
- Metrics & Observability
- Centralized Error Handling
- Multiple Microservices (User & Order Services)

## 🏗 Architecture
Client → API Gateway → Microservices

The API Gateway handles:
- Authentication
- Rate limiting
- Request logging
- Metrics collection
- Load balancing across service instances

## 📦 Project Structure
microservices-api-gateway/
│
├── api-gateway/
├── user-service/
├── order-service/
├── README.md
└── .gitignore

## 🛠 Setup Instructions

### 1️⃣ Install dependencies

Inside each folder:
cd api-gateway
npm install

cd ../user-service
npm install

cd ../order-service
npm install

### 2️⃣ Create `.env` inside api-gateway
PORT=4000
JWT_SECRET=your_secret_key
RATE_LIMIT=100

### 3️⃣ Run Services
Start User Service (multiple instances):
Windows:
set PORT=5001 && node index.js
set PORT=5003 && node index.js

Start Order Service:
node index.js

Start API Gateway:
cd api-gateway
node src/index.js

## 🔍 Available Endpoints
| Endpoint     | Description                  |
|--------------|------------------------------|
| GET /health  | System health check          |
| GET /metrics | Gateway metrics              |
| GET /users   | User service (Load Balanced) |
| GET /orders  | Order service                |

## Observability
- Tracks total requests
- Calculates average response time
- Monitors service health
- Logs request lifecycle

## Security
- JWT-based authentication
- Sliding window rate limiting
- Centralized error handling

##  Purpose
This project demonstrates backend architecture patterns used in production systems including:
- API Gateway Pattern
- Middleware Pipeline
- Load Balancing
- Fault Tolerance
- Observability

##  Future Improvements

- Redis-based distributed rate limiting
- Circuit breaker implementation
- Docker containerization
- Kubernetes deployment


Built for learning distributed backend architecture concepts.