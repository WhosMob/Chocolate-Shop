import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './layout/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import AboutUs from './pages/AboutUs';

function LanguageRedirect() {
  const location = useLocation();

  useEffect(() => {
    const saved = localStorage.getItem('i18nextLng');
    if (saved && (saved === 'en' || saved === 'fa' || saved.startsWith('en') || saved.startsWith('fa'))) {
      const lng = saved.split('-')[0];
      if (lng === 'fa') {
        document.documentElement.dir = 'rtl';
        document.documentElement.lang = 'fa';
      }
    }
  }, []);

  const segments = location.pathname.split('/').filter(Boolean);
  const firstSegment = segments[0];

  if (firstSegment === 'en' || firstSegment === 'fa') {
    return null;
  }

  const saved = localStorage.getItem('i18nextLng');
  const lng = saved?.split('-')[0] || 'en';

  return <Navigate to={`/${lng}${location.pathname}`} replace />;
}

function LangLayout() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="about" element={<AboutUs />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageRedirect />
      <Routes>
        <Route path="/en/*" element={<LangLayout />} />
        <Route path="/fa/*" element={<LangLayout />} />
        <Route path="*" element={<Navigate to="/en" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
