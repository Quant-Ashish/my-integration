/* eslint-disable no-nested-ternary */
import { Navigate } from 'react-router-dom';

import { authTypeMfa, authTypeOtp } from '../../constants/authType';
import { Login, MfaAndOtp, Signup } from '../Components/LoginComponents';
import { ROUTES } from '../routes';
import { a256 } from '../../helpers/commonValue';

export const getLoginRoutes = (authState) => {
  const encryptedMF = typeof authState?.lptData?.is_mfa_verified === 'boolean'
    ? a256(authState?.lptData?.is_mfa_verified)
    : '';
  return [

    {
      path: ROUTES.login,
      element: authState.isAuthenticated ? (
        authState.isMfaComplete ? (
          <Navigate to={ROUTES.home} replace />
        ) : (
          <Navigate
            to={
            authTypeOtp.includes(authState.lptData?.auth_type)
              ? ROUTES.otp
              : `${ROUTES?.mfa}${encryptedMF ? `?mfa=${encryptedMF}` : ''}`
          }
            replace
          />
        )
      ) : (
        <Login />
      ),
    },
    {
      path: ROUTES.signup,
      element: authState.isAuthenticated ? (
        authState.isMfaComplete ? (
          <Navigate to={ROUTES.home} replace />
        ) : (
          <Navigate
            to={
            authTypeOtp.includes(authState.lptData?.auth_type)
              ? ROUTES.otp
              : `${ROUTES?.mfa}${encryptedMF ? `?mfa=${encryptedMF}` : ''}`
          }
            replace
          />
        )
      ) : (
        <Signup />
      ),
    },
    {
      path: ROUTES.mfa,
      element:
      authState.isAuthenticated
      && !authState.isMfaComplete
      && authTypeMfa.includes(authState.lptData?.auth_type) ? (
        <MfaAndOtp />
        ) : (
          <Navigate
            to={
            authState.isAuthenticated
              ? authState.isMfaComplete
                ? ROUTES.home
                : ROUTES.login
              : ROUTES.login
          }
            replace
          />
        ),
    },
    {
      path: ROUTES.otp,
      element:
      authState.isAuthenticated
      && !authState.isMfaComplete
      && authTypeOtp.includes(authState.lptData?.auth_type) ? (
        <MfaAndOtp />
        ) : (
          <Navigate
            to={
            authState.isAuthenticated
              ? authState.isMfaComplete
                ? ROUTES.home
                : ROUTES.login
              : ROUTES.login
          }
            replace
          />
        ),
    },
  ];
};
