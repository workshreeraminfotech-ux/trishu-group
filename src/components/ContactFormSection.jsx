import React, { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { COMPANY } from '../data/trishuData';

export default function ContactFormSection({ showDetails = false }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    code: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const whatsappText = encodeURIComponent(
      `Hello Trishu Group,\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.code} ${form.phone}\nSubject: ${form.subject}\nRequirement: ${form.message || 'N/A'}`
    );
    window.open(
      `https://api.whatsapp.com/send?phone=${COMPANY.whatsappNumber}&text=${whatsappText}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section className="ijaro-contect-section6" id="enquiry">
      <div className="ijaro-contect-container">
        <div className="ijaro-contect-row">
          {/* Left 5-col heading */}
          <div className="ijaro-contect-left">
            <div className="ijaro-contect-title">
              <h2>Need More Information? Fill Out the Form and We’ll Get Back to You</h2>
              <p>
                Complete the form below, and our team will respond promptly with the information you
                need. We are here to assist you and ensure your satisfaction.
              </p>
            </div>

            {showDetails && (
              <div className="contact-quick-info" style={{ marginTop: 32 }}>
                <div className="contact-quick-item">
                  <MapPin size={18} />
                  <span>{COMPANY.addressFull}</span>
                </div>
                <div className="contact-quick-item">
                  <Phone size={18} />
                  <a href={`tel:${COMPANY.phoneHref}`}>{COMPANY.phoneDisplay}</a>
                </div>
                <div className="contact-quick-item">
                  <Mail size={18} />
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </div>
              </div>
            )}
          </div>

          {/* Right 7-col white form card — exact ijarogroup.com structure */}
          <div className="ijaro-contect-right">
            <div className="ijaro-contact-form-area">
              <form onSubmit={handleSubmit}>
                <div className="ijaro-form-grid">
                  <div className="ijaro-col-6">
                    <div className="form-inner">
                      <label htmlFor="ij-name">
                        Name<sup className="req-star">*</sup>
                      </label>
                      <input
                        id="ij-name"
                        name="name"
                        type="text"
                        placeholder="Enter Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="ijaro-col-6">
                    <div className="form-inner">
                      <label htmlFor="ij-email">
                        Email:<sup className="req-star">*</sup>
                      </label>
                      <input
                        id="ij-email"
                        name="email"
                        type="email"
                        placeholder="Enter Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="ijaro-col-2">
                    <div className="form-inner">
                      <label htmlFor="ij-code">
                        Code:<sup className="req-star">*</sup>
                      </label>
                      <input
                        id="ij-code"
                        name="code"
                        type="text"
                        placeholder="Code"
                        value={form.code}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="ijaro-col-4">
                    <div className="form-inner">
                      <label htmlFor="ij-phone">
                        Phone/WhatsApp:<sup className="req-star">*</sup>
                      </label>
                      <input
                        id="ij-phone"
                        name="phone"
                        type="tel"
                        placeholder="Mobile Number"
                        value={form.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="ijaro-col-6">
                    <div className="form-inner">
                      <label htmlFor="ij-subject">
                        Subject:<sup className="req-star">*</sup>
                      </label>
                      <select
                        id="ij-subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">-Select-</option>
                        <option value="For Purchase">For Purchase</option>
                        <option value="For Dealership">For Dealership</option>
                        <option value="For Product Sample">For Product Sample</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="ijaro-col-12">
                    <div className="form-inner">
                      <label htmlFor="ij-message">Message:</label>
                      <textarea
                        id="ij-message"
                        name="message"
                        placeholder="Enter Your Requirements"
                        value={form.message}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="ijaro-col-12">
                    <button className="ijaro-primary-btn1" type="submit">
                      Submit Now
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

                {submitted && (
                  <div className="form-success-box">
                    Thank you, <strong>{form.name}</strong>! Your inquiry is ready to send via WhatsApp
                    to our export desk ({COMPANY.phoneDisplay}). You can also email us at{' '}
                    <strong>{COMPANY.email}</strong>.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
