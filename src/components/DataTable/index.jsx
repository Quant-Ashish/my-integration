/* eslint-disable no-nested-ternary */
import PropTypes from 'prop-types';
import {
  FaFilter, FaFileExport, FaSearch, FaColumns,
} from 'react-icons/fa';
import { IoMdRefresh } from 'react-icons/io';
import { MdDragIndicator } from 'react-icons/md';

import CustomButton from '../CustomButton';
import useStyles from './Styles';
import useLogic from './Logic';

const DataTable = ({
  columns: initialColumns = [],
  data = [],
  actions = [],
  pageSize = 10,
  rowStyle = () => ({}),
  showPagination = true,
  selectable = false,
  onSelectionChange = () => {},
  onRefresh = null,
  exportable = false,
  onExport = null,
  searchable = false,
  filterable = false,
  isCustomButton = false,
  customButton = {},
  onFilter = null,
  columnVisibility = false,
  resizableColumns = false,
  draggableRows = false,
  onRowReorder = null,
  draggableColumns = false,
  onColumnReorder = null,
  loading = false,
  emptyStateMessage = 'No data available',
}) => {
  const {
    ActionButton,
    ActionButtonsContainer,
    ButtonIcon,
    CardLabel,
    CardValue,
    CardRow,
    CellContent,
    CheckboxCell,
    CheckboxInput,
    ColumnDragHandle,
    ControlButtonGroup,
    DragHandle,
    DropdownItem,
    DropdownMenu,
    EmptyState,
    FilterIcon,
    GlobalSearch,
    LoadingOverlay,
    PaginationContainer,
    ResponsiveCard,
    ResponsiveTable,
    SortIcon,
    StatusIndicator,
    StyledTable,
    TableContainer,
    TableControls,
    TableHeader,
    TableHeaderCell,
    TableRow,
    TableCell,
    TooltipContainer,
    TooltipContent,
  } = useStyles();

  const {
    columns,
    currentPage,
    draggedColumn,
    filteredData,
    filters,
    getSortIcon,
    handleColumnDragStart,
    handleColumnDragOver,
    handleColumnDrop,
    handleRowDragStart,
    handleRowDragOver,
    handleRowDrop,
    handleTooltipShow,
    handleTooltipHide,
    handlePageChange,
    paginatedData,
    requestSort,
    selectedRows,
    setCurrentPage,
    setSearchTerm,
    searchTerm,
    setShowColumnDropdown,
    showColumnDropdown,
    sortConfig,
    tableRef,
    toggleAllRowsSelection,
    toggleColumnVisibility,
    toggleRowSelection,
    tooltip,
    totalPages,
    visibleColumns,
    renderActionContent,
    renderCellContent,
  } = useLogic(
    ButtonIcon,
    data,
    initialColumns,
    onColumnReorder,
    onSelectionChange,
    onRowReorder,
    showPagination,
    pageSize,
    StatusIndicator,
  );

  return (
    <div className="">
      {(searchable
        || filterable
        || exportable
        || columnVisibility
        || onRefresh
        || isCustomButton) && (
        <TableControls className="col-12">
          {searchable && (
            <GlobalSearch className="col-lg-6 col-12">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
              />
              <FaSearch />
            </GlobalSearch>
          )}

          <ControlButtonGroup
            className={
              searchable
                ? 'col-lg-5 col-12 d-flex justify-content-lg-end'
                : 'col-12 d-flex justify-content-end'
            }
          >
            {onRefresh && (
              <>
                <CustomButton
                  icon={<IoMdRefresh />}
                  title=""
                  onClick={onRefresh}
                />
                {/* <ControlButton onClick={onRefresh} title="Refresh">
                <IoMdRefresh />
              </ControlButton> */}
              </>
            )}

            {exportable && (
              <>
                <CustomButton
                  icon={<FaFileExport />}
                  title="Export"
                  onClick={() => onExport && onExport(filteredData)}
                />
                {/* <ControlButton
                  onClick={() => onExport && onExport(filteredData)}
                  title="Export Data"
                >
                  <FaFileExport />
                  <span>Export</span>
                </ControlButton> */}
              </>
            )}

            {columnVisibility && (
              <div style={{ position: 'relative' }}>
                <CustomButton
                  icon={<FaColumns />}
                  title="Columns"
                  onClick={() => setShowColumnDropdown(!showColumnDropdown)}
                />
                {/* <ControlButton
                  onClick={() => setShowColumnDropdown(!showColumnDropdown)}
                  title="Column Visibility"
                >
                  <FaColumns />
                  <span>Columns</span>
                </ControlButton> */}

                {showColumnDropdown && (
                  <DropdownMenu>
                    {columns.map((column) => (
                      <DropdownItem
                        key={column.key}
                        onClick={() => toggleColumnVisibility(column.key)}
                      >
                        <CheckboxInput
                          type="checkbox"
                          checked={visibleColumns[column.key]}
                          onChange={() => {}}
                        />
                        {column.label}
                      </DropdownItem>
                    ))}
                  </DropdownMenu>
                )}
              </div>
            )}
            {isCustomButton && (
              <span className="ms-2">
                <CustomButton
                  isFilled
                  icon={customButton?.icon || ''}
                  title={customButton?.title || ''}
                  onClick={() => customButton?.onClick && customButton?.onClick(filteredData)}
                />
                {/* <ControlButton
              onClick={() => onExport && onExport(filteredData)}
              title="Export Data"
            >
              <FaFileExport />
              <span>Export</span>
            </ControlButton> */}
              </span>
            )}
          </ControlButtonGroup>
        </TableControls>
      )}

      <TableContainer ref={tableRef}>
        {loading && (
          <LoadingOverlay>
            <div>Loading...</div>
          </LoadingOverlay>
        )}

        {/* Desktop Table View */}
        <StyledTable>
          <TableHeader>
            <tr>
              {selectable && (
                <TableHeaderCell style={{ width: '40px' }}>
                  <CheckboxInput
                    type="checkbox"
                    checked={
                      selectedRows.size > 0
                      && selectedRows.size === paginatedData.length
                    }
                    onChange={toggleAllRowsSelection}
                    ref={(el) => {
                      if (el) {
                        // eslint-disable-next-line no-param-reassign
                        el.indeterminate = selectedRows.size > 0
                          && selectedRows.size < paginatedData.length;
                      }
                    }}
                  />
                </TableHeaderCell>
              )}

              {draggableRows && <TableHeaderCell style={{ width: '40px' }} />}

              {columns
                .filter((column) => visibleColumns[column.key])
                .map((column) => (
                  <TableHeaderCell
                    key={column.key}
                    onClick={() => requestSort(column.key)}
                    $resizable={resizableColumns}
                    $isDragging={draggedColumn === column.key}
                    draggable={draggableColumns}
                    onDragStart={(e) => draggableColumns && handleColumnDragStart(e, column.key)}
                    onDragOver={(e) => draggableColumns && handleColumnDragOver(e)}
                    onDrop={(e) => draggableColumns && handleColumnDrop(e, column.key)}
                    className={sortConfig.key === column.key ? 'sorted' : ''}
                  >
                    {draggableColumns && (
                      <ColumnDragHandle>
                        <MdDragIndicator />
                      </ColumnDragHandle>
                    )}
                    {column.label}
                    <SortIcon>{getSortIcon(column.key)}</SortIcon>
                    {filterable && (
                      <FilterIcon
                        $active={filters[column.key]}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onFilter) onFilter(column.key);
                        }}
                      >
                        <FaFilter />
                      </FilterIcon>
                    )}
                  </TableHeaderCell>
                ))}

              {actions.length > 0 && <TableHeaderCell>Actions</TableHeaderCell>}
            </tr>
          </TableHeader>

          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row, rowIndex) => (
                <TableRow
                  key={`desktop-${row.id || rowIndex}`}
                  $selected={selectedRows.has(row.id)}
                  $customStyle={rowStyle(row)}
                  draggable={draggableRows}
                  onDragStart={(e) => draggableRows && handleRowDragStart(e, row)}
                  onDragOver={(e) => draggableRows && handleRowDragOver(e)}
                  onDrop={(e) => draggableRows && handleRowDrop(e, row)}
                >
                  {selectable && (
                    <CheckboxCell>
                      <CheckboxInput
                        type="checkbox"
                        checked={selectedRows.has(row.id)}
                        onChange={() => toggleRowSelection(row.id)}
                      />
                    </CheckboxCell>
                  )}

                  {draggableRows && (
                    <TableCell>
                      <DragHandle>
                        <MdDragIndicator />
                      </DragHandle>
                    </TableCell>
                  )}

                  {columns
                    .filter((column) => visibleColumns[column.key])
                    .map((column) => (
                      <TableCell key={`${row.id || rowIndex}-${column.key}`}>
                        <CellContent
                          onMouseEnter={(e) => handleTooltipShow(e, row[column.key]?.toString())}
                          onMouseLeave={handleTooltipHide}
                          onFocus={(e) => handleTooltipShow(e, row[column.key]?.toString())}
                          onBlur={handleTooltipHide}
                        >
                          {renderCellContent(column, row)}
                          {/* {!column.render && (
                            <Tooltip className="tooltip">
                              {row[column.key]?.toString()}
                            </Tooltip>
                          )} */}
                        </CellContent>
                      </TableCell>
                    ))}

                  {actions.length > 0 && (
                    <TableCell>
                      <ActionButtonsContainer>
                        {actions.map((action, actionIndex) => (action.visible === false
                          || (action.condition
                            && !action.condition(row)) ? null : (
                              <ActionButton
                                key={action?.id || actionIndex}
                                onClick={() => action.onClick(row)}
                                disabled={
                                action.isDisabled
                                || (action.disabled && action.disabled(row))
                              }
                                $variant={action.variant || 'icon'}
                                $disabled={
                                action.isDisabled
                                || (action.disabled && action.disabled(row))
                              }
                                onMouseEnter={(e) => !action.isDisabled
                                && handleTooltipShow(e, action.tooltip)}
                                onMouseLeave={handleTooltipHide}
                                onFocus={(e) => !action.isDisabled
                                && handleTooltipShow(e, action.tooltip)}
                                onBlur={handleTooltipHide}
                              >
                                {renderActionContent(action, row)}
                                {/* {action.tooltip && (
                                <Tooltip
                                  className="tooltip"
                                  style={{ zIndex: 1001 }}
                                >
                                  {action.isDisabled && action.disabledMessage
                                    ? action.disabledMessage
                                    : action.tooltip}
                                </Tooltip>
                                )} */}
                              </ActionButton>
                          )))}
                      </ActionButtonsContainer>
                    </TableCell>
                  )}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <td
                  colSpan={
                    columns.filter((c) => visibleColumns[c.key]).length
                    + (selectable ? 1 : 0)
                    + (actions.length > 0 ? 1 : 0)
                  }
                >
                  <EmptyState>
                    <div className="cube-container">
                      <div className="cube">
                        <div className="cube-face front" />
                        <div className="cube-face back" />
                        <div className="cube-face right" />
                        <div className="cube-face left" />
                        <div className="cube-face top" />
                        <div className="cube-face bottom" />
                      </div>
                    </div>
                    {emptyStateMessage}
                  </EmptyState>
                </td>
              </TableRow>
            )}
          </tbody>
        </StyledTable>

        {/* Mobile Table View */}
        <ResponsiveTable>
          {paginatedData.length > 0 ? (
            paginatedData.map((row, rowIndex) => (
              <ResponsiveCard
                key={`mobile-${row.id || rowIndex}`}
                $index={rowIndex}
              >
                {columns
                  .filter((column) => visibleColumns[column.key])
                  .map((column) => (
                    <CardRow key={`mobile-${row.id || rowIndex}-${column.key}`}>
                      <CardLabel>
                        {column.label}
                        :
                      </CardLabel>
                      <CardValue
                        onMouseEnter={(e) => handleTooltipShow(e, row[column.key]?.toString())}
                        onMouseLeave={handleTooltipHide}
                        onTouchStart={(e) => handleTooltipShow(e, row[column.key]?.toString())}
                        onTouchEnd={handleTooltipHide}
                      >
                        {renderCellContent(column, row)}
                        {/* {!column.render && (
                          <Tooltip className="tooltip">
                            {row[column.key]?.toString()}
                          </Tooltip>
                        )} */}
                      </CardValue>
                    </CardRow>
                  ))}

                {actions.length > 0 && (
                  <CardRow>
                    <CardLabel>Actions:</CardLabel>
                    <CardValue>
                      <ActionButtonsContainer>
                        {actions.map((action, actionIndex) => (action.visible === false
                          || (action.condition
                            && !action.condition(row)) ? null : (
                              <ActionButton
                                key={action?.id || actionIndex}
                                onClick={() => action.onClick(row)}
                                disabled={
                                action.isDisabled
                                || (action.disabled && action.disabled(row))
                              }
                                $variant={action.variant || 'icon'}
                                $disabled={
                                action.isDisabled
                                || (action.disabled && action.disabled(row))
                              }
                                onMouseEnter={(e) => !action.isDisabled
                                && handleTooltipShow(e, action.tooltip)}
                                onMouseLeave={handleTooltipHide}
                                onFocus={(e) => !action.isDisabled
                                && handleTooltipShow(e, action.tooltip)}
                                onBlur={handleTooltipHide}
                              >
                                {renderActionContent(action, row)}
                                {/* {action.tooltip && (
                                <Tooltip
                                  className="tooltip"
                                  style={{ zIndex: 1001 }}
                                >
                                  {action.isDisabled && action.disabledMessage
                                    ? action.disabledMessage
                                    : action.tooltip}
                                </Tooltip>
                                )} */}
                              </ActionButton>
                          )))}
                      </ActionButtonsContainer>
                    </CardValue>
                  </CardRow>
                )}
              </ResponsiveCard>
            ))
          ) : (
            <EmptyState>
              <div className="cube-container">
                <div className="cube">
                  <div className="cube-face front" />
                  <div className="cube-face back" />
                  <div className="cube-face right" />
                  <div className="cube-face left" />
                  <div className="cube-face top" />
                  <div className="cube-face bottom" />
                </div>
              </div>
              {emptyStateMessage}
            </EmptyState>
          )}
        </ResponsiveTable>
      </TableContainer>

      {showPagination && totalPages > 1 && (
        <PaginationContainer>
          <CustomButton
            buttonStyle={{ paddingTop: 5, paddingBottom: 5 }}
            isDisabled={currentPage === 1}
            icon={customButton?.icon || ''}
            title="First"
            onClick={() => handlePageChange(1)}
          />
          <CustomButton
            buttonStyle={{ paddingTop: 5, paddingBottom: 5 }}
            isDisabled={currentPage === 1}
            icon={customButton?.icon || ''}
            title="Previous"
            onClick={() => handlePageChange(currentPage - 1)}
          />
          {/* <PaginationButton
            onClick={() => handlePageChange(1)}
            disabled={currentPage === 1}
          >
            First
          </PaginationButton> */}
          {/* <PaginationButton
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </PaginationButton> */}

          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let pageNum;
            if (totalPages <= 5) {
              pageNum = i + 1;
            } else if (currentPage <= 3) {
              pageNum = i + 1;
            } else if (currentPage >= totalPages - 2) {
              pageNum = totalPages - 4 + i;
            } else {
              pageNum = currentPage - 2 + i;
            }

            return (
              <CustomButton
                key={pageNum}
                buttonStyle={
                  currentPage === pageNum
                    ? { padding: 11, paddingTop: 7, paddingBottom: 7 }
                    : { padding: 10, paddingTop: 5, paddingBottom: 5 }
                }
                isFilled={currentPage === pageNum}
                title={pageNum}
                onClick={() => handlePageChange(pageNum)}
              />
              //   <PaginationButton
              //     key={pageNum}
              //     onClick={() => handlePageChange(pageNum)}
              //     $active={currentPage === pageNum}
              //   >
              //     {pageNum}
              //   </PaginationButton>
            );
          })}

          {totalPages > 5 && currentPage < totalPages - 2 && (
            <span style={{ margin: '0 5px' }}>...</span>
          )}

          {totalPages > 5 && currentPage < totalPages - 2 && (
            <CustomButton
              isFilled={currentPage === totalPages}
              buttonStyle={
                currentPage === totalPages
                  ? { padding: 11, paddingTop: 7, paddingBottom: 7 }
                  : { padding: 10, paddingTop: 5, paddingBottom: 5 }
              }
              title={totalPages}
              onClick={() => handlePageChange(totalPages)}
            />
            // <PaginationButton
            //   onClick={() => handlePageChange(totalPages)}
            //   $active={currentPage === totalPages}
            // >
            //   {totalPages}
            // </PaginationButton>
          )}

          <CustomButton
            isDisabled={currentPage === totalPages}
            buttonStyle={{ paddingTop: 5, paddingBottom: 5 }}
            title="Next"
            onClick={() => handlePageChange(currentPage + 1)}
          />
          {/* <PaginationButton
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </PaginationButton> */}
          <CustomButton
            isDisabled={currentPage === totalPages}
            buttonStyle={{ paddingTop: 5, paddingBottom: 5 }}
            title="Last"
            onClick={() => handlePageChange(totalPages)}
          />
          {/* <PaginationButton
            onClick={() => handlePageChange(totalPages)}
            disabled={currentPage === totalPages}
          >
            Last
          </PaginationButton> */}
        </PaginationContainer>
      )}
      {tooltip?.visible && tooltip?.content && (
        <TooltipContainer
          style={{
            left: tooltip.left,
            top: tooltip.top,
          }}
        >
          <TooltipContent $visible={tooltip.visible}>
            <p>{tooltip.content}</p>
          </TooltipContent>
        </TooltipContainer>
      )}
    </div>
  );
};

// PropTypes validation
DataTable.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      formatter: PropTypes.func,
      render: PropTypes.func,
    }),
  ).isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  actions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      icon: PropTypes.node,
      label: PropTypes.string,
      tooltip: PropTypes.string,
      onClick: PropTypes.func.isRequired,
      variant: PropTypes.oneOf(['icon', 'text']),
      condition: PropTypes.func,
      disabled: PropTypes.func,
      visible: PropTypes.bool,
    }),
  ),
  pageSize: PropTypes.number,
  rowStyle: PropTypes.func,
  showPagination: PropTypes.bool,
  selectable: PropTypes.bool,
  onSelectionChange: PropTypes.func,
  onRefresh: PropTypes.func,
  exportable: PropTypes.bool,
  onExport: PropTypes.func,
  searchable: PropTypes.bool,
  filterable: PropTypes.bool,
  onFilter: PropTypes.func,
  isCustomButton: PropTypes.bool,
  // eslint-disable-next-line react/forbid-prop-types
  customButton: PropTypes.object,
  columnVisibility: PropTypes.bool,
  resizableColumns: PropTypes.bool,
  draggableRows: PropTypes.bool,
  onRowReorder: PropTypes.func,
  draggableColumns: PropTypes.bool,
  onColumnReorder: PropTypes.func,
  loading: PropTypes.bool,
  emptyStateMessage: PropTypes.string,
};

DataTable.defaultProps = {
  actions: [],
  pageSize: 10,
  rowStyle: () => ({}),
  showPagination: true,
  selectable: false,
  onSelectionChange: () => {},
  onRefresh: null,
  exportable: false,
  onExport: null,
  searchable: false,
  filterable: false,
  isCustomButton: false,
  customButton: {},
  onFilter: null,
  columnVisibility: true,
  resizableColumns: false,
  draggableRows: false,
  onRowReorder: null,
  draggableColumns: false,
  onColumnReorder: null,
  loading: false,
  emptyStateMessage: 'No data available',
};

export default DataTable;
