import React from 'react';
import ReactDOM from 'react-dom/client';
import ShopStore from './ShopStore';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
      <ShopStore />
  </React.StrictMode>
);

