import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
// import reportWebVitals from './reportWebVitals';

import { ThemeProvider } from './contexts/ThemeContext';
import ErrorBoundary from './contexts/ErrorBoundary';
import LoaderProvider from './contexts/LoaderProvider';
import logError from './utils/logError';
import RouteComponent from './routes';

import './index.scss';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import 'react-datepicker/dist/react-datepicker.css';
import 'react-datepicker/dist/react-datepicker-cssmodules.css';
// import 'react-tooltip/dist/react-tooltip.css';

window.onerror = (message, source, lineno, colno, error) => {
  logError(error || new Error(message));
};

window.onunhandledrejection = (event) => {
  logError(event.reason || new Error('Unhandled Rejection'));
};

const queryClient = new QueryClient();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <QueryClientProvider client={queryClient}>
    <ErrorBoundary onError={logError}>
      <ThemeProvider>
        <LoaderProvider>
          <RouteComponent />
        </LoaderProvider>
      </ThemeProvider>
    </ErrorBoundary>
    <ReactQueryDevtools initialIsOpen={false} />
  </QueryClientProvider>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
