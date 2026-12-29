import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Layers,
  Sprout,
  ShieldCheck,
  Package,
  Award,
  Globe,
  Truck,
  CheckCircle2,
} from 'lucide-react';
import {
  COMPANY,
  DIVISIONS,
  WHY_CHOOSE_US,
  GALLERY_SLIDES,
  CERTIFICATIONS,
  STATS,
  TESTIMONIALS,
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

function AnimatedCounter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1600;
          const steps = 40;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="counter-number">
      {count.toLocaleString()}
      <span>{suffix}</span>
    </div>
  );
}

export default function HomePage({
  onNavigate,
  onSelectCategory,
  categories = DIVISIONS,
  certs = CERTIFICATIONS,
}) {
  const [activeBg, setActiveBg] = useState(categories[0]?.image || DIVISIONS[0].image);
  const [testiIndex, setTestiIndex] = useState(0);

  const marqueeSlides = [...GALLERY_SLIDES, ...GALLERY_SLIDES];

  const nextTesti = () => setTestiIndex((i) => (i + 1) % TESTIMONIALS.length);
  const prevTesti = () =>
    setTestiIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  // Auto-scroll testimonials every 2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setTestiIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const currentTesti = TESTIMONIALS[testiIndex];

  const go = (page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main>
      {/* 1. ABOUT US / HERO BANNER — Exact pixel-faithful replica of ijarogroup.com */}
      <section className="ijaro-banner1-section mb-130">
        <img
          className="ijaro-banner-vector"
          src="/images/banner-leaf.png"
          alt=""
          aria-hidden="true"
        />
        <div className="ijaro-banner-top">
          <div className="ijaro-banner-top-inner">
            <div className="ijaro-banner-content">
              <span>About Us</span>
              <h1>
                {COMPANY.name}: {COMPANY.tagline}
              </h1>
            </div>

            <div className="ijaro-banner-btn">
              <button
                type="button"
                onClick={() => go('about')}
                aria-label="Explore Now"
              >
                <div className="bg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="178" height="178" viewBox="0 0 178 178">
                    <path d="M107.104 13.1663L91.9409 2.13881C90.1876 0.863714 87.8124 0.863712 86.0591 2.1388L70.8963 13.1663C69.9429 13.8597 68.7751 14.1939 67.5992 14.1099L47.8337 12.6981C45.8159 12.554 43.91 13.6399 43.0053 15.4493L34.5654 32.3293C34.0815 33.2969 33.2969 34.0815 32.3293 34.5654L15.4493 43.0053C13.64 43.91 12.554 45.8159 12.6981 47.8337L14.1099 67.5992C14.1939 68.7751 13.8597 69.9429 13.1663 70.8963L2.13881 86.0591C0.863714 87.8124 0.863712 90.1876 2.1388 91.9409L13.1663 107.104C13.8597 108.057 14.1939 109.225 14.1099 110.401L12.6981 130.166C12.554 132.184 13.6399 134.09 15.4493 134.995L32.3293 143.435C33.2969 143.918 34.0815 144.703 34.5654 145.671L43.0053 162.551C43.91 164.36 45.8159 165.446 47.8337 165.302L67.5992 163.89C68.7751 163.806 69.9429 164.14 70.8963 164.834L86.0591 175.861C87.8124 177.136 90.1876 177.136 91.9409 175.861L107.104 164.834C108.057 164.14 109.225 163.806 110.401 163.89L130.166 165.302C132.184 165.446 134.09 164.36 134.995 162.551L143.435 145.671C143.918 144.703 144.703 143.918 145.671 143.435L162.551 134.995C164.36 134.09 165.446 132.184 165.302 130.166L163.89 110.401C163.806 109.225 164.14 108.057 164.834 107.104L175.861 91.9409C177.136 90.1876 177.136 87.8124 175.861 86.0591L164.834 70.8963C164.14 69.9429 163.806 68.7751 163.89 67.5992L165.302 47.8337C165.446 45.8159 164.36 43.91 162.551 43.0053L145.671 34.5654C144.703 34.0815 143.918 33.2969 143.435 32.3293L134.995 15.4493C134.09 13.64 132.184 12.554 130.166 12.6981L110.401 14.1099C109.225 14.1939 108.057 13.8597 107.104 13.1663Z" />
                  </svg>
                </div>
                <div className="btn-content">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M10.1865 1.06237L0 11.2484L0.751627 12L10.9376 1.81347V8.85645H12V0H3.14355V1.06237H10.1865Z"
                    />
                  </svg>
                  <span>
                    Explore
                    <br />
                    Now
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="ijaro-banner-bottom">
          <div className="ijaro-banner-bottom-grid">
            <div className="ijaro-banner-img">
              <img
                src={COMPANY.aboutImage}
                alt={`${COMPANY.name} global export showcase`}
                loading="eager"
                fetchPriority="high"
                decoding="sync"
              />
            </div>
            <div className="ijaro-banner-right-content">
              <p className="mb-20">
                {COMPANY.name} (formerly {COMPANY.formerName}) is a dynamic merchant export house
                based in {COMPANY.locationShort}, specializing in spices, agro commodities, ceramics,
                sanitaryware, tiles, chemical products, architectural hardware, and PVC &amp; CPVC
                pipes. Our commitment to quality ensures every shipment meets strict international
                standards.
              </p>
              <p>
                Driven by a passion for excellence, we bridge India’s finest manufacturers and
                agricultural producers with global markets across 30+ countries — delivering trust,
                transparency, and reliable on-time export solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GROUP OF DIVISIONS SECTION — Exact pixel-faithful replica of ijarogroup.com */}
      <div className="ijaro-div-heading-wrap">
        <div className="ijaro-section-title1-two">
          <span>{COMPANY.name}</span>
          <h2>Group of Divisions</h2>
        </div>
      </div>

      <section className="ijaro-banner3-section mb-130">
        <div
          id="home3-banner-bg"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.5) 100%), url(${activeBg})`,
          }}
        />
        <div className="ijaro-banner-wrapper">
          <div className="ijaro-banner3-grid">
            {categories.map((div) => (
              <div
                key={div.id}
                className="ijaro-eg-card3"
                onMouseEnter={() => setActiveBg(div.image)}
                onClick={() => (onSelectCategory ? onSelectCategory(div.id) : go('products'))}
                role="button"
                tabIndex={0}
              >
                <div className="card-content">
                  <div className="catgory-and-title">
                    <span className="pill-cat">{div.kicker}</span>
                    <h5>{div.title}</h5>
                  </div>
                  <p>{div.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US — Exact pixel-faithful replica of ijarogroup.com */}
      <section className="ijaro-solution-section mb-130">
        <div className="ijaro-solution-container">
          <div className="ijaro-solution-row">
            <div className="ijaro-solution-left">
              <div className="ijaro-sub-title">
                <span>Why Choose Us</span>
              </div>
            </div>

            <div className="ijaro-solution-right">
              <div className="ijaro-solution-head">
                <div className="ijaro-section-title1">
                  <h2>Have Diverse Expertise &amp; Cutting-Edge Solutions for Every Market Need.</h2>
                </div>
                <button type="button" className="ijaro-explore-btn" onClick={() => go('about')}>
                  Explore More
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M10.1865 1.06237L0 11.2484L0.751627 12L10.9376 1.81347V8.85645H12V0H3.14355V1.06237H10.1865Z"
                    />
                  </svg>
                </button>
              </div>

              <div className="ijaro-cards-wrap">
                <div className="ijaro-cards-grid">
                  {WHY_CHOOSE_US.map((item, idx) => {
                    const Icon = ICON_MAP[item.iconKey] || Layers;
                    return (
                      <div
                        key={item.num}
                        className={`ijaro-card-col ${idx === 4 ? 'ijaro-offset-card' : ''}`}
                      >
                        <div className="ijaro-eg-card-2">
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
                      </div>
                    );
                  })}
                </div>

                <div className="ijaro-company-logo" aria-hidden="true">
                  <h2>{COMPANY.shortWatermark}</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INFRASTRUCTURE GALLERY — Exact pixel-faithful replica of ijarogroup.com Workshops (.cover-section) */}
      <section className="ijaro-cover-section mb-130">
        <div className="ijaro-cover-wrapper">
          <div className="ijaro-cover-head">
            <div className="ijaro-section-title1-one">
              <span>{COMPANY.name} Infrastructure</span>
              <h2>Explore our state-of-the-art sourcing networks, packaging &amp; export environments.</h2>
            </div>
            <button type="button" className="ijaro-explore-btn" onClick={() => go('about')}>
              Explore More
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M10.1865 1.06237L0 11.2484L0.751627 12L10.9376 1.81347V8.85645H12V0H3.14355V1.06237H10.1865Z"
                />
              </svg>
            </button>
          </div>

          <div className="ijaro-marquee-viewport">
            <div className="ijaro-marquee-track">
              {marqueeSlides.map((slide, idx) => (
                <div key={`${slide.title}-${idx}`} className="ijaro-eg-card1 ijaro-marquee-card">
                  <div className="card-img">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.src = slide.fallbackImage;
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. QUALITY & COMPLIANCE — Exact pixel-faithful replica of ijarogroup.com CSR Activity (.about-section2 .about-top) */}
      <section className="ijaro-about-section2 mb-130">
        <div className="ijaro-about-top">
          <div className="ijaro-about-container">
            <div className="ijaro-about-row">
              <div className="ijaro-about-left">
                <div className="ijaro-section-title1-two-white">
                  <span>Quality &amp; Compliance</span>
                  <h2>Committed to making a positive impact and delivering global quality.</h2>
                </div>
                <p className="ijaro-about-desc">
                  Every shipment from {COMPANY.name} undergoes multi-stage laboratory testing,
                  hygienic grading, and full export documentation compliance. Our global
                  certifications ensure seamless customs clearance, responsible sourcing, and lasting
                  trust across every destination port we serve.
                </p>

                <div className="ijaro-review-and-feature">
                  <div className="ijaro-certs-inline">
                    {certs.map((cert) => (
                      <div
                        key={cert.id}
                        className="ijaro-cert-badge"
                        title={`${cert.name} — ${cert.tag}`}
                      >
                        <img src={cert.logo} alt={cert.name} loading="lazy" decoding="async" />
                      </div>
                    ))}
                  </div>
                  <ul className="ijaro-features-pills">
                    <li>Ethical Sourcing</li>
                    <li>Lab Testing &amp; COA</li>
                    <li>Eco-Grade Packaging</li>
                  </ul>
                </div>
              </div>

              <div className="ijaro-about-right">
                <div className="ijaro-about-img">
                  <img
                    src={COMPANY.heroImage}
                    alt="Trishu Group quality inspection and export"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION — Matches Ijaro's testimonial-section2 */}
      <section className="testimonial-section2 mb-130">
        <div className="container-fluid-one">
          <div className="testimonial-card">
            <div className="testimonial-img">
              <img src={currentTesti.img} alt={currentTesti.name} loading="lazy" decoding="async" />
            </div>
            <div className="testimonial-content">
              <span className="quote-kicker">What Our Customers Say</span>
              <p>“{currentTesti.quote1}”</p>
              <p>{currentTesti.quote2}</p>
              <div className="testimonial-author">
                <strong>{currentTesti.name}</strong>
                <span>
                  {currentTesti.role} • {currentTesti.location}
                </span>
              </div>
            </div>
          </div>

          <div className="testimonial-controls">
            <div className="fractional-pagi">
              0{testiIndex + 1} <span>/ 0{TESTIMONIALS.length}</span>
            </div>
            <div className="pagi-dash" />
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className="slider-btn"
                onClick={prevTesti}
                aria-label="Previous Testimonial"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                className="slider-btn"
                onClick={nextTesti}
                aria-label="Next Testimonial"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT / ENQUIRY FORM SECTION — Matches Ijaro's contect-section6 */}
      <ContactFormSection />
    </main>
  );
}
