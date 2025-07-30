import React from 'react';
import PropTypes from 'prop-types';

import Header from './ListHeader';
import ReusableTable from '../CustomTable/ReusableTable';
import SearchAndFilterBar from './SearchAndFilterBar';
import TabFilterBar from './TabFilter';
import useLogic from './Logic';

import './customPageComponent.scss';

const CustomListPageComponent = ({
  isTabRequired = false,
  isDateRangeRquired = false,
  isExportRequired = false,
  headerIcon = '',
  tableTitle = '',
  isAddButtonRequired = true,
  addButtonTitle = 'Add Data',
  onClickAddButton = () => {},
  searchInputPlaceHolder = 'Search...',
  tabList = [],
  onClickEdit = () => {},
  onClickDelete = () => {},
  onClickView = () => {},
  onSearch = () => {},
  onSearchByRange = () => {},
  onTabSelection = () => {},
  onClickActions = null,
  actionsList = [],
  excludedActions = [],
  columnList = [],
  rowDataList = [],
  totalPages = 0,
  totalData = 0,
  rowsPerPage = 10,
  onChangePageNumber = () => {},
  onExport = () => {},
}) => {
  const {
    selectedTab,
    handleOnTabSelection,
    selectedActionList,
    selectedQuery,
    updatedRowList,
    dateRange,
    setDateRange,
    startDate,
    endDate,
    handleOnSearch,
    handleOnSearchByRange,
    handleOnExport,
  } = useLogic(
    rowDataList,
    columnList,
    onSearch,
    onSearchByRange,
    onExport,
    actionsList,
    excludedActions,
    onClickEdit,
    onClickDelete,
    onClickView,
    onTabSelection,
  );
  return (
    <div className="container mb-3">
      <Header
        isAddButtonRequired={isAddButtonRequired}
        headerIcon={headerIcon}
        tableTitle={tableTitle}
        addButtonTitle={addButtonTitle}
        onClickAddButton={onClickAddButton}
      />

      {isTabRequired && (
        <div className=" w-100 d-flex justify-content-between align-items-center mb-3">
          <TabFilterBar
            selected={selectedTab}
            onSelect={handleOnTabSelection}
            tabList={tabList}
          />
        </div>
      )}

      <SearchAndFilterBar
        isDateRangeRquired={isDateRangeRquired}
        isExportRequired={isExportRequired}
        searchInputPlaceHolder={searchInputPlaceHolder}
        dateRange={dateRange}
        setDateRange={setDateRange}
        startDate={startDate}
        endDate={endDate}
        selectedQuery={selectedQuery}
        handleOnSearch={handleOnSearch}
        handleOnSearchByRange={handleOnSearchByRange}
        handleOnExport={handleOnExport}
      />

      <ReusableTable
        rowsPerPage={rowsPerPage}
        totalPages={totalPages}
        totalData={totalData}
        columns={columnList}
        data={updatedRowList}
        actions={selectedActionList}
        onClickRow={onClickActions}
        onChangePageNumber={onChangePageNumber}
      />
    </div>
  );
};

CustomListPageComponent.propTypes = {
  isTabRequired: PropTypes?.bool,
  isDateRangeRquired: PropTypes?.bool,
  isAddButtonRequired: PropTypes?.bool,
  isExportRequired: PropTypes?.bool,
  addButtonTitle: PropTypes?.string,
  onClickAddButton: PropTypes?.func,
  tableTitle: PropTypes?.string,
  searchInputPlaceHolder: PropTypes?.string,
  headerIcon: PropTypes?.string,
  tabList: PropTypes?.array,
  onClickActions: PropTypes?.func,
  onClickEdit: PropTypes?.func,
  onClickDelete: PropTypes?.func,
  onClickView: PropTypes?.func,
  onSearch: PropTypes?.func,
  onSearchByRange: PropTypes?.func,
  onTabSelection: PropTypes?.func,
  actionsList: PropTypes?.array,
  excludedActions: PropTypes?.array,
  columnList: PropTypes?.array,
  rowDataList: PropTypes?.array,
  totalPages: PropTypes?.number,
  totalData: PropTypes?.number,
  rowsPerPage: PropTypes?.number,
  onChangePageNumber: PropTypes?.func,
  onExport: PropTypes?.func,
};

CustomListPageComponent.defaultProps = {
  isTabRequired: false,
  isDateRangeRquired: false,
  isAddButtonRequired: true,
  isExportRequired: true,
  addButtonTitle: 'Add Data',
  onClickAddButton: () => {},
  tableTitle: '',
  searchInputPlaceHolder: '',
  headerIcon: '',
  tabList: [],
  onClickActions: null,
  onClickEdit: () => {},
  onClickDelete: () => {},
  onClickView: () => {},
  onSearch: () => {},
  onSearchByRange: () => {},
  onTabSelection: () => {},
  actionsList: [],
  excludedActions: [],
  columnList: [],
  rowDataList: [],
  rowsPerPage: 5,
  totalPages: 0,
  totalData: 0,
  onChangePageNumber: () => {},
  onExport: () => {},
};

export default CustomListPageComponent;
