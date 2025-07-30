import { useEffect, useRef, useState } from 'react';
import { createTableActions } from '../../constants/tableRelated';

const useLogic = (
  rowDataList = [],
  columnList = [],
  onSearch = () => {},
  onSearchByRange = () => {},
  onExport = () => {},
  actionsList = [],
  excludedActions = [],
  onClickEdit = () => {},
  onClickDelete = () => {},
  onClickView = () => {},
  onTabSelection = () => {},
) => {
  const defaultActions = createTableActions({
    onEdit: (row) => onClickEdit(row),
    onDelete: (row) => onClickDelete(row),
    onView: (row) => onClickView(row),
    exclude: [...excludedActions],
  });

  const [selectedTab, setSelectedTab] = useState('All');
  const [selectedActionList, setSelectedActionList] = useState(
    actionsList?.length ? actionsList : defaultActions,
  );
  const [updatedRowList, setUpdatedRowList] = useState(
    rowDataList?.length ? rowDataList : [],
  );
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [selectedQuery, setSelectedQuery] = useState('');

  // Parameters:
  //    func: The function you want to debounce (in this case, onSearch)
  //    delay: The wait time in milliseconds before executing func

  // let timer:
  //    Creates a closure variable that persists between function calls
  //    Stores the timeout ID so we can cancel it if needed

  // Returned function:
  //    Returns a new function that will handle the debouncing logic
  //    ...args collects all arguments passed to this function

  // clearTimeout(timer):
  //    Cancels any pending execution of func from previous calls
  //    This is what makes it debounce - it resets the timer on every call

  // setTimeout(() => func.apply(this, args), delay):
  //    Schedules func to run after delay milliseconds
  //    func.apply(this, args) ensures:
  //        this context is preserved
  //        All original arguments are passed to func
  const debounce = (func, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  };

  // Why useRef:
  //    In React, we want to persist the debounced function between renders
  //    useRef creates an object with a .current property that persists
  //    Without this, we'd create a new debounced function on every render

  // .current:
  //    We access the current value of the ref
  //    This gives us the same debounced function instance across renders

  // Why not just call debounce() directly?:
  //    Directly calling would create a new debounced function on every render
  //    This would lose the timer reference, breaking the debouncing
  //    The timer would reset on every render, making debounce ineffective

  // How It Works Together
  //    When the input changes, debouncedSearch is called
  //    Each call cancels the previous pending execution (if any)
  //    Only after 300ms of no new calls does onSearch actually execute
  //    The useRef ensures we're working with
  //      the same debounced function instance across component re-renders
  const debouncedSearch = useRef(debounce(onSearch, 300)).current;

  const handleOnSearch = (selectedValue) => {
    setSelectedQuery(selectedValue);
    debouncedSearch(selectedValue);
  };

  const handleOnSearchByRange = () => {
    onSearchByRange(dateRange, startDate);
  };

  const handleOnTabSelection = (tab) => {
    setSelectedTab(tab);
    onTabSelection(tab);
  };

  const handleOnExport = () => {
    onExport(dateRange, startDate);
  };

  useEffect(() => {
    if (selectedQuery) {
      setUpdatedRowList(rowDataList?.length ? rowDataList : []);
    } else {
      setUpdatedRowList(rowDataList?.length ? rowDataList : []);
    }
  }, [rowDataList, columnList, selectedQuery]);

  useEffect(() => {
    debouncedSearch(selectedQuery);
  }, [selectedQuery, debouncedSearch]);

  return {
    selectedTab,
    handleOnTabSelection,
    selectedActionList,
    setSelectedActionList,
    selectedQuery,
    updatedRowList,
    setUpdatedRowList,
    dateRange,
    setDateRange,
    startDate,
    endDate,
    handleOnSearch,
    handleOnSearchByRange,
    handleOnExport,
  };
};

export default useLogic;
