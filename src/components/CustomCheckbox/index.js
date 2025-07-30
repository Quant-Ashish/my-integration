import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import './CustomCheckBox.scss';

const CustomCheckBox = ({
  id,
  label = '',
  isDisabled = false,
  validate = {},
  belowText = '',
  isChecked = 0,
  onChange = () => {},
  isRequiredFromJSON = false,
}) => {
  const [isCheckedOut, setIsCheckedOut] = useState(!!isChecked);
  const [isRequired, setIsRequired] = useState(validate?.isRequired === 1);

  const cleanText = (text) => text.replace(/"/g, '');

  useEffect(() => {
    setIsCheckedOut(!!isChecked);
  }, [isChecked]);

  const onChanged = () => {
    const newCheckedState = !isCheckedOut;
    setIsCheckedOut(newCheckedState);

    const checkedValue = newCheckedState ? 1 : 0;
    const isFieldRequired = !newCheckedState && validate?.isRequired === 1;

    setIsRequired(isFieldRequired);
    if (checkedValue) {
      onChange(id, checkedValue, true);
    } else {
      setIsRequired(!isRequired);
      onChange(id, checkedValue, false);
    }
  };

  return (
    <div className="form-check">
      <div className="check-input-container">
        <input
          className="form-check-input"
          type="checkbox"
          disabled={isDisabled}
          checked={isCheckedOut}
          onChange={onChanged}
          name={id}
          id={id}
        />
        {label && (
          <label className="form-check-label" htmlFor={`flexCheckChecked${id}`}>
            {label}
            {isRequiredFromJSON && (
              <span className="starSymbol mx-1" style={{ fontSize: 15 }}>
                *
              </span>
            )}
          </label>
        )}
      </div>
      {!isCheckedOut && belowText && (
        <div className="belowNoteText">{cleanText(belowText)}</div>
      )}
    </div>
  );
};

CustomCheckBox.propTypes = {
  id: PropTypes.number.isRequired,
  label: PropTypes.string,
  isDisabled: PropTypes.bool,
  belowText: PropTypes.string,
  isChecked: PropTypes.number,
  onChange: PropTypes.func,
  isRequiredFromJSON: PropTypes.bool,
  // eslint-disable-next-line react/forbid-prop-types
  validate: PropTypes.object,
};

CustomCheckBox.defaultProps = {
  label: '',
  isDisabled: false,
  validate: {},
  belowText: '',
  isChecked: 0,
  onChange: () => {},
  isRequiredFromJSON: false,
};

export default CustomCheckBox;
