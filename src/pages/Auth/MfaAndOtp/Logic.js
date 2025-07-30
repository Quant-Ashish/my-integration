import {
  useCallback, useEffect, useRef, useState,
} from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { displayToast } from '../../../components/toast/toastUtils';
import { ROUTES } from '../../../routes/routes';
import { a256, saveToStorage } from '../../../helpers/commonValue';
import { StorageKeys } from '../../../store/storageKeys';
import { useLoader } from '../../../contexts/LoaderProvider';
import useAPI from '../../../apis/ApiList';

const useLogic = (selectedRoute) => {
  const [searchParams] = useSearchParams();
  const encryptedMF = searchParams.get('mfa');
  const apiCalled = useRef(false);
  const { setShowLoader } = useLoader();
  const descrypted = encryptedMF ? a256(encryptedMF, 'dec') : '';
  const navigate = useNavigate();
  const {
    sendOtp, verifyOtp, getQR, verifyQrCode,
  } = useAPI();
  const [selectedOtp, setSelectedOtp] = useState('');
  const [selectedQr, setSelectedQr] = useState('');
  const [selectedMessage, setSelectedMessage] = useState('');

  const handleOnOTPChange = (otp) => {
    setSelectedOtp(otp);
  };

  const handleOnSendOtp = useCallback(async () => {
    setShowLoader(true);
    const response = await sendOtp();
    setShowLoader(false);

    if (response?.ok) {
      setSelectedMessage(response?.data?.message || '');
      displayToast({
        type: 'success',
        title: 'OTP has sent successfully.',
      });
    }
  }, [sendOtp, setShowLoader]);

  const handleOnGetQr = useCallback(async () => {
    setShowLoader(true);
    const response = await getQR();
    setShowLoader(false);

    if (response?.ok) {
      const allData = response?.data || null;
      setSelectedQr(allData?.qrCodeDataURL);
    }
  }, [getQR, setShowLoader]);

  const handleOnPageLoad = useCallback(() => {
    if (apiCalled.current) return;
    apiCalled.current = true;

    if ((selectedRoute === ROUTES?.mfa && descrypted === false)) {
      handleOnGetQr();
    } else if (selectedRoute === ROUTES?.otp) {
      handleOnSendOtp();
    }
  }, [descrypted, handleOnGetQr, handleOnSendOtp, selectedRoute]);

  const onSaveData = (selectedResponse) => {
    saveToStorage(selectedResponse || null, StorageKeys?.O_P_T);
    saveToStorage(selectedResponse?.data || {}, StorageKeys?.U_D);
    navigate(ROUTES.home);
  };

  const handleOnVerifyOtp = async () => {
    const payload = {
      otp: parseInt(selectedOtp, 10),
    };
    setShowLoader(true);
    const response = await verifyOtp(payload);
    setShowLoader(false);

    if (response?.ok) {
      const allData = response?.data || null;
      onSaveData(allData);
    }
  };

  const handleOnVerifyMfa = async () => {
    const payload = {
      otp: parseInt(selectedOtp, 10),
    };
    setShowLoader(true);
    const response = await verifyQrCode(payload);
    setShowLoader(false);

    if (response?.ok) {
      const allData = response?.data || null;
      onSaveData(allData);
    }
  };

  // Function to Call after clicking "Verify" Button for submitting credentials
  const handleOnVerify = () => {
    if (selectedRoute === ROUTES?.mfa) {
      handleOnVerifyMfa();
    } else if (selectedRoute === ROUTES?.otp) {
      handleOnVerifyOtp();
    }
  };

  useEffect(() => {
    handleOnPageLoad();
  }, [handleOnPageLoad]);

  return {
    selectedOtp,
    selectedQr,
    setSelectedOtp,
    handleOnSendOtp,
    handleOnOTPChange,
    handleOnVerify,
    selectedMessage,
    descrypted,
  };
};

export default useLogic;
