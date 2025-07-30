import { lazy } from 'react';

export const Login = lazy(() => import('../../pages/Auth/Login'));
export const Signup = lazy(() => import('../../pages/Auth/Signup'));
export const MfaAndOtp = lazy(() => import('../../pages/Auth/MfaAndOtp'));
