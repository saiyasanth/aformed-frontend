
const STORAGE_KEY = 'affordmed_logs';

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

const logger = {
  log(eventType, payload = {}) {
    try {

      if (typeof window !== 'undefined' && window.LoggingMiddleware && typeof window.LoggingMiddleware.log === 'function') {
        window.LoggingMiddleware.log(eventType, payload);
        return;
      }

      const raw = localStorage.getItem(STORAGE_KEY) || '[]';
      const arr = JSON.parse(raw);
      arr.push({ id: makeId(), eventType, payload, ts: new Date().toISOString() });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch (e) {
    
    }
  }
};

export default logger;
