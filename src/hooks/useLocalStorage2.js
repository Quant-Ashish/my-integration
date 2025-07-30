import { useState } from 'react';
import * as Crypto from 'crypto-js';

import { localStorageUtility } from '../store/localStorageUtility';

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const encItem = localStorageUtility.get(key);
      const bytes = Crypto.AES.decrypt(encItem, process.env.REACT_APP_STR_KEY);
      return bytes ? JSON.parse(bytes.toString(Crypto.enc.Utf8)) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      const ciphertext = Crypto.AES.encrypt(
        JSON.stringify(valueToStore),
        process.env.REACT_APP_STR_KEY,
      ).toString();
      return localStorageUtility.set(key, ciphertext);
    } catch (error) {
      return error;
    }
  };

  const remove = () => {
    localStorageUtility.remove(key);
    setStoredValue(initialValue);
  };

  return [storedValue, setValue, remove];
}
