import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { COMPANY, DIVISIONS } from '../data/trishuData';

export default function Footer({ categories = DIVISIONS, onNavigate, onSelectCategory }) {
  const go = (page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const goCat = (catId) => {
    if (onSelectCategory) onSelectCategory(catId);
    else onNavigate('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="ijaro-footer">
      <div className="ijaro-footer-container">
        <div className="ijaro-footer-top">
          {/* Column 1: Logo + Address + Side-by-side Phone & Email */}
          <div className="ijaro-footer-col-main">
            <div className="ijaro-footer-widget">
              <div className="ijaro-footer-logo">
                <img src={COMPANY.logo} alt={COMPANY.name} />
                <span>{COMPANY.name}</span>
              </div>

              <div className="ijaro-contact-area">
                <div className="ijaro-hotline-area">
                  <div className="icon">
                    <MapPin size={22} strokeWidth={1.5} />
                  </div>
                  <div className="content">
                    <p>
                      {COMPANY.addressLines.map((line, i) => (
                        <React.Fragment key={i}>
                          {line}
                          {i < COMPANY.addressLines.length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                </div>
              </div>

              <div className="ijaro-contact-area ijaro-contact-pair">
                <div className="ijaro-hotline-area">
                  <div className="icon">
                    <Phone size={22} strokeWidth={1.5} />
                  </div>
                  <div className="content">
                    <span>To More Inquiry</span>
                    <h6>
                      <a href={`tel:${COMPANY.phoneHref}`}>{COMPANY.phoneDisplay}</a>
                    </h6>
                  </div>
                </div>

                <div className="ijaro-hotline-area">
                  <div className="icon">
                    <Mail size={22} strokeWidth={1.5} />
                  </div>
                  <div className="content">
                    <span>To Send Mail</span>
                    <h6>
                      <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                    </h6>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="ijaro-footer-col-links">
            <div className="ijaro-footer-widget">
              <div className="widget-title">
                <h3>Quick Links</h3>
              </div>
              <div className="menu-container">
                <ul className="use_link_ul">
                  <li>
                    <button type="button" onClick={() => go('home')}>Home</button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('about')}>About Us</button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('products')}>Our Products</button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('contact')}>Contact Us</button>
                  </li>
                  <li>
                    <button type="button" onClick={() => go('admin')}>Admin Panel</button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Column 3: Our Products */}
          <div className="ijaro-footer-col-products">
            <div className="ijaro-footer-widget">
              <div className="widget-title">
                <h3>Our Products</h3>
              </div>
              <div className="menu-container">
                <ul>
                  {categories.map((div) => (
                    <li key={div.id}>
                      <button type="button" onClick={() => goCat(div.id)}>
                        {div.shortTitle}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="ijaro-footer-btm">
          <div className="copyright-area">
            <p>
              Copyright {new Date().getFullYear()} <button type="button" onClick={() => go('home')}>{COMPANY.name}</button> all rights reserved.
            </p>
          </div>
          <div className="copyright-area">
            <p>
              Design and developed by{' '}
              <a
                href="https://www.matrixtechx.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-credit-link"
              >
                MatrixTechX
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
