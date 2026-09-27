# Enigma — E-Commerce Engine & Storefront

![Java 21](https://img.shields.io/badge/Java-21-orange?logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.1-brightgreen?logo=springboot)
![Spring Security](https://img.shields.io/badge/Spring%20Security-JWT%20%2B%20OAuth2-green?logo=springsecurity)
![Google GenAI](https://img.shields.io/badge/Google%20GenAI-Gemini%20API-blue?logo=google)
![MySQL](https://img.shields.io/badge/MySQL-8.4-blue?logo=mysql)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Docker](https://img.shields.io/badge/Docker-Multi--Stage%20Compose-2496ED?logo=docker)

Enigma is a full-stack tactical gaming gear e-commerce platform engineered with a **Spring Boot 3.5 (Java 21)** REST API backend and a **React 18 / Vite** frontend. The system implements production-grade security, transactional consistency, AI-powered customer assistance, and containerized deployment.

---

## 🌟 Key Highlights & Engineering Features

### 🔐 Google OAuth2 & Stateless JWT Security
- **Dual Authentication Vectors:** Supports standard username/password authentication (BCrypt strength 10) and seamless Google OAuth2 sign-in.
- **Stateless Architecture:** Configured with `SessionCreationPolicy.STATELESS`. Incoming requests pass through a custom `JWTFilter` validating HMAC-SHA signed claims and injecting authorization context.
- **Role-Based Access Control (RBAC):** Fine-grained method and URL-level security distinguishing customer operations (`ROLE_USER`) from catalog management (`ROLE_ADMIN`).

### ⚡ Transactional Checkout with Idempotency Controls
- **Idempotency Safeguards:** Checkout operations accept a client-generated `idempotencyKey` scoped to the authenticated user (`findByUserAndIdempotencyKey`). Duplicate or re-transmitted requests safely return the confirmed order without double-charging or corrupting state.
- **ACID Transaction Boundaries:** Wrapped under `@Transactional` with atomic database-level stock decrements (`Store.decrementStock`) to prevent race conditions and overselling under concurrent load.
- **Inventory Restoration:** Order cancellations atomically restore inventory stock levels.

### 🤖 Dedicated Google GenAI Assistant Service
- **Intelligent Shopping Assistant:** Encapsulated in a dedicated backend service (`AiAssistantService`) leveraging the official Google GenAI Java SDK (`gemini-1.5-flash`).
- **System Prompt & Input Validation:** Enforces strict persona guidelines via system prompt configuration, input sanitization, and length bounds checking, accompanied by an intelligent rule-based fallback engine.

### 🐳 Multi-Stage Docker Builds & Decoupled Persistence
- **Optimized Multi-Stage Builds:**
  - **Backend:** Stage 1 builds with `eclipse-temurin:21-jdk-alpine`; Stage 2 packages into a minimal `eclipse-temurin:21-jre-alpine` runtime running as an unprivileged user (`10001:10001`).
  - **Frontend:** Stage 1 compiles React assets via Node.js; Stage 2 serves static artifacts using Nginx Alpine with built-in reverse proxying.
- **Decoupled Persistence:** Docker Compose manages the full stack with decoupled volume mounting (`.docker/mysql`), ensuring database persistence across container lifecycles.

---

## 📁 Repository Structure

```text
.
├── back_end/                         # Spring Boot 3.5.1 Microservice (Java 21)
│   ├── src/main/java/org/telusko/e_commmerce_proj/
│   │   ├── controller/               # REST Endpoints (Cart, Order, Store, ChatBot)
│   │   ├── servlet/                  # Business & Security Services (Order, Cart, JWT, OAuth2, GenAI)
│   │   ├── filters/                  # JWT Authentication Filter
│   │   ├── model/                    # JPA Entities (Gamers, Products, Order, Cart)
│   │   ├── repository/               # Spring Data JPA Repositories
│   │   ├── DTOs/                     # Request & Response Records / DTOs
│   │   ├── mappers/                  # MapStruct Entity-DTO Mappers
│   │   └── exceptions/               # Centralized Global Exception Handler
│   ├── src/main/resources/           # application.properties & SQL schemas
│   ├── Dockerfile                    # Multi-stage Java 21 build
│   └── pom.xml                       # Maven dependencies & build configuration
├── front_end/                        # React 18 + Vite Web Application
│   ├── src/api/                      # Axios clients with JWT Bearer interceptors
│   ├── src/components/               # UI components (Navbar, CartDrawer, ChatWidget, etc.)
│   ├── src/context/                  # AuthContext & CartContext
│   ├── src/pages/                    # Storefront, Checkout, Orders, Admin Dashboard
│   ├── Dockerfile                    # Multi-stage Node + Nginx build
│   └── vite.config.js                # Vite dev server & proxy rules
├── docker-compose.yml                # Full-stack container orchestration
├── INTEGRATION_PLAN.md               # API contracts and frontend integration specs
├── SOFTWARE_ARCHITECTURE.md          # Architectural patterns and system flow
└── README.md                         # Project documentation
```

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Java 21, Spring Boot 3.5.1, Spring Security, Spring Data JPA, Hibernate, JJWT 0.12.6, Google GenAI SDK, MapStruct, Lombok |
| **Frontend** | React 18, Vite, React Router 6, Axios, Tailwind CSS, Lucide Icons |
| **Database** | MySQL 8.4 (InnoDB, ACID compliant) |
| **DevOps & Containers** | Docker, Docker Compose, Multi-stage builds, Nginx Reverse Proxy |
| **Documentation & Quality** | OpenAPI / Swagger 3 (`/swagger-ui.html`), JUnit 5, Spring Security Test |

---

## 🚀 Quickstart Guide

### Prerequisites
- **Java 21** & **Maven 3.9+** (or use included `./mvnw`)
- **Node.js 18+** & **npm**
- **MySQL 8+** (or Docker)

---

### Option A: Run with Docker Compose (Recommended)

1. **Clone the repository:**
   ```bash
   git clone https://github.com/om2006-dev/ecom_basic_sboot.git
   cd ecom_basic_sboot
   ```

2. **Configure environment variables:**
   ```powershell
   Copy-Item .env.example .env
   # Update MYSQL_PASSWORD, MYSQL_ROOT_PASSWORD, and JWT_SECRET in .env
   ```

3. **Start the complete stack:**
   ```powershell
   docker compose up --build -d
   ```
   - **Frontend & App:** `http://localhost`
   - **Backend API Docs (Swagger):** `http://localhost/backend/swagger-ui/index.html`

---

### Option B: Run Locally for Development

#### 1. Start the Backend (Spring Boot)

Ensure MySQL is running and the `spring_security` database exists.

```powershell
cd back_end
.\mvnw.cmd spring-boot:run
```
The API server starts at `http://localhost:8080`.

#### 2. Start the Frontend (React + Vite)

In a separate terminal:

```powershell
cd front_end
npm install
npm run dev
```
The application will be accessible at `http://localhost:3000`.

---

## ⚙️ Environment Configuration

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `DB_URL` | MySQL JDBC connection string | `jdbc:mysql://localhost:3306/spring_security` |
| `DB_USERNAME` | Database username | `root` |
| `DB_PASSWORD` | Database password | `your_secure_password` |
| `JWT_SECRET` | 256-bit Base64-encoded secret key for signing JWTs | `local-development-only-change-before-deploy-32` |
| `GEMINI_API_KEY` | Google Gemini API Key for AI Assistant | `AIzaSy...` *(Optional)* |
| `GOOGLE_CLIENT_ID` | Google OAuth2 Client ID | `your-google-client-id` *(Optional)* |
| `GOOGLE_CLIENT_SECRET` | Google OAuth2 Client Secret | `your-google-client-secret` *(Optional)* |
| `FRONTEND_URL` | Frontend origin URL for CORS and OAuth redirect | `http://localhost:3000` |
| `OAUTH_REDIRECT_URI` | Google OAuth authorized redirect URI | `http://localhost:3000/backend/login/oauth2/code/google` |

---

## 📡 REST API Reference

### 🔓 Public Endpoints
- `POST /auth/login` — Authenticate with username & password; returns JWT token.
- `POST /register` — Register a new gamer customer account.
- `GET /oauth2/authorization/google` — Initiate Google OAuth2 login flow.
- `GET /v3/api-docs` & `/swagger-ui.html` — Interactive OpenAPI documentation.

### 🛡️ Authenticated Customer Endpoints (`ROLE_USER` / `ROLE_ADMIN`)
- `GET /getall` — Retrieve product catalog.
- `GET /getProduct/{id}` — Get single product details and image.
- `GET /search?keyword=...` — Search products by title, description, or category.
- `GET /cart` — View user's persistent cart.
- `POST /cart/add` — Add item to cart.
- `DELETE /cart/items/{itemId}` — Remove item from cart.
- `DELETE /cart/clear` — Empty current cart.
- `POST /orders/checkout` — Execute transactional checkout with `idempotencyKey`.
- `GET /orders/history` — Fetch user's past orders and statuses.
- `POST /orders/{orderId}/cancel` — Cancel pending order and restore stock.
- `POST /api/chat` — Query the Google GenAI shopping assistant.

### 👑 Admin Management Endpoints (`ROLE_ADMIN`)
- `POST /addProduct` — Create new catalog item with multipart image upload.
- `PUT /update/{id}` — Modify existing product details and inventory.
- `DELETE /delete/{id}` — Remove product from catalog.

---

## 🧪 Testing & Verification

Execute the backend test suite:
```powershell
cd back_end
.\mvnw.cmd test
```

Build and validate frontend production bundle:
```powershell
cd front_end
npm run build
```

---

## 🔒 Security & Best Practices

- **Never Commit Secrets:** Sensitive keys and credentials are read strictly from environment variables.
- **Non-Root Containers:** Backend Docker runtime executes under an unprivileged user (`USER 10001:10001`).
- **Database Safety:** MySQL port `3306` is unexposed on the host in production Compose setups.
