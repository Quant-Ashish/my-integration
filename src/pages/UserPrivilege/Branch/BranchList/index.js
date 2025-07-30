import EnhancedListPage from '../../../../components/EnhancedList';
import useLogic from './Logic';

const BranchList = () => {
  const {
    selectedColumns, setSelectedColumns, selectedRows, setSelectedRows, actions,
  } = useLogic();

  return (
    <EnhancedListPage
      enableDateFilter
      enableExport
      title="User Privilege / Branch"
      // icon={DeploymentIcon}
      customButtons={[
        {
          id: 'import-release-date',
          title: 'Import Release Date',
          onClick: () => console.log('Import Release Date clicked'),
          filled: true,
        },
        {
          id: 'export-release-date',
          title: 'Export release Date',
          onClick: () => console.log('Export release Date'),
        },
      ]}
      searchPlaceholder="Search Branch..."
      // tabs={[
      //   { id: 'all', label: 'All Users', count: 45 },
      //   { id: 'active', label: 'Active', count: 32 },
      //   { id: 'inactive', label: 'Inactive', count: 13 },
      // ]}
      columns={selectedColumns}
      data={selectedRows}
      actions={actions}
      pageSize={10}
      totalItems={45}
      // selectable
      draggableColumns
      onExport={(filters) => {
        console.log(filters);
        setSelectedColumns(selectedColumns);
        setSelectedRows(selectedRows);
      }}
    />
  );
};

export default BranchList;
