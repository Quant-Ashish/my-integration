import React, { useEffect, useMemo, useCallback } from 'react';
import PropTypes from 'prop-types';
import { useLocation, useNavigate } from 'react-router-dom';
import { loadFromStorage, saveToStorage } from '../helpers/commonValue';
import { StorageKeys } from '../store/storageKeys';

const RouteHistoryContext = React.createContext();

export const RouteHistory = () => React.useContext(RouteHistoryContext);

const RouteHistoryProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const getHistory = () => {
    try {
      const parsed = loadFromStorage(StorageKeys?.R_H || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  useEffect(() => {
    //   const history = JSON.parse(sessionStorage.getItem('routeHistory') || '[]');
    const history = getHistory();
    const current = location.pathname + location.search;
    const last = history[history.length - 1];

    if (last !== current) {
      history.push(current);
      saveToStorage(history, StorageKeys.R_H || '[]');
    //   sessionStorage.setItem('routeHistory', JSON.stringify(history));
    }
  }, [location]);

  const backToPreviousPage = useCallback(() => {
    // const history = JSON.parse(sessionStorage.getItem('routeHistory') || '[]');
    const history = getHistory();
    history.pop(); // remove current path
    const previous = history.pop(); // get previous path

    if (previous) {
    // sessionStorage.setItem('routeHistory', JSON.stringify(history));
      saveToStorage(history, StorageKeys.R_H || '[]');
      navigate(previous, { replace: true });
    } else {
      navigate('/', { replace: true }); // fallback route
    }
  }, [navigate]);

  useEffect(() => {
    window.history.pushState(null, '', window.location.href);
    const handlePopState = () => {
      window.history.pushState(null, '', window.location.href);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [location]);
  const contextValue = useMemo(() => ({ backToPreviousPage }), [backToPreviousPage]);

  // useEffect(() => {
  //     // Prevent reload
  //     const handleBeforeUnload = (e) => {
  //     e.preventDefault();
  //     e.returnValue = '';
  //     };

  //     window.addEventListener('beforeunload', handleBeforeUnload);
  //     return () => {
  //     window.removeEventListener('beforeunload', handleBeforeUnload);
  //     };
  // }, []);

  return (
    <RouteHistoryContext.Provider value={contextValue}>
      {children}
    </RouteHistoryContext.Provider>
  );
};

RouteHistoryProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default RouteHistoryProvider;
