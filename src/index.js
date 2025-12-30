/**
 * Application Entry Point
 * 
 * This file is the entry point for the React application.
 * It renders the root App component into the DOM.
 * 
 * React.StrictMode enables additional development checks and warnings:
 * - Identifies components with unsafe lifecycles
 * - Warns about deprecated APIs
 * - Detects unexpected side effects
 * - Ensures reusable state
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Global styles
import App from './App';

// Create root element for React 18+ concurrent rendering
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the app with StrictMode for development best practices
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
