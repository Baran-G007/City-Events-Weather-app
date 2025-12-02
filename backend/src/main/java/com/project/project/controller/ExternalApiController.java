package com.project.project.controller;
import org.springframework.web.bind.annotation.*;

import com.project.project.service.*;


@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/BG")
public class ExternalApiController {

    private final TicketmasterService ticketmasterService;
    private final OpenWeatherService weatherService;

    public ExternalApiController(TicketmasterService ticketmasterService, OpenWeatherService weatherService) {
        this.ticketmasterService = ticketmasterService;
        this.weatherService = weatherService;
    }

    @GetMapping("/events")
    public String getEvents(@RequestParam String city) {
        return ticketmasterService.getEventsByCity(city);
    }

    @GetMapping("/weather")
    public String getWeather(@RequestParam String city) {
        return weatherService.getWeatherByCity(city);
    }
}
