import * as Crypto from 'crypto-js';
import * as DynamicConverter from 'quantique-converter';

export const saveToStorage = (data, key, isSession = true) => {
  const ciphertext = Crypto.AES.encrypt(
    JSON.stringify(data),
    process.env.REACT_APP_STR_KEY,
  ).toString();

  if (isSession) {
    return sessionStorage.setItem(key, ciphertext);
  }
  return localStorage.setItem(key, ciphertext);
};

export const loadFromStorage = (key, isSession = true) => {
  let ciphertext = '';
  if (isSession) {
    ciphertext = sessionStorage.getItem(key);
  } else {
    ciphertext = localStorage.getItem(key);
  }
  const bytes = ciphertext
    ? Crypto.AES.decrypt(ciphertext, process.env.REACT_APP_STR_KEY)
    : '';
  const parsedData = bytes ? JSON.parse(bytes.toString(Crypto.enc.Utf8)) : '';
  return parsedData ? parsedData || '' : '';
};

export const hexToRGBA = (hex, opacity) => {
  const convertedValue = DynamicConverter('rgba', hex, { opacity });

  return convertedValue?.isValid ? convertedValue?.convertedValue : '';
};

export const b64 = (value, purpose = 'enc', dataType = '') => {
  const convertedValue = DynamicConverter('b64', value, {
    purpose,
    dataType,
  });

  return convertedValue?.isValid ? convertedValue?.convertedValue : null;
};

export const fileToBase64 = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = () => resolve(reader.result);
  reader.onerror = reject;
});

export const convertFileToBase64 = async (selectedFile) => {
  try {
    const result = await fileToBase64(selectedFile);
    return result;
  } catch (error) {
    return error;
  }
};

export const a256 = (value, purpose = 'enc', isParsed = true) => {
  const convertedValue = DynamicConverter('aes256', value, {
    purpose,
    isParsed,
    skey: process.env.REACT_APP_MON_KEY,
  });

  return convertedValue?.isValid ? convertedValue?.convertedValue : null;
};
