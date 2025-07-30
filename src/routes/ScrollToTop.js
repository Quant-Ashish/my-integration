import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';

import { loadFromStorage } from '../helpers/commonValue';
import { StorageKeys } from '../store/storageKeys';

const ScrollToTop = ({ setAuthState }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const lt = loadFromStorage(StorageKeys?.L_P_T);
    const ot = loadFromStorage(StorageKeys?.O_P_T);
    setAuthState({
      isAuthenticated: !!lt,
      isMfaComplete: !!ot,
      lptData: lt,
      initialized: true,
    });
  }, [pathname, setAuthState]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

ScrollToTop.propTypes = {
  setAuthState: PropTypes?.node?.isRequired,
};

ScrollToTop.defaultProps = {
  setAuthState: null,
};

export default ScrollToTop;
