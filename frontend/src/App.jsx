import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

// Component Imports
import Header from './components/Header';
import Banner from './components/Banner';
import Categories from './components/Categories';
import SearchBar from './components/SearchBar';
import BookCarousel from './components/BookCarousel';
import Footer from './components/Footer';

// Page Imports
import BookDetails from './pages/BookDetails';

// Homepage Layout Component
const Homepage = () => {
  return (
    <>
      <Banner />
      <SearchBar />
      <Categories />
      <BookCarousel title="New Releases" />
      <BookCarousel title="Top Sellers" />
    </>
  );
};

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/book/:id" element={<BookDetails />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
