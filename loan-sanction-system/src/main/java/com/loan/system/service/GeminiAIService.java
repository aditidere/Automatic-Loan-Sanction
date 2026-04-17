package com.loan.system.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;
import java.util.*;

@Service
public class GeminiAIService {

    @Value("${openrouter.api.key}")
    private String apiKey;

    @Value("${openrouter.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public String generateSummary(String fullName,
                                  Double loanAmount,
                                  Double emiAmount,
                                  Integer tenureMonths,
                                  Integer cibilScore,
                                  String riskCategory,
                                  String decision) {
        try {
            String prompt = String.format(
                    "You are a professional bank loan officer. " +
                            "Generate a formal, concise summary in under 5 sentences.\n\n" +
                            "Applicant: %s\n" +
                            "Loan Amount: Rs.%.0f\n" +
                            "EMI: Rs.%.2f\n" +
                            "Tenure: %d months\n" +
                            "Interest Rate: 12%%\n" +
                            "CIBIL Score: %d\n" +
                            "Risk Category: %s\n" +
                            "Decision: %s\n\n" +
                            "Write in professional bank tone"+"get 5 to 6 lines with neat professional and most convincing manner"+"start professionally directly its like a notification",
                    fullName, loanAmount, emiAmount,
                    tenureMonths, cibilScore, riskCategory, decision
            );

            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", "meta-llama/llama-3-8b-instruct");
            requestBody.put("messages", List.of(
                    Map.of("role", "user", "content", prompt)
            ));
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("Authorization", "Bearer " + apiKey);
            headers.set("HTTP-Referer", "http://localhost:5173");  // your React frontend URL
            headers.set("X-Title", "TrustLine Finance");
            HttpEntity<Map<String, Object>> entity =
                    new HttpEntity<>(requestBody, headers);

            ResponseEntity<Map> response = restTemplate.postForEntity(
                    apiUrl, entity, Map.class);

            Map body = response.getBody();
            List choices = (List) body.get("choices");
            Map firstChoice = (Map) choices.get(0);
            Map message = (Map) firstChoice.get("message");

            return (String) message.get("content");

        } catch (Exception e) {
            e.printStackTrace();
            return String.format(
                    "Dear %s, your loan application for Rs.%.0f has been %s. " +
                            "EMI: Rs.%.2f for %d months at 12%% interest.",
                    fullName, loanAmount, decision, emiAmount, tenureMonths
            );
        }
    }
}