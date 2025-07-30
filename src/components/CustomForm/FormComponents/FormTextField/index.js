import React, { useState } from 'react';
import { Controller } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';
import * as dynamicValidator from 'quantique-field-validator';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import RegexParser from 'regex-parser';
import HideIcon from '../../../../assets/icons/hide password icon.svg';
import ViewIcon from '../../../../assets/icons/show password icon.svg';
import theme from '../../../../constants/theme';
import './customTextField.scss';

// FormStyledComponents.js

export const StyledFormInput = styled.input`
  display: flex;
  align-items: center;
  width: 100%;
  padding: 12px 15px;
  border: none;
  border-radius: 0 8px 8px 0;
  min-width: 280px;
  font-size: 14px;
  font-family: var(--pfm);
  color: #333;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.3),
    0 2px 4px rgba(0, 0, 0, 0.1), 0 4px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-left: none;

  &:focus {
    outline: none;
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4),
      0 3px 6px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1);
    background: linear-gradient(135deg, #ffffff 0%, #f1f3f5 100%);
  }

  &::placeholder {
    color: #aaa;
    font-family: var(--pfm);
  }

  &:hover {
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4),
      0 3px 6px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1);
  }
`;

const FormTextField = ({
  key = '',
  inputType,
  control,
  variableName,
  errors,
  label = '',
  placeholder = '',
  belowText = '',
  mainContainerClass = '',
  mainContainerStyle = {},
  validations = {},
  isDisabled = false,
  onChangeTextField = () => {},
  onEnterClick = () => {},
  labelNameStyle = {},
}) => {
  const errorKeysList = errors ? Object.keys(errors) : [];
  const [isShowPassword, setIsShowPassword] = useState(false);

  function handleKeyDown(event) {
    if (event?.keyCode === 13) {
      onEnterClick();
    }
  }

  const handleOnViewHideIcon = () => {
    setIsShowPassword(!isShowPassword);
  };

  const callForValidate = (selectValue) => {
    const regex = validations?.regex ? RegexParser(validations?.regex) : '';
    const validator = dynamicValidator(selectValue, validations.fieldType, {
      ...validations,
      type: 'user',
      regex,
    });

    if (validator?.isValid) {
      return true;
    }

    return validator.error;
  };

  return (
    <div key={key} className={mainContainerClass} style={mainContainerStyle}>
      {label && (
        <div
          className="textFieldLabelContainer ms-2 "
          style={{ fontFamily: theme?.pf || 'Roboto-Regular' }}
        >
          <span
            className="textFieldLabel"
            style={
              validations?.isRequired
                ? { ...labelNameStyle }
                : { ...labelNameStyle }
            }
          >
            {label || ''}
          </span>
          {validations?.isRequired && (
            <span className="starSymbol mx-1">*</span>
          )}
        </div>
      )}
      {inputType === 'password' ? (
        <div className="input-group input-group-lg customInputGroup">
          <Controller
            name={variableName}
            control={control}
            rules={{
              required: {
                value: validations?.isRequired,
                message:
                  validations?.isRequiredError
                  || 'This field is required to be filled*',
              },
              maxLength: {
                value: validations?.maxLength,
                message:
                  validations?.maxLengthError
                  || `Max ${validations?.maxLength || ''} characters allowed`,
              },
              minLength: {
                value: validations?.minLength,
                message:
                  validations?.minLengthError
                  || `Min ${validations?.minLength || ''} characters allowed`,
              },
              validate: { callForValidate },
            }}
            render={({ field }) => (
              <div
                className={
                  (errorKeysList || [])?.includes(variableName)
                    ? 'form-control custom-text-input-password col-12 d-flex'
                    : 'form-control text-input-password-container  col-12 d-flex'
                }
              >
                <input
                  disabled={isDisabled}
                  type={isShowPassword ? 'text' : 'password'}
                  className="text-input-password col-11"
                  placeholder={placeholder}
                  aria-invalid={
                    (errorKeysList || [])?.includes(variableName)
                      ? 'true'
                      : 'false'
                  }
                  name={field.name}
                  value={field.value || ''}
                  ref={field.ref}
                  onBlur={field.onBlur}
                  onChange={(e) => {
                    let selectedvalue = '';
                    if (validations?.maxLength) {
                      if (
                        e.target.value.length <= Number(validations?.maxLength)
                      ) {
                        if (validations?.isUpperCase) {
                          selectedvalue = e.target.value.toUpperCase();
                        } else {
                          selectedvalue = e.target.value;
                        }
                        onChangeTextField(selectedvalue, variableName);
                        field.onChange(selectedvalue);
                      }
                    } else {
                      if (validations?.isUpperCase) {
                        selectedvalue = e.target.value.toUpperCase();
                      } else {
                        selectedvalue = e.target.value;
                      }
                      onChangeTextField(variableName, selectedvalue);
                      field.onChange(selectedvalue);
                    }
                  }}
                  onKeyDown={handleKeyDown}
                />
                <div
                  role="button"
                  tabIndex="0"
                  className="paaswordIconContainer"
                  onClick={handleOnViewHideIcon}
                  onKeyDown={() => {}}
                >
                  <img
                    src={isShowPassword ? ViewIcon : HideIcon}
                    alt="showhidepassword"
                    height={25}
                    width={25}
                  />
                </div>
              </div>
            )}
          />
        </div>
      ) : (
        <div className="input-group input-group-lg customInputGroup">
          <Controller
            name={variableName}
            control={control}
            rules={{
              required: {
                value: validations?.isRequired,
                message:
                  validations?.isRequiredError
                  || 'This field is required to be filled*',
              },
              maxLength: {
                value: validations?.maxLength,
                message:
                  validations?.maxLengthError
                  || `Max ${validations?.maxLength || ''} characters allowed`,
              },
              minLength: {
                value: validations?.minLength,
                message:
                  validations?.minLengthError
                  || `Min ${validations?.minLength || ''} characters allowed`,
              },
              validate: { callForValidate },
            }}
            render={({ field }) => (
              <StyledFormInput
                disabled={isDisabled}
                type={inputType}
                style={
                  (errorKeysList || [])?.includes(variableName)
                    ? { boxShadow: '0px 1px 4px 0px var(--ec) inset !important' }
                    : {}
                }
                className="form-control"
                placeholder={placeholder}
                aria-invalid={
                  (errorKeysList || [])?.includes(variableName)
                    ? 'true'
                    : 'false'
                }
                name={field.name}
                value={field.value || ''}
                ref={field.ref}
                onBlur={field.onBlur}
                onChange={(e) => {
                  let selectedvalue = '';
                  if (validations?.maxLength) {
                    if (
                      e.target.value.length <= Number(validations?.maxLength)
                    ) {
                      if (validations?.isUpperCase) {
                        selectedvalue = e.target.value.toUpperCase();
                      } else {
                        selectedvalue = e.target.value;
                      }
                      onChangeTextField(selectedvalue, variableName);
                      field.onChange(selectedvalue);
                    }
                  } else {
                    if (validations?.isUpperCase) {
                      selectedvalue = e.target.value.toUpperCase();
                    } else {
                      selectedvalue = e.target.value;
                    }
                    onChangeTextField(variableName, selectedvalue);
                    field.onChange(selectedvalue);
                  }
                }}
                // onKeyDown={handleKeyDown}
              />
            )}
          />
        </div>
      )}
      <ErrorMessage
        errors={errors}
        name={variableName}
        render={({ message }) => (
          <div
            className="errorText"
            style={{ fontFamily: theme?.pfm || 'Roboto-Medium' }}
          >
            {message || 'Please enter valid data in field*'}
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
FormTextField.propTypes = {
  key: PropTypes.number,
  inputType: PropTypes.string,
  control: PropTypes.node.isRequired,
  variableName: PropTypes.string.isRequired,
  errors: PropTypes.object,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  belowText: PropTypes.string,
  mainContainerClass: PropTypes.string,
  mainContainerStyle: PropTypes.object,
  validations: PropTypes.object,
  isDisabled: PropTypes.bool,
  onChangeTextField: PropTypes.func,
  onEnterClick: PropTypes.func,
  labelNameStyle: PropTypes.object,
};

FormTextField.defaultProps = {
  key: '',
  inputType: 'text',
  errors: null,
  label: '',
  placeholder: '',
  belowText: '',
  mainContainerClass: '',
  mainContainerStyle: {},
  validations: {},
  isDisabled: false,
  onChangeTextField: () => {},
  onEnterClick: () => {},
  labelNameStyle: {},
};

export default FormTextField;
