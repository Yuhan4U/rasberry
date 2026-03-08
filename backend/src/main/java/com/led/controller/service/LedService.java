package com.led.controller.service;

import com.led.controller.model.LedState;
import com.pi4j.Pi4J;
import com.pi4j.context.Context;
import com.pi4j.io.gpio.digital.DigitalOutput;
import com.pi4j.io.gpio.digital.DigitalState;
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class LedService {

    private static final Logger logger = LoggerFactory.getLogger(LedService.class);
    private static final int LED_PIN = 17; // GPIO 17 (Physical Pin 11)

    @Value("${led.mock-mode:false}")
    private boolean mockMode;

    private Context pi4jContext;
    private DigitalOutput ledOutput;
    private boolean currentState = false;

    @PostConstruct
    public void init() {
        if (mockMode) {
            logger.info("Running in MOCK mode - no GPIO hardware will be used");
            return;
        }

        try {
            pi4jContext = Pi4J.newAutoContext();

            var config = DigitalOutput.newConfigBuilder(pi4jContext)
                    .id("led")
                    .name("LED")
                    .address(LED_PIN)
                    .shutdown(DigitalState.LOW)
                    .initial(DigitalState.LOW)
                    .provider("pigpio-digital-output");

            ledOutput = pi4jContext.create(config);
            logger.info("GPIO initialized on pin {} successfully", LED_PIN);
        } catch (Exception e) {
            logger.error("Failed to initialize GPIO. Falling back to mock mode: {}", e.getMessage());
            mockMode = true;
        }
    }

    @PreDestroy
    public void cleanup() {
        if (pi4jContext != null) {
            pi4jContext.shutdown();
            logger.info("Pi4J context shut down");
        }
    }

    public LedState turnOn() {
        currentState = true;
        if (!mockMode) {
            ledOutput.high();
        }
        if (mockMode) {
            logger.info("[SIMULATOR] LED: ████ ON ████  (GPIO 17 → HIGH)");
        } else {
            logger.info("LED turned ON");
        }
        return new LedState(true);
    }

    public LedState turnOff() {
        currentState = false;
        if (!mockMode) {
            ledOutput.low();
        }
        if (mockMode) {
            logger.info("[SIMULATOR] LED: ░░░░ OFF ░░░░ (GPIO 17 → LOW)");
        } else {
            logger.info("LED turned OFF");
        }
        return new LedState(false);
    }

    public LedState toggle() {
        if (currentState) {
            return turnOff();
        } else {
            return turnOn();
        }
    }

    public LedState getState() {
        return new LedState(currentState);
    }
}
