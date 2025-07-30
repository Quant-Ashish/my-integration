import React from 'react';
import DatePicker from 'react-datepicker';
import PropTypes from 'prop-types';

import CustomButton from '../CustomButton';
import useStyles from './Styles';

const SearchFilter = ({
  CustomDateInput,
  setDateRange,
  enableDateFilter,
  startDate,
  endDate,
  searchPlaceholder,
  searchTerm,
  enableExport,
  handleSearchByDate,
  handleExport,
  handleSearch,
}) => {
  const {
    ButtonWrapper,
    CalendarWrapper,
    FilterSection,
    ResponsiveWrapper,
    SearchFilterBar,
    SearchInput,
    SearchSection,
  } = useStyles();
  return (
  // <SearchFilterBar>
  //   <SearchSection>
  //     <SearchInput
  //       type="text"
  //       placeholder={searchPlaceholder}
  //       value={searchTerm}
  //       onChange={handleSearch}
  //     />
  //   </SearchSection>

    //   <FilterSection>
    //     {enableDateFilter && (
    //       <CalendarWrapper>
    //         <div style={{ position: 'relative', zIndex: 1000 }}>
    //           <DatePicker
    //             selectsRange
    //             startDate={startDate}
    //             endDate={endDate}
    //             maxDate={new Date()}
    //             onChange={(update) => setDateRange(update)}
    //             isClearable
    //             customInput={
    //               <CustomDateInput startDate={startDate} endDate={endDate} />
    //             }
    //             placeholderText="Select date range"
    //             popperClassName="react-datepicker-popper"
    //             popperPlacement="bottom-start"
    //             // popperModifiers={[
    //             //   {
    //             //     name: 'preventOverflow',
    //             //     options: {
    //             //       rootBoundary: 'viewport',
    //             //       tether: false,
    //             //       altAxis: true,
    //             //     },
    //             //   },
    //             // ]}
    //           />
    //         </div>
    //       </CalendarWrapper>
    //     )}
    //   </FilterSection>
    //   <div className="d-flex justify-content-between align-items-center">
    //     <CustomButton
    //       isFilled
    //       title="Apply Date"
    //       onClick={handleSearchByDate}
    //       disabled={!startDate || !endDate}
    //       style={{ marginRight: '8px' }}
    //     />
    //     {enableExport && (
    //       <CustomButton isFilled title="Export" onClick={handleExport} />
    //     )}
    //   </div>
    // </SearchFilterBar>
    <SearchFilterBar>
      <ResponsiveWrapper>
        <SearchSection>
          <SearchInput
            type="text"
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={handleSearch}
          />
        </SearchSection>

        {enableDateFilter && (
          <FilterSection>
            <CalendarWrapper>
              <div style={{ position: 'relative', zIndex: 1000 }}>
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
                  placeholderText="Select date range"
                  popperClassName="react-datepicker-popper"
                  popperPlacement="bottom-start"
                />
              </div>
            </CalendarWrapper>
          </FilterSection>
        )}
      </ResponsiveWrapper>

      <ButtonWrapper>
        {enableDateFilter && (
          <CustomButton
            isFilled
            title="Apply Date"
            onClick={handleSearchByDate}
            isDisabled={!startDate || !endDate}
          />
        )}
        {enableExport && (
          <CustomButton isFilled title="Export" onClick={handleExport} />
        )}
      </ButtonWrapper>
    </SearchFilterBar>
  );
};

SearchFilter.propTypes = {
  CustomDateInput: PropTypes.node.isRequired,
  enableDateFilter: PropTypes.bool,
  enableExport: PropTypes.bool,
  setDateRange: PropTypes.node.isRequired,
  startDate: PropTypes.node.isRequired,
  endDate: PropTypes.node.isRequired,
  searchPlaceholder: PropTypes.string,
  handleSearch: PropTypes.func,
  handleSearchByDate: PropTypes?.func,
  handleExport: PropTypes?.func,
  searchTerm: PropTypes?.string,
};

SearchFilter.defaultProps = {
  enableDateFilter: false,
  enableExport: false,
  searchPlaceholder: '',
  handleSearch: () => {},
  handleSearchByDate: () => {},
  handleExport: () => {},
  searchTerm: '',
};

export default SearchFilter;
