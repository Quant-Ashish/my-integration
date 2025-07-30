import { a256, loadFromStorage } from '../helpers/commonValue';
import { create } from './api.ts';
import { displayToast } from '../components/toast/toastUtils';
import { StorageKeys } from '../store/storageKeys';
import logError from '../utils/logError';

export const catchLMonkey = async () => {
  try {
    const ot = loadFromStorage(StorageKeys?.O_P_T);
    if (ot) {
      return ot;
    }
    return null;
  } catch (e) {
    return e;
  }
};

const apiClient = create({
  baseURL: process.env.REACT_APP_API_INTEGRATER_URL,
});

apiClient.addAsyncRequestTransform(async (request) => {
  const isFormData = request.data instanceof FormData;

  if (isFormData) {
    // Don't set Content-Type header manually - let the browser set it with the correct boundary
    delete request.headers['Content-Type'];

    if (process.env.REACT_APP_ISMONKEYNEEDED === 'true') {
      // Convert FormData to plain object to separate files from other data
      const formDataObj = {};
      const files = {};

      // Using forEach to avoid iterator issues
      request.data.forEach((value, key) => {
        if (value instanceof File || value instanceof Blob) {
          files[key] = value;
        } else {
          formDataObj[key] = value;
        }
      });

      // Encrypt only the non-file data
      const encLoad = a256(formDataObj);

      // Create new FormData and append fields individually
      const encryptedFormData = new FormData();
      encryptedFormData.append('encryptedData', encLoad);

      // Append files directly with their original field names
      Object.entries(files).forEach(([fieldName, file]) => {
        encryptedFormData.append(fieldName, file);
      });

      request.data = encryptedFormData;
    }
  } else {
    request.headers['Content-Type'] = 'application/json';

    if (process.env.REACT_APP_ISMONKEYNEEDED === 'true' && request.data) {
      const encLoad = a256(request.data);
      request.data = { encryptedData: encLoad };
    }
  }

  const caughtMonkey = await catchLMonkey();

  if (caughtMonkey) {
    request.headers.Authorization = caughtMonkey?.tokens?.access_token;
    request.headers.RefreshToken = caughtMonkey?.tokens?.refresh_token;
  }
});

apiClient.addResponseTransform(async (response) => {
  if (response.ok) {
    const allResponseData = response?.data || response;

    if (allResponseData?.status >= 300) {
      logError(
        allResponseData?.message
          || response?.problem
          || 'Something went wrong. Please reload again',
      );
      displayToast({
        type: 'error',
        title:
          allResponseData?.message
          || response?.problem
          || 'Something went wrong. Please reload again',
      });
    }
  }
});

export default apiClient;
