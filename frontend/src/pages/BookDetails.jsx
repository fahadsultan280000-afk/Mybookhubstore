import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookDetails = async () => {
      try {
        const response = await fetch(`http://localhost:3001/api/books/${id}`);
        if (!response.ok) {
          throw new Error('Book not found or network response was not ok');
        }
        const data = await response.json();
        setBook(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookDetails();
  }, [id]); // Dependency array with [id] ensures this runs when the id changes

  const containerStyle = {
    padding: '2rem',
    maxWidth: '800px',
    margin: '2rem auto',
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    borderRadius: '8px',
  };

  if (loading) {
    return <div style={containerStyle}>Loading book details...</div>;
  }

  if (error) {
    return <div style={containerStyle}>Error: {error}</div>;
  }

  if (!book) {
    return <div style={containerStyle}>Book not found.</div>;
  }

  return (
    <div style={containerStyle}>
      <h2>{book.title}</h2>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Category:</strong> {book.category}</p>
      <p><strong>Price:</strong> ${book.price}</p>
      <br />
      <p>This is where the full book description would go. For now, it's just a placeholder.</p>
      <br />
      <Link to="/">Back to Home</Link>
    </div>
  );
};

export default BookDetails;
