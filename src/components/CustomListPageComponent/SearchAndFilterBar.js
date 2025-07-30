import React from 'react';
import { FaCalendarAlt } from 'react-icons/fa';
import PropTypes from 'prop-types';
import DatePicker from 'react-datepicker';

import CustomButton from '../CustomButton';

/**
 * Format the given date with a suffix (st, nd, rd, th) for the day and month-year.
 * @param {Date|null|undefined} date - The date object to format.
 * @returns {string} The formatted date string with a suffix or empty string if invalid.
 */
const formatDateWithSuffix = (date) => {
  const day = date.getDate();
  let suffix;
  if (day % 10 === 1 && day !== 11) {
    suffix = 'st';
  } else if (day % 10 === 2 && day !== 12) {
    suffix = 'nd';
  } else if (day % 10 === 3 && day !== 13) {
    suffix = 'rd';
  } else {
    suffix = 'th';
  }
  const monthYear = date.toLocaleString('default', {
    month: 'short',
    year: 'numeric',
  });
  return `${day}${suffix} ${monthYear}`;
};

// Custom input for the date picker
const CustomDateInput = React.forwardRef(
  ({ startDate, endDate, onClick }, ref) => {
    const displayValue = startDate && endDate
      ? `${formatDateWithSuffix(startDate)} - ${formatDateWithSuffix(
        endDate,
      )}`
      : '';

    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        onClick(e);
      }
    };

    return (
      <div className="input-group">
        <span
          className="input-group-text"
          onClick={onClick}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          style={{ cursor: 'pointer' }}
          aria-label="Open calendar"
        >
          <FaCalendarAlt />
        </span>
        <input
          type="text"
          className="form-control"
          value={displayValue}
          onClick={onClick}
          readOnly
          ref={ref}
          placeholder="Select date range"
        />
      </div>
    );
  },
);

CustomDateInput.propTypes = {
  startDate: PropTypes.instanceOf(Date),
  endDate: PropTypes.instanceOf(Date),
  onClick: PropTypes.func.isRequired,
};

CustomDateInput.defaultProps = {
  startDate: null,
  endDate: null,
};

CustomDateInput.displayName = 'CustomDateInput';

const SearchAndFilterBar = ({
  // dateRange,
  isDateRangeRquired = false,
  isExportRequired = false,
  setDateRange,
  startDate,
  endDate,
  searchInputPlaceHolder = 'Type here to Search',
  selectedQuery = '',
  handleOnSearch = () => {},
  handleOnSearchByRange = () => {},
  handleOnExport = () => {},
}) => (
  <div className="row my-3 g-2">
    <div className={isDateRangeRquired ? 'col-md-6' : 'col-12'}>
      <input
        type="text"
        className="form-control"
        placeholder={searchInputPlaceHolder}
        aria-label="Search by title"
        value={selectedQuery}
        onChange={(e) => handleOnSearch(e.target.value)}
      />
    </div>

    <div className="col-md-6 d-flex gap-3">
      {isDateRangeRquired && (
        <>
          <DatePicker
            selectsRange
            startDate={startDate}
            endDate={endDate}
            maxDate={new Date()}
            onChange={(update) => setDateRange(update)}
            isClearable
            customInput={
              <CustomDateInput startDate={startDate} endDate={endDate} />
            }
          />
          <CustomButton
            isV2
            isFilled
            isDisabled={!startDate || !endDate}
            title="Search"
            onClick={handleOnSearchByRange}
          />
        </>
      )}
      {/* <button className="searchbtn" type="button">
          Search
        </button> */}
      {isExportRequired && (
        <CustomButton
          isV2
          isFilled
          // isDisabled={!startDate || !endDate}
          title="Export"
          onClick={handleOnExport}
        />
      )}
    </div>
  </div>
);

SearchAndFilterBar.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  // dateRange: PropTypes.array.isRequired,
  isDateRangeRquired: PropTypes.bool,
  isExportRequired: PropTypes.bool,
  setDateRange: PropTypes.node.isRequired,
  startDate: PropTypes.node.isRequired,
  endDate: PropTypes.node.isRequired,
  searchInputPlaceHolder: PropTypes.string,
  handleOnSearch: PropTypes.func,
  handleOnSearchByRange: PropTypes?.func,
  handleOnExport: PropTypes?.func,
  selectedQuery: PropTypes?.string,
};

SearchAndFilterBar.defaultProps = {
  isDateRangeRquired: false,
  isExportRequired: false,
  searchInputPlaceHolder: '',
  handleOnSearch: () => {},
  handleOnSearchByRange: () => {},
  handleOnExport: () => {},
  selectedQuery: '',
};

export default SearchAndFilterBar;
