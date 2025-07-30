import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { a256 } from '../../../../helpers/commonValue';
import { ROUTES } from '../../../../routes/routes';
import EditDisableIco from '../../../../assets/icons/Updated/Icons_Inactive Version/edit.svg';
import EditIco from '../../../../assets/icons/Updated/Icons_Active Version/edit.svg';
import ViewDisabledIco from '../../../../assets/icons/Updated/Icons_Inactive Version/view.svg';
import ViewIco from '../../../../assets/icons/Updated/Icons_Active Version/view.svg';

const useLogic = () => {
  const navigate = useNavigate();
  const [selectedColumns, setSelectedColumns] = useState([
    { key: 'branchName', label: 'Branch Name' },
    { key: 'branchId', label: 'Branch ID' },
    { key: 'branchCode', label: 'Branch Code' },
    // { key: 'actions', label: 'Operation' },
    // {
    //   key: 'status',
    //   label: 'Status',
    //   render: (value, row) => (
    //     <div style={{ display: 'flex', alignItems: 'center' }}>
    //       {/* <StatusIndicator $status={value} /> */}
    //       <span style={{ marginLeft: '8px' }}>
    //         {value.charAt(0).toUpperCase() + value.slice(1)}
    //       </span>
    //       {row.isNew && (
    //         <span style={{ marginLeft: '8px', color: 'green' }}>(New)</span>
    //       )}
    //     </div>
    //   ),
    // },
    // { key: 'email', label: 'Email' },
  ]);
  const [selectedRows, setSelectedRows] = useState([
    {
      branchName: 'India',
      branchId: '551354754',
      branchCode: '01',
      description:
        'This is test description to echeck if it will work or not. Now let me see if it works',
      tags: '',
      date: '2023-01-15',
      actions: ['edit', 'view'],
    },
  ]);
  const actions = [
    {
      icon: EditIco,
      dIcon: EditDisableIco,
      tooltip: 'Edit',
      onClick: (row) => navigate(
        `${ROUTES?.userPrivilege?.editBranch}?bi=${
          row?.branchId ? a256(row?.branchId) : ''
        }`,
      ),
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('edit'),
    },
    {
      icon: ViewIco,
      dIcon: ViewDisabledIco,
      tooltip: 'View',
      onClick: (row) => console.log('View:', row),
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('view'),
    },
  ];

  return {
    selectedColumns,
    setSelectedColumns,
    selectedRows,
    setSelectedRows,
    actions,
  };
};

export default useLogic;
