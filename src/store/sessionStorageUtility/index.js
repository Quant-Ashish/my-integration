export const sessionStorageUtility = {
  set(key, value) {
    try {
      return sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      return `Error setting ${key} in sessionStorage ${error}`;
    }
  },

  get(key, defaultValue = null) {
    try {
      const item = sessionStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      //   console.error(`Error getting ${key} from sessionStorage`, error);
      return defaultValue;
    }
  },

  remove(key) {
    try {
      return sessionStorage.removeItem(key);
    } catch (error) {
      return `Error setting ${key} in sessionStorage ${error}`;
    }
  },

  clear() {
    try {
      return sessionStorage.clear();
    } catch (error) {
      return `Error in sessionStorage ${error}`;
    }
  },
};
