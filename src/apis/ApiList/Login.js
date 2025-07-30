import apiClient from '../apiClient';

const useLoginAPIs = (authClient, APIUrlStrings) => {
  const login = (payload) => authClient.post(APIUrlStrings.login, payload);

  const sendOtp = () => authClient.get(APIUrlStrings?.sendOtp);

  const verifyOtp = (payload) => authClient.post(APIUrlStrings?.verifyOtp, payload);

  const getQR = () => authClient.get(APIUrlStrings?.getQr);

  const verifyQrCode = (payload) => authClient.post(APIUrlStrings?.verifyQrCode, payload);

  const getMenuList = () => apiClient.get(APIUrlStrings?.getMenuList);

  return {
    login,
    sendOtp,
    verifyOtp,
    getQR,
    verifyQrCode,
    getMenuList,
  };
};

export default useLoginAPIs;
