import React from 'react';
import ReactDOM from 'react-dom/client';

// Bootstrap CSS only (grid + utilities). The Bootstrap JS bundle was
// loaded but never used — all drawers/menus are React-owned.
import 'bootstrap/dist/css/bootstrap.min.css';
import "./App.css";
import "./GlassTheme.css";
import App from './App';

const root = ReactDOM.createRoot(
  document.getElementById('root')
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);