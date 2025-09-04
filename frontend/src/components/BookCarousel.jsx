import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const BookCarousel = ({ title }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/books');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setBooks(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []); // Empty dependency array means this effect runs once on mount

  const carouselStyle = {
    margin: '3rem 0',
  };

  const bookListStyle = {
    display: 'flex',
    gap: '1.5rem',
    overflowX: 'auto',
    padding: '1rem 0',
  };

  const bookCardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1rem',
    minWidth: '200px',
    backgroundColor: '#fff',
    textAlign: 'center',
  };

  const bookCoverStyle = {
    width: '100%',
    height: '180px',
    backgroundColor: '#e9ecef',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#6c757d'
  };

  const linkStyle = {
    textDecoration: 'none',
    color: 'inherit',
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div style={carouselStyle}>
      <h3 style={{ marginBottom: '1rem' }}>{title}</h3>
      <div style={bookListStyle}>
        {books.map(book => (
          <Link to={`/book/${book.id}`} key={book.id} style={linkStyle}>
            <div style={bookCardStyle}>
              <div style={bookCoverStyle}>Cover</div>
              <h4>{book.title}</h4>
              <p>${book.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BookCarousel;
