/* eslint-disable react/forbid-prop-types */
// EnhancedListPage.jsx
import React from 'react';
import PropTypes from 'prop-types';
import { FaCalendarAlt } from 'react-icons/fa';

import DataTable from '../DataTable';
import CustomButton from '../CustomButton';
import useLogic from './Logic';
import SearchFilter from './SearchFilter';
import useStyles from './Styles';
import {
  DateInputContainer,
  DateInputField,
  DateInputGroup,
  DateInputIcon,
} from './ListStyles';

// CustomDateInput component
const CustomDateInput = React.forwardRef((props, ref) => {
  const {
    value, onClick, placeholder, startDate, endDate,
  } = props;

  const formatDateWithSuffix = (date) => {
    if (!date) return '';
    const day = date.getDate();
    let suffix;
    if (day % 10 === 1 && day !== 11) suffix = 'st';
    else if (day % 10 === 2 && day !== 12) suffix = 'nd';
    else if (day % 10 === 3 && day !== 13) suffix = 'rd';
    else suffix = 'th';

    const monthYear = date.toLocaleString('default', {
      month: 'short',
      year: 'numeric',
    });
    return `${day}${suffix} ${monthYear}`;
  };

  const displayValue = startDate && endDate
    ? `${formatDateWithSuffix(startDate)} - ${formatDateWithSuffix(endDate)}`
    : value || '';

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      onClick(e);
    }
  };

  return (
    <DateInputContainer>
      <DateInputGroup>
        <DateInputIcon
          onClick={onClick}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
          aria-label="Open calendar"
        >
          <FaCalendarAlt />
        </DateInputIcon>
        <DateInputField
          type="text"
          value={displayValue}
          onClick={onClick}
          readOnly
          ref={ref}
          placeholder={placeholder}
        />
      </DateInputGroup>
    </DateInputContainer>
  );
});

CustomDateInput.propTypes = {
  onClick: PropTypes.func.isRequired,
  value: PropTypes.string,
  placeholder: PropTypes.string,
  startDate: PropTypes.instanceOf(Date),
  endDate: PropTypes.instanceOf(Date),
};

CustomDateInput.defaultProps = {
  value: '',
  placeholder: 'Select date range',
  startDate: null,
  endDate: null,
};

CustomDateInput.displayName = 'CustomDateInput';

const EnhancedListPage = ({
  // Header props
  title = '',
  icon = null,
  onIconClick = null,
  customButtons = [],

  // Search & Filter props
  searchPlaceholder = 'Search...',
  enableDateFilter = false,
  enableExport = false,
  onSearch = () => {},
  onSearchByRange = () => {},
  onExport = () => {},

  // Tab props
  tabs = [],
  onTabChange = () => {},

  // Table props
  columns = [],
  data = [],
  actions = [],
  onRowClick = null,
  onSelectionChange = () => {},
  onRowReorder = null,
  onColumnReorder = null,

  // Pagination props
  totalItems = 0,
  pageSize = 10,
  onPageChange = () => {},

  // DataTable props
  selectable = false,
  draggableRows = false,
  draggableColumns = false,
  resizableColumns = false,
  loading = false,
  emptyStateMessage = 'No data available',
}) => {
  const {
    selectedTab,
    handleTabChange,
    filteredData,
    searchTerm,
    dateRange,
    setDateRange,
    startDate,
    endDate,
    handleSearch,
    handleSearchByDate,
    handleExport,
  } = useLogic(data, onTabChange, onExport, onSearch, onSearchByRange);

  const {
    ActionButtonsContainer,
    HeaderIcon,
    HeaderTitle,
    ListContainer,
    ListHeader,
    TabButton,
    TabCount,
    TabFilter,
    TableContainer,
    TitleSection,
  } = useStyles();

  return (
    <ListContainer>
      {/* Header Section */}
      <ListHeader>
        <TitleSection>
          {icon && (
            <HeaderIcon clickable={!!onIconClick} onClick={onIconClick}>
              {typeof icon === 'string' ? (
                <img src={icon} alt="header-icon" />
              ) : (
                icon
              )}
            </HeaderIcon>
          )}
          <HeaderTitle>{title}</HeaderTitle>
        </TitleSection>

        <ActionButtonsContainer>
          {customButtons.map((button) => (
            <CustomButton
              key={button.id}
              isFilled={button.filled}
              icon={button.icon}
              title={button.title}
              onClick={button.onClick}
              disabled={button.disabled}
              style={button.style}
              className={button.className}
            />
          ))}
        </ActionButtonsContainer>
      </ListHeader>

      {/* Tab Filter */}
      {tabs?.length > 0 && (
        <TabFilter>
          {(tabs || [])?.map((tab) => (
            <TabButton
              key={tab?.id}
              className={selectedTab === tab?.id ? 'active' : ''}
              onClick={() => handleTabChange(tab?.id)}
            >
              {tab?.label || ''}
              {tab?.count !== undefined && <TabCount>{tab?.count || 0}</TabCount>}
            </TabButton>
          ))}
        </TabFilter>
      )}

      {/* Search & Filter Bar */}
      <SearchFilter
        CustomDateInput={CustomDateInput}
        dateRange={dateRange}
        enableDateFilter={enableDateFilter}
        enableExport={enableExport}
        endDate={endDate}
        handleExport={handleExport}
        handleSearch={handleSearch}
        handleSearchByDate={handleSearchByDate}
        searchPlaceholder={searchPlaceholder}
        searchTerm={searchTerm}
        setDateRange={setDateRange}
        startDate={startDate}
      />

      {/* DataTable */}
      <TableContainer>
        <DataTable
          columns={columns}
          data={filteredData}
          actions={actions}
          pageSize={pageSize}
          totalItems={totalItems}
          onPageChange={onPageChange}
          selectable={selectable}
          onSelectionChange={onSelectionChange}
          draggableRows={draggableRows}
          draggableColumns={draggableColumns}
          resizableColumns={resizableColumns}
          onRowReorder={onRowReorder}
          onColumnReorder={onColumnReorder}
          loading={loading}
          emptyStateMessage={emptyStateMessage}
          onRowClick={onRowClick}
          searchable={false} // We handle search externally
        />
      </TableContainer>
    </ListContainer>
  );
};

EnhancedListPage.propTypes = {
  // Header props
  title: PropTypes.string,
  icon: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  onIconClick: PropTypes.func,
  customButtons: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      icon: PropTypes.node,
      onClick: PropTypes.func.isRequired,
      filled: PropTypes.bool,
      disabled: PropTypes.bool,
      style: PropTypes.object,
      className: PropTypes.string,
    }),
  ),

  // Search & Filter props
  searchPlaceholder: PropTypes.string,
  enableDateFilter: PropTypes.bool,
  enableExport: PropTypes.bool,
  onExport: PropTypes.func,
  onSearch: PropTypes.func,
  onSearchByRange: PropTypes.func,

  // Tab props
  tabs: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      count: PropTypes.number,
    }),
  ),
  onTabChange: PropTypes.func,

  // Table props
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      sortable: PropTypes.bool,
      render: PropTypes.func,
    }),
  ).isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  actions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      icon: PropTypes.node,
      label: PropTypes.string,
      onClick: PropTypes.func.isRequired,
      condition: PropTypes.func,
      disabled: PropTypes.func,
    }),
  ),
  onRowClick: PropTypes.func,
  onSelectionChange: PropTypes.func,
  onRowReorder: PropTypes.func,
  onColumnReorder: PropTypes.func,

  // Pagination props
  totalItems: PropTypes.number,
  pageSize: PropTypes.number,
  onPageChange: PropTypes.func,

  // DataTable props
  selectable: PropTypes.bool,
  draggableRows: PropTypes.bool,
  draggableColumns: PropTypes.bool,
  resizableColumns: PropTypes.bool,
  loading: PropTypes.bool,
  emptyStateMessage: PropTypes.string,
};

EnhancedListPage.defaultProps = {
  title: '',
  icon: null,
  onIconClick: null,
  customButtons: [],
  searchPlaceholder: 'Search...',
  enableDateFilter: false,
  enableExport: false,
  onExport: () => {},
  onSearch: () => {},
  onSearchByRange: () => {},
  tabs: [],
  onTabChange: () => {},
  actions: [],
  onRowClick: null,
  onSelectionChange: () => {},
  onRowReorder: null,
  onColumnReorder: null,
  totalItems: 0,
  pageSize: 10,
  onPageChange: () => {},
  selectable: false,
  draggableRows: false,
  draggableColumns: false,
  resizableColumns: false,
  loading: false,
  emptyStateMessage: 'No data available',
};

export default EnhancedListPage;
