import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

import checkadded from '../../assets/icons/check.svg';

import './Toast.scss';

const SuccessToast = ({ title, message, toastKey }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(true);
    const data = setTimeout(() => {
      setOpen(false);
    }, 4000);
    return () => {
      clearTimeout(data);
    };
  }, [toastKey]);

  return (
    <div
      className={`position-fixed end-0 ${
        open ? 'toast-open-animation' : 'toast-close-animation'
      }`}
      style={{
        zIndex: 1050,
        padding: '10px',
        top: '50px',
      }}
    >
      <div
        className={`toast align-items-center text-bg-success border-0 p-2 justify-content-between ${
          open ? 'show' : 'hide'
        }`}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        style={{
          minHeight: '54px',
        }}
      >
        <div className="d-flex justify-content-between">
          <div className=" d-flex gap-2 p-2 align-items-center ">
            <img
              src={checkadded}
              alt="check"
              style={{
                height: '24px',
              }}
            />
            <strong className="me-auto fs-6 subSectionTitle">{title}</strong>
          </div>
          <button
            type="button"
            className="btn-close btn-close-white me-2 m-auto"
            data-bs-dismiss="toast"
            aria-label="Close"
          />
        </div>
        {message && (
          <div className="toast-body">
            Hello, world! This is a toast message.
          </div>
        )}
      </div>
    </div>
  );
};

SuccessToast.propTypes = {
  title: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  // autoHideDuration: PropTypes.number,
  toastKey: PropTypes.number,
};

SuccessToast.defaultProps = {
  // autoHideDuration: 3000,
  toastKey: 0,
};

export default SuccessToast;
