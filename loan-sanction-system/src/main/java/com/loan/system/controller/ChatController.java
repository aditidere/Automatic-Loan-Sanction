package com.loan.system.controller;

import com.loan.system.dto.ChatRequest;
import com.loan.system.dto.ChatResponse;
import com.loan.system.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/chat")
public class ChatController {
    @Autowired
    private ChatService chatService;
    @PostMapping("/ai")
    public ResponseEntity<ChatResponse> sendMessage(@RequestBody ChatRequest request) {
        String reply = chatService.chat(request.getMessage(), request.getHistory());
        return ResponseEntity.ok(new ChatResponse(reply));
    }

}
