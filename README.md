# 📡 Real-Time Notification Service

A production-style real-time notification backend built using **Node.js, Express, PostgreSQL, and Server-Sent Events (SSE)**.

This system demonstrates how to build a **persistent, replay-capable, subscription-aware event streaming service** similar to:

- 🔔 Notification centers  
- 📊 Real-time dashboards  
- 📰 Live feeds  
- 📈 Stock tickers  
- 🧾 Activity streams  
---
## 🚀 Key Features

- Real-time streaming using Server-Sent Events (SSE)
- Persistent event storage in PostgreSQL
- Event replay using `Last-Event-ID`
- Channel-based subscription model
- Subscription validation before streaming
- Periodic heartbeat to prevent connection timeout
- Paginated event history endpoint
- Active connections tracking
- Fully containerized using Docker Compose
- Indexed database queries for replay performance
---

## 🏗️ Architecture Overview
Client (Browser / curl)
│
▼
Express Server
│
├── In-memory Connection Manager
│
└── PostgreSQL
├── events
└── user_subscriptions

### Design Principles
- **Persistence First** – Events are saved before broadcasting  
- **Replay Support** – Clients can resume from last received event  
- **Subscription Enforcement** – Users only receive authorized channels  
- **Containerized Deployment** – One-command setup  

---
## 🗄️ Database Schema

### events

| Column      | Type      | Description |
|------------|-----------|------------|
| id         | BIGSERIAL | Unique event ID |
| channel    | VARCHAR   | Channel name |
| event_type | VARCHAR   | Event type |
| payload    | JSONB     | Event data |
| created_at | TIMESTAMPTZ | Creation timestamp |

**Index:** `(channel, id)`

---
### user_subscriptions

| Column   | Type    | Description |
|----------|---------|------------|
| user_id  | INTEGER | User ID |
| channel  | VARCHAR | Channel name |
| created_at | TIMESTAMPTZ | Subscription time |

**Primary Key:** `(user_id, channel)`

---
## 🐳 Running the Project

### Prerequisites

- Docker
- Docker Compose

### Start the Application

```bash
docker-compose up --build

Application will be available at:

http://localhost:8080
🔔 Publish Event

POST /api/events/publish

{
  "channel": "demo-channel",
  "eventType": "SYSTEM_ALERT",
  "payload": {
    "message": "Hello World"
  }
}

Response:

202 Accepted
📡 Stream Events (SSE)

GET

/api/events/stream?userId=1&channels=demo-channel

SSE Format:

id: 10
event: SYSTEM_ALERT
data: {"message":"Hello World"}
🔁 Replay Support

Reconnect with:

Last-Event-ID: 10

The server will:

Fetch events with id > 10

Stream missed events

Resume live updates

💓 Heartbeat

Every 30 seconds:

: heartbeat

Prevents proxy or load balancer timeouts.

📜 Event History
GET /api/events/history?channel=demo-channel&limit=5

Optional:

afterId=<eventId>
➕ Subscribe to Channel
POST /api/events/channels/subscribe
{
  "userId": 1,
  "channel": "demo-channel"
}
➖ Unsubscribe
POST /api/events/channels/unsubscribe
🔎 Active Connections
GET /api/events/active-connections

Response:

{
  "activeConnections": 2
}
🧠 What This Project Demonstrates

Real-time backend architecture

Persistent event streaming design

Event replay implementation

Long-lived HTTP connection management

Database indexing strategy

Dockerized deployment

Production-style API structure

 👨‍💻 Tech Stack

Node.js

Express

PostgreSQL

Docker

Server-Sent Events (SSE)


---

