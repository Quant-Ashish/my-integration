import { loadFromStorage } from '../helpers/commonValue';
import { StorageKeys } from '../store/storageKeys';

const logError = (error, info = {}) => {
  const log = {
    message: error,
    info,
    time: new Date().toISOString(),
    userAgent: navigator.userAgent,
    url: window.location.href,
    userData: loadFromStorage(StorageKeys?.U_D),
  };

  console.error('[App Error]', log);

  // Optionally send this to a remote server
  // fetch('/api/log', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(log),
  // });
};

export default logError;
