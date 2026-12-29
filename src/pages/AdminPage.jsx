import React, { useState } from 'react';
import {
  Package,
  Layers,
  Award,
  Plus,
  Pencil,
  Trash2,
  X,
  LogOut,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { COMPANY } from '../data/trishuData';
import {
  saveCategories,
  saveProducts,
  saveCerts,
  resetAllData,
  isAdminLoggedIn,
  setAdminLoggedIn,
} from '../data/store';

const ADMIN_EMAIL = 'admin@trishugroup.com';
const ADMIN_PASS = 'trishu2026';

function slugify(str) {
  return (
    str
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `item-${Date.now()}`
  );
}

function readFileAsDataURL(file, cb) {
  const reader = new FileReader();
  reader.onload = () => cb(reader.result);
  reader.readAsDataURL(file);
}

export default function AdminPage({ categories, products, certs, onExit }) {
  const [loggedIn, setLoggedIn] = useState(isAdminLoggedIn);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  const [tab, setTab] = useState('products'); // 'products' | 'categories' | 'certs'
  const [toast, setToast] = useState('');

  // Modal state
  const [productModal, setProductModal] = useState(null); // { mode: 'add'|'edit', data }
  const [categoryModal, setCategoryModal] = useState(null);
  const [certModal, setCertModal] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginEmail.trim().toLowerCase() === ADMIN_EMAIL && loginPass === ADMIN_PASS) {
      setAdminLoggedIn(true);
      setLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Invalid email or password.');
    }
  };

  const handleLogout = () => {
    setAdminLoggedIn(false);
    setLoggedIn(false);
    setLoginPass('');
  };

  // ==================== PRODUCTS CRUD ====================
  const openAddProduct = () => {
    const firstCat = categories[0] || { id: 'spices-agro', shortTitle: 'Spices & Agro Commodities' };
    setProductModal({
      mode: 'add',
      data: {
        id: '',
        divisionId: firstCat.id,
        category: firstCat.shortTitle,
        title: '',
        origin: 'Gujarat, India',
        hsCode: '',
        specs: '',
        packaging: '',
        image: '',
        shortDesc: '',
        longDesc: '',
      },
    });
  };

  const openEditProduct = (prod) => {
    setProductModal({ mode: 'edit', data: { ...prod } });
  };

  const saveProductForm = (e) => {
    e.preventDefault();
    const d = productModal.data;
    if (!d.title.trim()) return;
    const catObj = categories.find((c) => c.id === d.divisionId);
    const cleaned = {
      ...d,
      category: catObj ? catObj.shortTitle : d.category,
      fallbackImage: d.image || '/images/about-us.webp',
      shortDesc: d.shortDesc.trim(),
      longDesc: d.longDesc.trim() || d.shortDesc.trim(),
    };

    if (productModal.mode === 'add') {
      const id = `${slugify(d.title)}-${Date.now().toString().slice(-4)}`;
      saveProducts([...products, { ...cleaned, id }]);
      showToast(`Product "${cleaned.title}" added.`);
    } else {
      saveProducts(products.map((p) => (p.id === cleaned.id ? cleaned : p)));
      showToast(`Product "${cleaned.title}" updated.`);
    }
    setProductModal(null);
  };

  const deleteProduct = (prod) => {
    if (!window.confirm(`Delete product "${prod.title}"?`)) return;
    saveProducts(products.filter((p) => p.id !== prod.id));
    showToast(`Product "${prod.title}" deleted.`);
  };

  // ==================== CATEGORIES CRUD ====================
  const openAddCategory = () => {
    setCategoryModal({
      mode: 'add',
      data: {
        id: '',
        kicker: 'Export Quality',
        shortTitle: '',
        title: '',
        description: '',
        image: '',
      },
    });
  };

  const openEditCategory = (cat) => {
    setCategoryModal({ mode: 'edit', data: { ...cat } });
  };

  const saveCategoryForm = (e) => {
    e.preventDefault();
    const d = categoryModal.data;
    if (!d.shortTitle.trim()) return;
    const cleaned = {
      ...d,
      title: d.title.trim() || d.shortTitle.trim(),
      shortTitle: d.shortTitle.trim(),
      fallbackImage: d.image || '/images/about-us.webp',
      items: d.items || [],
    };

    if (categoryModal.mode === 'add') {
      const id = slugify(cleaned.shortTitle);
      saveCategories([...categories, { ...cleaned, id }]);
      showToast(`Category "${cleaned.shortTitle}" added.`);
    } else {
      saveCategories(categories.map((c) => (c.id === cleaned.id ? cleaned : c)));
      // Keep category label synced on existing products
      saveProducts(
        products.map((p) =>
          p.divisionId === cleaned.id ? { ...p, category: cleaned.shortTitle } : p
        )
      );
      showToast(`Category "${cleaned.shortTitle}" updated.`);
    }
    setCategoryModal(null);
  };

  const deleteCategory = (cat) => {
    const count = products.filter((p) => p.divisionId === cat.id).length;
    const msg =
      count > 0
        ? `Delete "${cat.shortTitle}"? This will also remove ${count} product(s) inside this category.`
        : `Delete category "${cat.shortTitle}"?`;
    if (!window.confirm(msg)) return;
    saveCategories(categories.filter((c) => c.id !== cat.id));
    if (count > 0) {
      saveProducts(products.filter((p) => p.divisionId !== cat.id));
    }
    showToast(`Category "${cat.shortTitle}" deleted.`);
  };

  // ==================== CERTIFICATES CRUD ====================
  const openAddCert = () => {
    setCertModal({
      mode: 'add',
      data: {
        id: '',
        name: '',
        code: '',
        tag: '',
        logo: '',
      },
    });
  };

  const openEditCert = (cert) => {
    setCertModal({ mode: 'edit', data: { ...cert } });
  };

  const saveCertForm = (e) => {
    e.preventDefault();
    const d = certModal.data;
    if (!d.name.trim()) return;
    if (certModal.mode === 'add') {
      saveCerts([...certs, { ...d, id: `cert-${Date.now()}` }]);
      showToast(`Certificate "${d.name}" added.`);
    } else {
      saveCerts(certs.map((c) => (c.id === d.id ? d : c)));
      showToast(`Certificate "${d.name}" updated.`);
    }
    setCertModal(null);
  };

  const deleteCert = (cert) => {
    if (!window.confirm(`Delete certificate "${cert.name}"?`)) return;
    saveCerts(certs.filter((c) => c.id !== cert.id));
    showToast(`Certificate "${cert.name}" deleted.`);
  };

  const handleReset = () => {
    if (!window.confirm('Reset all categories, products, and certificates back to default?')) {
      return;
    }
    resetAllData();
    showToast('All data restored to defaults.');
  };

  // ==================== LOGIN SCREEN ====================
  if (!loggedIn) {
    return (
      <div className="admin-login-screen">
        <div className="admin-login-card">
          <div className="admin-login-brand">
            <img src={COMPANY.logo} alt={COMPANY.name} />
            <div>
              <strong>{COMPANY.name}</strong>
              <span>Admin Console</span>
            </div>
          </div>

          <div className="admin-login-icon">
            <Lock size={22} />
          </div>
          <h1>Admin Sign In</h1>
          <p className="admin-login-sub">
            Manage products, categories, and export certificates directly from your browser.
          </p>

          <form onSubmit={handleLogin} className="admin-form">
            <div className="admin-field">
              <label htmlFor="admin-email">Email Address</label>
              <input
                id="admin-email"
                type="email"
                placeholder="admin@trishugroup.com"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </div>
            <div className="admin-field">
              <label htmlFor="admin-pass">Password</label>
              <input
                id="admin-pass"
                type="password"
                placeholder="Enter password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                required
              />
            </div>

            {loginError && <div className="admin-error">{loginError}</div>}

            <button type="submit" className="ijaro-primary-btn1" style={{ width: '100%', justifyContent: 'center' }}>
              Sign In to Admin Panel
            </button>
          </form>

          <div className="admin-demo-hint">
            Default Login: <strong>{ADMIN_EMAIL}</strong> / <strong>{ADMIN_PASS}</strong>
          </div>

          <button type="button" className="admin-back-link" onClick={onExit}>
            <ArrowLeft size={15} /> Back to Website
          </button>
        </div>
      </div>
    );
  }

  // ==================== ADMIN DASHBOARD ====================
  return (
    <div className="admin-shell">
      {toast && (
        <div className="admin-toast">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}

      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand">
          <img src={COMPANY.logo} alt={COMPANY.name} />
          <div>
            <strong>{COMPANY.name}</strong>
            <span>Admin Panel</span>
          </div>
        </div>

        <nav className="admin-nav">
          <button
            type="button"
            className={tab === 'products' ? 'active' : ''}
            onClick={() => setTab('products')}
          >
            <Package size={18} />
            <span>Products</span>
            <span className="admin-count">{products.length}</span>
          </button>
          <button
            type="button"
            className={tab === 'categories' ? 'active' : ''}
            onClick={() => setTab('categories')}
          >
            <Layers size={18} />
            <span>Categories</span>
            <span className="admin-count">{categories.length}</span>
          </button>
          <button
            type="button"
            className={tab === 'certs' ? 'active' : ''}
            onClick={() => setTab('certs')}
          >
            <Award size={18} />
            <span>Certificates</span>
            <span className="admin-count">{certs.length}</span>
          </button>
        </nav>

        <div className="admin-sidebar-footer">
          <button type="button" onClick={handleReset} className="admin-side-btn">
            <RotateCcw size={16} /> Reset Defaults
          </button>
          <button type="button" onClick={onExit} className="admin-side-btn">
            <ArrowLeft size={16} /> Back to Website
          </button>
          <button type="button" onClick={handleLogout} className="admin-side-btn danger">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* PRODUCTS TAB */}
        {tab === 'products' && (
          <div>
            <div className="admin-header">
              <div>
                <span className="admin-kicker">Catalog Management</span>
                <h1>Products ({products.length})</h1>
              </div>
              <button type="button" className="ijaro-primary-btn1" onClick={openAddProduct}>
                <Plus size={16} /> Add Product
              </button>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Origin</th>
                    <th>HS Code</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((prod) => (
                    <tr key={prod.id}>
                      <td>
                        <img
                          src={prod.image || '/images/about-us.webp'}
                          alt={prod.title}
                          className="admin-thumb"
                        />
                      </td>
                      <td>
                        <strong>{prod.title}</strong>
                      </td>
                      <td>
                        <span className="admin-pill">{prod.category}</span>
                      </td>
                      <td>{prod.origin || '—'}</td>
                      <td>{prod.hsCode || '—'}</td>
                      <td>
                        <div className="admin-row-actions">
                          <button
                            type="button"
                            className="admin-icon-btn"
                            title="Edit"
                            onClick={() => openEditProduct(prod)}
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            className="admin-icon-btn danger"
                            title="Delete"
                            onClick={() => deleteProduct(prod)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr>
                      <td colSpan={6} className="admin-empty">
                        No products yet. Click &ldquo;Add Product&rdquo; to create one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {tab === 'categories' && (
          <div>
            <div className="admin-header">
              <div>
                <span className="admin-kicker">Division Management</span>
                <h1>Categories ({categories.length})</h1>
              </div>
              <button type="button" className="ijaro-primary-btn1" onClick={openAddCategory}>
                <Plus size={16} /> Add Category
              </button>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Category Name</th>
                    <th>Tagline</th>
                    <th>Products</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((cat) => {
                    const count = products.filter((p) => p.divisionId === cat.id).length;
                    return (
                      <tr key={cat.id}>
                        <td>
                          <img
                            src={cat.image || '/images/about-us.webp'}
                            alt={cat.shortTitle}
                            className="admin-thumb"
                          />
                        </td>
                        <td>
                          <strong>{cat.shortTitle}</strong>
                        </td>
                        <td>{cat.kicker}</td>
                        <td>{count} product(s)</td>
                        <td>
                          <div className="admin-row-actions">
                            <button
                              type="button"
                              className="admin-icon-btn"
                              title="Edit"
                              onClick={() => openEditCategory(cat)}
                            >
                              <Pencil size={15} />
                            </button>
                            <button
                              type="button"
                              className="admin-icon-btn danger"
                              title="Delete"
                              onClick={() => deleteCategory(cat)}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {categories.length === 0 && (
                    <tr>
                      <td colSpan={5} className="admin-empty">
                        No categories yet. Click &ldquo;Add Category&rdquo; to create one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CERTIFICATES TAB */}
        {tab === 'certs' && (
          <div>
            <div className="admin-header">
              <div>
                <span className="admin-kicker">Compliance Badges</span>
                <h1>Certificates ({certs.length})</h1>
              </div>
              <button type="button" className="ijaro-primary-btn1" onClick={openAddCert}>
                <Plus size={16} /> Add Certificate
              </button>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Logo</th>
                    <th>Certificate Name</th>
                    <th>Code</th>
                    <th>Description</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {certs.map((cert) => (
                    <tr key={cert.id}>
                      <td>
                        <img
                          src={cert.logo || '/images/iso.webp'}
                          alt={cert.name}
                          className="admin-thumb contain"
                        />
                      </td>
                      <td>
                        <strong>{cert.name}</strong>
                      </td>
                      <td>
                        <span className="admin-pill">{cert.code}</span>
                      </td>
                      <td>{cert.tag}</td>
                      <td>
                        <div className="admin-row-actions">
                          <button
                            type="button"
                            className="admin-icon-btn"
                            title="Edit"
                            onClick={() => openEditCert(cert)}
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            className="admin-icon-btn danger"
                            title="Delete"
                            onClick={() => deleteCert(cert)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {certs.length === 0 && (
                    <tr>
                      <td colSpan={5} className="admin-empty">
                        No certificates yet. Click &ldquo;Add Certificate&rdquo; to create one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* PRODUCT MODAL */}
      {productModal && (
        <div className="ijaro-modal-backdrop" onClick={() => setProductModal(null)}>
          <div className="admin-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ijaro-modal-close"
              onClick={() => setProductModal(null)}
            >
              <X size={18} />
            </button>
            <h2>{productModal.mode === 'add' ? 'Add New Product' : 'Edit Product'}</h2>
            <form onSubmit={saveProductForm} className="admin-form">
              <div className="admin-form-grid">
                <div className="admin-field">
                  <label>Product Name *</label>
                  <input
                    type="text"
                    required
                    value={productModal.data.title}
                    onChange={(e) =>
                      setProductModal({
                        ...productModal,
                        data: { ...productModal.data, title: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Category *</label>
                  <select
                    required
                    value={productModal.data.divisionId}
                    onChange={(e) =>
                      setProductModal({
                        ...productModal,
                        data: { ...productModal.data, divisionId: e.target.value },
                      })
                    }
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="admin-field">
                  <label>Origin</label>
                  <input
                    type="text"
                    value={productModal.data.origin}
                    onChange={(e) =>
                      setProductModal({
                        ...productModal,
                        data: { ...productModal.data, origin: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>HS Code</label>
                  <input
                    type="text"
                    value={productModal.data.hsCode}
                    onChange={(e) =>
                      setProductModal({
                        ...productModal,
                        data: { ...productModal.data, hsCode: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Specifications</label>
                  <input
                    type="text"
                    value={productModal.data.specs}
                    onChange={(e) =>
                      setProductModal({
                        ...productModal,
                        data: { ...productModal.data, specs: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Packaging</label>
                  <input
                    type="text"
                    value={productModal.data.packaging}
                    onChange={(e) =>
                      setProductModal({
                        ...productModal,
                        data: { ...productModal.data, packaging: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="admin-field">
                <label>Image URL (or upload below)</label>
                <input
                  type="text"
                  placeholder="https://... or /images/..."
                  value={productModal.data.image}
                  onChange={(e) =>
                    setProductModal({
                      ...productModal,
                      data: { ...productModal.data, image: e.target.value },
                    })
                  }
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      readFileAsDataURL(file, (url) =>
                        setProductModal((prev) => ({
                          ...prev,
                          data: { ...prev.data, image: url },
                        }))
                      );
                    }
                  }}
                />
              </div>

              <div className="admin-field">
                <label>Short Description (2 lines on card) *</label>
                <textarea
                  rows={2}
                  required
                  value={productModal.data.shortDesc}
                  onChange={(e) =>
                    setProductModal({
                      ...productModal,
                      data: { ...productModal.data, shortDesc: e.target.value },
                    })
                  }
                />
              </div>

              <div className="admin-field">
                <label>Long Description (shown when user clicks product)</label>
                <textarea
                  rows={5}
                  value={productModal.data.longDesc}
                  onChange={(e) =>
                    setProductModal({
                      ...productModal,
                      data: { ...productModal.data, longDesc: e.target.value },
                    })
                  }
                />
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-btn-outline"
                  onClick={() => setProductModal(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="ijaro-primary-btn1">
                  {productModal.mode === 'add' ? 'Add Product' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CATEGORY MODAL */}
      {categoryModal && (
        <div className="ijaro-modal-backdrop" onClick={() => setCategoryModal(null)}>
          <div className="admin-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ijaro-modal-close"
              onClick={() => setCategoryModal(null)}
            >
              <X size={18} />
            </button>
            <h2>{categoryModal.mode === 'add' ? 'Add New Category' : 'Edit Category'}</h2>
            <form onSubmit={saveCategoryForm} className="admin-form">
              <div className="admin-form-grid">
                <div className="admin-field">
                  <label>Category Name *</label>
                  <input
                    type="text"
                    required
                    value={categoryModal.data.shortTitle}
                    onChange={(e) =>
                      setCategoryModal({
                        ...categoryModal,
                        data: { ...categoryModal.data, shortTitle: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Tagline / Kicker</label>
                  <input
                    type="text"
                    value={categoryModal.data.kicker}
                    onChange={(e) =>
                      setCategoryModal({
                        ...categoryModal,
                        data: { ...categoryModal.data, kicker: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="admin-field">
                <label>Homepage Display Title (optional line break)</label>
                <input
                  type="text"
                  value={categoryModal.data.title}
                  onChange={(e) =>
                    setCategoryModal({
                      ...categoryModal,
                      data: { ...categoryModal.data, title: e.target.value },
                    })
                  }
                />
              </div>

              <div className="admin-field">
                <label>Description</label>
                <textarea
                  rows={3}
                  value={categoryModal.data.description}
                  onChange={(e) =>
                    setCategoryModal({
                      ...categoryModal,
                      data: { ...categoryModal.data, description: e.target.value },
                    })
                  }
                />
              </div>

              <div className="admin-field">
                <label>Category Image URL (or upload below)</label>
                <input
                  type="text"
                  placeholder="https://... or /images/..."
                  value={categoryModal.data.image}
                  onChange={(e) =>
                    setCategoryModal({
                      ...categoryModal,
                      data: { ...categoryModal.data, image: e.target.value },
                    })
                  }
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      readFileAsDataURL(file, (url) =>
                        setCategoryModal((prev) => ({
                          ...prev,
                          data: { ...prev.data, image: url },
                        }))
                      );
                    }
                  }}
                />
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-btn-outline"
                  onClick={() => setCategoryModal(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="ijaro-primary-btn1">
                  {categoryModal.mode === 'add' ? 'Add Category' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CERTIFICATE MODAL */}
      {certModal && (
        <div className="ijaro-modal-backdrop" onClick={() => setCertModal(null)}>
          <div className="admin-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="ijaro-modal-close"
              onClick={() => setCertModal(null)}
            >
              <X size={18} />
            </button>
            <h2>{certModal.mode === 'add' ? 'Add New Certificate' : 'Edit Certificate'}</h2>
            <form onSubmit={saveCertForm} className="admin-form">
              <div className="admin-form-grid">
                <div className="admin-field">
                  <label>Certificate Name *</label>
                  <input
                    type="text"
                    required
                    value={certModal.data.name}
                    onChange={(e) =>
                      setCertModal({
                        ...certModal,
                        data: { ...certModal.data, name: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Badge Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ISO 9001:2015"
                    value={certModal.data.code}
                    onChange={(e) =>
                      setCertModal({
                        ...certModal,
                        data: { ...certModal.data, code: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="admin-field">
                <label>Description / Authority</label>
                <textarea
                  rows={2}
                  value={certModal.data.tag}
                  onChange={(e) =>
                    setCertModal({
                      ...certModal,
                      data: { ...certModal.data, tag: e.target.value },
                    })
                  }
                />
              </div>

              <div className="admin-field">
                <label>Logo URL (or upload below)</label>
                <input
                  type="text"
                  placeholder="https://... or /images/..."
                  value={certModal.data.logo}
                  onChange={(e) =>
                    setCertModal({
                      ...certModal,
                      data: { ...certModal.data, logo: e.target.value },
                    })
                  }
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      readFileAsDataURL(file, (url) =>
                        setCertModal((prev) => ({
                          ...prev,
                          data: { ...prev.data, logo: url },
                        }))
                      );
                    }
                  }}
                />
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-btn-outline"
                  onClick={() => setCertModal(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="ijaro-primary-btn1">
                  {certModal.mode === 'add' ? 'Add Certificate' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
