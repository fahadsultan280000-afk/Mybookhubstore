import React from 'react';

const Footer = () => {
  const footerStyle = {
    padding: '2rem',
    marginTop: 'auto',
    backgroundColor: '#343a40',
    color: 'white',
    textAlign: 'center',
  };

  return (
    <footer style={footerStyle}>
      <p>&copy; {new Date().getFullYear()} My Book Floor Hub. All rights reserved.</p>
      <p>
        <a href="#" style={{ color: '#adb5bd', margin: '0 0.5rem' }}>Privacy Policy</a> |
        <a href="#" style={{ color: '#adb5bd', margin: '0 0.5rem' }}>Terms of Service</a>
      </p>
    </footer>
  );
};

export default Footer;
