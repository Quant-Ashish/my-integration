import { useState } from 'react';
import * as Crypto from 'crypto-js';

import { sessionStorageUtility } from '../store/sessionStorageUtility';

export function useSessionStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const encItem = sessionStorageUtility.get(key);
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
      return sessionStorageUtility.set(key, ciphertext);
    } catch (error) {
      return error;
    }
  };

  const remove = () => {
    sessionStorageUtility.remove(key);
    setStoredValue(initialValue);
  };

  return [storedValue, setValue, remove];
}
