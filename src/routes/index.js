import React, { Suspense, useState, useEffect } from 'react';
import {
  BrowserRouter, Routes, Route, Navigate,
} from 'react-router-dom';

import { loadFromStorage } from '../helpers/commonValue';
import { ROUTES } from './routes';
import { StorageKeys } from '../store/storageKeys';
import PrivateRoutes from './PrivateRoutes';
import RouteHistoryProvider from '../contexts/RouterHistory';
import ScrollToTop from './ScrollToTop';

import { getLoginRoutes } from './RouteCategories/LoginRoutes';
import { Home } from './Components/OtherComponents';
import { QConsoleRoutes } from './RouteCategories/QConsoleRoutes';
import { UserPrivilegeRoutes } from './RouteCategories/UserPrivilegeRoutes';
import { QTablesRoutes } from './RouteCategories/QTablesRoutes';

const RouteComponent = () => {
  const [authState, setAuthState] = useState({
    isAuthenticated: false,
    isMfaComplete: false,
    lptData: null,
    initialized: false, // Add initialization flag
  });

  // Initialize auth state once on mount
  useEffect(() => {
    const lpt = loadFromStorage(StorageKeys.L_P_T);
    const opt = loadFromStorage(StorageKeys.O_P_T);
    setAuthState({
      isAuthenticated: !!lpt,
      isMfaComplete: !!opt,
      lptData: lpt,
      initialized: true,
    });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const baseWidth = 1745.45; // Design reference width (common laptop screen)
      const currentWidth = window.innerWidth;
      const scaleFactor = Math.min(
        1.2,
        Math.max(0.8, currentWidth / baseWidth),
      );

      document.documentElement.style.setProperty('--scale-factor', scaleFactor);
    };

    handleResize(); // Initial call
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Only render routes after auth state is initialized
  if (!authState.initialized) {
    return <div>Loading...</div>;
  }

  return (
    <BrowserRouter>
      <RouteHistoryProvider>
        <Suspense fallback={<div>Loading...</div>}>
          <ScrollToTop setAuthState={setAuthState} />
          <Routes>
            {/* Auth routes */}
            {getLoginRoutes(authState).map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={route.element}
              />
            ))}

            {/* Protected routes */}
            <Route
              element={(
                <PrivateRoutes
                  isAuthenticated={authState.isAuthenticated}
                  isMfaComplete={authState.isMfaComplete}
                  lptData={authState.lptData}
                />
              )}
            >
              <Route index path={ROUTES.home} element={<Home />} />

              {QConsoleRoutes.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={route.element}
                />
              ))}

              {QTablesRoutes.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={route.element}
                />
              ))}

              {UserPrivilegeRoutes.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={route.element}
                />
              ))}
            </Route>

            {/* Catch-all route */}
            <Route
              path="*"
              element={(
                <Navigate
                  to={authState.isAuthenticated ? ROUTES.home : ROUTES.login}
                  replace
                />
              )}
            />
          </Routes>
        </Suspense>
      </RouteHistoryProvider>
    </BrowserRouter>
  );
};

export default RouteComponent;
