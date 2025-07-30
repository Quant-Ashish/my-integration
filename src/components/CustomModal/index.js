/* eslint-disable react/forbid-prop-types */
import React, { useEffect } from 'react';
import './CustomModal.scss';
import PropTypes from 'prop-types';

const CustomModal = ({
  headerName = '',
  headerRender = () => {},
  isOpen = false,
  onClose = () => {},
  isCloseButton = true,
  style = {},
  headerClass = 'modal-title fs-5',
  children,
  showActionButtons = false,
  onYes = () => {},
  onNo = () => {},
  yesText = 'Yes',
  noText = 'No',
}) => {
  const lockScroll = React.useCallback(() => {
    document.body.style.overflow = 'hidden';
  }, []);

  const unlockScroll = React.useCallback(() => {
    document.body.style.overflow = 'scroll';
  }, []);

  useEffect(() => {
    if (isOpen) {
      lockScroll();
    } else {
      unlockScroll();
    }
    return () => {
      unlockScroll();
    };
  }, [isOpen, lockScroll, unlockScroll]);

  return (
    isOpen && (
      <div className="custommodel-custom-modal-overlay">
        <div className="custommodel-custom-modal container" style={style}>
          <div className="modal-header">
            <div className={headerClass} id="staticBackdropLabel">
              {headerName}
              {headerRender()}
            </div>
            {isCloseButton && (
              <button
                type="button"
                className="btn-close custommodel-close-button faicons-size"
                onClick={onClose}
              />
            )}
          </div>

          {children}

          {showActionButtons && (
            <div className="d-flex justify-content-center gap-3 my-4">
              <button type="button" className="btn btn-confirm" onClick={onYes}>
                {yesText}
              </button>
              <button type="button" className="btn btn-secondary" onClick={onNo}>
                {noText}
              </button>
            </div>
          )}
        </div>
      </div>
    )
  );
};

CustomModal.propTypes = {
  headerName: PropTypes.string,
  headerRender: PropTypes.func,
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
  isCloseButton: PropTypes.bool,
  style: PropTypes.object,
  headerClass: PropTypes.string,
  children: PropTypes.node.isRequired,
  showActionButtons: PropTypes.bool,
  onYes: PropTypes.func,
  onNo: PropTypes.func,
  yesText: PropTypes.string,
  noText: PropTypes.string,
};

CustomModal.defaultProps = {
  headerName: '',
  headerRender: () => {},
  isOpen: false,
  onClose: () => {},
  isCloseButton: true,
  style: {},
  headerClass: 'modal-title fs-5',
  showActionButtons: false,
  onYes: () => {},
  onNo: () => {},
  yesText: 'Yes',
  noText: 'No',
};

export default CustomModal;
