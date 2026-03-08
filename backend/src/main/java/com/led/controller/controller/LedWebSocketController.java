package com.led.controller.controller;

import com.led.controller.model.LedState;
import com.led.controller.service.LedService;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
public class LedWebSocketController {

    private final LedService ledService;
    private final SimpMessagingTemplate messagingTemplate;

    public LedWebSocketController(LedService ledService, SimpMessagingTemplate messagingTemplate) {
        this.ledService = ledService;
        this.messagingTemplate = messagingTemplate;
    }

    @MessageMapping("/led/on")
    @SendTo("/topic/led-state")
    public LedState turnOn() {
        return ledService.turnOn();
    }

    @MessageMapping("/led/off")
    @SendTo("/topic/led-state")
    public LedState turnOff() {
        return ledService.turnOff();
    }

    @MessageMapping("/led/toggle")
    @SendTo("/topic/led-state")
    public LedState toggle() {
        return ledService.toggle();
    }

    @MessageMapping("/led/state")
    @SendTo("/topic/led-state")
    public LedState getState() {
        return ledService.getState();
    }

    // REST endpoint for initial state fetch
    @GetMapping("/api/led/state")
    @ResponseBody
    public LedState getStateRest() {
        return ledService.getState();
    }
}
