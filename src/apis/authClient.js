import { a256, loadFromStorage } from '../helpers/commonValue';
import { create } from './api.ts';
import { displayToast } from '../components/toast/toastUtils';
import { StorageKeys } from '../store/storageKeys';

export const catchLMonkey = async () => {
  try {
    const lt = loadFromStorage(StorageKeys?.L_P_T);
    if (lt) {
      return lt;
    }
    return null;
  } catch (e) {
    return e;
  }
};

const authClient = create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
});

authClient.addAsyncRequestTransform(async (request) => {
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
    request.headers.Authorization = caughtMonkey?.preAuthToken;
    // request.headers.RefreshToken = caughtMonkey?.refresh_token;
  }
});

authClient.addResponseTransform(async (response) => {
  if (response.ok) {
    const allResponseData = response?.data || response;

    if (allResponseData?.status >= 300) {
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

export default authClient;
