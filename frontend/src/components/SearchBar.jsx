import React from 'react';

const SearchBar = () => {
  const searchBarStyle = {
    margin: '2rem auto',
    padding: '0.5rem',
    width: '80%',
    maxWidth: '600px',
    display: 'flex',
    border: '1px solid #ced4da',
    borderRadius: '8px',
  };

  const inputStyle = {
    flex: 1,
    border: 'none',
    outline: 'none',
    padding: '0.5rem',
    fontSize: '1rem',
  };

  const buttonStyle = {
    border: 'none',
    backgroundColor: '#007bff',
    color: 'white',
    padding: '0.5rem 1rem',
    cursor: 'pointer',
    borderRadius: '0 4px 4px 0',
  };

  return (
    <div style={searchBarStyle}>
      <input type="text" placeholder="Search by title, category, or tag..." style={inputStyle} />
      <button style={buttonStyle}>Search</button>
    </div>
  );
};

export default SearchBar;
