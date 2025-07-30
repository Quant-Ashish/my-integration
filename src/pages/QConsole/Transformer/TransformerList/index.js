import { useNavigate } from 'react-router-dom';

import { ROUTES } from '../../../../routes/routes';
import EnhancedListPage from '../../../../components/EnhancedList';
import useLogic from './Logic';

const TransformerList = () => {
  const navigate = useNavigate();
  const {
    selectedColumns,
    setSelectedColumns,
    selectedRows,
    setSelectedRows,
    actions,
  } = useLogic();

  return (
    <EnhancedListPage
      enableDateFilter
      enableExport
      title="Transformers"
      // icon={DeploymentIcon}
      customButtons={[
        {
          id: 'create',
          title: 'Create',
          onClick: () => navigate(ROUTES?.qConsole?.addTransformer),
          filled: true,
        },
        {
          id: 'import',
          title: 'Import',
          onClick: () => console.log('Import'),
        },
      ]}
      searchPlaceholder="Search Transformers..."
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

export default TransformerList;
