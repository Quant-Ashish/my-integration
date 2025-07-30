/* eslint-disable no-nested-ternary */
import React, {
  useState, useMemo, useEffect, useRef,
} from 'react';
import { FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';

const useLogic = (
  ButtonIcon,
  data,
  initialColumns,
  onColumnReorder,
  onSelectionChange,
  onRowReorder,
  showPagination,
  pageSize,
  StatusIndicator,
) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [visibleColumns, setVisibleColumns] = useState(
    initialColumns.reduce((acc, col) => ({ ...acc, [col.key]: true }), {}),
  );
  const [showColumnDropdown, setShowColumnDropdown] = useState(false);
  const [draggedRow, setDraggedRow] = useState(null);
  const [draggedColumn, setDraggedColumn] = useState(null);
  const [columns, setColumns] = useState(initialColumns);
  const [tooltip, setTooltip] = useState({
    visible: false,
    content: '',
    left: 0,
    top: 0,
  });

  const tableRef = useRef(null);

  // Initialize/reset visible columns when columns prop changes
  useEffect(() => {
    setColumns(initialColumns);
    const newVisibleColumns = initialColumns.reduce((acc, col) => {
      acc[col.key] = visibleColumns[col.key] !== undefined ? visibleColumns[col.key] : true;
      return acc;
    }, {});
    setVisibleColumns(newVisibleColumns);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialColumns]);

  // Filter data based on search term and filters
  const filteredData = useMemo(
    () => data.filter((row) => {
      // Apply search term
      const matchesSearch = !searchTerm
          || Object.values(row).some(
            (value) => value
              && value.toString().toLowerCase().includes(searchTerm.toLowerCase()),
          );

      // Apply filters
      const matchesFilters = Object.entries(filters).every(
        ([key, filterFn]) => filterFn(row[key]),
      );

      return matchesSearch && matchesFilters;
    }),
    [data, searchTerm, filters],
  );

  // Sort data
  const sortedData = useMemo(() => {
    const sortableData = [...filteredData];
    if (sortConfig.key) {
      sortableData.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableData;
  }, [filteredData, sortConfig]);

  // Pagination
  const paginatedData = useMemo(() => {
    if (!showPagination) return sortedData;
    const startIndex = (currentPage - 1) * pageSize;
    return sortedData.slice(startIndex, startIndex + pageSize);
  }, [sortedData, currentPage, pageSize, showPagination]);

  const totalPages = Math.ceil(filteredData.length / pageSize);

  // Handle row selection
  const toggleRowSelection = (rowId) => {
    const newSelectedRows = new Set(selectedRows);
    if (newSelectedRows.has(rowId)) {
      newSelectedRows.delete(rowId);
    } else {
      newSelectedRows.add(rowId);
    }
    setSelectedRows(newSelectedRows);
    onSelectionChange(Array.from(newSelectedRows));
  };

  const toggleAllRowsSelection = () => {
    if (selectedRows.size === paginatedData.length) {
      setSelectedRows(new Set());
      onSelectionChange([]);
    } else {
      const newSelectedRows = new Set(paginatedData.map((row) => row.id));
      setSelectedRows(newSelectedRows);
      onSelectionChange(Array.from(newSelectedRows));
    }
  };

  // Sorting
  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <FaSort />;
    return sortConfig.direction === 'asc' ? <FaSortUp /> : <FaSortDown />;
  };

  // Pagination controls
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  // Column visibility toggle
  const toggleColumnVisibility = (columnKey) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [columnKey]: !prev[columnKey],
    }));
  };

  // Drag and drop handlers for rows
  const handleRowDragStart = (e, row) => {
    setDraggedRow(row);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleRowDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleRowDrop = (e, targetRow) => {
    e.preventDefault();
    if (!draggedRow || !onRowReorder || draggedRow.id === targetRow.id) return;

    const draggedIndex = data.findIndex((r) => r.id === draggedRow.id);
    const targetIndex = data.findIndex((r) => r.id === targetRow.id);

    if (draggedIndex === -1 || targetIndex === -1) return;

    const newData = [...data];
    const [removed] = newData.splice(draggedIndex, 1);
    newData.splice(targetIndex, 0, removed);

    onRowReorder(newData);
    setDraggedRow(null);
  };

  // Drag and drop handlers for columns
  const handleColumnDragStart = (e, columnKey) => {
    setDraggedColumn(columnKey);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleColumnDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleColumnDrop = (e, targetColumnKey) => {
    e.preventDefault();
    if (!draggedColumn || !onColumnReorder || draggedColumn === targetColumnKey) return;

    const draggedIndex = columns.findIndex((col) => col.key === draggedColumn);
    const targetIndex = columns.findIndex((col) => col.key === targetColumnKey);

    if (draggedIndex === -1 || targetIndex === -1) return;

    const newColumns = [...columns];
    const [removed] = newColumns.splice(draggedIndex, 1);
    newColumns.splice(targetIndex, 0, removed);

    setColumns(newColumns);
    if (onColumnReorder) {
      onColumnReorder(newColumns);
    }
    setDraggedColumn(null);
  };

  // Render cell content
  const renderCellContent = (column, row) => {
    const cellValue = row[column.key];

    // If custom component renderer is provided
    if (column.render) {
      return column.render(cellValue, row);
    }

    // If formatter is provided
    const displayValue = column.formatter
      ? column.formatter(cellValue, row)
      : cellValue;

    // Special handling for status fields
    if (column.key === 'status') {
      return (
        <>
          <StatusIndicator $status={cellValue} />
          {displayValue}
        </>
      );
    }

    return displayValue;
  };

  //   const renderActionContent = (action) => {
  //     if (!action.icon) {
  //       return action?.label || '';
  //     }

  //     if (typeof action.icon !== 'string') {
  //       return action.icon;
  //     }

  //     // Handle string icon (SVG)
  //     const iconSrc = action?.isDisabled
  //       ? action?.dIcon || action?.icon
  //       : action?.icon;

  //     return (
  //       <ButtonIcon
  //         src={iconSrc}
  //         alt={action.label || 'button icon'}
  //         $hasTitle={!!action?.label}
  //         $disabled={action?.isDisabled}
  //         style={{
  //           filter: action?.iconColor
  //             ? 'drop-shadow(0 1px 1px rgba(0, 0, 0, 0.2))'
  //             : 'none',
  //         }}
  //       />
  //     );
  //   };

  const renderActionContent = (action, row) => {
    if (!action.icon) {
      return action?.label || '';
    }

    if (typeof action.icon !== 'string') {
      return action.icon;
    }

    // Handle string icon (SVG)
    const iconSrc = (action.disabled && action.disabled(row)) || action?.isDisabled
      ? action?.dIcon || action?.icon
      : action?.icon;

    return (
      <ButtonIcon
        src={iconSrc}
        alt={action.label || 'button icon'}
        $hasTitle={!!action?.label}
        $disabled={
          (action.disabled && action.disabled(row)) || action?.isDisabled
        }
        style={{
          filter:
            (action.disabled && action.disabled(row)) || action?.isDisabled
              ? 'grayscale(80%) opacity(0.7)'
              : action?.iconColor
                ? 'drop-shadow(0 1px 1px rgba(0, 0, 0, 0.2))'
                : 'none',
          pointerEvents:
            (action.disabled && action.disabled(row)) || action?.isDisabled
              ? 'none'
              : 'auto',
        }}
      />
    );
  };

  const handleTooltipShow = (e, content) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      visible: true,
      content,
      left: rect.left + rect.width / 2,
      top: rect.top,
      target: e.currentTarget,
    });
  };

  const handleTooltipHide = () => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  };

  return {
    columns,
    currentPage,
    draggedColumn,
    filteredData,
    filters,
    setFilters,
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
  };
};

export default useLogic;
