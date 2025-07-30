import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { saveToStorage, loadFromStorage } from '../../helpers/commonValue'; // Adjust path as needed
import { StorageKeys } from '../../store/storageKeys'; // Adjust path as needed
import { displayToast } from '../toast/toastUtils'; // Adjust path as needed

const useGitLabAuthLogic = () => {
  const {
    control,
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
    reset, // To reset form or set default values
  } = useForm({
    mode: 'onChange', // Or 'onBlur', 'onSubmit'
    defaultValues: {
      gitlabPat: '',
    },
  });

  const [currentTokenState, setCurrentTokenState] = useState(''); // To display if token is set

  useEffect(() => {
    const storedToken = loadFromStorage(StorageKeys.GITLAB_PAT, true);
    if (storedToken) {
      setValue('gitlabPat', storedToken); // Set form value if token exists
      setCurrentTokenState(storedToken); // Update display state
    }
  }, [setValue]);

  const onSubmit = (data) => {
    const tokenToSave = data.gitlabPat;
    if (!tokenToSave.trim()) {
      // This should ideally be caught by react-hook-form validation based on isRequired
      displayToast({
        type: 'error',
        title: 'Error',
        message: 'GitLab Personal Access Token cannot be empty.',
      });
      return;
    }
    saveToStorage(tokenToSave, StorageKeys.GITLAB_PAT, true); // Save to sessionStorage
    setCurrentTokenState(tokenToSave);
    displayToast({
      type: 'success',
      title: 'Success',
      message: 'GitLab PAT saved successfully to session storage.',
    });
  };

  const handleClearToken = () => {
    sessionStorage.removeItem(StorageKeys.GITLAB_PAT); // Correct way to remove
    reset({ gitlabPat: '' }); // Reset form field
    setCurrentTokenState(''); // Clear display state
    displayToast({
      type: 'info',
      title: 'Info',
      message: 'GitLab PAT cleared from session storage.',
    });
  };

  return {
    control,
    register,
    handleSubmit,
    errors,
    setValue, // Though direct setValue might not be needed if using register correctly
    getValues,
    onSubmit,
    handleClearToken,
    currentTokenState,
  };
};

export default useGitLabAuthLogic;
