import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import MagicCursor from './components/MagicCursor';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';
import {
  AboutPage,
  ProductsPage,
  ContactPage,
} from './pages/SubPages';
import { useTrishuStore } from './data/store';

export default function App() {
  const { categories, products, certs } = useTrishuStore();
  const [currentPage, setCurrentPage] = useState(() =>
    window.location.hash === '#admin' ? 'admin' : 'home'
  );
  const [productCategory, setProductCategory] = useState(
    () => categories[0]?.id || 'spices-agro'
  );

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === '#admin') setCurrentPage('admin');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (categories.length > 0 && !categories.some((c) => c.id === productCategory)) {
      setProductCategory(categories[0].id);
    }
  }, [categories, productCategory]);

  const handleSelectCategory = (catId) => {
    setProductCategory(catId);
    setCurrentPage('products');
  };

  const handleExitAdmin = () => {
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname);
    }
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentPage === 'admin') {
    return (
      <div className="app-shell">
        <AdminPage
          categories={categories}
          products={products}
          certs={certs}
          onExit={handleExitAdmin}
        />
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage onNavigate={setCurrentPage} certs={certs} />;
      case 'products':
        return (
          <ProductsPage
            onNavigate={setCurrentPage}
            categories={categories}
            products={products}
            initialCategory={productCategory}
            onCategoryChange={setProductCategory}
          />
        );
      case 'contact':
        return <ContactPage onNavigate={setCurrentPage} />;
      default:
        return (
          <HomePage
            onNavigate={setCurrentPage}
            onSelectCategory={handleSelectCategory}
            categories={categories}
            certs={certs}
          />
        );
    }
  };

  return (
    <div className="app-shell">
      <MagicCursor />
      <Header
        currentPage={currentPage}
        categories={categories}
        onNavigate={setCurrentPage}
        onSelectCategory={handleSelectCategory}
      />
      {renderPage()}
      <Footer
        categories={categories}
        onNavigate={setCurrentPage}
        onSelectCategory={handleSelectCategory}
      />
      <WhatsAppFloat />
    </div>
  );
}
