import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import emailjs from '@emailjs/browser';
import App from './App.jsx';
import { emailjsConfig } from './config/emailjs';

if (emailjsConfig.publicKey) {
  emailjs.init({ publicKey: emailjsConfig.publicKey });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
