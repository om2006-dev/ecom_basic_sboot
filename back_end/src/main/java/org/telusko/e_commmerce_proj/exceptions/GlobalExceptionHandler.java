package org.telusko.e_commmerce_proj.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
/*Validation fails → Spring throws MethodArgumentNotValidException → @RestControllerAdvice catches it →
 you dig into ex.getBindingResult()then from the binding result we do .getFieldErrors() to get the individual field problems →
 store it into a hashmap as error and the error message
 build a Map<field, message> → wrap it in a response body→ return it as JSON with HTTP 400.
* */
// WHY: Eliminates the need for boiler-plate try-catch blocks in your controllers and gives clients readable JSON error responses.
//combo os restcontroller + response body (converts to json)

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

        //spring by default expects a view(HTML PAGE) as a return object so @responsebody explicitly extracts the response
        //entity and converts each of its individual parts like status code message etc to json using jackson
        //and then return the response as a json
        //THIS WOULD BE REQ IF WE STRAIGHT RETURN THE HASHMAP,IF RETURNING THE HHT ENTITY ,SPRING DOES IT BY DEFAUT SO @RESPoNSE BODY IS NOT MUST HERE

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }
}