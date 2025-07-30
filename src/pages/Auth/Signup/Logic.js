import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

// import { displayToast } from '../../components/toast/toastUtils';
import { ROUTES } from '../../../routes/routes';

const useLogic = () => {
  const navigation = useNavigate();
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    getFieldState,
    setValue,
  } = useForm({ reValidateMode: 'onChange', mode: 'onChange' });

  const [selectedCheckbox, setSelectedCheckbox] = useState([]);
  console.log(selectedCheckbox);

  // Function to Call after clicking "Login" Button for submitting credentials
  const onSubmit = async (selectedField) => {
    console.log(selectedField);
  };

  const handleOnBack = () => {
    navigation(ROUTES?.login);
  };

  const handleOnCheckUncheckDeclaration = (selectedOption) => {
    setSelectedCheckbox((prevItems) => {
      // Check if item already exists in array
      const isSelected = prevItems.some(
        (selectedItem) => selectedItem.id === selectedOption.id,
        // Adjust this comparison based on your object structure
      );

      if (isSelected) {
        // Remove item if it exists
        return prevItems.filter(
          (selectedItem) => selectedItem.id !== selectedOption.id,
        );
      }
      // Add item if it doesn't exist
      return [...prevItems, selectedOption];
    });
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
    selectedCheckbox,
    handleOnBack,
    handleOnCheckUncheckDeclaration,
  };
};

export default useLogic;
