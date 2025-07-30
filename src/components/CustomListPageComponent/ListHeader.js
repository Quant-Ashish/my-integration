import React from 'react';
import PropTypes from 'prop-types';

import CustomButton from '../CustomButton';

const ListHeader = ({
  isIconClickable = false,
  isAddButtonRequired = true,
  headerIcon = '',
  tableTitle = '',
  addButtonTitle = '',
  onClickAddButton = () => {},
  onClickHeaderIcon = () => {},
}) => (
  <div className="col-12 d-flex justify-content-between align-item-center">
    <div className="my-3 d-flex align-items-center">
      {(headerIcon && isIconClickable) && (
        <img
          src={headerIcon}
          alt="table-header-icon"
          className="table-header-icon"
          style={{ cursor: 'pointer' }}
          onClick={onClickHeaderIcon}
          aria-hidden="true"
        />
      )}
      {(headerIcon && !isIconClickable) && (
        <img
          src={headerIcon}
          alt="table-header-icon"
          className="table-header-icon"
        />
      )}
      <h4 className={`tableHeaderText ${headerIcon ? 'ps-2' : ''}`}>
        {tableTitle || ''}
      </h4>
    </div>
    {isAddButtonRequired ? (
      <div className="d-flex align-items-center ">
        <CustomButton
          isV2
          isFilled
          title={addButtonTitle}
          onClick={onClickAddButton}
        />
      </div>
    ) : (
      <div />
    )}
  </div>
);

ListHeader.propTypes = {
  isAddButtonRequired: PropTypes?.bool,
  isIconClickable: PropTypes?.bool,
  headerIcon: PropTypes?.string,
  tableTitle: PropTypes?.string,
  addButtonTitle: PropTypes?.string,
  onClickAddButton: PropTypes?.func,
  onClickHeaderIcon: PropTypes?.func,
};

ListHeader.defaultProps = {
  isAddButtonRequired: true,
  isIconClickable: false,
  headerIcon: '',
  tableTitle: '',
  addButtonTitle: '',
  onClickAddButton: () => {},
  onClickHeaderIcon: () => {},
};

export default ListHeader;
