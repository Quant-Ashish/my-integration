import React from 'react';
import PropTypes from 'prop-types';

import theme from '../../constants/theme';
import SuccessIcon from '../../assets/icons/fileuploadsuccess.svg';

import './css.scss';

const CustomFileUploadSuccess = ({ onClickFileUploadSuccess = () => {} }) => (
  <div
    role="button"
    tabIndex="0"
    className="col-12 success d-flex justify-content-center align-items-center flex-column"
    onClick={onClickFileUploadSuccess}
    onKeyDown={() => {}}
  >
    <div className="iconContainer d-flex justify-content-center align-items-center">
      <img
        src={SuccessIcon}
        className="img-responsive img-fluid"
        alt="Success Icon"
      />
    </div>

    <div>
      <div className="d-flex justify-content-center gap-2">
        <span
          className="click-upload"
          style={{ color: 'rgba(88, 205, 114, 1)' }}
        >
          Your file is already selected!
        </span>
      </div>
    </div>
    <div>
      Want to upload another file?
      {' '}
      <span
        className="click-upload"
        style={{ color: theme?.sc || 'basePrimary' }}
      >
        Click to Upload
      </span>
    </div>
  </div>
);

CustomFileUploadSuccess.propTypes = {
  onClickFileUploadSuccess: PropTypes.func,
};

CustomFileUploadSuccess.defaultProps = {
  onClickFileUploadSuccess: () => {},
};

export default CustomFileUploadSuccess;
