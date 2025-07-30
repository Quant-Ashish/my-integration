import PropTypes from 'prop-types';
import React from 'react';

const Toast = ({ children }) => (
  <div
    className="toast align-items-center"
    role="alert"
    aria-live="assertive"
    aria-atomic="true"
  >
    <div className="d-flex">
      <div className="toast-body">Hello, world! This is a toast message.</div>
      {children}
      <button
        type="button"
        className="btn-close me-2 m-auto"
        data-bs-dismiss="toast"
        aria-label="Close"
      />
    </div>
  </div>
);

Toast.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Toast;
