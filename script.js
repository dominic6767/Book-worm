// Book quotes database
const booksDatabase = [
    {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        quotes: [
            "You never really understand a person until you consider things from his point of view",
            "The one thing that doesn't abide by majority rule is a person's conscience",
            "Simply because we were licked a hundred years before we started is no reason for us not to try to win"
        ]
    },
    {
        title: "1984",
        author: "George Orwell",
        quotes: [
            "It was a pleasure to burn",
            "War is peace. Freedom is slavery. Ignorance is strength",
            "The Party told you to reject the evidence of your eyes and ears"
        ]
    },
    {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        quotes: [
            "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife",
            "I declare after all there is no enjoyment like reading",
            "There is nothing I would not do for those who are really my friends"
        ]
    },
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        quotes: [
            "So we beat on, boats against the current, borne back ceaselessly into the past",
            "The only thing that excites me now is very straight hair and the ability to play jazz on the saxophone",
            "He smiled understandingly—much more than understandingly. It was one of those rare smiles that faced—or seemed to face—the whole external world"
        ]
    },
    {
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        quotes: [
            "If you really want to hear about it, the first thing you'll probably want to know is where I was born",
            "It really does. It kills me",
            "Everybody's got it, I swear they do. Thousands of people probably get killed by it, too, every year"
        ]
    },
    {
        title: "Jane Eyre",
        author: "Charlotte Brontë",
        quotes: [
            "I am not an angel, and I will not pretend to be",
            "Life appears to me too short to be spent in nursing animosity or registering wrongs",
            "I would always rather be happy than dignified"
        ]
    },
    {
        title: "Wuthering Heights",
        author: "Emily Brontë",
        quotes: [
            "I cannot let you burn me up, nor can I resist you",
            "He's more myself than I am. Whatever our souls are made of, his and mine are the same",
            "I've dreamt in my life dreams that have stayed with me ever after, and changed my ideas; they've gone through and through me, like wine through water"
        ]
    },
    {
        title: "The Lord of the Rings",
        author: "J.R.R. Tolkien",
        quotes: [
            "All we have to decide is what to do with the time that is given us",
            "Even the smallest person can change the course of the future",
            "Not all those who wander are lost"
        ]
    },
    {
        title: "Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling",
        quotes: [
            "It is our choices that show what we truly are, far more than our abilities",
            "Happiness can be found even in the darkest of times, if one only remembers to turn on the light",
            "It takes a great deal of bravery to stand up to our enemies, but just as much to stand up to our friends"
        ]
    },
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        quotes: [
            "In a hole in the ground there lived a hobbit",
            "Misery, misery! We hates it forever",
            "The road goes ever on and on"
        ]
    }
];

// Search functionality
const searchInput = document.getElementById('quoteInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');

function searchQuote(query) {
    if (!query.trim()) {
        resultsDiv.innerHTML = '<p class="no-results">Enter a quote or book title to search...</p>';
        return;
    }

    const lowerQuery = query.toLowerCase();
    const matches = [];

    // Search through all books and quotes
    booksDatabase.forEach(book => {
        // Check if book title or author matches
        if (book.title.toLowerCase().includes(lowerQuery) || book.author.toLowerCase().includes(lowerQuery)) {
            matches.push({
                type: 'book',
                title: book.title,
                author: book.author,
                quotes: book.quotes
            });
            return;
        }

        // Check if any quote matches
        book.quotes.forEach(quote => {
            if (quote.toLowerCase().includes(lowerQuery)) {
                matches.push({
                    type: 'quote',
                    title: book.title,
                    author: book.author,
                    quote: quote
                });
            }
        });
    });

    // Display results
    if (matches.length === 0) {
        resultsDiv.innerHTML = '<p class="no-results">🤔 No matches found. Try another quote or book title!</p>';
    } else {
        resultsDiv.innerHTML = matches.map(match => `
            <div class="result-card">
                <h3>📖 ${match.title}</h3>
                <p><strong>Author:</strong> ${match.author}</p>
                ${match.type === 'quote' ? `<p><strong>Quote:</strong> "${match.quote}"</p>` : ''}
                <button class="share-btn" onclick="shareResult('${match.title}', '${match.author}')">Share</button>
            </div>
        `).join('');
    }
}

function shareResult(title, author) {
    const text = `Found it on Book Worm! 📚 "${title}" by ${author}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Book Worm',
            text: text
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(text);
        alert('Copied to clipboard!');
    }
}

// Event listeners
searchBtn.addEventListener('click', () => searchQuote(searchInput.value));
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchQuote(searchInput.value);
});

// Initial message
resultsDiv.innerHTML = '<p class="no-results">🔍 Enter a quote or book title to get started...</p>';