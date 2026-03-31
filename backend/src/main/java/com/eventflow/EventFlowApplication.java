package com.eventflow;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class EventFlowApplication {
    public static void main(String[] args) {
        SpringApplication.run(EventFlowApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("  EventFlow Backend is RUNNING!");
        System.out.println("  API Base: http://localhost:8080/api");
        System.out.println("========================================\n");
    }
}
