export const localStorageUtility = {
  set(key, value) {
    try {
      return localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      return `Error setting ${key} in localStorage ${error}`;
    }
  },

  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      return defaultValue;
    }
  },

  remove(key) {
    try {
      return localStorage.removeItem(key);
    } catch (error) {
      return `Error setting ${key} in localStorage ${error}`;
    }
  },

  clear() {
    try {
      return localStorage.clear();
    } catch (error) {
      return `Error in localStorage ${error}`;
    }
  },
};
