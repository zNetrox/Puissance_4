import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // 1. Importer
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode> {/* permet de trouver les bugs commun */}
    <BrowserRouter> {/* permet de gerer les URL */}
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);