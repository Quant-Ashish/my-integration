import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { a256 } from '../../../../helpers/commonValue';
import { ROUTES } from '../../../../routes/routes';
import EditDisableIco from '../../../../assets/icons/Updated/Icons_Inactive Version/edit.svg';
import EditIco from '../../../../assets/icons/Updated/Icons_Active Version/edit.svg';
import ViewDisabledIco from '../../../../assets/icons/Updated/Icons_Inactive Version/view.svg';
import ViewIco from '../../../../assets/icons/Updated/Icons_Active Version/view.svg';
import ShareIco from '../../../../assets/icons/Updated/Icons_Active Version/share.svg';
import ShareDisableIco from '../../../../assets/icons/Updated/Icons_Inactive Version/share.svg';
import DeleteIcon from '../../../../assets/icons/Updated/Icons_Active Version/delete.svg';
import DeleteDisableIcon from '../../../../assets/icons/Updated/Icons_Inactive Version/delete.svg';

const useLogic = () => {
  const navigate = useNavigate();
  const [selectedColumns, setSelectedColumns] = useState([
    { key: 'name', label: 'Name' },
    { key: 'code', label: 'Code' },
    { key: 'tags', label: 'Tags' },
    { key: 'version', label: 'Version' },
    { key: 'date', label: 'Date' },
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
  const [selectedRows, setSelectedRows] = useState([]);
  const actions = [
    {
      icon: EditIco,
      dIcon: EditDisableIco,
      tooltip: 'Edit',
      onClick: (row) => navigate(
        `${ROUTES?.qConsole?.editTransformer}?ti=${
          row?.id ? a256(row?.id) : ''
        }`,
      ),
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('edit'),
    },
    {
      icon: ViewIco,
      dIcon: ViewDisabledIco,
      tooltip: 'Copy',
      onClick: (row) => console.log('View:', row),
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('copy'),
    },
    {
      icon: ShareIco,
      dIcon: ShareDisableIco,
      tooltip: 'Share',
      onClick: (row) => console.log('View:', row),
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('share'),
    },
    {
      icon: DeleteIcon,
      dIcon: DeleteDisableIcon,
      tooltip: 'Delete',
      onClick: (row) => console.log('View:', row),
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('delete'),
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
