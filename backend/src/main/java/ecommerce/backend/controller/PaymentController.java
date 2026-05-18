package ecommerce.backend.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin("*")
public class PaymentController {

    @PostMapping("/create")
    public Map<String, String> createPayment() {

        Map<String, String> response = new HashMap<>();

        response.put("status", "SUCCESS");
        response.put("message", "Payment Created");

        return response;
    }
}