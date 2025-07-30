/* eslint-disable react/jsx-props-no-spreading */
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';

import ErrorToast from './ErrorToast';
import InfoToast from './InfoToast';
import SuccessToast from './SuccessToast';
import WarningToast from './WarningToast';

export const displayToast = (data) => {
  let component;
  const container = document.createElement('div');
  document.body.appendChild(container);
  let root = null;

  switch (data.type) {
    case 'error':
      component = <ErrorToast toastKey={Math.random()} {...data} />;
      break;
    case 'success':
      component = <SuccessToast toastKey={Math.random()} {...data} />;
      break;
    case 'warn':
      component = <WarningToast toastKey={Math.random()} {...data} />;
      break;
    case 'info':
      component = <InfoToast toastKey={Math.random()} {...data} />;
      break;
    default:
      component = <dir />;
  }

  root = createPortal(component, container);
  createRoot(container).render(root);
};
