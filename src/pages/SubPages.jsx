import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Layers,
  Sprout,
  ShieldCheck,
  Package,
  Award,
  Globe,
  CheckCircle2,
  X,
} from 'lucide-react';
import {
  COMPANY,
  DIVISIONS,
  FEATURED_PRODUCTS,
  WHY_CHOOSE_US,
  EXPORT_WORKFLOW,
  CERTIFICATIONS,
  FAQS,
} from '../data/trishuData';
import ContactFormSection from '../components/ContactFormSection';

const ICON_MAP = {
  layers: Layers,
  sprout: Sprout,
  shield: ShieldCheck,
  package: Package,
  award: Award,
  globe: Globe,
};

function SubpageHero({ kicker, title, subtitle, onNavigate, pageLabel, bgImage }) {
  return (
    <section
      className="ijaro-subpage-hero"
      style={bgImage ? { backgroundImage: `url(${bgImage})` } : undefined}
    >
      <div className="ijaro-subpage-hero-overlay" />
      <div className="ijaro-sub-container ijaro-subpage-hero-content">
        <div className="ijaro-breadcrumb-row">
          <button type="button" onClick={() => onNavigate('home')}>Home</button>
          <span>•</span>
          <span>{pageLabel}</span>
        </div>
        <div className="ijaro-section-title1-two-white" style={{ marginBottom: 0 }}>
          <span>{kicker}</span>
          <h1>{title}</h1>
        </div>
        <p className="ijaro-subpage-desc">{subtitle}</p>
      </div>
    </section>
  );
}

export function AboutPage({ onNavigate, certs = CERTIFICATIONS }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main>
      <SubpageHero
        kicker="About Company"
        title={`${COMPANY.name} — Premier Indian Merchant Exporter`}
        subtitle={`Formerly known as ${COMPANY.formerName}, we connect India's finest manufacturers and farming networks with global markets across 30+ countries.`}
        onNavigate={onNavigate}
        pageLabel="About Us"
        bgImage="/images/hero-about.jpg"
      />

      {/* Who We Are — exact homepage banner-bottom rhythm */}
      <section className="mb-130" style={{ paddingTop: 90 }}>
        <div className="ijaro-sub-container">
          <div className="ijaro-banner-bottom-grid">
            <div className="ijaro-banner-img">
              <img src={COMPANY.aboutImage} alt={COMPANY.name} />
            </div>
            <div className="ijaro-banner-right-content">
              <div className="ijaro-sub-title" style={{ marginBottom: 20 }}>
                <span>Who We Are</span>
              </div>
              <h2 className="ijaro-sub-heading" style={{ marginBottom: 22 }}>
                Delivering Trust, Exporting Excellence Worldwide.
              </h2>
              <p className="mb-20">
                Based in <strong>{COMPANY.locationShort}</strong>, {COMPANY.name} specializes in the
                global export of a diverse product portfolio — including{' '}
                <strong>
                  Spices, Agro Commodities, Ceramics, Sanitaryware &amp; Tiles, Chemical Products,
                  Architectural Hardware,
                </strong>{' '}
                and <strong>PVC &amp; CPVC Pipes</strong>.
              </p>
              <p style={{ marginBottom: 30 }}>
                Our clients benefit from competitive pricing, consolidated multi-product container
                shipments, transparent documentation, and reliable on-time ocean freight delivery.
              </p>
              <button
                type="button"
                className="ijaro-primary-btn1"
                onClick={() => onNavigate('contact')}
              >
                Request Export Quote
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M10.1865 1.06237L0 11.2484L0.751627 12L10.9376 1.81347V8.85645H12V0H3.14355V1.06237H10.1865Z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Export Workflow — #f1f1f1 wrapper + exact ijaro-eg-card-2 */}
      <section style={{ backgroundColor: '#f1f1f1', padding: '90px 0' }} className="mb-130">
        <div className="ijaro-sub-container">
          <div style={{ marginBottom: 48 }}>
            <div className="ijaro-sub-title" style={{ marginBottom: 18 }}>
              <span>Export Workflow</span>
            </div>
            <h2 className="ijaro-sub-heading">From Indian Source to Overseas Port</h2>
          </div>
          <div className="ijaro-sub-grid-4">
            {EXPORT_WORKFLOW.map((step) => (
              <div key={step.num} className="ijaro-eg-card-2">
                <div className="sl-no">
                  <h3>{step.num}</h3>
                </div>
                <div className="content" style={{ paddingTop: 28 }}>
                  <h5>{step.title}</h5>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Certifications — exact homepage dark CSR band */}
      <section className="ijaro-about-section2 mb-130" id="quality-certifications">
        <div className="ijaro-about-top">
          <div className="ijaro-sub-container">
            <div className="ijaro-section-title1-two-white">
              <span>Quality &amp; Certifications</span>
              <h2>Verified Export Compliance &amp; Global Standards</h2>
            </div>
            <p className="ijaro-about-desc" style={{ marginBottom: 38 }}>
              Every shipment from {COMPANY.name} undergoes multi-stage laboratory testing, cleaning,
              grading, and hygienic moisture-proof export packaging backed by government and
              international compliance certifications.
            </p>

            <div className="ijaro-review-and-feature" style={{ marginTop: 0, marginBottom: 44 }}>
              <ul className="ijaro-features-pills">
                <li>Ethical Farm &amp; Factory Sourcing</li>
                <li>Multi-Stage Lab Testing &amp; COA</li>
                <li>Eco-Grade Export Packaging</li>
              </ul>
            </div>

            <div className="ijaro-sub-grid-3">
              {certs.map((cert) => (
                <div key={cert.id} className="ijaro-dark-cert-card">
                  <div className="ijaro-cert-badge" style={{ height: 56, padding: '8px 14px' }}>
                    <img src={cert.logo} alt={cert.name} loading="lazy" decoding="async" style={{ maxHeight: 38, maxWidth: 84 }} />
                  </div>
                  <span className="cert-code">{cert.code}</span>
                  <h5>{cert.name}</h5>
                  <p>{cert.tag}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us — exact homepage card style */}
      <section className="mb-130" id="why-choose-us">
        <div className="ijaro-sub-container">
          <div style={{ marginBottom: 48 }}>
            <div className="ijaro-sub-title" style={{ marginBottom: 18 }}>
              <span>Why Choose Us</span>
            </div>
            <h2 className="ijaro-sub-heading">
              Our Core Strengths &amp; Global Export Advantage
            </h2>
          </div>
          <div className="ijaro-sub-grid-3">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = ICON_MAP[item.iconKey] || Layers;
              return (
                <div key={item.num} className="ijaro-eg-card-2">
                  <div className="sl-no">
                    <h3>{item.num}</h3>
                  </div>
                  <div className="icon">
                    <Icon size={48} strokeWidth={1.35} />
                  </div>
                  <div className="content">
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions — Marcellus heading + pill badge */}
      <section className="mb-130" id="faq">
        <div className="ijaro-sub-container">
          <div style={{ marginBottom: 38 }}>
            <div className="ijaro-sub-title" style={{ marginBottom: 18 }}>
              <span>FAQs</span>
            </div>
            <h2 className="ijaro-sub-heading">Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {FAQS.map((faq, idx) => (
              <div key={faq.q} className="ijaro-faq-item">
                <button
                  type="button"
                  className="ijaro-faq-question"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {openFaq === idx && <div className="ijaro-faq-answer">{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactFormSection />
    </main>
  );
}

export function ProductsPage({
  onNavigate,
  categories = DIVISIONS,
  products = FEATURED_PRODUCTS,
  initialCategory,
  onCategoryChange,
}) {
  const defaultCat = categories[0]?.id || 'spices-agro';
  const [selectedDiv, setSelectedDiv] = useState(
    initialCategory && initialCategory !== 'all' ? initialCategory : defaultCat
  );
  const [activeProduct, setActiveProduct] = useState(null);

  useEffect(() => {
    setSelectedDiv(
      initialCategory && initialCategory !== 'all' ? initialCategory : defaultCat
    );
  }, [initialCategory, defaultCat]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProduct(null);
    };
    if (activeProduct) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProduct]);

  const handleSelect = (id) => {
    setSelectedDiv(id);
    if (onCategoryChange) onCategoryChange(id);
  };

  const visibleProducts = products.filter((p) => p.divisionId === selectedDiv);

  return (
    <main>
      <SubpageHero
        kicker="Export Portfolio"
        title="Our Products"
        subtitle="Click any product to view its full specifications, packaging options, and detailed export description."
        onNavigate={onNavigate}
        pageLabel="Our Products"
        bgImage="/images/hero-products.jpg"
      />

      <section style={{ paddingTop: 84 }} className="mb-130">
        <div className="ijaro-sub-container">
          <div className="ijaro-filter-bar">
            {categories.map((div) => (
              <button
                key={div.id}
                type="button"
                className={`ijaro-filter-pill ${selectedDiv === div.id ? 'active' : ''}`}
                onClick={() => handleSelect(div.id)}
              >
                {div.shortTitle}
              </button>
            ))}
          </div>

          <div className="ijaro-sub-grid-3">
            {visibleProducts.map((prod) => (
              <div
                key={prod.id}
                className="ijaro-product-card ijaro-product-clickable"
                onClick={() => setActiveProduct(prod)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveProduct(prod);
                  }
                }}
              >
                <div className="product-card-img">
                  <img
                    src={prod.image}
                    alt={prod.title}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.src = prod.fallbackImage || '/images/about-us.webp';
                    }}
                  />
                </div>
                <div className="product-card-body">
                  <h3>{prod.title}</h3>
                  <p className="ijaro-two-line-desc">{prod.shortDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Long Description Modal */}
      {activeProduct && (
        <div
          className="ijaro-modal-backdrop"
          onClick={() => setActiveProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeProduct.title}
        >
          <div className="ijaro-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ijaro-modal-close"
              onClick={() => setActiveProduct(null)}
              aria-label="Close product details"
            >
              <X size={20} />
            </button>

            <div className="ijaro-modal-grid">
              <div className="ijaro-modal-img">
                <img
                  src={activeProduct.image}
                  alt={activeProduct.title}
                  onError={(e) => {
                    e.currentTarget.src = activeProduct.fallbackImage || '/images/about-us.webp';
                  }}
                />
              </div>

              <div className="ijaro-modal-body">
                <span className="pill-tag">{activeProduct.category}</span>
                <h2>{activeProduct.title}</h2>
                {activeProduct.longDesc.split('\n\n').map((para, idx) => (
                  <p key={idx} className="ijaro-modal-long-desc">
                    {para}
                  </p>
                ))}

                <div className="ijaro-product-spec" style={{ marginTop: 18 }}>
                  <strong>Origin:</strong> {activeProduct.origin}
                  <br />
                  <strong>Specs:</strong> {activeProduct.specs}
                  <br />
                  <strong>Packing:</strong> {activeProduct.packaging}
                  <br />
                  <strong>HS Code:</strong> {activeProduct.hsCode}
                </div>

                <div className="ijaro-modal-actions">
                  <a
                    href={`https://api.whatsapp.com/send?phone=${COMPANY.whatsappNumber}&text=${encodeURIComponent(
                      `Hello Trishu Group, I am interested in ${activeProduct.title} (${activeProduct.hsCode}). Please share pricing and export details.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ijaro-primary-btn1"
                  >
                    Enquire Now
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M10.1865 1.06237L0 11.2484L0.751627 12L10.9376 1.81347V8.85645H12V0H3.14355V1.06237H10.1865Z"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <ContactFormSection />
    </main>
  );
}

export function ContactPage({ onNavigate }) {
  return (
    <main>
      <SubpageHero
        kicker="Contact Us"
        title="Connect With Our Global Export Desk"
        subtitle={`Reach ${COMPANY.name} in ${COMPANY.locationShort} for bulk quotations, product samples, private labeling, or consolidated container inquiries.`}
        onNavigate={onNavigate}
        pageLabel="Contact Us"
        bgImage="/images/hero-contact.jpg"
      />
      <ContactFormSection showDetails />
    </main>
  );
}
