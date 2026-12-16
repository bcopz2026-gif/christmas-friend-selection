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
  const writeChains = { participants: Promise.resolve(), event_state: Promise.resolve() };
  let writeDepth = 0;

  async function fetchWithTimeout(url, options = {}, timeoutMs = 6000) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      return await fetch(url, controller ? { ...options, signal: controller.signal } : options);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function isNewerTimestamp(remoteTs, localTs) {
    if (!remoteTs) return false;
    if (!localTs) return true;
    const r = Date.parse(remoteTs);
    const l = Date.parse(localTs);
    if (Number.isFinite(r) && Number.isFinite(l)) return r > l;
    return remoteTs !== localTs;
  }

  async function remoteGet(key) {
    const res = await fetchWithTimeout(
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
    const run = async () => {
      writeDepth++;
      const now = new Date().toISOString();
      try {
        const res = await fetchWithTimeout(`${SUPABASE_URL}/rest/v1/${TABLE}?on_conflict=key`, {
          method: "POST",
          headers: {
            apikey: SUPABASE_KEY,
            "Content-Type": "application/json",
            Prefer: "resolution=merge-duplicates,return=representation",
          },
          body: JSON.stringify({
            key,
            value,
            updated_at: now,
          }),
        });
        if (!res.ok) throw new Error(`Supabase SET failed: ${res.status}`);
        try {
          const rows = await res.json();
          lastUpdated[key] = (Array.isArray(rows) && rows[0]?.updated_at) || now;
        } catch {
          lastUpdated[key] = now;
        }
        return true;
      } finally {
        writeDepth = Math.max(0, writeDepth - 1);
      }
    };
    const prev = writeChains[key] || Promise.resolve();
    const next = prev.catch(() => {}).then(run);
    writeChains[key] = next;
    return next;
  }

  async function remoteRemove(key) {
    writeDepth++;
    try {
      const res = await fetchWithTimeout(
        `${SUPABASE_URL}/rest/v1/${TABLE}?key=eq.${encodeURIComponent(key)}`,
        {
          method: "DELETE",
          headers: {
            apikey: SUPABASE_KEY,
          },
        }
      );
      if (!res.ok) throw new Error(`Supabase DELETE failed: ${res.status}`);
      lastUpdated[key] = null;
      return true;
    } finally {
      writeDepth = Math.max(0, writeDepth - 1);
    }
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
    writeDepth++;
    try {
      await localSet(key, value);
      try {
        return await remoteSet(key, value);
      } catch {
        return false;
      }
    } finally {
      writeDepth = Math.max(0, writeDepth - 1);
    }
  }

  async function remove(key) {
    writeDepth++;
    try {
      await localRemove(key);
      try {
        return await remoteRemove(key);
      } catch {
        return false;
      }
    } finally {
      writeDepth = Math.max(0, writeDepth - 1);
    }
  }

  function startSync(onRemoteUpdate, intervalMs = 5000) {
    return setInterval(async () => {
      if (writeDepth > 0 || document.visibilityState !== "visible") return;
      try {
        const res = await fetchWithTimeout(`${SUPABASE_URL}/rest/v1/${TABLE}?select=key,updated_at`, {
          headers: { apikey: SUPABASE_KEY },
        });
        if (!res.ok) return;
        const rows = await res.json();
        for (const row of rows) {
          if (writeDepth > 0) return;
          if (isNewerTimestamp(row.updated_at, lastUpdated[row.key])) {
            const val = await remoteGet(row.key);
            if (val !== undefined && writeDepth === 0) {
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
