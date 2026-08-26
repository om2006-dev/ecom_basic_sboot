# E-Commerce Project Code Bundle

Generated: 2026-08-23
This is the current text source and configuration bundle. Secrets are redacted.

## pom.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="https://maven.apache.org/POM/4.0.0
         https://maven.apache.org/xsd/maven-4.0.0.xsd">

    <modelVersion>4.0.0</modelVersion>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.5.1</version>
        <relativePath/>
    </parent>

    <groupId>org.telusko</groupId>
    <artifactId>e_commmerce_proj</artifactId>
    <version>0.0.1-SNAPSHOT</version>

    <name>e_commmerce_proj</name>
    <description>E-Commerce Backend</description>

    <properties>
        <java.version>21</java.version>
        <org.mapstruct.version>1.6.3</org.mapstruct.version>
        <org.projectlombok.version>1.18.38</org.projectlombok.version>
    </properties>

    <dependencies>

        <!-- Spring Boot Web -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>

        <!-- Google GenAI Java SDK (Clean, no milestone repos needed) -->
        <dependency>
            <groupId>com.google.genai</groupId>
            <artifactId>google-genai</artifactId>
            <version>0.1.1</version>
        </dependency>

        <!-- Spring Data JPA -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>

        <!-- Spring Security -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>

        <!-- OAuth2 -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-oauth2-client</artifactId>
        </dependency>

        <!-- MySQL -->
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>
        </dependency>

        <!-- Lombok -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <version>${org.projectlombok.version}</version>
            <optional>true</optional>
        </dependency>

        <!-- MapStruct -->
        <dependency>
            <groupId>org.mapstruct</groupId>
            <artifactId>mapstruct</artifactId>
            <version>${org.mapstruct.version}</version>
        </dependency>

        <!-- JWT -->
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-api</artifactId>
            <version>0.12.6</version>
        </dependency>

        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-impl</artifactId>
            <version>0.12.6</version>
            <scope>runtime</scope>
        </dependency>

        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-jackson</artifactId>
            <version>0.12.6</version>
            <scope>runtime</scope>
        </dependency>

        <!-- Testing & Docs -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.springdoc</groupId>
            <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
            <version>2.4.0</version>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.security</groupId>
            <artifactId>spring-security-test</artifactId>
            <scope>test</scope>
        </dependency>

    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
                <configuration>
                    <excludes>
                        <exclude>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                        </exclude>
                    </excludes>
                </configuration>
            </plugin>

            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.13.0</version>
                <configuration>
                    <source>${java.version}</source>
                    <target>${java.version}</target>
                    <annotationProcessorPaths>
                        <path>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok</artifactId>
                            <version>${org.projectlombok.version}</version>
                        </path>
                        <path>
                            <groupId>org.mapstruct</groupId>
                            <artifactId>mapstruct-processor</artifactId>
                            <version>${org.mapstruct.version}</version>
                        </path>
                        <path>
                            <groupId>org.projectlombok</groupId>
                            <artifactId>lombok-mapstruct-binding</artifactId>
                            <version>0.2.0</version>
                        </path>
                    </annotationProcessorPaths>
                </configuration>
            </plugin>
        </plugins>
    </build>

</project>
```

## src/main/java/org/telusko/e_commmerce_proj/controller/CartController.java

```java
package org.telusko.e_commmerce_proj.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.telusko.e_commmerce_proj.DTOs.request.AddToCartDTO;
import org.telusko.e_commmerce_proj.DTOs.response.CartRespDTO;
import org.telusko.e_commmerce_proj.servlet.CartService;

@RestController
@RequestMapping("/cart")
@CrossOrigin
public class CartController {

    @Autowired
    private CartService cartService;

    // POST /cart/add -> Add item to user's cart
    @PostMapping("/add")
    public ResponseEntity<CartRespDTO> addToCart(
            @RequestBody @Valid AddToCartDTO dto,
            Authentication authentication) {
        return ResponseEntity.ok(cartService.addToCart(authentication.getName(), dto));
    }

    // GET /cart -> Fetch user's active cart
    @GetMapping
    public ResponseEntity<CartRespDTO> getCart(Authentication authentication) {
        return ResponseEntity.ok(cartService.getCart(authentication.getName()));
    }

    // DELETE /cart/items/{itemId} -> Remove single item from cart
    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<CartRespDTO> removeItem(
            @PathVariable Integer itemId,
            Authentication authentication) {
        return ResponseEntity.ok(cartService.removeItem(authentication.getName(), itemId));
    }

    // DELETE /cart/clear -> Empty entire cart
    @DeleteMapping("/clear")
    public ResponseEntity<Void> clearCart(Authentication authentication) {
        cartService.clearCart(authentication.getName());
        return ResponseEntity.noContent().build();
    }
}
```

## src/main/java/org/telusko/e_commmerce_proj/controller/ChatBotController.java

```java
package org.telusko.e_commmerce_proj.controller;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin
public class ChatBotController {

    @Value("${gemini.api.key}")
    private String apiKey;

    @PostMapping
    public ResponseEntity<Map<String, String>> chat(@RequestBody Map<String, String> request) {
        String userMessage = request.get("message");
        if (userMessage == null || userMessage.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("reply", "Please ask a question."));
        }

        try {
            Client client = Client.builder().apiKey(apiKey).build();

            String prompt = "You are a customer support AI assistant for an e-commerce platform. " +
                    "Answer this user query concisely in under 80 words: " + userMessage;

            GenerateContentResponse response = client.models.generateContent("gemini-2.5-flash", prompt, null);

            return ResponseEntity.ok(Map.of("reply", response.text()));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("reply", "Failed to connect to AI assistant."));
        }
    }
}
```

## src/main/java/org/telusko/e_commmerce_proj/controller/OrderController.java

```java
package org.telusko.e_commmerce_proj.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.telusko.e_commmerce_proj.DTOs.request.CheckoutReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.OrderRespDTO;
import org.telusko.e_commmerce_proj.servlet.OrderService;

import java.util.List;

@RestController
@RequestMapping("/orders")
@CrossOrigin
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping("/checkout")
    public ResponseEntity<OrderRespDTO> checkout(
            @RequestBody @Valid CheckoutReqDTO dto,
            Authentication authentication) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(orderService.checkout(authentication.getName(), dto));
    }

    @GetMapping("/history")
    public ResponseEntity<List<OrderRespDTO>> getOrderHistory(Authentication authentication) {
        return ResponseEntity.ok(orderService.getOrderHistory(authentication.getName()));
    }

    @PostMapping("/{orderId}/cancel")
    public ResponseEntity<OrderRespDTO> cancelOrder(
            @PathVariable Integer orderId,
            Authentication authentication) {
        return ResponseEntity.ok(orderService.cancelOrder(authentication.getName(), orderId));
    }
}
```

## src/main/java/org/telusko/e_commmerce_proj/controller/Send_data.java

```java
package org.telusko.e_commmerce_proj.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.telusko.e_commmerce_proj.DTOs.request.CreateProdDTO;
import org.telusko.e_commmerce_proj.DTOs.request.LoginReqDTO;
import org.telusko.e_commmerce_proj.DTOs.request.RegisterReqDTO;
import org.telusko.e_commmerce_proj.DTOs.request.UpdateReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.LoginRespDTO;
import org.telusko.e_commmerce_proj.DTOs.response.ResponseProdDTO;
import org.telusko.e_commmerce_proj.DTOs.response.UserRespDTO;
import org.telusko.e_commmerce_proj.model.Gamers;
import org.telusko.e_commmerce_proj.model.Products;
import org.telusko.e_commmerce_proj.servlet.Login_service;
import org.telusko.e_commmerce_proj.servlet.ProdService;

import java.util.List;

@RestController
@CrossOrigin
public class Send_data {

    @Autowired
    private ProdService service;

    @Autowired
    private Login_service loginService;

    @PostMapping(path = "/addProduct", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ResponseProdDTO> addProducts(
            @RequestPart("product") @Valid CreateProdDTO prodDTO,
            @RequestPart("file") MultipartFile file) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(prodDTO, file));
    }

    @GetMapping("/getProduct/{id}")
    public ResponseEntity<Products> getProducts(@PathVariable int id) {
        Products p = service.getProduct(id);
        if (p == null) return ResponseEntity.notFound().build();
        return ResponseEntity.status(HttpStatus.OK).body(p);
    }

    @GetMapping("/getall")
    public ResponseEntity<List<Products>> allProducts() {
        List<Products> all = service.getAll();
        return ResponseEntity.status(HttpStatus.OK).body(all);
    }

    @PostMapping("/register")
    public ResponseEntity<UserRespDTO> register(@RequestBody @Valid RegisterReqDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(loginService.save(dto));
    }

    @PostMapping("/auth/login")
    public ResponseEntity<LoginRespDTO> login(@RequestBody @Valid LoginReqDTO dto) {
        Gamers gamer = new Gamers();
        gamer.setUsername(dto.getUsername());
        gamer.setPassword(dto.getPassword());
        return ResponseEntity.ok(loginService.verify(gamer));
    }

    @PutMapping(path = "/update/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ResponseProdDTO> updateProducts(
            @RequestPart("Product") @Valid UpdateReqDTO p,
            @RequestPart(value = "Image", required = false) MultipartFile img,
            @PathVariable int id) {
        return ResponseEntity.ok(service.saveUpdated(p, img, id));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Products> deleteById(@PathVariable int id) {
        if (!service.existById(id)) {
            return ResponseEntity.notFound().build();
        }
        service.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // Add this endpoint inside Send_data.java
    @GetMapping("/search")
    public ResponseEntity<List<ResponseProdDTO>> searchProducts(@RequestParam("keyword") String keyword) {
        return ResponseEntity.ok(service.searchProducts(keyword));
    }
}
```

## src/main/java/org/telusko/e_commmerce_proj/DTOs/request/AddToCartDTO.java

```java
package org.telusko.e_commmerce_proj.DTOs.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AddToCartDTO {
    @NotNull(message = "Product id is required")
    private Integer productId;

    @NotNull(message = "Quantity is required")
    @Min(value = 1, message = "Quantity must be at least 1")
    private Integer quantity;
}
```

## src/main/java/org/telusko/e_commmerce_proj/DTOs/request/CheckoutReqDTO.java

```java
package org.telusko.e_commmerce_proj.DTOs.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CheckoutReqDTO {

    @NotBlank(message = "Idempotency key is required to prevent duplicate orders")
    private String idempotencyKey;
}
```

## src/main/java/org/telusko/e_commmerce_proj/DTOs/request/CreateProdDTO.java

```java
package org.telusko.e_commmerce_proj.DTOs.request;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateProdDTO {

    @NotBlank(message = "Product name cannot be empty")
    @Size(min = 3,max=200,message="Name should be of length 3-200")
    private String name;

    @NotBlank(message = "Product description cannot be empty")
    @Size(max=2000,message = "Description cannot exceed 2000 characters")
    private String description;

    @NotNull(message = "Price is required")
    @DecimalMin(value = "0.01",message = "Price cannot be zero")
    @Digits(integer = 8,fraction = 2,message = "Price format invalid(max 8 digits and max 2 decimal places)")
    private BigDecimal price;

    @NotNull(message = "Quantity cannot be null")
    @Min(value = 1, message = "Quantity should be at least 1")
    private Integer quantity;

    @JsonFormat(pattern="dd-MM-yyyy")
    private LocalDate date;
    private Boolean available=true;

}
```

## src/main/java/org/telusko/e_commmerce_proj/DTOs/request/LoginReqDTO.java

```java
package org.telusko.e_commmerce_proj.DTOs.request;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LoginReqDTO {

    @NotBlank(message = "Username is required")
    private String username;

    @NotBlank(message = "Password is required")
    private String password;
}
```

## src/main/java/org/telusko/e_commmerce_proj/DTOs/request/RegisterReqDTO.java

```java
package org.telusko.e_commmerce_proj.DTOs.request;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.telusko.e_commmerce_proj.model.Role;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RegisterReqDTO {

    @NotBlank(message = "Username is required")
    @Size(min = 3, max = 50, message = "Username must be 3-50 characters")
    private String username;

    @NotBlank(message = "Password is required")
    @Size(min = 6, max = 100, message = "Password must be at least 6 characters")
    private String password;

    private Role role;
}
```

## src/main/java/org/telusko/e_commmerce_proj/DTOs/request/UpdateReqDTO.java

```java
package org.telusko.e_commmerce_proj.DTOs.request;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateReqDTO {

    private String name;

    private String description;

    private BigDecimal price;

    private int quantity;

    @JsonFormat(pattern = "dd-MM-yyyy")
    private LocalDate date;

    private Boolean available;
}
```

## src/main/java/org/telusko/e_commmerce_proj/DTOs/response/CartItemRespDTO.java

```java
package org.telusko.e_commmerce_proj.DTOs.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartItemRespDTO {
    private Integer itemId;
    private Integer productId;
    private String productName;
    private BigDecimal unitPrice;
    private int quantity;
    private BigDecimal subtotal;
}
```

## src/main/java/org/telusko/e_commmerce_proj/DTOs/response/CartRespDTO.java

```java
package org.telusko.e_commmerce_proj.DTOs.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartRespDTO {
    private Integer cartId;
    private List<CartItemRespDTO> items;
    private BigDecimal totalAmount;
}
```

## src/main/java/org/telusko/e_commmerce_proj/DTOs/response/LoginRespDTO.java

```java
package org.telusko.e_commmerce_proj.DTOs.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LoginRespDTO {

    private String token;
}
```

## src/main/java/org/telusko/e_commmerce_proj/DTOs/response/OrderItemRespDTO.java

```java
package org.telusko.e_commmerce_proj.DTOs.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderItemRespDTO {
    private Integer productId;
    private String productName;
    private int quantity;
    private BigDecimal priceAtPurchase;
    private BigDecimal subtotal;
}
```

## src/main/java/org/telusko/e_commmerce_proj/DTOs/response/OrderRespDTO.java

```java
package org.telusko.e_commmerce_proj.DTOs.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.telusko.e_commmerce_proj.model.OrderStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderRespDTO {
    private Integer orderId;
    private OrderStatus status;
    private BigDecimal totalAmount;
    private String idempotencyKey;
    private LocalDateTime createdAt;
    private List<OrderItemRespDTO> items;
}
```

## src/main/java/org/telusko/e_commmerce_proj/DTOs/response/ResponseProdDTO.java

```java
package org.telusko.e_commmerce_proj.DTOs.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResponseProdDTO {

    private Integer id;

    private String name;

    private String description;

    private BigDecimal price;

    private int quantity;

    @JsonFormat(pattern = "dd-MM-yyyy")
    private LocalDate date;

    private Boolean available;
}
```

## src/main/java/org/telusko/e_commmerce_proj/DTOs/response/UserRespDTO.java

```java
package org.telusko.e_commmerce_proj.DTOs.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.telusko.e_commmerce_proj.model.Role;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserRespDTO {

    private Integer id;

    private String username;

    private Role role;
}
```

## src/main/java/org/telusko/e_commmerce_proj/ECommmerceProjApplication.java

```java
package org.telusko.e_commmerce_proj;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ECommmerceProjApplication {

    public static void main(String[] args) {
        SpringApplication.run(ECommmerceProjApplication.class, args);
    }

}
```

## src/main/java/org/telusko/e_commmerce_proj/exceptions/GlobalExceptionHandler.java

```java
package org.telusko.e_commmerce_proj.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

// WHY: Eliminates the need for boiler-plate try-catch blocks in your controllers and gives clients readable JSON error responses.
@RestControllerAdvice
public class GlobalExceptionHandler {

    // WHY: Returns detailed JSON telling the frontend exactly which form fields failed validation.
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidationExceptions(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();

        // Loop through all field validation errors
        ex.getBindingResult().getFieldErrors().forEach(error ->
                errors.put(error.getField(), error.getDefaultMessage())
        );

        Map<String, Object> response = new HashMap<>();
        response.put("timestamp", LocalDateTime.now());
        response.put("status", HttpStatus.BAD_REQUEST.value());
        response.put("errors", errors);

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }

    // WHY: Converts internal service exceptions into clean HTTP 400 responses instead of generic 500 Internal Server Errors.
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, Object>> handleRuntimeException(RuntimeException ex) {
        Map<String, Object> response = new HashMap<>();
        response.put("timestamp", LocalDateTime.now());
        response.put("status", HttpStatus.BAD_REQUEST.value());
        response.put("message", ex.getMessage());

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }
}
```

## src/main/java/org/telusko/e_commmerce_proj/filters/JWTFilter.java

```java
package org.telusko.e_commmerce_proj.filters;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import org.telusko.e_commmerce_proj.servlet.JwtService;
import org.telusko.e_commmerce_proj.servlet.MyUserDetailService;
import org.springframework.context.ApplicationContext;

import java.io.IOException;
import io.jsonwebtoken.JwtException;

@Component
public class JWTFilter extends OncePerRequestFilter {

    @Autowired
    JwtService jwtService;

    @Autowired
    ApplicationContext Context;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        String authHeader=request.getHeader("Authorization");
        String token=null;
        String username=null;
        String role=null;
        //both ifs run only when user already has a auth token
        try {
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                token = authHeader.substring(7);
                username = jwtService.extractUserName(token);
            }
            if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                UserDetails userDetails = Context.getBean(MyUserDetailService.class).loadUserByUsername(username);
                if (jwtService.validateToken(token, userDetails)) {
                    UsernamePasswordAuthenticationToken u = new UsernamePasswordAuthenticationToken(
                            userDetails, null, userDetails.getAuthorities());
                    u.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                    SecurityContextHolder.getContext().setAuthentication(u);
                }
            }
        } catch (JwtException | IllegalArgumentException ex) {
            SecurityContextHolder.clearContext();
        }

        filterChain.doFilter(request,response);
    }
}
```

## src/main/java/org/telusko/e_commmerce_proj/mappers/ProductMapper.java

```java
package org.telusko.e_commmerce_proj.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.telusko.e_commmerce_proj.DTOs.request.CreateProdDTO;
import org.telusko.e_commmerce_proj.DTOs.request.UpdateReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.ResponseProdDTO;
import org.telusko.e_commmerce_proj.model.Products;

@Mapper(componentModel = "spring")
public interface ProductMapper {

    Products toEntity(CreateProdDTO dto);

    ResponseProdDTO toResponseDTO(Products product);

    void updateEntity(UpdateReqDTO dto,
                      @MappingTarget Products product);
}
```

## src/main/java/org/telusko/e_commmerce_proj/mappers/UserMapper.java

```java
package org.telusko.e_commmerce_proj.mappers;

import org.mapstruct.Mapper;
import org.telusko.e_commmerce_proj.DTOs.request.RegisterReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.UserRespDTO;
import org.telusko.e_commmerce_proj.model.Gamers;

@Mapper(componentModel = "spring")
public interface UserMapper {

    Gamers toEntity(RegisterReqDTO dto);

    UserRespDTO toResponseDTO(Gamers gamers);
}
```

## src/main/java/org/telusko/e_commmerce_proj/model/Cart.java

```java
package org.telusko.e_commmerce_proj.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@NoArgsConstructor
@Data
@AllArgsConstructor
public class Cart {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private Gamers user;

    @OneToMany(mappedBy = "cart", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Cart_item> items = new ArrayList<>();
}
```

## src/main/java/org/telusko/e_commmerce_proj/model/Cart_item.java

```java
package org.telusko.e_commmerce_proj.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "cart_items", uniqueConstraints = {
        @UniqueConstraint(name = "uk_cart_product", columnNames = {"cart_id", "product_id"})
})
@NoArgsConstructor
@Data
@AllArgsConstructor
public class Cart_item {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cart_id", nullable = false)
    @JsonIgnore
    private Cart cart;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "product_id", nullable = false)
    private Products product;

    @Column(nullable = false)
    private int quantity;

}
```

## src/main/java/org/telusko/e_commmerce_proj/model/Gamers.java

```java
package org.telusko.e_commmerce_proj.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Gamers {
    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Integer id;
    @Column(nullable = false, unique = true)
    private String username;
    @Column(nullable = false)
    private String password;
    @Enumerated(EnumType.STRING)
    private Role role = Role.ROLE_USER;
}
```

## src/main/java/org/telusko/e_commmerce_proj/model/Order.java

```java
package org.telusko.e_commmerce_proj.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "orders", uniqueConstraints = {
        @UniqueConstraint(name = "uk_order_user_idempotency", columnNames = {"user_id", "idempotency_key"})
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private Gamers user;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();

    @Column(nullable = false)
    private BigDecimal totalAmount;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private OrderStatus status = OrderStatus.CONFIRMED;

    @Column(nullable = false)
    private String idempotencyKey;

    @Column(nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
```

## src/main/java/org/telusko/e_commmerce_proj/model/OrderItem.java

```java
package org.telusko.e_commmerce_proj.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    @JsonIgnore
    private Order order;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "product_id", nullable = false)
    private Products product;

    @Column(nullable = false)
    private int quantity;

    @Column(nullable = false)
    private BigDecimal priceAtPurchase;
}
```

## src/main/java/org/telusko/e_commmerce_proj/model/OrderStatus.java

```java
package org.telusko.e_commmerce_proj.model;


public enum OrderStatus {
    PENDING,
    CONFIRMED,
    CANCELLED
}
```

## src/main/java/org/telusko/e_commmerce_proj/model/Products.java

```java
package org.telusko.e_commmerce_proj.model;


import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Products {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String name;
    @Column(columnDefinition = "TEXT")
    private String description;
    private BigDecimal price;
    private int quantity;
    @JsonFormat(pattern="dd-MM-yyyy")
    private LocalDate date;
    private Boolean available=true;
    private String imageName;
    private String imageType;
    @Lob
    private byte[] image;
}
```

## src/main/java/org/telusko/e_commmerce_proj/model/Role.java

```java
package org.telusko.e_commmerce_proj.model;

import org.springframework.stereotype.Component;


public enum Role {
    ROLE_ADMIN,
    ROLE_USER
}
```

## src/main/java/org/telusko/e_commmerce_proj/repository/CartItemRepository.java

```java
package org.telusko.e_commmerce_proj.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.telusko.e_commmerce_proj.model.Cart_item;


@Repository
public interface CartItemRepository extends JpaRepository<Cart_item, Integer> {
}
```

## src/main/java/org/telusko/e_commmerce_proj/repository/CartRepository.java

```java
package org.telusko.e_commmerce_proj.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.telusko.e_commmerce_proj.model.Cart;
import org.telusko.e_commmerce_proj.model.Gamers;

import java.util.Optional;

@Repository
public interface CartRepository extends JpaRepository<Cart, Integer> {

    // Finds the active cart for a specific Gamers user object
    Optional<Cart> findByUser(Gamers user);

    // Finds the active cart using the user's ID
    Optional<Cart> findByUserId(Integer userId);
}
```

## src/main/java/org/telusko/e_commmerce_proj/repository/Login.java

```java
package org.telusko.e_commmerce_proj.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.telusko.e_commmerce_proj.model.Gamers;

import java.util.Optional;

public interface Login extends JpaRepository<Gamers,Integer> {
    Optional<Gamers> findByUsername(String username);
}
```

## src/main/java/org/telusko/e_commmerce_proj/repository/OrderRepository.java

```java
package org.telusko.e_commmerce_proj.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.telusko.e_commmerce_proj.model.Gamers;
import org.telusko.e_commmerce_proj.model.Order;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<Order, Integer> {
    List<Order> findByUserOrderByCreatedAtDesc(Gamers user);
    Optional<Order> findByUserAndIdempotencyKey(Gamers user, String idempotencyKey);
}
```

## src/main/java/org/telusko/e_commmerce_proj/repository/Store.java

```java
package org.telusko.e_commmerce_proj.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.telusko.e_commmerce_proj.model.Products;

import java.util.List;

@Repository
public interface Store extends JpaRepository<Products,Integer> {
    @Modifying
    @Query("UPDATE Products p SET p.quantity = p.quantity - :qty WHERE p.id = :id AND p.quantity >= :qty AND p.available = true")
    int decrementStock(@Param("id") Integer id, @Param("qty") int qty);

    // Atomic Stock Restore: Used when an order is cancelled
    @Modifying
    @Query("UPDATE Products p SET p.quantity = p.quantity + :qty WHERE p.id = :id")
    void incrementStock(@Param("id") Integer id, @Param("qty") int qty);

    @Query(value = "SELECT * FROM products WHERE MATCH(name, description) AGAINST(:keyword IN BOOLEAN MODE)", nativeQuery = true)
    List<Products> searchProductsFullText(@Param("keyword") String keyword);
}

```

## src/main/java/org/telusko/e_commmerce_proj/servlet/CartService.java

```java
package org.telusko.e_commmerce_proj.servlet;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.telusko.e_commmerce_proj.DTOs.request.AddToCartDTO;
import org.telusko.e_commmerce_proj.DTOs.response.CartItemRespDTO;
import org.telusko.e_commmerce_proj.DTOs.response.CartRespDTO;
import org.telusko.e_commmerce_proj.model.Cart;
import org.telusko.e_commmerce_proj.model.Cart_item;
import org.telusko.e_commmerce_proj.model.Gamers;
import org.telusko.e_commmerce_proj.model.Products;
import org.telusko.e_commmerce_proj.repository.CartItemRepository;
import org.telusko.e_commmerce_proj.repository.CartRepository;
import org.telusko.e_commmerce_proj.repository.Login;
import org.telusko.e_commmerce_proj.repository.Store;
import java.math.BigDecimal;
import java.util.ArrayList;

@Service
public class CartService {
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final Login userRepository;
    private final Store productRepository;

    public CartService(CartRepository cartRepository, CartItemRepository cartItemRepository,
                       Login userRepository, Store productRepository) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    @Transactional
    public CartRespDTO addToCart(String username, AddToCartDTO dto) {
        Gamers user = findUser(username);
        Products product = productRepository.findById(dto.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));
        if (!Boolean.TRUE.equals(product.getAvailable())) {
            throw new RuntimeException("Product is unavailable");
        }
        Cart cart = cartRepository.findByUser(user).orElseGet(() -> {
            Cart newCart = new Cart();
            newCart.setUser(user);
            newCart.setItems(new ArrayList<>());
            return newCart;
        });
        Cart_item item = cart.getItems().stream()
                .filter(existing -> existing.getProduct().getId().equals(product.getId()))
                .findFirst().orElse(null);
        if (item == null) {
            item = new Cart_item();
            item.setCart(cart);
            item.setProduct(product);
            item.setQuantity(dto.getQuantity());
            cart.getItems().add(item);
        } else {
            item.setQuantity(item.getQuantity() + dto.getQuantity());
        }
        return toResponse(cartRepository.save(cart));
    }

    @Transactional(readOnly = true)
    public CartRespDTO getCart(String username) {
        Gamers user = findUser(username);
        Cart cart = cartRepository.findByUser(user)
                .orElseGet(() -> new Cart(null, user, new ArrayList<>()));
        return toResponse(cart);
    }

    @Transactional
    public CartRespDTO removeItem(String username, Integer itemId) {
        Cart cart = cartRepository.findByUser(findUser(username))
                .orElseThrow(() -> new RuntimeException("Cart is empty"));
        Cart_item item = cart.getItems().stream()
                .filter(current -> current.getId().equals(itemId)).findFirst()
                .orElseThrow(() -> new RuntimeException("Cart item not found"));
        cart.getItems().remove(item);
        cartItemRepository.delete(item);
        return toResponse(cart);
    }

    @Transactional
    public void clearCart(String username) {
        Cart cart = cartRepository.findByUser(findUser(username))
                .orElseThrow(() -> new RuntimeException("Cart is empty"));
        cart.getItems().clear();
        cartRepository.save(cart);
    }

    private Gamers findUser(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private CartRespDTO toResponse(Cart cart) {
        var items = new ArrayList<CartItemRespDTO>();
        BigDecimal total = BigDecimal.ZERO;
        for (Cart_item item : cart.getItems()) {
            BigDecimal subtotal = item.getProduct().getPrice()
                    .multiply(BigDecimal.valueOf(item.getQuantity()));
            items.add(new CartItemRespDTO(item.getId(), item.getProduct().getId(),
                    item.getProduct().getName(), item.getProduct().getPrice(),
                    item.getQuantity(), subtotal));
            total = total.add(subtotal);
        }
        return new CartRespDTO(cart.getId(), items, total);
    }
}
```

## src/main/java/org/telusko/e_commmerce_proj/servlet/JwtService.java

```java
package org.telusko.e_commmerce_proj.servlet;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import io.jsonwebtoken.Jwts;
import org.telusko.e_commmerce_proj.model.Role;

import javax.crypto.SecretKey;
import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Service
public class JwtService {

    @Value("${jwt.secret}")
    private String secretKey="";

//    public JwtService(String secretKey) throws NoSuchAlgorithmException {
//        this.secretKey=secretKey;
//        KeyGenerator keyGenerator = KeyGenerator.getInstance("HmacSHA256");
//        SecretKey sk=keyGenerator.generateKey();
//        secretKey=Base64.getEncoder().encodeToString(sk.getEncoded());
//    }

    public String JwtToken(String username,Role role)
    {
        Map<String,Object> claims=new HashMap<>();

        claims.put("role",role.name());

        return Jwts.builder()
                .claims(claims)
                .subject(username)
                .issuedAt(new Date(System.currentTimeMillis()))
                .expiration(new Date(System.currentTimeMillis()+1000L*60*60*30))
                .signWith(getKey())
                .compact();
    }

    private Key getKey() {
        byte[] keyBytes= Decoders.BASE64.decode(secretKey);
        return Keys.hmacShaKeyFor(keyBytes);
    }

    public String extractUserName(String token)
    {
        return extractClaim(token, Claims::getSubject);
    }

    public String extractRole(String token)
    {
        return extractClaim(token,claims->claims.get("role",String.class));
    }

    private <T> T extractClaim(String token, Function<Claims,T> claimResolver) {
        final Claims claims=extractAllClaims(token);
        return claimResolver.apply(claims);
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parser()
                .verifyWith((SecretKey) getKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
    public boolean validateToken(String token, UserDetails userDetails)
    {
        final String userName = extractUserName(token);
        return (userName.equals(userDetails.getUsername()) && !isTokenExpired(token));
    }

    private boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    private Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }
}
```

## src/main/java/org/telusko/e_commmerce_proj/servlet/Login_service.java

```java
package org.telusko.e_commmerce_proj.servlet;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.telusko.e_commmerce_proj.DTOs.request.RegisterReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.LoginRespDTO;
import org.telusko.e_commmerce_proj.DTOs.response.UserRespDTO;
import org.telusko.e_commmerce_proj.mappers.UserMapper;
import org.telusko.e_commmerce_proj.model.Gamers;
import org.telusko.e_commmerce_proj.model.Role;
import org.telusko.e_commmerce_proj.repository.Login;

@Service
public class Login_service {

    @Autowired
    private Login loginservice;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
            private UserMapper UserMapper;


    BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public UserRespDTO save(RegisterReqDTO dto) {

        Gamers gamer = UserMapper.toEntity(dto);
        
            gamer.setRole(Role.ROLE_USER);
        

        gamer.setPassword(
                encoder.encode(gamer.getPassword())
        );

        Gamers savedUser = loginservice.save(gamer);

        return UserMapper.toResponseDTO(savedUser);
    }

    public LoginRespDTO verify(Gamers gamers)
    {
        Authentication authentication =

                authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(gamers.getUsername(),gamers.getPassword()));

        Gamers dbUser = loginservice.findByUsername(gamers.getUsername())
                .orElseThrow();
          String token=jwtService.JwtToken(
                dbUser.getUsername(),
                dbUser.getRole()
        );
        return new LoginRespDTO(token);
    }
}
```

## src/main/java/org/telusko/e_commmerce_proj/servlet/MyUserDetailService.java

```java
package org.telusko.e_commmerce_proj.servlet;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.telusko.e_commmerce_proj.model.Gamers;
import org.telusko.e_commmerce_proj.repository.Login;

import java.util.List;
import java.util.Optional;

@Service
public class MyUserDetailService implements UserDetailsService {
    private static final Logger log = LoggerFactory.getLogger(MyUserDetailService.class);
    @Autowired
    Login lg;
    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Optional<Gamers> gamer=lg.findByUsername(username);


        if(gamer.isEmpty()){
            log.debug("User not found: {}", username);
            throw new UsernameNotFoundException(username);
        }
        else {
            log.debug("User authenticated: {}", username);
            return new org.springframework.security.core.userdetails.User(
                    gamer.get().getUsername(),
                    gamer.get().getPassword(),
                    List.of(new SimpleGrantedAuthority(gamer.get().getRole().name()))
            );
        }
    }
}
```

## src/main/java/org/telusko/e_commmerce_proj/servlet/OAuth2SuccessHandler.java

```java
package org.telusko.e_commmerce_proj.servlet;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.telusko.e_commmerce_proj.model.Gamers;
import org.telusko.e_commmerce_proj.model.Role;
import org.telusko.e_commmerce_proj.repository.Login;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class OAuth2SuccessHandler implements AuthenticationSuccessHandler {

    private final Login login;

    private final JwtService jwtService;

    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication)
            throws IOException {

        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();

        String email = oAuth2User.getAttribute("email");

        Gamers user = login.findByUsername(email)
                .orElseGet(() -> {

                    Gamers newUser = new Gamers();

                    newUser.setUsername(email);

                    newUser.setPassword("");

                    newUser.setRole(Role.ROLE_USER);

                    return login.save(newUser);
                });

        String token = jwtService.JwtToken(
                user.getUsername(),
                user.getRole()
        );

        response.sendRedirect(
                "http://localhost:3000/oauth-success?token=" + token
        );
    }
}
```

## src/main/java/org/telusko/e_commmerce_proj/servlet/OrderService.java

```java
package org.telusko.e_commmerce_proj.servlet;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.telusko.e_commmerce_proj.DTOs.request.CheckoutReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.OrderItemRespDTO;
import org.telusko.e_commmerce_proj.DTOs.response.OrderRespDTO;
import org.telusko.e_commmerce_proj.model.*;
import org.telusko.e_commmerce_proj.repository.CartRepository;
import org.telusko.e_commmerce_proj.repository.Login;
import org.telusko.e_commmerce_proj.repository.OrderRepository;
import org.telusko.e_commmerce_proj.repository.Store;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private Store productRepository;

    @Autowired
    private Login loginRepository;

    @Transactional
    public OrderRespDTO checkout(String username, CheckoutReqDTO dto) {
        Gamers user = loginRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Idempotency is scoped to the authenticated user.
        Optional<Order> existingOrder = orderRepository
                .findByUserAndIdempotencyKey(user, dto.getIdempotencyKey());
        if (existingOrder.isPresent()) {
            return mapToOrderRespDTO(existingOrder.get());
        }

        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart is empty"));

        if (cart.getItems().isEmpty()) {
            throw new RuntimeException("Cannot place order with an empty cart");
        }

        Order order = new Order();
        order.setUser(user);
        order.setIdempotencyKey(dto.getIdempotencyKey());
        order.setStatus(OrderStatus.CONFIRMED);

        BigDecimal total = BigDecimal.ZERO;

        for (Cart_item cartItem : cart.getItems()) {
            Products product = cartItem.getProduct();
            int qty = cartItem.getQuantity();

            // 2. Atomic Stock Decrement: Prevents overselling
            int updatedRows = productRepository.decrementStock(product.getId(), qty);
            if (updatedRows == 0) {
                throw new RuntimeException("Stock unavailable for product: " + product.getName());
            }

            BigDecimal itemTotal = product.getPrice().multiply(BigDecimal.valueOf(qty));
            total = total.add(itemTotal);

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(product);
            orderItem.setQuantity(qty);
            orderItem.setPriceAtPurchase(product.getPrice());
            order.getItems().add(orderItem);
        }

        order.setTotalAmount(total);
        Order savedOrder = orderRepository.save(order);

        // 3. Clear cart after successful checkout
        cart.getItems().clear();
        cartRepository.save(cart);

        return mapToOrderRespDTO(savedOrder);
    }

    public List<OrderRespDTO> getOrderHistory(String username) {
        Gamers user = loginRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Order> orders = orderRepository.findByUserOrderByCreatedAtDesc(user);
        return orders.stream().map(this::mapToOrderRespDTO).toList();
    }

    @Transactional
    public OrderRespDTO cancelOrder(String username, Integer orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (!order.getUser().getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized to cancel this order");
        }

        if (order.getStatus() == OrderStatus.CANCELLED) {
            throw new RuntimeException("Order is already cancelled");
        }

        // Restore stock atomically
        for (OrderItem item : order.getItems()) {
            productRepository.incrementStock(item.getProduct().getId(), item.getQuantity());
        }

        order.setStatus(OrderStatus.CANCELLED);
        return mapToOrderRespDTO(orderRepository.save(order));
    }

    private OrderRespDTO mapToOrderRespDTO(Order order) {
        List<OrderItemRespDTO> itemDTOs = new ArrayList<>();
        for (OrderItem item : order.getItems()) {
            BigDecimal subtotal = item.getPriceAtPurchase()
                    .multiply(BigDecimal.valueOf(item.getQuantity()));

            itemDTOs.add(new OrderItemRespDTO(
                    item.getProduct().getId(),
                    item.getProduct().getName(),
                    item.getQuantity(),
                    item.getPriceAtPurchase(),
                    subtotal
            ));
        }

        return new OrderRespDTO(
                order.getId(),
                order.getStatus(),
                order.getTotalAmount(),
                order.getIdempotencyKey(),
                order.getCreatedAt(),
                itemDTOs
        );
    }
}
```

## src/main/java/org/telusko/e_commmerce_proj/servlet/ProdService.java

```java
package org.telusko.e_commmerce_proj.servlet;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.multipart.MultipartFile;
import org.telusko.e_commmerce_proj.DTOs.request.CreateProdDTO;
import org.telusko.e_commmerce_proj.DTOs.request.UpdateReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.ResponseProdDTO;
import org.telusko.e_commmerce_proj.model.Products;
import org.telusko.e_commmerce_proj.repository.Store;
import org.telusko.e_commmerce_proj.mappers.ProductMapper;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@org.springframework.stereotype.Service
public class ProdService {

    @Autowired
    private Store repository;

    @Autowired
    private ProductMapper productMapper;

    public ResponseProdDTO save(CreateProdDTO dto, MultipartFile img) {
        Products p = productMapper.toEntity(dto);

        try {
            p.setImage(img.getBytes());
            p.setImageName(img.getOriginalFilename());
            p.setImageType(img.getContentType());
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        Products ans= repository.save(p);
        ResponseProdDTO response = productMapper.toResponseDTO(ans);

        return response;
    }

    public Products getProduct(int id) {
        Optional<Products> p=repository.findById(id);
        return p.orElse(null);
    }

    public List<Products> getAll() {
        return repository.findAll();
    }

    public boolean existById(int id) {
        if(repository.existsById(id))
            return true;
        else
            return false;
    }

    public void deleteById(int id) {
        repository.deleteById(id);
    }

    public ResponseProdDTO saveUpdated(UpdateReqDTO dto, MultipartFile img,int id) {
        Products p=repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        productMapper.updateEntity(dto,p);
        if (img != null && !img.isEmpty()) {
            try {
                p.setImage(img.getBytes());
                p.setImageName(img.getOriginalFilename());
                p.setImageType(img.getContentType());
            } catch (IOException e) {
                throw new RuntimeException("Failed to update product image", e);
            }
        }
        Products ans= repository.save(p);
        ResponseProdDTO response = productMapper.toResponseDTO(ans);

        return response;
    }


    public List<ResponseProdDTO> searchProducts(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return getAll().stream().map(productMapper::toResponseDTO).toList();
        }

        // Append wildcards for fuzzy word matching (e.g., 'head*' matches 'headphones')
        String formattedKeyword = "+" + keyword.trim() + "*";
        List<Products> results = repository.searchProductsFullText(formattedKeyword);

        return results.stream()
                .map(productMapper::toResponseDTO)
                .toList();
    }
}
```

## src/main/java/org/telusko/e_commmerce_proj/servlet/SecConfig.java

```java
package org.telusko.e_commmerce_proj.servlet;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.telusko.e_commmerce_proj.filters.JWTFilter;

@Configuration
@EnableWebSecurity
public class SecConfig {

    @Autowired
    JWTFilter jwtAuthFilter;

    @Autowired
    MyUserDetailService userDetailService;

    @Autowired
    OAuth2SuccessHandler oAuth2SuccessHandler;

    private static final String[] SWAGGER_WHITELIST = {
            "/v3/api-docs/**",
            "/swagger-ui/**",
            "/swagger-ui.html"
    };

    @Bean
    public SecurityFilterChain  securityFilterchain(HttpSecurity http) throws Exception {
        http
                .csrf(configure->configure.disable())
                .sessionManagement(sess->sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth-> auth
                        .requestMatchers("/auth/login", "/register").permitAll()
                        .requestMatchers(SWAGGER_WHITELIST).permitAll()
                        .requestMatchers(HttpMethod.GET,
                                "/getall",
                                "/getProduct/**")
                        .hasAnyAuthority("ROLE_USER", "ROLE_ADMIN")

                        .requestMatchers(HttpMethod.POST,
                                "/addProduct")
                        .hasAuthority("ROLE_ADMIN")

                        .requestMatchers(HttpMethod.PUT,
                                "/update/**")
                        .hasAuthority("ROLE_ADMIN")

                        .requestMatchers(HttpMethod.DELETE,
                                "/delete/**")
                        .hasAuthority("ROLE_ADMIN")

                        .anyRequest().authenticated()
                )
                .authenticationProvider(authenticationProvider())
                .oauth2Login(oauth -> oauth
                        .successHandler(oAuth2SuccessHandler)
                )
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider dao=new DaoAuthenticationProvider(userDetailService);
        dao.setPasswordEncoder(new BCryptPasswordEncoder(10));
        return dao;
    }
    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}
```

## src/main/resources/application.properties

```properties
spring.application.name=e_commmerce_proj

spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/spring_security}
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=<REDACTED>

spring.jpa.hibernate.ddl-auto=none
spring.jpa.show-sql=false
spring.jpa.open-in-view=false

jwt.secret=<REDACTED>

spring.security.oauth2.client.registration.google.client-id=<REDACTED>
spring.security.oauth2.client.registration.google.client-secret=<REDACTED>
spring.security.oauth2.client.registration.google.scope=email,profile

gemini.api.key=<REDACTED>
```

## src/test/java/org/telusko/e_commmerce_proj/ECommmerceProjApplicationTests.java

```java
package org.telusko.e_commmerce_proj;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class ECommmerceProjApplicationTests {

    @Test
    void contextLoads() {
    }

}
```

