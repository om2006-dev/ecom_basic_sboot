# ENIGMA E-COMMERCE: COMPREHENSIVE BACKEND & FRONTEND INTEGRATION PLAN

> **System Overview:**
> - **Backend:** Spring Boot 3.5.1 (Java 21), Spring Data JPA, Spring Security (Stateless JWT + Google OAuth2), MySQL, Google GenAI SDK.
> - **Frontend:** Stitch Design System ("Enigma" - Dark Stealth Luxury Aesthetic, TailwindCSS, Material Symbols, Outfit / Inter / JetBrains Mono typography).
> - **Backend Authority:** The backend is the absolute source of truth. All API contracts, security rules, DTOs, and controllers are preserved without modification.

---

## 1. Complete API Integration Map

| Method | Endpoint | Authentication | Role | Request Body / Params / Parts | Expected Response | Frontend Component / Page | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **POST** | `/auth/login` | Public (`permitAll`) | None | **JSON Body:**<br>`LoginReqDTO`<br>- `username`: String (required)<br>- `password`: String (required) | **200 OK:**<br>`LoginRespDTO`<br>`{ "token": "..." }`<br><br>**400 Bad Request:**<br>`{ "status": 400, "message": "..." }` | `enigma_auth_flow`<br>(Login View) | Ready to Integrate |
| **POST** | `/register` | Public (`permitAll`) | None | **JSON Body:**<br>`RegisterReqDTO`<br>- `username`: String (3-50 chars)<br>- `password`: String (6-100 chars)<br>- `role`: Role enum (server overrides to `ROLE_USER`) | **201 Created:**<br>`UserRespDTO`<br>`{ "id": 1, "username": "...", "role": "ROLE_USER" }`<br><br>**400 Bad Request:**<br>`{ "status": 400, "errors": { ... } }` | `enigma_auth_flow`<br>(Register View) | Ready to Integrate |
| **GET** | `/oauth2/authorization/google` | Public (OAuth2 Redirect) | None | Browser navigation initiation | **302 Redirect** to Google OAuth, then redirects back to backend `/login/oauth2/code/google`, and finally redirects to:<br>`http://localhost:3000/oauth-success?token=<JWT_TOKEN>` | `enigma_auth_flow`<br>("Google Protocol" button) | Ready to Integrate |
| **GET** | `/getall` | JWT Required (`Bearer`) | `ROLE_USER`, `ROLE_ADMIN` | None | **200 OK:**<br>`List<Products>`<br>`[`<br>&nbsp;&nbsp;`{`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"id": 1,`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"name": "...",`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"description": "...",`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"price": 249.00,`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"quantity": 10,`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"date": "23-08-2026",`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"available": true,`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"imageName": "keyboard.png",`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"imageType": "image/png",`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"image": "<Base64_String>"`<br>&nbsp;&nbsp;`}`<br>`]` | `all_gear_enigma_listing`<br>`enigma_storefront`<br>`enigma_command_admin_dashboard` | Ready to Integrate |
| **GET** | `/getProduct/{id}` | JWT Required (`Bearer`) | `ROLE_USER`, `ROLE_ADMIN` | **Path Variable:**<br>`id`: Integer (Product ID) | **200 OK:**<br>`Products` Entity (with Base64 `image`, `imageType`, `price`, `quantity`, etc.)<br><br>**404 Not Found:**<br>Empty body | `enigma_pro_headset_details`<br>`admin_gear_management` (Edit Mode) | Ready to Integrate |
| **GET** | `/search` | JWT Required (`Bearer`) | `ROLE_USER`, `ROLE_ADMIN` | **Query Parameter:**<br>`keyword`: String (e.g. `?keyword=head`) | **200 OK:**<br>`List<ResponseProdDTO>`<br>`[`<br>&nbsp;&nbsp;`{`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"id": 1,`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"name": "...",`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"description": "...",`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"price": 189.00,`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"quantity": 5,`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"date": "23-08-2026",`<br>&nbsp;&nbsp;&nbsp;&nbsp;`"available": true`<br>&nbsp;&nbsp;`}`<br>`]`<br>*(Note: No image bytes in search response)* | `all_gear_enigma_listing`<br>(Search Bar) | Ready to Integrate |
| **POST** | `/addProduct` | JWT Required (`Bearer`) | `ROLE_ADMIN` | **Multipart Form-Data:**<br>- `product`: JSON Part (`CreateProdDTO`)<br>&nbsp;&nbsp;- `name`: String (3-200)<br>&nbsp;&nbsp;- `description`: String (max 2000)<br>&nbsp;&nbsp;- `price`: BigDecimal (>0.01, 8.2 digits)<br>&nbsp;&nbsp;- `quantity`: Integer (min 1)<br>&nbsp;&nbsp;- `date`: LocalDate (`dd-MM-yyyy`)<br>&nbsp;&nbsp;- `available`: Boolean<br>- `file`: Binary file (`MultipartFile`) | **201 Created:**<br>`ResponseProdDTO`<br>`{ "id": 1, "name": "...", "description": "...", "price": 249.00, "quantity": 10, "date": "...", "available": true }`<br><br>**400 Bad Request:** Validation errors<br>**403 Forbidden:** Non-admin | `admin_gear_management`<br>(Add Product) | Ready to Integrate |
| **PUT** | `/update/{id}` | JWT Required (`Bearer`) | `ROLE_ADMIN` | **Path Variable:**<br>`id`: Integer (Product ID)<br><br>**Multipart Form-Data:**<br>- `Product`: JSON Part (`UpdateReqDTO`) *(Note: Case-sensitive capital 'P')*<br>&nbsp;&nbsp;- `name`: String<br>&nbsp;&nbsp;- `description`: String<br>&nbsp;&nbsp;- `price`: BigDecimal<br>&nbsp;&nbsp;- `quantity`: int<br>&nbsp;&nbsp;- `date`: LocalDate (`dd-MM-yyyy`)<br>&nbsp;&nbsp;- `available`: Boolean<br>- `Image`: Binary file (`MultipartFile`, optional) *(Note: Case-sensitive capital 'I')* | **200 OK:**<br>`ResponseProdDTO`<br>`{ "id": 1, "name": "...", ... }`<br><br>**400 Bad Request:** Validation errors / Product not found<br>**403 Forbidden:** Non-admin | `admin_gear_management`<br>(Edit Product) | Ready to Integrate |
| **DELETE** | `/delete/{id}` | JWT Required (`Bearer`) | `ROLE_ADMIN` | **Path Variable:**<br>`id`: Integer (Product ID) | **204 No Content:** Success<br>**404 Not Found:** Product ID not found<br>**403 Forbidden:** Non-admin | `enigma_command_admin_dashboard`<br>(Delete Action) | Ready to Integrate |
| **GET** | `/cart` | JWT Required (`Bearer`) | `ROLE_USER`, `ROLE_ADMIN` | None (User extracted from JWT) | **200 OK:**<br>`CartRespDTO`<br>`{`<br>&nbsp;&nbsp;`"cartId": 1,`<br>&nbsp;&nbsp;`"items": [`<br>&nbsp;&nbsp;&nbsp;&nbsp;`{`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`"itemId": 10,`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`"productId": 3,`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`"productName": "...",`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`"unitPrice": 129.00,`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`"quantity": 2,`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`"subtotal": 258.00`<br>&nbsp;&nbsp;&nbsp;&nbsp;`}`<br>&nbsp;&nbsp;`],`<br>&nbsp;&nbsp;`"totalAmount": 258.00`<br>`}` | `your_arsenal_shopping_cart`<br>`enigma_storefront` (Cart Badge)<br>`enigma_checkout` | Ready to Integrate |
| **POST** | `/cart/add` | JWT Required (`Bearer`) | `ROLE_USER`, `ROLE_ADMIN` | **JSON Body:**<br>`AddToCartDTO`<br>- `productId`: Integer (required)<br>- `quantity`: Integer (min 1) | **200 OK:**<br>`CartRespDTO` (Updated active cart) | `all_gear_enigma_listing`<br>`enigma_pro_headset_details`<br>`your_arsenal_shopping_cart` (+ button) | Ready to Integrate |
| **DELETE** | `/cart/items/{itemId}` | JWT Required (`Bearer`) | `ROLE_USER`, `ROLE_ADMIN` | **Path Variable:**<br>`itemId`: Integer (`Cart_item` ID, NOT product ID) | **200 OK:**<br>`CartRespDTO` (Updated cart after item removal) | `your_arsenal_shopping_cart`<br>(Remove item button) | Ready to Integrate |
| **DELETE** | `/cart/clear` | JWT Required (`Bearer`) | `ROLE_USER`, `ROLE_ADMIN` | None (User extracted from JWT) | **204 No Content:** Empty body | `your_arsenal_shopping_cart`<br>(Clear Cart action) | Ready to Integrate |
| **POST** | `/orders/checkout` | JWT Required (`Bearer`) | `ROLE_USER`, `ROLE_ADMIN` | **JSON Body:**<br>`CheckoutReqDTO`<br>- `idempotencyKey`: String (UUID generated on client) | **201 Created:**<br>`OrderRespDTO`<br>`{`<br>&nbsp;&nbsp;`"orderId": 1,`<br>&nbsp;&nbsp;`"status": "CONFIRMED",`<br>&nbsp;&nbsp;`"totalAmount": 507.00,`<br>&nbsp;&nbsp;`"idempotencyKey": "uuid-...",`<br>&nbsp;&nbsp;`"createdAt": "2026-08-23T14:00:00",`<br>&nbsp;&nbsp;`"items": [`<br>&nbsp;&nbsp;&nbsp;&nbsp;`{`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`"productId": 1,`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`"productName": "...",`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`"quantity": 1,`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`"priceAtPurchase": 249.00,`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`"subtotal": 249.00`<br>&nbsp;&nbsp;&nbsp;&nbsp;`}`<br>&nbsp;&nbsp;`]`<br>`}`<br><br>**400 Bad Request:** Cart empty or stock unavailable | `enigma_checkout`<br>("PLACE ORDER" button) | Ready to Integrate |
| **GET** | `/orders/history` | JWT Required (`Bearer`) | `ROLE_USER`, `ROLE_ADMIN` | None (User extracted from JWT) | **200 OK:**<br>`List<OrderRespDTO>` (sorted by `createdAt` desc) | `enigma_order_history` | Ready to Integrate |
| **POST** | `/orders/{orderId}/cancel` | JWT Required (`Bearer`) | `ROLE_USER`, `ROLE_ADMIN` | **Path Variable:**<br>`orderId`: Integer (Order ID) | **200 OK:**<br>`OrderRespDTO` (with `status: "CANCELLED"`, restored stock) | `enigma_order_history`<br>("Cancel Order" button) | Ready to Integrate |
| **POST** | `/api/chat` | JWT Required (`Bearer`) | `ROLE_USER`, `ROLE_ADMIN` | **JSON Body:**<br>`{ "message": String }` | **200 OK:**<br>`{ "reply": String }` | AI Assistant Widget / Chat Drawer | Ready to Integrate |

---

## 2. Security & Authentication Deep Dive

### 2.1 Public vs Protected Endpoints
- **Public:**
  - `POST /auth/login`
  - `POST /register`
  - `GET /oauth2/authorization/google` (OAuth initiation)
  - `/v3/api-docs/**`, `/swagger-ui/**`, `/swagger-ui.html`
- **User / Customer (`ROLE_USER` & `ROLE_ADMIN`):**
  - `GET /getall`
  - `GET /getProduct/{id}`
  - `GET /search`
  - `GET /cart`, `POST /cart/add`, `DELETE /cart/items/{itemId}`, `DELETE /cart/clear`
  - `POST /orders/checkout`, `GET /orders/history`, `POST /orders/{orderId}/cancel`
  - `POST /api/chat`
- **Admin Only (`ROLE_ADMIN`):**
  - `POST /addProduct`
  - `PUT /update/{id}`
  - `DELETE /delete/{id}`

### 2.2 JWT Authentication Flow
1. User submits credentials to `POST /auth/login`.
2. Backend responds with `{ "token": "<JWT_STRING>" }`.
3. Frontend stores `token` in `localStorage` (or secure memory/cookie).
4. For all protected requests, frontend attaches `Authorization: Bearer <JWT_STRING>` header.
5. `JWTFilter` intercepts the request, decodes subject and validates expiration, then populates `SecurityContextHolder` with `UserDetails` and granted authority `ROLE_USER` or `ROLE_ADMIN`.

### 2.3 Google OAuth2 Flow & Redirect Handling
1. Frontend "Google Protocol" button redirects user to `http://localhost:8080/oauth2/authorization/google`.
2. User authenticates on Google; Google redirects back to backend.
3. Backend `OAuth2SuccessHandler` extracts email, finds or creates `Gamers` entity with `ROLE_USER`, generates a JWT, and redirects to:
   `http://localhost:3000/oauth-success?token=<JWT_TOKEN>`
4. Frontend must register a route `/oauth-success` that:
   - Extracts `token` query param.
   - Saves token to auth storage.
   - Redirects to `/` (Storefront) or intended destination.

---

## 3. Product Image Pipeline

### 3.1 Upload Format
- **Add Product (`POST /addProduct`):**
  - Content-Type: `multipart/form-data`
  - Part 1: `product` -> Blob with `Content-Type: application/json` containing `CreateProdDTO`:
    ```json
    {
      "name": "Specter Pro Keyboard",
      "description": "Opto-mechanical switches...",
      "price": 249.00,
      "quantity": 15,
      "date": "23-08-2026",
      "available": true
    }
    ```
  - Part 2: `file` -> Binary image file (`MultipartFile`).
- **Update Product (`PUT /update/{id}`):**
  - Content-Type: `multipart/form-data`
  - Part 1: `Product` *(Note: capitalized)* -> Blob with `Content-Type: application/json` containing `UpdateReqDTO`.
  - Part 2: `Image` *(Note: capitalized, optional)* -> Binary image file.

### 3.2 Retrieval & Rendering
- Products returned by `GET /getall` and `GET /getProduct/{id}` include:
  - `image`: Base64 encoded byte array string.
  - `imageType`: MIME type (e.g. `image/png`, `image/jpeg`).
  - `imageName`: Original filename.
- Frontend rendering:
  ```javascript
  const imageUrl = product.image 
    ? `data:${product.imageType || 'image/png'};base64,${product.image}`
    : '/fallback-gear.png';
  ```
- **Crucial Discovery:** The `GET /search` endpoint returns `ResponseProdDTO` which **omits** `image`. The product listing page should either search client-side over `GET /getall` or fetch product details upon selection.

---

## 4. Cart & Order Execution Lifecycle

### 4.1 Cart Management
- **Persistence:** Cart is server-side in MySQL, keyed to `Gamers` user.
- **Add Item:** `POST /cart/add` with `{ "productId": 1, "quantity": 1 }`.
- **Remove Item:** `DELETE /cart/items/{itemId}` where `itemId` is the `Cart_item` ID returned in `CartRespDTO.items[n].itemId`.
- **Cart Total Calculation:** Calculated on server (`item.unitPrice * quantity`) and returned in `CartRespDTO.totalAmount`.

### 4.2 Checkout & Idempotency
- **Idempotency Requirement:** `POST /orders/checkout` requires `CheckoutReqDTO` with `idempotencyKey`.
- **Client Generation:** Frontend generates a UUID v4 (e.g., `crypto.randomUUID()`) when opening the checkout page or clicking "Place Order".
- **Backend Safety:**
  - If a retry or duplicate request is sent with the same `idempotencyKey` for the user, backend catches `orderRepository.findByUserAndIdempotencyKey` and returns the existing order immediately without double charging or re-decrementing stock.
  - Decrements product stock atomically (`Store.decrementStock`) ensuring overselling is impossible.
  - Empties the cart automatically upon successful order creation.

### 4.3 Order Cancellation
- `POST /orders/{orderId}/cancel` verifies user ownership, changes status to `CANCELLED`, and atomically restores inventory stock (`Store.incrementStock`).

---

## 5. Frontend & Backend Mismatch Analysis & Resolutions

| Area | Backend Reality | Stitch Frontend Mockup | Solution / Integration Strategy |
| :--- | :--- | :--- | :--- |
| **Auth Identifier** | Uses `username` in `LoginReqDTO` & `RegisterReqDTO`. | UI fields are labeled `EMAIL IDENTIFIER` / `reg-email`. | Map frontend email input directly to the `username` field in API payloads. |
| **User Registration** | Only accepts `username`, `password`, `role`. Ignores `role` and forces `ROLE_USER`. | Form includes `First Name`, `Last Name`, `Terms checkbox`. | Send `reg-email` as `username` and `reg-password` as `password`. Store first/last name locally or format display username cleanly. |
| **Google OAuth Redirect** | Backend redirects to `http://localhost:3000/oauth-success?token=...`. | Mockup has static Google button without click handler. | Direct button `onClick` to `http://localhost:8080/oauth2/authorization/google` and add `/oauth-success` handler in React Router. |
| **Guest Browsing** | `GET /getall` requires `ROLE_USER` or `ROLE_ADMIN`. | Storefront landing page shows catalog items immediately. | Protect catalog routes with auth state; redirect unauthenticated users to `/auth` or display guest login modal when exploring gear. |
| **Product Image Field** | Base64 byte string in `image` attribute (`GET /getall`, `GET /getProduct/{id}`). | HTML uses external static Unsplash / Google placeholder URLs. | Replace hardcoded URLs with dynamic data URI `data:${p.imageType};base64,${p.image}` with elegant fallback placeholder. |
| **Update Product Request Parts** | `@RequestPart("Product")` and `@RequestPart("Image")` (Capitalized). | Generic HTML form. | Construct `FormData` in React using exact field names `'Product'` (with blob type `application/json`) and `'Image'`. |
| **Cart Item Removal** | Endpoint is `/cart/items/{itemId}` taking `Cart_item` ID. | Mockup UI doesn't specify ID mapping. | Use `item.itemId` from `CartRespDTO.items` when calling delete. |
| **Checkout Payload** | Only `{ "idempotencyKey": "..." }`. Shipping & card forms in UI are not stored in backend DB. | UI has full credit card & address fields. | Validate form UI client-side, generate UUID `idempotencyKey`, and send to `/orders/checkout`. Cart items and totals are calculated from the active cart. |
| **Order Status Representation** | Enum values: `PENDING`, `CONFIRMED`, `CANCELLED`. | HTML mockups show `Delivered`, `Processing`. | Map `CONFIRMED` -> Active / Processing badge, `CANCELLED` -> Cancelled badge, `PENDING` -> Pending badge. |
| **Admin Authorization** | Only users with `ROLE_ADMIN` can add, edit, or delete products. | Admin dashboard mockup accessible directly. | Protect Admin routes (`/admin`, `/admin/products/new`, `/admin/products/edit/:id`) with role-check guard; display access-denied or redirect non-admins. |
| **AI Assistant Integration** | `POST /api/chat` takes `{ "message": "..." }` and returns `{ "reply": "..." }`. | Not present in basic Stitch mockups. | Add a sleek floating "Enigma AI Assistant" widget in the storefront using the Enigma design system. |

---

## 6. Complete Component & Routing Architecture

```
frontend/
├── src/
│   ├── api/
│   │   ├── client.js         // Axios instance with JWT interceptor & baseURL
│   │   ├── authApi.js        // /auth/login, /register
│   │   ├── productApi.js     // /getall, /getProduct/:id, /search, /addProduct, /update/:id, /delete/:id
│   │   ├── cartApi.js        // /cart, /cart/add, /cart/items/:id, /cart/clear
│   │   ├── orderApi.js       // /orders/checkout, /orders/history, /orders/:id/cancel
│   │   └── chatApi.js        // /api/chat
│   ├── context/
│   │   ├── AuthContext.jsx   // Auth state (token, user, role, login, logout)
│   │   └── CartContext.jsx   // Cart state (items, totalAmount, count, refreshCart, addToCart, removeItem, clearCart)
│   ├── components/
│   │   ├── Navbar.jsx        // Enigma top nav with cart badge, auth dropdown, admin link
│   │   ├── Footer.jsx        // Enigma footer
│   │   ├── ProductCard.jsx   // Bento / grid card with Base64 image, price, stock badge, Add to Cart
│   │   ├── ProtectedRoute.jsx// Role-based route protector (USER vs ADMIN)
│   │   └── ChatWidget.jsx    // Floating AI Support Assistant using Gemini API
│   ├── pages/
│   │   ├── Storefront.jsx    // Landing Hero + Featured Gear
│   │   ├── ProductList.jsx   // All Gear Listing with live search & filters
│   │   ├── ProductDetail.jsx // Product details, specs accordion, quantity selector
│   │   ├── Cart.jsx          // Your Arsenal Cart, item quantities, subtotal, checkout button
│   │   ├── Checkout.jsx      // Shipping/Payment form + Idempotency checkout submission
│   │   ├── OrderHistory.jsx  // Past orders, status tracking, Order Cancellation
│   │   ├── AuthFlow.jsx      // Login / Register toggle with Google OAuth button
│   │   ├── OAuthSuccess.jsx  // Handles OAuth redirect, captures token, sets user session
│   │   ├── AdminDashboard.jsx// Command Center with stats & product table (edit/delete actions)
│   │   └── AdminProductForm.jsx // Add / Edit Product with multipart image upload
│   └── App.jsx               // Routes configuration
```
