import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

// import { localStorageUtility } from '../../store/localStorageUtility';
import { authTypeMfa, authTypeOtp } from '../../../constants/authType';
import { displayToast } from '../../../components/toast/toastUtils';
import { ROUTES } from '../../../routes/routes';
import { a256, saveToStorage } from '../../../helpers/commonValue';
import { StorageKeys } from '../../../store/storageKeys';
import { useLoader } from '../../../contexts/LoaderProvider';
import useAPI from '../../../apis/ApiList';

const useLogic = () => {
  const { setShowLoader } = useLoader();
  const navigation = useNavigate();
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    getFieldState,
    setValue,
  } = useForm({ reValidateMode: 'onChange', mode: 'onChange' });

  const { login } = useAPI();

  const handleOnClickSignup = () => {
    navigation(ROUTES.signup);
  };

  // Function to Call after clicking "Login" Button for submitting credentials
  const onSubmit = async (selectedField) => {
    const payload = {
      identifier: selectedField?.username,
      password: selectedField?.password,
      source: 'admin_portal',
    };

    if (payload?.identifier && payload?.password) {
      setShowLoader(true);
      const response = await login(payload);
      setShowLoader(false);
      if (response?.ok) {
        const allData = response?.data || null;
        saveToStorage(allData || null, StorageKeys?.L_P_T);
        if (authTypeOtp.includes(allData?.auth_type)) {
          navigation(ROUTES?.otp);
        } else if (authTypeMfa.includes(allData?.auth_type)) {
          // const encryptedMF = allData?.is_mfa_verified? a256(allData?.is_mfa_verified): '';
          // navigate(`${ROUTES?.mfa} ${allData?.is_mfa_verified ? '' : '?mfa=' ${encryptedMF},} `);

          const encryptedMF = typeof allData?.is_mfa_verified === 'boolean'
            ? a256(allData?.is_mfa_verified)
            : '';
          navigation(
            `${ROUTES?.mfa}${encryptedMF ? `?mfa=${encryptedMF}` : ''}`,
          );
        } else {
          displayToast({
            type: 'error',
            title: 'Auth Type is Null. Kindly send Auth Type.',
          });
        }
      }
    }
  };

  return {
    control,
    register,
    handleSubmit,
    errors,
    getValues,
    getFieldState,
    setValue,
    onSubmit,
    handleOnClickSignup,
  };
};

export default useLogic;
