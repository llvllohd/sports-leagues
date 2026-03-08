import { reactive } from 'vue';

const cache = reactive(new Map());
const CACHE_TTL = import.meta.env.VITE_APP_CACHE_TTL;

export function useApiCache() {
  const set = (key, value, ttl = CACHE_TTL) => {
    try {
      cache.set(key, { data: value, expiry: Date.now() + ttl });
    } catch (err) {
      console.error(err);
    }
  };

  const get = (key) => {
    try {
      const entry = cache.get(key);
      if (!entry) return null;
      if (Date.now() > entry.expiry) {
        cache.delete(key);
        return null;
      }
      return entry.data;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  const has = (key) => {
    try {
      const entry = cache.get(key);
      if (!entry) return false;
      if (Date.now() > entry.expiry) {
        cache.delete(key);
        return false;
      }
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const fetchWithCache = async (key, apiFn, ttl = CACHE_TTL) => {
    try {
      if (has(key)) return get(key);
      const data = await apiFn();
      set(key, data, ttl);
      return data;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  return { set, get, has, fetchWithCache };
}
