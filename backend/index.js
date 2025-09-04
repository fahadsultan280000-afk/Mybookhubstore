const express = require('express');
const cors = require('cors');
const { generateText } = require('./aiService');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json()); // for parsing application/json

// A simple root route to check if the server is running
app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

// In-memory data store
let books = [
  { id: 1, title: 'The Future of AI', author: 'Dr. Evelyn Reed', price: 12.99, category: 'Technology', content: 'This is a sample book about the future of AI.' },
  { id: 2, title: 'A Brief History of Time', author: 'Stephen Hawking', price: 14.99, category: 'Science', content: 'This is a sample book about cosmology.' },
  { id: 3, title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', price: 15.99, category: 'History', content: 'This is a sample book about the history of humankind.' },
];
let nextId = 4;

// API Routes
app.get('/api/books', (req, res) => {
  res.json(books);
});

app.get('/api/books/:id', (req, res) => {
  const { id } = req.params;
  const book = books.find(b => b.id === parseInt(id));

  if (book) {
    res.json(book);
  } else {
    res.status(404).json({ message: 'Book not found' });
  }
});

app.post('/api/generate-book', async (req, res) => {
  const { topic } = req.body;

  if (!topic) {
    return res.status(400).json({ message: 'Topic is required' });
  }

  try {
    const prompt = `Write a short, engaging, 5-chapter e-book about "${topic}". Include an introduction and a conclusion.`;
    const generatedContent = await generateText(prompt);

    const newBook = {
      id: nextId++,
      title: topic,
      author: 'AI Author',
      price: (Math.random() * (20 - 10) + 10).toFixed(2), // Random price between 10 and 20
      category: 'AI Generated',
      content: generatedContent,
    };

    books.push(newBook);
    console.log(`New book generated: ${newBook.title}`);
    res.status(201).json(newBook); // Return 201 Created with the new book
  } catch (error) {
    res.status(500).json({ message: 'Failed to generate book content', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
