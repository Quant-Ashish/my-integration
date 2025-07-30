import React, { forwardRef, useState } from 'react';
import { Controller } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';
import {
  subYears,
  addYears,
  addDays,
  subDays,
  getYear,
  getMonth,
} from 'date-fns';
import PropTypes from 'prop-types';
import DatePicker from 'react-datepicker';

import CalendarIcon from '../../../../assets/icons/calendar.svg';
import theme from '../../../../constants/theme';
import './customDateInput.scss';

const CustomDateInputBox = forwardRef(
  ({
    onClick, isError, isChosen, placeholder, iconSrc, value,
  }, ref) => {
    let className = 'custom-date-input-placeholder';
    if (isError) {
      className = 'custom-date-error-input';
    } else if (isChosen) {
      className = 'custom-date-input';
    }

    return (
      <div
        className={className}
        onClick={onClick}
        ref={ref}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick?.(e)}
      >
        <img
          loading="lazy"
          src={iconSrc}
          className="img-responsive img-fluid me-2"
          alt={placeholder}
        />
        {value || placeholder}
      </div>
    );
  },
);

CustomDateInputBox.propTypes = {
  onClick: PropTypes.func,
  isError: PropTypes.bool,
  isChosen: PropTypes.bool,
  placeholder: PropTypes.string,
  iconSrc: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
};

CustomDateInputBox.defaultProps = {
  onClick: () => {},
  isError: false,
  isChosen: false,
  placeholder: '',
  iconSrc: '',
  value: '',
};

const FormDateInput = ({
  showMonthAndYear = false,
  showYearOnly = false,
  showMonthOnly = false,
  control,
  errors,
  icon = CalendarIcon,
  variableName = '',
  label = '',
  belowText = '',
  placeholder = 'DD/MM/YYYY',
  dateFormat = 'dd/MM/yyyy',
  validations = {},
  onSelectDate = () => {},
  manualDateSelectedList = [],
}) => {
  const range = (start, end) => {
    const arr = [];
    let current = start;
    while (current <= end) {
      arr.push(current);
      current += 1;
    }

    return arr;
  };

  const currentDate = new Date();
  const errorKeysList = errors ? Object.keys(errors) : [];
  const [isDateChoosen, setIsDateChoosen] = useState(false);

  const convert = (str) => {
    const date = new Date(str);
    const mnth = `0${date.getMonth() + 1}`.slice(-2);
    const day = `0${date.getDate()}`.slice(-2);
    return new Date([date.getFullYear(), mnth, day].join('-'));
  };

  let maxDate;
  let minDate;

  if (validations.maxYearMinus >= 0) {
    maxDate = subYears(currentDate, validations.maxYearMinus);
  } else if (validations.maxYearPlus >= 0) {
    maxDate = addYears(currentDate, validations.maxYearPlus);
  } else if (validations.maxDaysPlus >= 0) {
    maxDate = addDays(currentDate, validations.maxDaysPlus);
  } else if (validations.maxDaysMinus >= 0) {
    maxDate = subDays(currentDate, validations.maxDaysMinus);
  } else if (validations.maxDate) {
    maxDate = validations.maxDate;
  } else {
    maxDate = null;
  }

  if (validations.minYearMinus >= 0) {
    minDate = subYears(currentDate, validations.minYearMinus);
  } else if (validations.minYearPlus >= 0) {
    minDate = addYears(currentDate, validations.minYearPlus);
  } else if (validations.minDaysPlus >= 0) {
    minDate = addDays(currentDate, validations.minDaysPlus);
  } else if (validations.minDaysMinus >= 0) {
    minDate = subDays(currentDate, validations.minDaysMinus);
  } else if (validations.minDate) {
    minDate = convert(validations.minDate);
  } else {
    minDate = null;
  }

  const startYear = minDate
    ? getYear(minDate)
    : getYear(subYears(getYear(currentDate), 99));

  let endYear;

  if (validations.isDob18) {
    endYear = getYear(subYears(getYear(currentDate), 18));
  } else if (maxDate) {
    endYear = getYear(maxDate);
  } else {
    endYear = getYear(currentDate);
  }

  const years = range(startYear, endYear);

  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  let resolvedDateFormat = dateFormat;
  if (showMonthAndYear) {
    resolvedDateFormat = 'MM/yyyy';
  } else if (showYearOnly) {
    resolvedDateFormat = 'yyyy';
  } else if (showMonthOnly) {
    resolvedDateFormat = 'MM';
  }

  return (
    <div>
      {label && (
        <div
          className="textFieldLabelContainer ms-2 "
          style={{ fontFamily: theme.pf || 'Roboto-Regular' }}
        >
          <span
            className="textFieldLabel"
            style={validations.isRequired ? {} : { paddingBottom: 4 }}
          >
            {label || ''}
          </span>
          {validations.isRequired && <span className="starSymbol mx-1">*</span>}
        </div>
      )}
      <div>
        <Controller
          control={control}
          name={variableName}
          rules={{
            required: {
              value: validations.isRequired,
              message:
                validations.isRequiredError
                || 'This field is required to be selected*',
            },
          }}
          render={({ field }) => (
            <DatePicker
              minDate={minDate}
              maxDate={maxDate}
              dateFormat={resolvedDateFormat}
              selected={field.value}
              renderCustomHeader={({ date, changeYear, changeMonth }) => (
                <div
                  style={{
                    margin: 10,
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <select
                    value={getYear(date)}
                    onChange={({ target: { value } }) => changeYear(value)}
                  >
                    {years.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>

                  <select
                    value={months[getMonth(date)]}
                    onChange={({ target: { value } }) => changeMonth(months.indexOf(value))}
                  >
                    {months.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              customInput={(
                <CustomDateInputBox
                  isError={errorKeysList.includes(variableName)}
                  isChosen={
                    manualDateSelectedList.includes(variableName)
                    || isDateChoosen
                  }
                  placeholder={placeholder}
                  iconSrc={CalendarIcon || icon}
                />
              )}
              onChange={(date) => {
                setIsDateChoosen(true);
                onSelectDate(date, variableName);
                field.onChange(date);
              }}
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name={variableName}
          render={({ message }) => (
            <div
              className="errorText"
              style={{ fontFamily: theme.pfm || 'Roboto-Medium' }}
            >
              {message || 'This field is required to be selected*'}
            </div>
          )}
        />
      </div>
      {belowText && (
        <div
          className="belowNoteText"
          style={{ fontFamily: theme.pfm || 'Roboto-Medium' }}
        >
          {belowText || ''}
        </div>
      )}
    </div>
  );
};

/* eslint-disable react/forbid-prop-types */
FormDateInput.propTypes = {
  showMonthAndYear: PropTypes.bool,
  showYearOnly: PropTypes.bool,
  showMonthOnly: PropTypes.bool,
  control: PropTypes.node.isRequired,
  errors: PropTypes.object,
  icon: PropTypes.string,
  variableName: PropTypes.string.isRequired,
  label: PropTypes.string,
  belowText: PropTypes.string,
  placeholder: PropTypes.string,
  dateFormat: PropTypes.string,
  validations: PropTypes.object,
  onSelectDate: PropTypes.func,
  manualDateSelectedList: PropTypes.array,
};

FormDateInput.defaultProps = {
  showMonthAndYear: false,
  showYearOnly: false,
  showMonthOnly: false,
  icon: CalendarIcon,
  errors: null,
  label: '',
  belowText: '',
  placeholder: 'DD/MM/YYYY',
  dateFormat: 'dd/MM/yyyy',
  validations: {},
  onSelectDate: () => {},
  manualDateSelectedList: [],
};

export default FormDateInput;
