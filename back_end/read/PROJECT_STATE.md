# Project State

Last updated: 2026-08-23

## Purpose

Spring Boot e-commerce backend using MySQL, Spring Data JPA, Spring Security,
JWT authentication, optional Google OAuth2, MapStruct, and Java 21.

## Implemented functionality

- User registration at `POST /register` with server-assigned `ROLE_USER`
- Username/password login at `POST /auth/login`
- JWT authentication and safe handling of malformed tokens
- Optional Google OAuth2 login
- Admin-only product create, update, and delete
- Authenticated product listing and retrieval
- Product image storage in MySQL
- User cart endpoints:
  - `POST /cart/add`
  - `GET /cart`
  - `DELETE /cart/items/{itemId}`
  - `DELETE /cart/clear`
- Transactional checkout at `POST /orders/checkout`
- Order history and cancellation
- Atomic stock decrement and idempotency key support
- Validation and centralized JSON error responses

Search is intentionally not implemented yet, as requested.

## Configuration

Secrets are not committed. Set `DB_PASSWORD`, `JWT_SECRET`, and, when using
Google login, `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`. `DB_URL` and
`DB_USERNAME` are also configurable. The default JPA setting is `ddl-auto=none`,
so the existing database schema must already contain the required tables.

## Validation

`mvnw -DskipTests package` passes. `mvnw test` compiles successfully but the
default context test requires a reachable MySQL database and valid
`DB_PASSWORD`; configure those environment variables before running it.

## Important files

- `src/main/java/org/telusko/e_commmerce_proj/controller/Send_data.java`
- `src/main/java/org/telusko/e_commmerce_proj/controller/CartController.java`
- `src/main/java/org/telusko/e_commmerce_proj/controller/ChatBotController.java`
- `src/main/java/org/telusko/e_commmerce_proj/controller/OrderController.java`
- `src/main/java/org/telusko/e_commmerce_proj/servlet/CartService.java`
- `src/main/java/org/telusko/e_commmerce_proj/servlet/OrderService.java`
- `src/main/java/org/telusko/e_commmerce_proj/repository/Store.java`
- `src/main/resources/application.properties`

`read/PROJECT_CODE_BUNDLE.md` is the generated, redacted source bundle and
should be regenerated after meaningful source changes.
