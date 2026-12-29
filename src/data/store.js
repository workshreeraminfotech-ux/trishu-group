import { useState, useEffect } from 'react';
import { DIVISIONS, FEATURED_PRODUCTS, CERTIFICATIONS } from './trishuData';

const KEYS = {
  categories: 'tg_categories_v1',
  products: 'tg_products_v1',
  certs: 'tg_certs_v1',
  auth: 'tg_admin_auth_v1',
};

const STORE_EVENT = 'tg_store_updated';

function readList(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return fallback;
}

function writeList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch (err) {
    console.error('Failed to save to localStorage:', err);
  }
}

export function getCategories() {
  return readList(KEYS.categories, DIVISIONS);
}
export function saveCategories(list) {
  writeList(KEYS.categories, list);
}

export function getProducts() {
  return readList(KEYS.products, FEATURED_PRODUCTS);
}
export function saveProducts(list) {
  writeList(KEYS.products, list);
}

export function getCerts() {
  return readList(KEYS.certs, CERTIFICATIONS);
}
export function saveCerts(list) {
  writeList(KEYS.certs, list);
}

export function resetAllData() {
  try {
    localStorage.removeItem(KEYS.categories);
    localStorage.removeItem(KEYS.products);
    localStorage.removeItem(KEYS.certs);
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // ignore
  }
}

export function isAdminLoggedIn() {
  try {
    return sessionStorage.getItem(KEYS.auth) === 'true';
  } catch {
    return false;
  }
}

export function setAdminLoggedIn(val) {
  try {
    if (val) sessionStorage.setItem(KEYS.auth, 'true');
    else sessionStorage.removeItem(KEYS.auth);
  } catch {
    // ignore
  }
}

export function useTrishuStore() {
  const [categories, setCategories] = useState(getCategories);
  const [products, setProducts] = useState(getProducts);
  const [certs, setCerts] = useState(getCerts);

  useEffect(() => {
    const sync = () => {
      setCategories(getCategories());
      setProducts(getProducts());
      setCerts(getCerts());
    };
    window.addEventListener(STORE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(STORE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return { categories, products, certs };
}
