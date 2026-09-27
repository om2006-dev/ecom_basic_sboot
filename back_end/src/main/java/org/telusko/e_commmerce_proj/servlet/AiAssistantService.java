package org.telusko.e_commmerce_proj.servlet;

import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Locale;

@Service
public class AiAssistantService {

    private static final Logger logger = LoggerFactory.getLogger(AiAssistantService.class);

    private static final String SYSTEM_INSTRUCTION =
            "You are ENIGMA AI, an elite tactical hardware support assistant for an e-commerce platform. " +
            "Answer customer queries concisely, professionally, and accurately in under 80 words.";

    @Value("${gemini.api.key:}")
    private String apiKey;

    public String generateResponse(String userMessage) {
        // 1. Input Validation
        if (userMessage == null || userMessage.trim().isEmpty()) {
            throw new IllegalArgumentException("Message input cannot be empty.");
        }

        String sanitizedInput = userMessage.trim();
        if (sanitizedInput.length() > 500) {
            sanitizedInput = sanitizedInput.substring(0, 500);
        }

        // 2. Google GenAI API Call (if API key is present and configured)
        if (apiKey != null && !apiKey.trim().isEmpty() && !apiKey.startsWith("AQ.")) {
            try {
                Client client = Client.builder().apiKey(apiKey.trim()).build();

                String prompt = SYSTEM_INSTRUCTION + "\nCustomer Query: " + sanitizedInput;
                GenerateContentResponse response = client.models.generateContent("gemini-1.5-flash", prompt, null);

                if (response != null && response.text() != null && !response.text().trim().isEmpty()) {
                    return response.text().trim();
                }
            } catch (Exception e) {
                logger.warn("Google GenAI API call failed, falling back to rule-based engine: {}", e.getMessage());
            }
        }

        // 3. Fallback Response Generator
        return generateFallbackResponse(sanitizedInput);
    }

    private String generateFallbackResponse(String input) {
        String lower = input.toLowerCase(Locale.ROOT);

        if (lower.contains("hello") || lower.contains("hi") || lower.contains("hey") || lower.contains("greetings")) {
            return "Greetings Operative! ENIGMA AI neural systems online. How can I assist with your tactical gear, orders, or hardware specifications today?";
        } else if (lower.contains("order") || lower.contains("track") || lower.contains("status")) {
            return "You can track your active gear deployments and view past orders directly under your 'Order History' tab in the navigation menu.";
        } else if (lower.contains("ship") || lower.contains("delivery") || lower.contains("deliver")) {
            return "All Enigma tactical shipments feature expedited global telemetry delivery within 2-4 business days with end-to-end encrypted tracking.";
        } else if (lower.contains("return") || lower.contains("refund") || lower.contains("warranty")) {
            return "All Enigma hardware is backed by our 30-day tactical satisfaction guarantee and a 2-year comprehensive manufacturer warranty.";
        } else if (lower.contains("product") || lower.contains("gear") || lower.contains("item") || lower.contains("catalog")) {
            return "Browse our complete catalog in the 'All Gear' section, featuring next-gen cybernetic headsets, mechanical keyboards, and precision peripherals.";
        } else if (lower.contains("pay") || lower.contains("checkout") || lower.contains("card") || lower.contains("price")) {
            return "We support secure zero-trust checkout protocols including Credit/Debit Cards, Google Pay, and encrypted payment channels.";
        } else if (lower.contains("cart") || lower.contains("arsenal")) {
            return "Access your current loadout in 'Your Arsenal' (cart icon top right) to adjust quantities or proceed to checkout.";
        } else if (lower.contains("contact") || lower.contains("human") || lower.contains("support") || lower.contains("help")) {
            return "Support Operatives are on standby 24/7. For urgent inquiries, reach our command center at support@enigma-gear.internal.";
        } else {
            return "Enigma telemetry received for query: \"" + input + "\". All hardware modules are operational. Check our All Gear catalog or Order History for further details.";
        }
    }
}
