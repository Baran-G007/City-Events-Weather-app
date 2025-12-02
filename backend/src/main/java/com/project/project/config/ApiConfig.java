package com.project.project.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ApiConfig {

    @Value("${ticketmaster.api.key}")
    private String ticketmasterapikey;

    @Value("${openweather.api.key}")
    private String openweatherApiKey;

    @Value("${jwt.secret}")
    private String jwtSecret;

    public String getTicketMasterApiKey() {
        return ticketmasterapikey;
    }

    public String getOpenweatherApiKey() {
        return openweatherApiKey;
    }

    public String getJwtSecret() {
        return jwtSecret;
    }
}
