/* eslint-disable react/forbid-prop-types */
import PropTypes from 'prop-types';
import { Controller } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';
import styled, { css } from 'styled-components';

import theme from '../../../../constants/theme';

const RadioButtonContainer = styled.div`
  margin-bottom: 1.5rem;
`;

const RadioGroupLabel = styled.p`
  font-family: ${() => theme?.pf || 'Roboto-Regular'};
  font-size: 1rem;
  color: #1d1b20;
  margin-bottom: 1rem;
  font-weight: 500;

  ${({ $isRequired }) => $isRequired
    && css`
      &::after {
        content: '*';
        color: var(--ec);
        margin-left: 0.25rem;
      }
    `}
`;

const RadioOptionContainer = styled.div`
  display: inline-flex;
  align-items: center;
  margin-right: 2rem;
  position: relative;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
  transition: all 0.2s ease;
  padding: 0.5rem 0;

  &:last-child {
    margin-right: 0;
  }

  &:hover:not([disabled]) .radio-custom {
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15),
      inset 0 1px 2px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }
`;

const RadioInput = styled.input`
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;

  &:checked ~ .radio-custom {
    background-color: ${({ color }) => color || theme?.pc || '#1976d2'};
    border-color: ${({ color }) => color || theme?.pc || '#1976d2'};
    transform: translateY(-1px);
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2), inset 0 1px 2px rgba(0, 0, 0, 0.2);
  }

  &:focus ~ .radio-custom {
    box-shadow: 0 0 0 3px
        ${({ color }) => `${color || theme?.pc || '#1976d2'}40`},
      0 2px 5px rgba(0, 0, 0, 0.2);
  }

  &:active ~ .radio-custom {
    transform: translateY(0);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2), inset 0 1px 2px rgba(0, 0, 0, 0.2);
  }
`;

const RadioCustom = styled.span`
  position: relative;
  height: 1.25rem;
  width: 1.25rem;
  background-color: #fff;
  border: 2px solid #ccc;
  border-radius: 50%;
  margin-right: 0.75rem;
  transition: all 0.2s ease;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1), inset 0 1px 2px rgba(0, 0, 0, 0.1);

  &::after {
    content: '';
    position: absolute;
    opacity: ${({ $checked }) => ($checked ? 1 : 0)};
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%)
      scale(${({ $checked }) => ($checked ? 1 : 0.5)});
    width: 0.6rem;
    height: 0.6rem;
    border-radius: 50%;
    background: white;
    transition: all 0.2s ease;
    box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.1);
  }
`;

const RadioLabel = styled.label`
  font-family: ${() => theme?.pf || 'Roboto-Regular'};
  font-size: 1rem;
  color: ${({ disabled }) => (disabled ? '#999' : '#1d1b20')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  user-select: none;
  margin-left: 0.5rem;
`;

const ErrorMessageText = styled.div`
  font-family: ${() => theme?.pfm || 'Roboto-Medium'};
  font-size: 0.875rem;
  color: var(--ec);
  margin-top: 0.5rem;
`;

const FormRadioButtonGroup = ({
  key = '',
  control,
  variableName,
  errors = {},
  label = '',
  options = [],
  isDisabled = false,
  validations = {},
  radioColor = '',
  onChangeHandler = () => {},
}) => {
  const errorKeysList = errors ? Object.keys(errors) : [];

  return (
    <RadioButtonContainer key={key}>
      {label && (
        <RadioGroupLabel $isRequired={validations?.isRequired}>
          {label}
        </RadioGroupLabel>
      )}

      <div>
        <Controller
          name={variableName}
          control={control}
          rules={{
            required: {
              value: validations?.isRequired,
              message:
                validations?.isRequiredError
                || 'This field is required to be chosen*',
            },
          }}
          render={({ field }) => (
            <>
              {options.map((option, index) => {
                const optionId = `${variableName}-${option?.id || index}`;
                const isOptionDisabled = isDisabled || option?.isDisabled;
                const optionValue = option?.title || '';
                const isChecked = field.value === optionValue;

                return (
                  <RadioOptionContainer
                    key={optionId}
                    disabled={isOptionDisabled}
                  >
                    <label
                      htmlFor={optionId}
                      style={{ display: 'flex', alignItems: 'center' }}
                    >
                      <RadioInput
                        type="radio"
                        id={optionId}
                        color={radioColor}
                        disabled={isOptionDisabled}
                        checked={isChecked}
                        onChange={() => {
                          field.onChange(optionValue);
                          onChangeHandler(optionValue, variableName);
                        }}
                        onBlur={field.onBlur}
                        name={field.name}
                        value={optionValue}
                      />
                      <RadioCustom
                        className="radio-custom"
                        $checked={isChecked}
                        color={radioColor}
                      />
                      <RadioLabel
                        htmlFor={optionId}
                        disabled={isOptionDisabled}
                      >
                        {option?.title || ''}
                      </RadioLabel>
                    </label>
                  </RadioOptionContainer>
                );
              })}
            </>
          )}
        />
      </div>

      {errorKeysList?.includes(variableName) && (
        <ErrorMessage
          errors={errors}
          name={variableName}
          render={({ message }) => (
            <ErrorMessageText>
              {message || 'This field is required to be chosen*'}
            </ErrorMessageText>
          )}
        />
      )}
    </RadioButtonContainer>
  );
};

FormRadioButtonGroup.propTypes = {
  key: PropTypes.string,
  control: PropTypes.object.isRequired,
  variableName: PropTypes.string.isRequired,
  errors: PropTypes.object,
  label: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      title: PropTypes.string.isRequired,
      isDisabled: PropTypes.bool,
    }),
  ),
  isDisabled: PropTypes.bool,
  validations: PropTypes.shape({
    isRequired: PropTypes.bool,
    isRequiredError: PropTypes.string,
  }),
  radioColor: PropTypes.string,
  onChangeHandler: PropTypes.func,
};

FormRadioButtonGroup.defaultProps = {
  key: '',
  errors: {},
  label: '',
  options: [],
  isDisabled: false,
  validations: {},
  radioColor: '',
  onChangeHandler: () => {},
};

export default FormRadioButtonGroup;
