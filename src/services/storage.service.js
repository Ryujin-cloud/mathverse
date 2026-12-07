import { APP_CONFIG } from '../core/config.js';
const keyFor = key => `${APP_CONFIG.storagePrefix}${key}`;
export const storageService = {
  get(key, fallback = null) { try { const raw = localStorage.getItem(keyFor(key)); return raw === null ? fallback : JSON.parse(raw); } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(keyFor(key), JSON.stringify(value)); return true; } catch (error) { console.error('MATHVERSE storage error:', error); return false; } },
  remove(key) { localStorage.removeItem(keyFor(key)); },
  clearAll() { Object.keys(localStorage).filter(key => key.startsWith(APP_CONFIG.storagePrefix)).forEach(key => localStorage.removeItem(key)); }
};
