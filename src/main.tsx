import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from "react-router-dom";
import './index.css'
import App from './App.tsx'
import { CartProvider } from './context/CartProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <HashRouter>
  <StrictMode>
    <CartProvider>
    <App/>
    </CartProvider>
  </StrictMode>
  </HashRouter>,
)
