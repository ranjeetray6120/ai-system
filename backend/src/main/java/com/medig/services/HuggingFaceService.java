package com.medig.services;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.HashMap;
import java.util.Map;

@Service
public class HuggingFaceService {

    @Value("${hf.api.token}")
    private String hfToken;

    @Value("${hf.model.url}")
    private String modelUrl;

    @Autowired
    private RestTemplate restTemplate;

    public byte[] generateImage(String prompt) throws Exception {
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + hfToken);
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setAccept(java.util.Collections.singletonList(MediaType.IMAGE_PNG));

        Map<String, Object> body = new HashMap<>();
        body.put("inputs", prompt);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<byte[]> response = restTemplate.postForEntity(modelUrl, request, byte[].class);

            if (response.getStatusCode() == HttpStatus.OK) {
                return response.getBody();
            } else {
                throw new Exception("Hugging Face API error: " + response.getStatusCode());
            }
        } catch (Exception e) {
            e.printStackTrace();
            throw new Exception("Error calling Hugging Face Service: " + e.getMessage());
        }
    }
}
