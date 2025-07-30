import React, { useState } from 'react';
import { Controller } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';
import * as dynamicValidator from 'quantique-field-validator';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import RegexParser from 'regex-parser';

import theme from '../../../../constants/theme';
import './customMultiLineTextField.scss';

const StyledTextArea = styled.textarea`
  display: flex;
  align-items: center;
  width: 100%;
  padding: 12px 15px;
  border: none;
  border-radius: 8px;
  min-width: 280px;
  font-size: 14px;
  font-family: var(--pfm);
  color: #333;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.3),
    0 2px 4px rgba(0, 0, 0, 0.1), 0 4px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.1);
  resize: vertical; /* Allow vertical resize only */
  // min-height: 100px; /* Set a minimum height */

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

  /* Error state */
  &.error {
    box-shadow: inset 0 1px 2px rgba(255, 0, 0, 0.1),
      0 2px 4px rgba(255, 0, 0, 0.1), 0 4px 8px rgba(255, 0, 0, 0.05);
    border: 1px solid rgba(255, 0, 0, 0.3);
  }
`;

const FormTextFieldMultiLine = ({
  key = '',
  rows = '6',
  cols = '6',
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
  const [description, setDescription] = useState('');

  function handleKeyDown(event) {
    if (event?.keyCode === 13) {
      onEnterClick();
    }
  }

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
                : { paddingBottom: 4, ...labelNameStyle }
            }
          >
            {label || ''}
          </span>
          {validations?.isRequired && (
            <span className="starSymbol mx-1">*</span>
          )}
        </div>
      )}

      <div className="input-group input-group-lg customInputMultilineGroup">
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
            <div className="w-100" style={{ position: 'relative' }}>
              <StyledTextArea
                disabled={isDisabled}
                rows={rows}
                cols={cols}
                maxLength={validations?.maxLength}
                className={
                  (errorKeysList || [])?.includes(variableName) ? 'error' : ''
                }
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
                      setDescription(e.target.value);
                    }
                  } else {
                    if (validations?.isUpperCase) {
                      selectedvalue = e.target.value.toUpperCase();
                    } else {
                      selectedvalue = e.target.value;
                    }
                    onChangeTextField(variableName, selectedvalue);
                    field.onChange(selectedvalue);
                    setDescription(e.target.value);
                  }
                }}
                // eslint-disable-next-line react/jsx-no-bind
                onKeyDown={handleKeyDown}
              />
              {validations?.maxLength && (
                <div className="multiLineCharactedLengthText">
                  {description.length}
                  /
                  {validations?.maxLength}
                  {' '}
                  characters
                </div>
              )}
            </div>
            // <>
            //   <textarea
            //     disabled={isDisabled}
            //     rows={rows}
            //     cols={cols}
            //     maxLength={validations?.maxLength}
            //     className={
            //       (errorKeysList || [])?.includes(variableName)
            //         ? 'form-control custom-error-textField'
            //         : 'form-control custom-textField'
            //     }
            //     placeholder={placeholder}
            //     aria-invalid={
            //       (errorKeysList || [])?.includes(variableName)
            //         ? 'true'
            //         : 'false'
            //     }
            //     name={field.name}
            //     value={field.value || ''}
            //     ref={field.ref}
            //     onBlur={field.onBlur}
            //     onChange={(e) => {
            //       let selectedvalue = '';
            //       if (validations?.maxLength) {
            //         if (
            //           e.target.value.length <= Number(validations?.maxLength)
            //         ) {
            //           if (validations?.isUpperCase) {
            //             selectedvalue = e.target.value.toUpperCase();
            //           } else {
            //             selectedvalue = e.target.value;
            //           }
            //           onChangeTextField(selectedvalue, variableName);
            //           field.onChange(selectedvalue);
            //           setDescription(e.target.value);
            //         }
            //       } else {
            //         if (validations?.isUpperCase) {
            //           selectedvalue = e.target.value.toUpperCase();
            //         } else {
            //           selectedvalue = e.target.value;
            //         }
            //         onChangeTextField(variableName, selectedvalue);
            //         field.onChange(selectedvalue);
            //         setDescription(e.target.value);
            //       }
            //     }}
            //     onKeyDown={handleKeyDown}
            //   />
            //   {validations?.maxLength ? (
            //     <div className="multiLineCharactedLengthText">
            //       {description.length}
            //       /
            //       {validations?.maxLength}
            //       {' '}
            //       characters
            //     </div>
            //   ) : (
            //     <div className="multiLineCharactedLengthText">
            //       {description.length}
            //       {' '}
            //       characters
            //     </div>
            //   )}
            // </>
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
FormTextFieldMultiLine.propTypes = {
  key: PropTypes.number,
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
  rows: PropTypes.string,
  cols: PropTypes.string,
};

FormTextFieldMultiLine.defaultProps = {
  key: '',
  rows: '5',
  cols: '5',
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
  errors: null,
};

export default FormTextFieldMultiLine;
