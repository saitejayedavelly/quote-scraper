import React, { useState, useEffect } from 'react';

// Define the Quote type
interface Quote {
    id: number;
    text: string;
    author: string;
}

// Define the component props
interface ResultsProps {
    apiUrl?: string;
}

const Results: React.FC<ResultsProps> = ({ apiUrl = 'http://localhost:8080/quotes' }) => {
    const [quotes, setQuotes] = useState<Quote[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [selectedAuthor, setSelectedAuthor] = useState<string>('all');

    // Fetch quotes from API
    useEffect(() => {
        const fetchQuotes = async (): Promise<void> => {
            try {
                setLoading(true);
                const response = await fetch(apiUrl);

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data: Quote[] = await response.json();
                setQuotes(data);
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch quotes');
                console.error('Error fetching quotes:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchQuotes();
    }, [apiUrl]);

    // Get unique authors for filter
    const uniqueAuthors = Array.from(new Set(quotes.map((q) => q.author))).sort();

    // Filter quotes based on search and author
    const filteredQuotes = quotes.filter((quote) => {
        const matchesSearch =
            quote.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
            quote.author.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesAuthor = selectedAuthor === 'all' || quote.author === selectedAuthor;
        return matchesSearch && matchesAuthor;
    });

    const handleReload = (): void => {
        window.location.reload();
    };

    // Loading state
    if (loading) {
        return (
            <div className="results-container">
                <div className="loading-spinner" role="status" aria-live="polite">
                    <div className="spinner" />
                    <p>Loading quotes...</p>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="results-container">
                <div className="error-message" role="alert">
                    <h2>⚠️ Error</h2>
                    <p>{error}</p>
                    <button type="button" onClick={handleReload}>
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="results-container">
            <header className="results-header">
                <h1>📚 Quotes Collection</h1>
                <p className="quote-count">Total Quotes: {quotes.length}</p>
            </header>

            <div className="filters">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search quotes or authors..."
                    value={searchTerm}
                    onChange={(e): void => setSearchTerm(e.target.value)}
                    aria-label="Search quotes"
                />

                <select
                    className="author-filter"
                    value={selectedAuthor}
                    onChange={(e): void => setSelectedAuthor(e.target.value)}
                    aria-label="Filter by author"
                >
                    <option value="all">All Authors ({uniqueAuthors.length})</option>
                    {uniqueAuthors.map((author) => (
                        <option key={author} value={author}>
                            {author}
                        </option>
                    ))}
                </select>
            </div>

            <p className="filtered-count">
                Showing {filteredQuotes.length} of {quotes.length} quotes
            </p>

            <div className="quotes-grid">
                {filteredQuotes.length > 0 ? (
                    filteredQuotes.map((quote) => (
                        <article key={quote.id} className="quote-card">
                            <div className="quote-text">
                                <span className="quote-mark" aria-hidden="true">
                                    "
                                </span>
                                {quote.text}
                                <span className="quote-mark" aria-hidden="true">
                                    "
                                </span>
                            </div>
                            <div className="quote-author">— {quote.author}</div>
                            <div className="quote-id">#{quote.id}</div>
                        </article>
                    ))
                ) : (
                    <div className="no-results">
                        <p>No quotes found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Results;
