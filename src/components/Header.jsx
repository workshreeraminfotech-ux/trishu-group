import React, { useState } from 'react';
import { Mail, Phone, Menu, X, ChevronDown } from 'lucide-react';
import { COMPANY, DIVISIONS } from '../data/trishuData';

export default function Header({ currentPage, categories = DIVISIONS, onNavigate, onSelectCategory }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (page) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goCategory = (catId) => {
    if (onSelectCategory) {
      onSelectCategory(catId);
    } else {
      onNavigate('products');
    }
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Topbar Area */}
      <div className="ijaro-topbar-area">
        <ul className="ijaro-topbar-right">
          <li>
            <a href={`mailto:${COMPANY.email}`}>
              <Mail size={14} strokeWidth={1.6} />
              <span>{COMPANY.email}</span>
            </a>
          </li>
          <li>
            <a href={`tel:${COMPANY.phoneHref}`}>
              <Phone size={14} strokeWidth={1.6} />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
          </li>
        </ul>
      </div>

      {/* Non-sticky header with restored 2-box border, centered nav & spacing below */}
      <header className="ijaro-header-area">
        <div className="ijaro-header-logo" onClick={() => go('home')} role="button" tabIndex={0}>
          <img src={COMPANY.logo} alt={`${COMPANY.name} logo`} decoding="sync" />
          <div className="ijaro-logo-text">
            <strong>{COMPANY.name}</strong>
          </div>
        </div>

        <div className="ijaro-menu-wrap">
          <nav className={`ijaro-main-menu ijaro-main-menu-center ${mobileOpen ? 'open' : ''}`}>
            <ul className="ijaro-menu-list">
              <li className={currentPage === 'home' ? 'active' : ''}>
                <button type="button" onClick={() => go('home')}>Home</button>
              </li>
              <li className={currentPage === 'about' ? 'active' : ''}>
                <button type="button" onClick={() => go('about')}>About Us</button>
              </li>
              <li className={`ijaro-has-dropdown ${currentPage === 'products' ? 'active' : ''}`}>
                <button type="button" onClick={() => categories[0] && goCategory(categories[0].id)}>
                  Our Products <ChevronDown size={14} className="dropdown-caret" />
                </button>
                <ul className="ijaro-dropdown-menu">
                  {categories.map((div) => (
                    <li key={div.id}>
                      <button type="button" onClick={() => goCategory(div.id)}>
                        {div.shortTitle}
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
              <li className={currentPage === 'contact' ? 'active' : ''}>
                <button type="button" onClick={() => go('contact')}>Contact</button>
              </li>
            </ul>
            {mobileOpen && (
              <div className="ijaro-mobile-contact">
                <a href={`mailto:${COMPANY.email}`}>
                  <Mail size={14} /> {COMPANY.email}
                </a>
                <a href={`tel:${COMPANY.phoneHref}`}>
                  <Phone size={14} /> {COMPANY.phoneDisplay}
                </a>
                <button type="button" className="ijaro-header-btn" onClick={() => go('contact')}>
                  Contact Us
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M10.1865 1.06237L0 11.2484L0.751627 12L10.9376 1.81347V8.85645H12V0H3.14355V1.06237H10.1865Z"
                    />
                  </svg>
                </button>
              </div>
            )}
          </nav>

          <div className="ijaro-nav-right">
            <button type="button" className="ijaro-header-btn desktop-only" onClick={() => go('contact')}>
              Get in Touch
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M10.1865 1.06237L0 11.2484L0.751627 12L10.9376 1.81347V8.85645H12V0H3.14355V1.06237H10.1865Z"
                />
              </svg>
            </button>

            <button
              type="button"
              className="ijaro-mobile-btn"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
