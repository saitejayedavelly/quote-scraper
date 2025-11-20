package com.example.quotescraper;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/quotes")
@CrossOrigin(origins = "*")
public class QuoteController {

    private final ScraperService scraperService;

    public QuoteController(ScraperService scraperService) {
        this.scraperService = scraperService;
    }

    @GetMapping
    public List<Quote> getQuotes() {
        // For this assignment, The app will scrape quotes... Return 100 quotes".
        // We can trigger scrape and return.
        return scraperService.scrapeQuotes();
    }
}
