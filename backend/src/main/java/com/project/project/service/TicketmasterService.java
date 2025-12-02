package com.project.project.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.project.project.config.ApiConfig;

@Service
public class TicketmasterService {

    private final WebClient webClient;
    private final ApiConfig apiConfig;

    @Autowired
    public TicketmasterService(ApiConfig apiConfig) {
        this.apiConfig = apiConfig;
        this.webClient = WebClient.builder()
                .baseUrl("https://app.ticketmaster.com/discovery/v2")
                .build();
    }

    public String getEventsByCity(String city) {
        return webClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/events.json")
                        .queryParam("city", city)
                        .queryParam("apikey", apiConfig.getTicketMasterApiKey())
                        .build())
                .retrieve()
                .bodyToMono(String.class)
                .block(); 
    }
}
