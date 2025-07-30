/* eslint-disable no-nested-ternary */
import { ErrorMessage } from '@hookform/error-message';
import PropTypes from 'prop-types';
import { Controller } from 'react-hook-form';
import Select from 'react-select';
import styled from 'styled-components';
import theme from '../../../../constants/theme';
// import './customDropDown.scss';

// const StyledReactSelect = styled(Select)`
//   .react-select__control {
//     display: flex;
//     align-items: center;
//     width: 100%;
//     // padding: 12px 15px;
//     padding: 0.35rem;
//     border: none;
//     border-radius: 8px;
//     min-width: 280px;
//     font-size: 14px !important;
//     font-family: var(--pfm);
//     color: #333;
//     background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
//     box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.3),
//       0 2px 4px rgba(0, 0, 0, 0.1), 0 4px 8px rgba(0, 0, 0, 0.05);
//     transition: all 0.3s ease;
//     border: 1px solid rgba(0, 0, 0, 0.1);

//     &:hover {
//       box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4),
//         0 3px 6px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1);
//     }

//     &--is-focused {
//       outline: none;
//       box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4),
//         0 3px 6px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1);
//       background: linear-gradient(135deg, #ffffff 0%, #f1f3f5 100%);
//     }

//     &--is-disabled {
//       background: #e9e9e9 !important;
//       color: rgba(29, 27, 32, 0.6) !important;
//     }
//   }

//   .react-select__input {
//     font-family: var(--pfm) !important;
//     font-size: 14px !important;
//   }

//   .react-select__placeholder {
//     color: #aaa;
//     font-family: var(--pfm);
//     font-size: 14px !important;
//   }

//   .react-select__menu {
//     border-radius: 8px;
//     box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
//     margin-top: 4px;
//   }

//   .react-select__option {
//     padding: 10px 15px;
//     font-family: var(--pfm);
//     color: #333;

//     &--is-focused {
//       background-color: #f1f3f5;
//     }

//     &--is-selected {
//       background-color: #e1e4e8;
//       color: #333;
//     }
//   }
// `;

const StyledReactSelect = styled(Select)`
  .react-select__control {
    display: flex;
    align-items: center;
    width: 100%;
    padding: 0.37rem;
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

    &:hover {
      box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4),
        0 3px 6px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1);
    }

    &--is-focused {
      outline: none;
      box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4),
        0 3px 6px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1);
      background: linear-gradient(135deg, #ffffff 0%, #f1f3f5 100%);
    }

    &--is-disabled {
      background: #e9e9e9 !important;
      color: rgba(29, 27, 32, 0.6) !important;
    }
  }

  .react-select__placeholder,
  .react-select__single-value,
  .react-select__input-container {
    font-size: 14px !important;
    font-family: var(--pfm) !important;
    color: #333 !important;
  }

  .react-select__placeholder {
    color: #aaa !important;
  }

  .react-select__menu {
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    margin-top: 4px;
  }

  .react-select__option {
    padding: 10px 15px;
    font-family: var(--pfm);
    font-size: 14px;
    color: #333;

    &--is-focused {
      background-color: #f1f3f5;
    }

    &--is-selected {
      background-color: #e1e4e8;
      color: #333;
    }
  }
`;

const FormReactSelect = ({
  key = '',
  control,
  errors,
  variableName = '',
  label = '',
  belowText = '',
  options = [],
  isDisabled = false,
  isLoading = false,
  onClickOrChangeItem = () => {},
  validations = {},
  isMulti = false,
}) => {
  const errorKeysList = errors ? Object.keys(errors) : [];

  const colourStyles = {
    control: (styles, { isFocused, isDisabled: disabled }) => ({
      ...styles,
      backgroundColor: disabled ? '#e9e9e9' : isFocused ? '#f1f3f5' : 'white',
      borderColor: (errorKeysList || []).includes(variableName)
        ? 'var(--ec)'
        : isFocused
          ? 'rgba(0, 0, 0, 0.2)'
          : 'rgba(0, 0, 0, 0.1)',
      boxShadow: (errorKeysList || []).includes(variableName)
        ? '0px 0px 4px 1px var(--ec) inset'
        : isFocused
          ? 'inset 0 1px 2px rgba(255, 255, 255, 0.4), 0 3px 6px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1)'
          : 'inset 0 1px 2px rgba(255, 255, 255, 0.3), 0 2px 4px rgba(0, 0, 0, 0.1), 0 4px 8px rgba(0, 0, 0, 0.05)',
      '&:hover': {
        boxShadow:
          'inset 0 1px 2px rgba(255, 255, 255, 0.4), 0 3px 6px rgba(0, 0, 0, 0.15), 0 6px 12px rgba(0, 0, 0, 0.1)',
      },
    }),
    placeholder: (styles) => ({
      ...styles,
      fontSize: '14px !important',
      fontFamily: 'var(--pfm) !important',
      color: '#aaa !important',
    }),
    singleValue: (styles) => ({
      ...styles,
      fontSize: '14px !important',
      fontFamily: 'var(--pfm) !important',
      color: '#333 !important',
    }),
    input: (styles) => ({
      ...styles,
      fontSize: '14px !important',
      fontFamily: 'var(--pfm) !important',
      color: '#333 !important',
    }),
    menu: (styles) => ({
      ...styles,
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    }),
    option: (styles, { isFocused, isSelected }) => ({
      ...styles,
      fontSize: '14px',
      fontFamily: 'var(--pfm)',
      backgroundColor: isSelected
        ? '#e1e4e8'
        : isFocused
          ? '#f1f3f5'
          : undefined,
      color: '#333',
    }),
  };
  return (
    <div key={key}>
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
            <StyledReactSelect
              classNamePrefix="react-select"
              isMulti={isMulti}
              isSearchable
              isClearable
              isDisabled={isDisabled}
              isLoading={isLoading}
              styles={colourStyles}
              className={
                (errorKeysList || []).includes(variableName)
                  ? 'custom-error-select'
                  : isDisabled
                    ? 'custom-disable-select'
                    : 'custom-react-select'
              }
              name={field.name}
              value={field.value || ''}
              label={field.label || ''}
              id={field.id || ''}
              ref={field.ref}
              onBlur={field.onBlur}
              onChange={(value) => {
                field.onChange(value);
                onClickOrChangeItem(value, variableName);
              }}
              options={options}
            />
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
FormReactSelect.propTypes = {
  key: PropTypes.string,
  control: PropTypes.node.isRequired,
  variableName: PropTypes.string.isRequired,
  errors: PropTypes.object,
  label: PropTypes.string,
  options: PropTypes.array,
  belowText: PropTypes.string,
  isDisabled: PropTypes.bool,
  isLoading: PropTypes.bool,
  onClickOrChangeItem: PropTypes.func,
  validations: PropTypes.object,
  isMulti: PropTypes.bool,
};

FormReactSelect.defaultProps = {
  key: '',
  errors: null,
  label: '',
  belowText: '',
  onClickOrChangeItem: () => {},
  validations: {},
  isDisabled: false,
  isLoading: false,
  options: [],
  isMulti: false,
};

export default FormReactSelect;
