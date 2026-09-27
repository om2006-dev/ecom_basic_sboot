# Enigma - Software Architecture

## 1. Overview

This project is a full-stack gaming gear e-commerce application named Enigma. It follows a layered, modular monolith architecture:

- Frontend: React + Vite + Tailwind CSS
- Backend: Spring Boot 3 + Java 21 + Spring Security + JPA
- Database: MySQL
- Auth: JWT + BCrypt + optional Google OAuth2
- AI assistant: optional Gemini / Ollama integration

The application is organized around a classic backend domain model for products, users, carts, orders, and authentication.

## 2. High-Level Architecture

```text
┌──────────────────────────────────────────────────────────────┐
│                        Client Layer                           │
│  React Frontend (Vite)                                       │
│  - Storefront pages                                          │
│  - Auth flow                                                 │
│  - Cart / checkout                                            │
│  - Admin dashboard                                           │
│  - Product detail / order history                             │
└───────────────────────┬──────────────────────────────────────┘
                        │ HTTP / REST API
                        ▼
┌──────────────────────────────────────────────────────────────┐
│                    Presentation API Layer                    │
│  Spring Boot Controllers                                     │
│  - Auth / Register / Login                                   │
│  - ProductController-like endpoints                          │
│  - CartController                                            │
│  - OrderController                                           │
│  - ChatBotController                                         │
└───────────────────────┬──────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────┐
│                 Application Service Layer                    │
│  Business logic services                                     │
│  - ProdService / Product operations                           │
│  - CartService                                               │
│  - OrderService                                              │
│  - Login_service / JwtService / MyUserDetailService          │
│  - Security filters and OAuth handlers                      │
└───────────────────────┬──────────────────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────────────────┐
│                    Domain Model Layer                       │
│  Entities / DTOs / Mappers                                   │
│  - Products, Order, Cart, User, Role                         │
│  - Cart_item, OrderItem                                      │
│  - DTO request/response records/classes                     │
│  - ProductMapper / UserMapper                                │
└───────────────────────┬──────────────────────────────────────┘
                        │ JPA / Repository
                        ▼
┌──────────────────────────────────────────────────────────────┐
│                   Persistence Layer                         │
│  Spring Data JPA repositories                                │
│  - Store, CartRepository, CartItemRepository                 │
│  - OrderRepository, Login, ...                               │
│  MySQL database                                              │
└──────────────────────────────────────────────────────────────┘
```

## 3. Frontend Architecture

The frontend is a single-page application built using React and Vite.

### Main frontend responsibilities
- Product discovery and catalog browsing
- Authentication pages (login/register)
- Cart management and checkout
- Order history and cancellation flows
- Admin dashboard for product management
- Optional AI chat widget

### Frontend structure
```text
front_end/
├── src/
│   ├── api/              # Axios clients for backend calls
│   ├── components/       # Navbar, Footer, ChatWidget, ProductCard
│   ├── context/          # AuthContext, CartContext
│   ├── pages/            # Storefront, AuthFlow, Cart, Checkout, Orders, Admin
│   ├── App.jsx          # Route setup and app shell
│   └── main.jsx         # React bootstrap
├── package.json
├── vite.config.js
└── tailwind.config.js
```

### Frontend state and API flow
- `AuthContext` manages login/session state
- `CartContext` manages cart contents and cart actions
- API modules call Spring REST endpoints using Axios
- Protected routes only render for authenticated users

## 4. Backend Architecture

The backend is a Spring Boot monolith with a clear package-based structure:

```text
back_end/src/main/java/org/telusko/e_commmerce_proj/
├── controller/          # REST controllers
├── servlet/             # Services, security config, JWT utilities
├── repository/          # JPA repositories
├── model/               # Entity classes
├── DTOs/                # Request/response contracts
├── mappers/             # Mapping logic (MapStruct)
├── filters/             # JWT filter
├── exceptions/          # Global exception handler
├── config/ or security components
└── ECommmerceProjApplication.java
```

### Key backend layers

#### Controllers
Controllers expose REST endpoints for user/customer/admin actions.
Examples:
- `CartController`
- `OrderController`
- `ChatBotController`
- `Send_data` / API endpoints for integration logic

#### Services
Application logic is implemented in service classes such as:
- `ProdService` for product catalog operations
- `OrderService` for order checkout and cancellation
- `CartService` for shopping cart workflows
- `Login_service` for authentication logic
- `JwtService` for token generation/validation
- `MyUserDetailService` for Spring Security integration

#### Security
Security is handled by `SecConfig` with:
- CSRF disabled for stateless API usage
- JWT filter added before username/password authentication
- Role-based protection
- OAuth2 login support
- BCrypt password encoding

#### Persistence
Domain entities are persisted with Spring Data JPA repositories:
- `Store` for product persistence
- `CartRepository`, `CartItemRepository`
- `OrderRepository`

## 5. Core Business Flows

### A. User Registration and Login
```text
User -> Frontend -> /register or /auth/login -> Auth controller/service
-> BCrypt password verification / JWT generation
-> Frontend stores token and uses it in subsequent API calls
```

### B. Product Catalog
```text
User -> Frontend -> GET /getall or GET /getProduct/{id}
-> ProdService -> Store repository -> MySQL Products table
-> mapper converts entity to DTO/response data
```

### C. Add to Cart and Checkout
```text
User -> Frontend -> POST /cart/add
-> CartService -> Cart + Cart_item entities
-> Order checkout -> OrderService
-> Inventory-safe validation and order creation
-> Payment/order confirmation response returned to client
```

### D. Admin Product Management
```text
Admin -> Frontend -> POST/PUT/DELETE product endpoints
-> Security checks role = ADMIN
-> ProdService saves or updates product images + metadata
-> Database persists product record
```

### E. AI Chat Assistant
```text
Authenticated user -> Frontend chat widget
-> /api/chat endpoint
-> AI service (Gemini/Ollama) for conversational assistance
-> Response streamed or returned as JSON for UI rendering
```

## 6. Domain Model

The project’s domain model revolves around an e-commerce shopping flow:

- `Products` — product catalog data
- `Gamers` / user entity — user account and role information
- `Cart` / `Cart_item` — shopping cart state
- `Order` / `OrderItem` — order fulfillment records
- `Role` — authorization model
- `OrderStatus` — lifecycle of order states

This is classic e-commerce domain modeling, with persistence mapped by JPA.

## 7. Security Architecture

The system uses layered security:

- JWT-based stateless authentication
- Spring Security filter chain
- BCrypt password hashing
- Role restrictions (`ROLE_USER`, `ROLE_ADMIN`)
- OAuth2 login integration for Google
- Protected API routes for admin operations

### Authentication flow
```text
Request -> JWTFilter -> validate bearer token -> set SecurityContext
-> controller can read current Authentication -> business logic uses username/role
```

## 8. Data Architecture

### Database
- MySQL is the primary relational datastore
- Hibernate `ddl-auto=update` is used for local development
- Product, user, cart, and order tables are managed automatically by JPA

### Data exchange style
- REST JSON payloads
- DTO-based request/response model
- JPA entities are mapped to API-specific DTOs using mappers

## 9. Deployment / Runtime Architecture

```text
Browser
  │
  ├─ Nginx serves React static files on port 80
  │
  └─ /backend/* reverse-proxy to Spring Boot on the private Compose network

       HTTP/JSON

Docker Compose
  ├─ Frontend container (Nginx)
  ├─ Backend container (Spring Boot, production profile)
  └─ MySQL container (persistent host-mounted data directory)

AWS demo option: single EC2 instance with the MySQL data directory on an
attached EBS volume.
Google OAuth provider (optional)
Ollama AI provider (optional; must be separately reachable to use chat)
```

## 10. Architectural Style

This project is best described as:

- Layered architecture
- RESTful service-oriented backend
- Monolithic application with modular packages
- JPA-based persistence
- Role-based security design

It is not a microservice system; instead, it is a single backend application that manages all core business functions in one deployable unit.

## 11. Recommended Future Improvements

If this project grows further, the following architectural upgrades would make sense:

- Split services: `ProductService`, `CartService`, `OrderService`, `AuthService`
- Introduce a dedicated `UserProfile` and `Inventory` domain module
- Add event-driven order processing
- Move image storage to cloud object storage
- Add API versioning and OpenAPI contract testing
- Add caching for product catalog queries
- Separate admin APIs and customer APIs into dedicated modules

## 12. Summary

The Enigma project is a full-stack e-commerce platform built with a clean layered architecture:

- React frontend for user experience
- Spring Boot backend for business logic and persistence
- MySQL for data storage
- JWT + Spring Security for authentication
- JPA repositories for database interaction
- DTO + mapper model for stable API contracts

This architecture is appropriate for a mid-sized e-commerce application and is easy to extend as features grow.
