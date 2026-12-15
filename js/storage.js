/**
 * Supabase Cloud + IndexedDB/LocalStorage Persistence for BCOPZ Christmas Friend Selection
 * Syncs custom uploaded photos (for all 65 people), names, revealed state, and shuffle order online.
 */
window.BcopzStorage = (function () {
  const SUPABASE_URL = "https://hrsqagzqeiswnqlhyozv.supabase.co";
  const SUPABASE_KEY = "sb_publishable_sFYxq4X_82jsAFWqN8-6lg_ny4PJsMf";
  const TABLE = "kv_store";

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

  async function localGet(key) {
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

  async function localSet(key, value) {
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

  async function localRemove(key) {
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

  const lastUpdated = { participants: null, event_state: null };
  let isWriting = false;

  async function remoteGet(key) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/${TABLE}?key=eq.${encodeURIComponent(key)}&select=value,updated_at`,
      {
        headers: {
          apikey: SUPABASE_KEY,
        },
      }
    );
    if (!res.ok) throw new Error(`Supabase GET failed: ${res.status}`);
    const rows = await res.json();
    if (rows.length > 0) {
      lastUpdated[key] = rows[0].updated_at || null;
      return rows[0].value;
    }
    return undefined;
  }

  async function remoteSet(key, value) {
    isWriting = true;
    const now = new Date().toISOString();
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}?on_conflict=key`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal",
        },
        body: JSON.stringify({
          key,
          value,
          updated_at: now,
        }),
      });
      if (!res.ok) throw new Error(`Supabase SET failed: ${res.status}`);
      lastUpdated[key] = now;
      return true;
    } finally {
      isWriting = false;
    }
  }

  async function remoteRemove(key) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/${TABLE}?key=eq.${encodeURIComponent(key)}`,
      {
        method: "DELETE",
        headers: {
          apikey: SUPABASE_KEY,
        },
      }
    );
    if (!res.ok) throw new Error(`Supabase DELETE failed: ${res.status}`);
    return true;
  }

  async function get(key) {
    try {
      const remoteVal = await remoteGet(key);
      if (remoteVal !== undefined) {
        await localSet(key, remoteVal);
        return remoteVal;
      }
      const localVal = await localGet(key);
      if (localVal !== undefined) {
        remoteSet(key, localVal).catch(() => {});
      }
      return localVal;
    } catch {
      return await localGet(key);
    }
  }

  async function set(key, value) {
    await localSet(key, value);
    try {
      return await remoteSet(key, value);
    } catch {
      return false;
    }
  }

  async function remove(key) {
    await localRemove(key);
    try {
      return await remoteRemove(key);
    } catch {
      return false;
    }
  }

  function startSync(onRemoteUpdate, intervalMs = 5000) {
    return setInterval(async () => {
      if (isWriting || document.visibilityState !== "visible") return;
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}?select=key,updated_at`, {
          headers: { apikey: SUPABASE_KEY },
        });
        if (!res.ok) return;
        const rows = await res.json();
        for (const row of rows) {
          if (row.updated_at && row.updated_at !== lastUpdated[row.key]) {
            const val = await remoteGet(row.key);
            if (val !== undefined) {
              await localSet(row.key, val);
              onRemoteUpdate(row.key, val);
            }
          }
        }
      } catch {
        // Ignore transient network errors during background sync
      }
    }, intervalMs);
  }

  return { get, getLocal: localGet, set, remove, startSync };
})();
