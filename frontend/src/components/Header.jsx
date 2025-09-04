import React from 'react';

const Header = () => {
  return (
    <header style={{ padding: '1rem', backgroundColor: '#fff', borderBottom: '1px solid #ddd' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1280px', margin: '0 auto' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>My Book Floor Hub</h1>
        <nav>
          <a href="#" style={{ margin: '0 1rem' }}>Home</a>
          <a href="#" style={{ margin: '0 1rem' }}>Browse</a>
          <a href="#" style={{ margin: '0 1rem' }}>About</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
