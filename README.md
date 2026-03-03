# Microservices API Gateway
A scalable API Gateway built using Node.js and Express that demonstrates production-oriented backend architecture patterns including authentication, rate limiting, load balancing, health monitoring, and observability.

This project simulates a microservices environment with multiple service instances and centralized traffic management.


## 🧠 Overview
The API Gateway acts as a single entry point for all client requests and is responsible for:

- Authentication & Authorization
- Rate Limiting
- Request Logging
- Load Balancing
- Health Monitoring
- Metrics Collection
- Centralized Error Handling

This project demonstrates how modern distributed backend systems are structured.


## 🏗 Architecture
Client → API Gateway → Microservices

The gateway routes traffic to:

- Multiple User Service instances (Round Robin load balancing)
- Order Service

It also applies middleware pipelines before forwarding requests.


## ⚙️ Core Features

### 🔐 JWT Authentication
- Verifies signed tokens
- Prevents unauthorized access
- Attaches decoded payload to request context

### 🚦 Sliding Window Rate Limiting
- Tracks request timestamps per user
- Enforces request limits within a time window
- Returns HTTP 429 when limit exceeded

### 🔄 Round Robin Load Balancing
- Distributes requests evenly across multiple service instances
- Simulates horizontal scaling

### 📊 Metrics & Observability
- Tracks total requests
- Calculates success rate
- Measures average response time
- Tracks system uptime

### ❤️ Health Monitoring
- Checks availability of dependent services
- Reports overall system health
- Supports degraded state detection

### 🛑 Centralized Error Handling
- Prevents server crashes
- Returns structured JSON errors
- Avoids stack trace leakage


## 📁 Project Structure
microservices-api-gateway/
│
├── api-gateway/
│ ├── middleware/
│ ├── services/
│ └── src/
│
├── user-service/
├── order-service/
│
├── README.md
└── .gitignore


## 🛠 Installation & Setup

### 1️⃣ Install Dependencies
cd api-gateway && npm install
cd ../user-service && npm install
cd ../order-service && npm install


### 2️⃣ Configure Environment Variables
Create `.env` inside `api-gateway/`:

PORT=4000
JWT_SECRET=your_secret_key
RATE_LIMIT=100


### 3️⃣ Run Services

#### Run User Service (multiple instances)
Windows:

set PORT=5001 && node index.js
set PORT=5003 && node index.js

#### Run Order Service
node index.js

#### Run API Gateway
cd api-gateway
node src/index.js


## 🔍 API Endpoints
| Endpoint | Description |
|----------|------------|
| GET /health | System health status |
| GET /metrics | Gateway performance metrics |
| GET /users | Load-balanced user service |
| GET /orders | Order service |


## 🔑 Example Request
curl -H "Authorization: Bearer <TOKEN>" http://localhost:4000/users


## 🧩 Design Patterns Demonstrated
- API Gateway Pattern
- Middleware Pipeline Pattern
- Reverse Proxy Pattern
- Load Balancing Strategy
- Sliding Window Algorithm
- Fault Isolation & Monitoring


## 📌 Future Improvements
- Redis-based distributed rate limiting
- Circuit Breaker implementation
- Docker containerization
- Kubernetes deployment
- Centralized logging system


## 🎯 Purpose
This project was built to understand and implement backend architectural principles commonly used in scalable distributed systems.

It focuses on clarity, modularity, and system-level thinking rather than feature-heavy application development.