import { useForm } from 'react-hook-form';
import { useState } from 'react';

const useLogic = () => {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    getFieldState,
    setValue,
  } = useForm({ reValidateMode: 'onChange', mode: 'onChange' });

  const [columns, setColumns] = useState([
    { key: 'name', label: 'Name' },
    { key: 'desc', label: 'Description' },
    { key: 'owner', label: 'Group' },
    { key: 'codeTable', label: 'Code Table' },
    { key: 'option', label: 'Option' },
    { key: 'auto-PK', label: 'Auto-generate PK' },
    { key: 'remoteRecord', label: 'Update Record Remotely' },
    { key: 'isSmall', label: 'Is Small' },
    { key: 'maintain', label: 'Maintained By' },
    { key: 'operation', label: 'Operation' },
  ]);

  const [submitedData, setSubmitedData] = useState([]);
  const [isOpen, setIsOpen] = useState(true);

  // Handling submit
  const onSubmit = (data) => {
    // const dataArray = Object.values(data);
    // setSubmitedData((prev) => ({ ...prev, ...dataArray }));
    setSubmitedData([data]);
    console.log(data, 'data');
  };

  const addData = () => {
    setIsOpen(false);
    console.log('abc');
  };

  return {
    control,
    register,
    handleSubmit,
    errors,
    getValues,
    getFieldState,
    setValue,
    onSubmit,
    columns,
    setColumns,
    submitedData,
    addData,
    setIsOpen,
    isOpen,
  };
};

export default useLogic;
