import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './i18n'
import './index.css'
import App from './App.jsx'

const saved = localStorage.getItem('i18nextLng');
const lng = saved?.split('-')[0] || 'en';
document.documentElement.dir = lng === 'fa' ? 'rtl' : 'ltr';
document.documentElement.lang = lng;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
