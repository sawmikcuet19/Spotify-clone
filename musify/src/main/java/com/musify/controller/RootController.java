package com.musify.controller;

import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/health")
public class RootController {


    private final MongoTemplate mongoTemplate;

    // Constructor name must match class
    public RootController(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    @GetMapping
    public String healthCheck() {
        return "API Working";
    }

    @GetMapping("/db-test")
    public String testDb() {
        String dbName = mongoTemplate.getDb().getName();
        return "Connected to database: " + dbName;
    }
}
