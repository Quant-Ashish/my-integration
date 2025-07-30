import React, { useState } from 'react';
import { FaSort } from 'react-icons/fa';
import PropTypes from 'prop-types';
import LeftArrow from '../../assets/icons/paginationleft.svg';
import RightArrow from '../../assets/icons/paginationright.svg';

import './ReusableTable.scss';

const ReusableTable = ({
  columns,
  data,
  rowsPerPage = 10,
  totalPages = 0,
  totalData = 0,
  actions = [],
  onStatusChange = () => {},
  onChangePageNumber = () => {},
  // eslint-disable-next-line react/prop-types
  onClickRow,
}) => {
  // const [selectedRows, setSelectedRows] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const aVal = a[sortConfig.key];
    const bVal = b[sortConfig.key];
    if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const selectedTotalPages = totalPages || Math.ceil(sortedData.length / rowsPerPage);

  // const handleSelectAll = (e) => {
  //   if (e.target.checked) {
  //     setSelectedRows(paginatedData.map((row) => row.id));
  //   } else {
  //     setSelectedRows([]);
  //   }
  // };

  // const handleSelectRow = (id) => {
  //   setSelectedRows((prevSelectedRows) => {
  //     if (prevSelectedRows.includes(id)) {
  //       return prevSelectedRows.filter((item) => item !== id);
  //     }
  //     return [...prevSelectedRows, id];
  //   });
  // };
  return (
    <div>
      <div className="table-container">
        <table className="reusable-table">
          <thead>
            <tr>
              {/* <th>
                <input
                  type="checkbox"
                  checked={
                    paginatedData.length > 0
                    && selectedRows.length === paginatedData.length
                  }
                  onChange={handleSelectAll}
                />
              </th> */}
              {columns?.map((col) => (
                <th
                  key={col.key + 1}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <span
                    className={`header-content tableHeaders ${
                      sortConfig.key === col.key ? 'sorted' : ''
                    }`}
                  >
                    {col.label}
                    {col.sortable && <FaSort className="sort-icon" />}
                  </span>
                </th>
              ))}
              {actions.length > 0 && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row) => (
              <tr key={row.id}>
                {/* <td>
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(row.id)}
                    onChange={() => handleSelectRow(row.id)}
                  />
                </td> */}
                {columns.map((col) => (
                  <td key={col.key}>
                    {col.key === 'status' ? (
                      <span
                        className={`status-badge ${
                          row[col.key] === 'Active' ? 'active' : 'inactive'
                        }`}
                        onClick={() => {
                          onStatusChange(row);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            onStatusChange(row);
                          }
                        }}
                      >
                        {row[col.key]}
                      </span>
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
                {actions.length > 0 && (
                  <td>
                    {actions.map((action) => (
                      <button
                        type="button"
                        key={action.label} // or action.id or action.key if available
                        className={`action-btn ${action.className || ''}`}
                        title={action.label}
                        onClick={(e) => (onClickRow ?? action?.onClick)?.(action, row, e)}
                      >
                        {action.icon || action.label}
                      </button>
                    ))}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Record Count */}
      <div className="record-count">
        Showing
        {' '}
        {sortedData.length === 0 ? 0 : indexOfFirst + 1}
        {' '}
        to
        {' '}
        {sortedData.length === 0 ? 0 : indexOfLast}
        {' '}
        of
        {' '}
        {Math.min(totalData)}
        {' '}
        entries
        {' '}
      </div>
      {/* Pagination */}
      <div className="pagination">
        <span
          onClick={
            currentPage === 1
              ? undefined
              : () => {
                setCurrentPage((p) => Math.max(p - 1, 1));
                onChangePageNumber(Math.max(currentPage - 1, 1));
              }
          }
          className={`arrow ${currentPage === 1 ? 'disabled' : ''}`}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              setCurrentPage((p) => Math.max(p - 1, 1));
              onChangePageNumber(Math.max(currentPage - 1, 1));
            }
          }}
        >
          <img src={LeftArrow} height={24} width={24} alt="Previous page" />
        </span>
        {Array.from({ length: selectedTotalPages }, (_, i) => i + 1)
          .filter(
            (page) => page === 1
              || page === selectedTotalPages
              || (page >= currentPage - 1 && page <= currentPage + 1),
          )
          .map((page, index, arr) => {
            const prevPage = arr[index - 1];
            return (
              <React.Fragment key={page}>
                {prevPage && page - prevPage > 1 && (
                  <span className="ellipsis">...</span>
                )}
                <button
                  type="button"
                  className={`page-number ${
                    currentPage === page ? 'active' : ''
                  }`}
                  onClick={() => {
                    setCurrentPage(page);
                    onChangePageNumber(page);
                  }}
                >
                  {page}
                </button>
              </React.Fragment>
            );
          })}
        <span
          role="button"
          tabIndex={0}
          className={`arrow ${
            currentPage === selectedTotalPages ? 'disabled' : ''
          }`}
          onClick={() => {
            if (currentPage < selectedTotalPages) {
              setCurrentPage((p) => Math.min(p + 1, selectedTotalPages));
              onChangePageNumber(Math.min(currentPage + 1, selectedTotalPages));
            }
          }}
          onKeyDown={(e) => {
            if (
              (e.key === 'Enter' || e.key === ' ')
              && currentPage < selectedTotalPages
            ) {
              setCurrentPage((p) => Math.min(p + 1, selectedTotalPages));
              onChangePageNumber(Math.min(currentPage + 1, selectedTotalPages));
            }
          }}
          aria-disabled={currentPage === selectedTotalPages}
        >
          <img src={RightArrow} height={24} width={24} alt="Next" />
        </span>
      </div>
    </div>
  );
};
/* eslint-disable react/forbid-prop-types */
ReusableTable.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      sortable: PropTypes.bool,
    }),
  ).isRequired,

  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  onStatusChange: PropTypes.func,
  totalPages: PropTypes.number,
  totalData: PropTypes?.number,
  rowsPerPage: PropTypes.number,
  onChangePageNumber: PropTypes.func,

  actions: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string,
      icon: PropTypes.node,
      onClick: PropTypes.func.isRequired,
      className: PropTypes.string,
      onClickRow: PropTypes.func,
    }),
  ),
};

ReusableTable.defaultProps = {
  totalPages: 0,
  totalData: 0,
  rowsPerPage: 10,
  onChangePageNumber: () => {},
  actions: [],
  onStatusChange: null,
};
export default ReusableTable;
