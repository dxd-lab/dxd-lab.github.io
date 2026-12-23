import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const container = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

if (window.location.hash.startsWith('#/')) {
  // Redirect legacy HashRouter URLs (e.g. "/#/people") to clean paths ("/people")
  // so links shared before the switch to BrowserRouter keep working.
  window.location.replace(window.location.origin + window.location.hash.slice(1));
} else if (container.hasChildNodes()) {
  // Prerendered page: attach to the existing HTML.
  ReactDOM.hydrateRoot(container, app);
} else {
  // Dev server and 404.html: the page starts empty.
  ReactDOM.createRoot(container).render(app);
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
