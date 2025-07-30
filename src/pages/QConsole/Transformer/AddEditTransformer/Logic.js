import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { useLocalStorage } from '../../../../hooks/useLocalStorage2';

const addEditJson = {
  inputList: [
    {
      id: 1,
      placeholder: 'Enter Name',
      title: 'Name',
      type: 'textField',
      variableName: 'name',
      validations: {
        fieldType: 'string',
        isRequired: true,
        isRequiredError: 'Name is required',
        maxLength: 25,
        maxLengthError: 'Name cannot exceed 25 characters',
        errorMessages: { invalid: 'Please enter valid Name.' },
      },
    },
    {
      id: 2,
      placeholder: 'Enter Query',
      title: 'Query',
      type: 'textField',
      variableName: 'query',
      validations: {
        fieldType: 'string',
        isRequired: true,
        isRequiredError: 'Query is required',
        maxLength: 100,
        maxLengthError: 'Query cannot exceed 100 characters',
        errorMessages: { invalid: 'Please enter valid Query.' },
      },
    },
    {
      id: 3,
      placeholder: 'Enter Tags',
      title: 'Tags',
      type: 'textField',
      variableName: 'tags',
      validations: {
        fieldType: 'string',
        isRequired: false,
        isRequiredError: 'Tag is required',
        maxLength: 25,
        maxLengthError: 'Tag cannot exceed 100 characters',
        errorMessages: { invalid: 'Please enter valid Query.' },
      },
    },
    {
      id: 4,
      placeholder: 'Enter Code',
      title: 'Code',
      type: 'textField',
      variableName: 'code',
      validations: {
        fieldType: 'string',
        isRequired: true,
        isRequiredError: 'Code is required',
        maxLength: 25,
        maxLengthError: 'Code cannot exceed 100 characters',
        errorMessages: { invalid: 'Please enter valid Code.' },
      },
    },
    {
      id: 5,
      placeholder: 'Enter Type',
      title: 'Type',
      type: 'textField',
      variableName: 'type',
      validations: {
        fieldType: 'string',
        isRequired: true,
        isRequiredError: 'Type is required',
        maxLength: 25,
        maxLengthError: 'Type cannot exceed 100 characters',
        errorMessages: { invalid: 'Please enter valid Type.' },
      },
    },
    {
      id: 6,
      placeholder: 'Enter Description',
      rowSize: 2,
      title: 'Description',
      type: 'multiTextField',
      variableName: 'description',
      validations: {
        fieldType: 'string',
        isRequired: false,
        isRequiredError: 'Description is required',
        maxLength: 100,
        maxLengthError: 'Description cannot exceed 100 characters',
        errorMessages: { invalid: 'Please enter valid Description.' },
      },
    },
    {
      id: 7,
      placeholder: 'Enter Version',
      title: 'Version',
      type: 'textField',
      variableName: 'version',
      validations: {
        fieldType: 'string',
        isRequired: false,
        isRequiredError: 'Version is required',
        maxLength: 4,
        maxLengthError: 'Version cannot exceed 4 characters',
        errorMessages: { invalid: 'Please enter valid Version.' },
      },
    },
    {
      id: 8,
      placeholder: 'Select Model',
      title: 'Model',
      type: 'reactSelect',
      variableName: 'model',
      validations: {
        isRequired: true,
        isRequiredError: 'Model is required*',
      },
      options: [
        { id: 1, label: 'Option One', value: 1 },
        { id: 2, label: 'Option Two', value: 2 },
        { id: 3, label: 'Option Three', value: 3 },
      ],
    },
  ],
};
const useLogic = () => {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    getFieldState,
    setValue,
    // watch,
  } = useForm({ reValidateMode: 'onChange', mode: 'onChange' });

  const [pageJson, setPageJson] = useState(addEditJson);

  const [inputData, setInputData] = useLocalStorage('transformerInputData', '');
  const [transformer, setTransformer] = useLocalStorage('transformer', '');
  const [result, setResult] = useLocalStorage('transformerResult', '');

  const onSubmit = () => {};
  return {
    control,
    register,
    handleSubmit,
    errors,
    getValues,
    getFieldState,
    setValue,
    onSubmit,
    pageJson,
    setPageJson,
    inputData,
    setInputData,
    transformer,
    setTransformer,
    result,
    setResult,
  };
};

export default useLogic;
