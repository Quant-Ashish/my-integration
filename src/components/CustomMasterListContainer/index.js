import React from 'react';
import PropTypes from 'prop-types';

import './makeListHeader.scss';

const CustomMasterListContainer = ({
  title = 'header title',
  buttonTitle = 'Button title',
}) => (
  <>
    <div className="makeHeadertext">{title || ''}</div>
    <div className="row col-12 my-4 ">
      <div className="col-6">
        <div>
          <input
            type="text"
            style={{
              borderWidth: '1px',
              borderColor: 'red',
              padding: '8px',
              width: '80%',
              borderRadius: '20px',
            }}
            // className="form-control"
            placeholder="Search with Title"
            aria-label="Search by title"
          />
        </div>
      </div>
      <div className="col-6 d-flex justify-content-end align-items-center">
        <div className="d-flex py-1 px-4 justify-content-center align-items-center addSave ">
          <span className="makeHeadertext">{buttonTitle || ''}</span>
        </div>
      </div>
    </div>
  </>
);

CustomMasterListContainer.propTypes = {
  title: PropTypes?.string,
  buttonTitle: PropTypes?.string,
};

CustomMasterListContainer.defaultProps = {
  title: 'Button Name',
  buttonTitle: 'Button Title',
  //   isFilled: false,
  //   isDisabled: false,
  //   icon: '',
  //   isColor: false,
  //   // isNotFilled: false,
  //   filledButtonClass: 'btn customButtonFilled',
  //   normalButtonClass: 'btn customButton',
  //   downloadFillButtonClass: 'downloadIcon justify-content-start pe-2 ',
  //   normalIconClass: 'icon normalIconColor justify-content-start pe-2 ',
  //   buttonStyle: {},
  //   iconColor: theme?.sc,
  //   backgroundColor: theme?.sc,
  //   textColor: '',
  //   borderColor: theme?.sc,
  //   onClick: () => {},
};

export default CustomMasterListContainer;
