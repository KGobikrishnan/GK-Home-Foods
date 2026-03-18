import React, { useState } from 'react';
import Home from './pages/Home';
import Order from './pages/Order';

export default function App() {
  const [page, setPage] = useState('home');

  return (
    <>
      {page === 'home' && (
        <Home onOrderClick={() => setPage('order')} />
      )}
      {page === 'order' && (
        <Order onBack={() => setPage('home')} />
      )}
    </>
  );
}