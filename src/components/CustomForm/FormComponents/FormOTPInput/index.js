/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { Controller } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';
import OtpInput from 'react-otp-input';
import PropTypes from 'prop-types';
import theme from '../../../../constants/theme';
import './customOtpField.scss';

const FormOTPInput = ({
  control,
  errors,
  variableName = '',
  label = '',
  belowText = '',
  mainContainerClass = '',
  mainContainerStyle = {},
  isRequired = false,
  isRequiredError = '',
  digitNumber = 6,
}) => (
  <div className={mainContainerClass} style={mainContainerStyle}>
    {label && (
      <div
        className="textFieldLabelContainer ms-2 "
        style={{ fontFamily: theme?.pf || 'Roboto-Regular' }}
      >
        <span className="textFieldLabel">{label || ''}</span>
        <span className="starSymbol mx-1">*</span>
      </div>
    )}
    <div className="col-12">
      <div className="col-12">
        <Controller
          name={variableName}
          control={control}
          rules={{
            required: {
              value: isRequired,
              message:
                isRequiredError || 'This field is required to be filled*',
            },
          }}
          render={({ field }) => (
            <div className="custom-otp-container d-flex justify-content-between col-12">
              <OtpInput
                className="col-12"
                numInputs={digitNumber}
                renderSeparator={() => {}}
                renderInput={(props) => (
                  <div className="custom-otp-input col-6">
                    <div className="inputStyle justify-space-between col-12">
                      <input {...props} className="input" />
                    </div>
                  </div>
                )}
                {...field}
              />
            </div>
          )}
        />
      </div>
    </div>
    <ErrorMessage
      errors={errors}
      name={variableName}
      render={({ message }) => (
        <div
          className="errorText"
          style={{ fontFamily: theme?.pfm || 'Roboto-Medium' }}
        >
          {message || 'This field is required to be filled*'}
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

/* eslint-disable react/forbid-prop-types */
FormOTPInput.propTypes = {
  control: PropTypes.node.isRequired,
  getValues: PropTypes.node.isRequired,
  getFieldState: PropTypes.node.isRequired,
  errors: PropTypes.object,
  mainContainerStyle: PropTypes.object,
  errorKeysList: PropTypes.array,
  variableName: PropTypes.string,
  isRequiredError: PropTypes.string,
  label: PropTypes.string,
  belowText: PropTypes.string,
  mainContainerClass: PropTypes.string,
  digitNumber: PropTypes.number,
  isRequired: PropTypes.bool,
};

FormOTPInput.defaultProps = {
  errorKeysList: [],
  mainContainerStyle: {},
  isRequired: false,
  digitNumber: 6,
  label: '',
  belowText: '',
  mainContainerClass: '',
  isRequiredError: '',
  variableName: '',
  errors: null,
};

export default FormOTPInput;
