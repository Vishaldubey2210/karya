import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

const googleFontsLink = document.getElementById('google-fonts-css');
if (googleFontsLink) {
  googleFontsLink.media = 'all';
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

