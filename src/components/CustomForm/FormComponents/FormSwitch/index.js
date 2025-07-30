import React, { useState } from 'react';
import { Controller } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';
import PropTypes from 'prop-types';
import './customToggle.scss';
import theme from '../../../../constants/theme';

const FormSwitch = ({
  control,
  isToggle = '0',
  errors,
  variableName = '',
  label = '',
  belowText = '',
  onClickOrChangeItem = () => {},
  validations = {},
}) => {
  const [isToggled, setToggled] = useState(isToggle);

  const handleOnToggle = (currentToggleValue, keyName) => {
    setToggled(currentToggleValue === 0 ? '1' : '0');
    onClickOrChangeItem(currentToggleValue, keyName);
  };

  return (
    <div>
      {label && (
        <div
          className="textFieldLabelContainer ms-2 "
          style={{ fontFamily: theme?.pf || 'Roboto-Regular' }}
        >
          <span
            className="textFieldLabel"
            style={validations?.isRequired ? {} : { paddingBottom: 4 }}
          >
            {label || ''}
          </span>
          {validations?.isRequired && (
            <span className="starSymbol mx-1">*</span>
          )}
        </div>
      )}
      <div className="d-grid">
        <Controller
          name={variableName}
          control={control}
          rules={{
            required: {
              value: validations?.isRequired,
              message:
                validations?.isRequiredError
                || 'This field is required to be selected*',
            },
          }}
          render={({ field }) => (
            <div
              className={`toggle-bg ${isToggled === '1' ? 'active' : ''}`}
              onClick={() => {
                field.onChange(isToggled);
                handleOnToggle(isToggled, variableName);
              }}
              aria-hidden="true"
              name={field.name}
              value={field.value}
              ref={field.ref}
              onBlur={field.onBlur}
            >
              <div className="toggle-switch" />
            </div>
          )}
        />
      </div>
      <ErrorMessage
        errors={errors}
        name={variableName}
        render={({ message }) => (
          <div
            className="errorText"
            style={{ fontFamily: theme?.pfm || 'Roboto-Medium' }}
          >
            {message || 'This field is required to be selected*'}
          </div>
        )}
      />
      {belowText && (
        <div
          className="belowNoteText"
          style={{ fontFamily: theme?.pfm || 'Roboto-Medium' }}
        >
          {belowText || ''}
        </div>
      )}
    </div>
  );
};

/* eslint-disable react/forbid-prop-types */
FormSwitch.propTypes = {
  control: PropTypes.node.isRequired,
  errors: PropTypes.object,
  isToggle: PropTypes.string,
  variableName: PropTypes.string,
  label: PropTypes.string,
  belowText: PropTypes.string,
  onClickOrChangeItem: PropTypes.func,
  validations: PropTypes.object,
};

FormSwitch.defaultProps = {
  isToggle: '0',
  variableName: '',
  label: '',
  belowText: '',
  onClickOrChangeItem: () => {},
  validations: {},
  errors: null,
};

export default FormSwitch;
