package com.project.project.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.project.project.config.ApiConfig;

@Service
public class OpenWeatherService {

    private final WebClient webClient;
    private final ApiConfig apiConfig;

    @Autowired
    public OpenWeatherService(ApiConfig apiConfig) {
        this.apiConfig = apiConfig;
        this.webClient = WebClient.builder()
                .baseUrl("https://api.openweathermap.org/data/2.5")
                .build();
    }

    public String getWeatherByCity(String city) {
        return webClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/weather")
                        .queryParam("q", city)
                        .queryParam("appid", apiConfig.getOpenweatherApiKey())
                        .queryParam("units", "metric") 
                        .build())
                .retrieve()
                .bodyToMono(String.class)
                .block();
    }
}
