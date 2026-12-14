/**
 * IndexedDB + LocalStorage Persistence for BCOPZ Christmas Friend Selection
 * Stores custom uploaded photos (for all 65 people), names, revealed state, and shuffle order.
 */
window.BcopzStorage = (function () {
  const DB_NAME = "bcopz_christmas_world_v1";
  const STORE_NAME = "kv_store";
  const LS_FALLBACK_KEY = "bcopz_christmas_world_state";

  function openDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function get(key) {
    try {
      const db = await openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    } catch {
      try {
        const raw = localStorage.getItem(`${LS_FALLBACK_KEY}_${key}`);
        return raw ? JSON.parse(raw) : undefined;
      } catch {
        return undefined;
      }
    }
  }

  async function set(key, value) {
    try {
      const db = await openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        const req = store.put(value, key);
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    } catch {
      try {
        localStorage.setItem(`${LS_FALLBACK_KEY}_${key}`, JSON.stringify(value));
      } catch {
        // Ignore storage quota errors in fallback mode
      }
      return false;
    }
  }

  async function remove(key) {
    try {
      const db = await openDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        const req = store.delete(key);
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    } catch {
      localStorage.removeItem(`${LS_FALLBACK_KEY}_${key}`);
      return false;
    }
  }

  return { get, set, remove };
})();
