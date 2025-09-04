import React from 'react';

const Categories = () => {
  const categories = ['Technology', 'Science', 'History', 'Art', 'Business', 'Health'];

  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    margin: '2rem 0',
    flexWrap: 'wrap',
  };

  const categoryStyle = {
    padding: '1rem 1.5rem',
    border: '1px solid #ddd',
    borderRadius: '20px',
    cursor: 'pointer',
    backgroundColor: '#fff',
  };

  return (
    <div>
      <h3 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Browse by Category</h3>
      <div style={containerStyle}>
        {categories.map(cat => (
          <div key={cat} style={categoryStyle}>{cat}</div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
