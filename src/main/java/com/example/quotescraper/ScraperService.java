package com.example.quotescraper;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
public class ScraperService {

    private final QuoteRepository quoteRepository;
    private static final String BASE_URL = "https://quotes.toscrape.com";

    public ScraperService(QuoteRepository quoteRepository) {
        this.quoteRepository = quoteRepository;
    }

    public List<Quote> scrapeQuotes() {
        List<Quote> allQuotes = new ArrayList<>();
        int page = 1;

        // We want 100 quotes. The site has 10 quotes per page.
        // So we need to scrape 10 pages.
        while (allQuotes.size() < 100) {
            try {
                String url = BASE_URL + "/page/" + page + "/";
                Document doc = Jsoup.connect(url).get();
                Elements quoteElements = doc.select(".quote");

                if (quoteElements.isEmpty()) {
                    break; // No more quotes
                }

                for (Element element : quoteElements) {
                    if (allQuotes.size() >= 100)
                        break;

                    String text = element.select(".text").text();
                    // Remove the quotes around the text if present
                    if (text.startsWith("“") && text.endsWith("”")) {
                        text = text.substring(1, text.length() - 1);
                    }

                    String author = element.select(".author").text();

                    Quote quote = new Quote(text, author);

                    // Save to DB if not exists
                    if (!quoteRepository.existsByTextAndAuthor(text, author)) {
                        quoteRepository.save(quote);
                    }

                    allQuotes.add(quote);
                }
                page++;
            } catch (IOException e) {
                e.printStackTrace();
                break;
            }
        }
        return allQuotes;
    }

    public List<Quote> getAllQuotes() {
        return quoteRepository.findAll();
    }
}
