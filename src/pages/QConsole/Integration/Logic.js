import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';

import EditIco from '../../../assets/icons/Updated/Icons_Active Version/edit.svg';
import MenuIco from '../../../assets/icons/Updated/Icons_Active Version/more.svg';
import ShareIco from '../../../assets/icons/Updated/Icons_Active Version/share.svg';
import DeploymentIcon from '../../../assets/icons/Updated/Icons_Active Version/cloud upload.svg';
import TestIcon from '../../../assets/icons/Updated/Icons_Active Version/deploy.svg';
import LogIcon from '../../../assets/icons/Updated/Icons_Active Version/history.svg';
import TrackingIcon from '../../../assets/icons/Updated/Icons_Active Version/bug fix.svg';
import CloneIcon from '../../../assets/icons/Updated/Icons_Active Version/branch.svg';
import DeleteIcon from '../../../assets/icons/Updated/Icons_Active Version/delete.svg';

import EditDisableIco from '../../../assets/icons/Updated/Icons_Inactive Version/edit.svg';
import MenuDisableIco from '../../../assets/icons/Updated/Icons_Inactive Version/more.svg';
import ShareDisableIco from '../../../assets/icons/Updated/Icons_Inactive Version/share.svg';
import DeploymentDisableIcon from '../../../assets/icons/Updated/Icons_Inactive Version/cloud upload.svg';
import TestDisableIcon from '../../../assets/icons/Updated/Icons_Inactive Version/deploy.svg';
import LogDisableIcon from '../../../assets/icons/Updated/Icons_Inactive Version/history.svg';
import TrackingDisableIcon from '../../../assets/icons/Updated/Icons_Inactive Version/bug fix.svg';
import CloneDisableIcon from '../../../assets/icons/Updated/Icons_Inactive Version/branch.svg';
import DeleteDisableIcon from '../../../assets/icons/Updated/Icons_Inactive Version/delete.svg';

import CustomForm from '../../../components/CustomForm';
import EnhancedListPage from '../../../components/EnhancedList';
import FormReusableDynamicInputLists from '../../../components/CustomForm/FormComponents/FormReusableDynamicInputLists';
import CustomButton from '../../../components/CustomButton';
import {
  addTargetApiForm,
  inegrationForm,
  questionForm,
} from '../../../json/QConsole/integration';
import CreateIntegration from './ModalComponents/CreateIntegration';
import IntegrationType from './ModalComponents/CreateMyTriggerpoint/IntegrationType';
import ValidationAndTransformation from './ModalComponents/CreateMyTriggerpoint/ValidationAndTransformation';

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

  const [isModalOpen, setIsModalOpen] = useState({
    one: false,
    two: false,
    three: false,
  });
  const [currentStage, setCurrentStage] = useState({
    id: '1.a',
    stage: 'create',
  });
  const [currentSecondModalStage, setCurrentSecondModalStage] = useState({
    id: '2.a',
    stage: 'createTriggerOne',
  });
  const [currentThirdModalStage, setCurrentThirdModalStage] = useState({
    id: '3.a',
    stage: 'addTargetApi',
  });
  const [payload, setSelectedPayload] = useState({});
  const [cellData, setCellData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [columns, setColumns] = useState([
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'owner', label: 'Owner' },
    { key: 'description', label: 'Description' },
    { key: 'tags', label: 'Tags' },
    { key: 'date', label: 'Date' },
  ]);
  const [apisConfiguration, setApisCongiguration] = useState([]);

  const actions = [
    {
      icon: EditIco,
      dIcon: EditDisableIco,
      tooltip: 'Edit',
      onClick: (row) => console.log('View:', row),
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('edit'),
    },
    {
      icon: MenuIco,
      dIcon: MenuDisableIco,
      tooltip: 'Triggerpoint',
      onClick: () => {
        setCurrentStage({ id: 2, stage: 'triggerpoint' });
        setIsModalOpen((prev) => ({ ...prev, one: true }));
      },
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('menu'),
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
      icon: DeploymentIcon,
      dIcon: DeploymentDisableIcon,
      tooltip: 'Deployment',
      onClick: (row) => console.log('View:', row),
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('deploy'),
    },
    {
      icon: TestIcon,
      dIcon: TestDisableIcon,
      tooltip: 'Test',
      onClick: (row) => console.log('View:', row),
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('test'),
    },
    {
      icon: LogIcon,
      dIcon: LogDisableIcon,
      tooltip: 'Log',
      onClick: (row) => console.log('View:', row),
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('log'),
    },
    {
      icon: TrackingIcon,
      dIcon: TrackingDisableIcon,
      tooltip: 'Tracking',
      onClick: (row) => console.log('View:', row),
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('tracking'),
    },
    {
      icon: CloneIcon,
      dIcon: CloneDisableIcon,
      tooltip: 'Clone',
      onClick: (row) => console.log('View:', row),
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('clone'),
    },
    {
      icon: DeleteIcon,
      dIcon: DeleteDisableIcon,
      tooltip: 'Delete',
      onClick: (row) => console.log('View:', row),
      variant: 'icon',
      disabled: (row) => !(row?.actions || []).includes('delete'),
    },
    // {
    //   icon: <FaEdit />,
    //   tooltip: 'Edit',
    //   onClick: (row) => console.log('Edit:', row),
    //   variant: 'icon',
    //   condition: (row) => row.status !== 'inactive',
    // },
  ];

  const handleRefresh = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const handleExport = (dataToExport) => {
    console.log('Exporting:', dataToExport);
    // Implement export logic
  };

  const handleRowReorder = (newData) => {
    setCellData(newData);
  };

  const handleColumnReorder = (newColumns) => {
    setColumns(newColumns);
  };

  const filterInputList = (inputList, userChoices) => {
    // Always include mandatory fields (IDs 1-4)
    const filteredList = inputList.filter(
      (item) => item.id >= 1 && item.id <= 4,
    );

    // Add conditional fields based on user choices
    if (userChoices.isDataValidation === 'Yes') {
      filteredList.push(inputList.find((item) => item.id === 5));
    }

    if (userChoices.isInboundHeaderTransformation === 'Yes') {
      filteredList.push(inputList.find((item) => item.id === 9));
    }

    if (userChoices.isRequestTransformation === 'Yes') {
      filteredList.push(inputList.find((item) => item.id === 6));
    }

    if (userChoices.isTransformRetunResult === 'Yes') {
      filteredList.push(inputList.find((item) => item.id === 8));
    }

    if (userChoices.isValidateRetunResult === 'Yes') {
      filteredList.push(inputList.find((item) => item.id === 7));
    }

    const modifiedList = filteredList.map((selectedField) => ({
      ...selectedField,
      variableName: `${userChoices?.targetApiName}_${userChoices?.callSequence}_${selectedField?.variableName}`,
    }));

    // Sort the filtered list by ID to maintain order
    return modifiedList.sort((a, b) => a.id - b.id);
  };

  const onSubmit = (selectedData) => {
    setSelectedPayload((prev) => ({ ...prev, ...selectedData }));

    if (currentStage?.stage === 'create' && isModalOpen?.one) {
      setCellData([
        ...cellData,
        {
          id: uuidv4(),
          name: selectedData?.name || '-',
          owner: 'quantique',
          description: selectedData?.description || '-',
          tags: selectedData?.tag || '-',
          date: moment().format('DD-MM-YYYY'),
          actions: [
            'edit',
            'menu',
            'share',
            'deploy',
            'test',
            'log',
            'tracking',
            'clone',
            'delete',
          ],
        },
      ]);
      setIsModalOpen((prev) => ({ ...prev, one: false }));
    }

    if (
      currentSecondModalStage?.stage === 'createTriggerOne'
      && isModalOpen?.two
    ) {
      setCurrentSecondModalStage({ id: 4, stage: 'createTriggerTwo' });
    }

    if (
      currentThirdModalStage?.stage === 'addTargetApi'
      && isModalOpen?.three
    ) {
      const inputList = [
        {
          id: 1,
          placeholder: 'Select Method Type',
          title: 'Target API Method',
          type: 'reactSelect',
          variableName: 'targetApiMethod',
          validations: {
            isRequired: true,
            isRequiredError: 'Target API Method is required*',
          },
          options: [
            { id: 1, label: 'GET', value: 1 },
            { id: 2, label: 'POST', value: 2 },
            { id: 3, label: 'DELETE', value: 3 },
            { id: 4, label: 'PUT', value: 4 },
            { id: 5, label: 'PATCH', value: 5 },
          ],
        },
        {
          id: 2,
          placeholder: 'https://dev.quantique.ai',
          title: 'Target API Host',
          type: 'textField',
          variableName: 'apiHost',
          validations: {
            fieldType: 'string',
            isRequired: true,
            isRequiredError: 'Target API Host is required*',
          },
        },
        {
          id: 3,
          placeholder: '/policy/getAllPolicy',
          title: 'Target API URL',
          type: 'textField',
          variableName: 'apiUrl',
          validations: {
            fieldType: 'string',
            isRequired: true,
            isRequiredError: 'Target API URL is required*',
          },
        },
        {
          id: 4,
          placeholder: 'Select Encoding',
          title: 'Encoding',
          type: 'reactSelect',
          variableName: 'encoding',
          validations: {
            isRequired: true,
            isRequiredError: 'Encoding is required*',
          },
          options: [
            { id: 1, label: 'json', value: 1 },
            { id: 2, label: 'xml', value: 2 },
          ],
        },
        {
          id: 5,
          placeholder: 'Select Inbound Validation',
          title: 'Inbound Validation',
          type: 'reactSelect',
          variableName: 'inboundValidation',
          validations: {
            isRequired: true,
            isRequiredError: 'Inbound Validation is required*',
          },
          options: [{ id: 1, label: 'Validator One', value: 1 }],
        },
        {
          id: 6,
          placeholder: 'Select Inbound Transformation',
          title: 'Inbound Transformation',
          type: 'reactSelect',
          variableName: 'inboundTransformation',
          validations: {
            isRequired: true,
            isRequiredError: 'Inbound Transformation is required*',
          },
          options: [{ id: 1, label: 'Transformer One', value: 1 }],
        },
        {
          id: 7,
          placeholder: 'Select Outbound Validation',
          title: 'Outbound Validation',
          type: 'reactSelect',
          variableName: 'outboundValidation',
          validations: {
            isRequired: true,
            isRequiredError: 'Outbound Validation is required*',
          },
          options: [{ id: 1, label: 'Validator One', value: 1 }],
        },
        {
          id: 8,
          placeholder: 'Select Outbound Transformation',
          title: 'Outbund Transformation',
          type: 'reactSelect',
          variableName: 'outboundTransformation',
          validations: {
            isRequired: true,
            isRequiredError: 'Outbund Transformation is required*',
          },
          options: [{ id: 1, label: 'Transformer One', value: 1 }],
        },
        {
          id: 9,
          placeholder: 'Select Header Transformation',
          title: 'Inbound Header Transformation',
          type: 'reactSelect',
          variableName: 'inboundHeaderTransformation',
          validations: {
            isRequired: true,
            isRequiredError: 'Inbound Header Transformation is required*',
          },
          options: [{ id: 1, label: 'Transformer One', value: 1 }],
        },
      ];

      const filteredList = filterInputList(inputList, selectedData);

      const finalData = {
        id: uuidv4(),
        sequence: selectedData?.callSequence || '',
        targetApiName: selectedData?.targetApiName || '',
        inputList: filteredList || [],
      };

      setApisCongiguration((prev) => [...prev, finalData]);
      setIsModalOpen((prev) => ({ ...prev, three: false }));
    }

    console.log('payload: ', { ...payload, ...selectedData });
  };

  const handleOnAddMoreAPIsButton = () => {
    setCurrentThirdModalStage({
      id: '3.a',
      stage: 'addTargetApi',
    });
    setIsModalOpen((prev) => ({ ...prev, three: true }));
  };

  const handleOnDeleteAPIButton = (idToRemove) => {
    setApisCongiguration((prevConfig) => prevConfig.filter((item) => item.id !== idToRemove));
  };

  const renderCreateForm = (selectedModal) => {
    if (selectedModal === 'first') {
      if (currentStage?.stage === 'create') {
        return (
          <CreateIntegration
            formList={inegrationForm}
            errors={errors}
            handleSubmit={handleSubmit}
            onSubmit={onSubmit}
            control={control}
            register={register}
            setValue={setValue}
            getValues={getValues}
            getFieldState={getFieldState}
          />
        );
      }

      if (currentStage?.stage === 'triggerpoint') {
        const selectedColumns = [
          { key: 'id', label: 'Integration Name' },
          { key: 'name', label: 'Orchestrated API Name' },
          { key: 'owner', label: 'Orchestrated API Method' },
          { key: 'description', label: 'Orchestrated API URL' },
          { key: 'tags', label: 'Orchestrated API Parameters' },
        ];

        const handleOnCreateTrigger = () => {
          setCurrentSecondModalStage({ id: 3, stage: 'createTriggerOne' });
          setIsModalOpen((prev) => ({ ...prev, two: true }));
        };

        return (
          <div className="container">
            <EnhancedListPage
              title="Triggerpoint List"
              // icon={DeploymentIcon}
              customButtons={[
                {
                  id: 'create-trigger',
                  title: 'Create',
                  onClick: () => handleOnCreateTrigger(),
                  filled: true,
                },
              ]}
              searchPlaceholder="Search Triggerpoint..."
              columns={selectedColumns}
              data={[]}
              actions={actions}
              pageSize={10}
              totalItems={45}
              // selectable
              draggableColumns
              onExport={(filters) => {
                console.log(filters);
              }}
            />
          </div>
        );
      }
    }

    if (selectedModal === 'second') {
      if (currentSecondModalStage?.stage === 'createTriggerOne') {
        return (
          <IntegrationType
            formDetails={questionForm}
            errors={errors}
            handleSubmit={handleSubmit}
            onSubmit={onSubmit}
            control={control}
            register={register}
            setValue={setValue}
            getValues={getValues}
            getFieldState={getFieldState}
          />
        );
      }

      if (currentSecondModalStage?.stage === 'createTriggerTwo') {
        return (
          <ValidationAndTransformation
            handleOnAddMoreAPIsButton={handleOnAddMoreAPIsButton}
            handleOnDeleteAPIButton={handleOnDeleteAPIButton}
            apisConfiguration={apisConfiguration}
            errors={errors}
            handleSubmit={handleSubmit}
            onSubmit={onSubmit}
            control={control}
            register={register}
            setValue={setValue}
            getValues={getValues}
            getFieldState={getFieldState}
          />
        );
      }
    }

    if (selectedModal === 'third') {
      if (currentThirdModalStage?.stage === 'addTargetApi') {
        return (
          <div className="container">
            <div className="row formcontainer">
              <CustomForm
                customClass="row"
                errors={errors}
                onSubmit={handleSubmit(onSubmit)}
              >
                <div className="col-12 titleText">
                  {addTargetApiForm?.keyWords?.mainLine || ''}
                </div>
                {/* <div className="col-12 col-lg-6 mt-4"> */}
                {(addTargetApiForm?.inputListOne || [])?.map((field) => (
                  <div key={field?.id} className="col-12 py-2 w-100">
                    <FormReusableDynamicInputLists
                      control={control}
                      register={register}
                      errors={errors}
                      setValue={setValue}
                      getValues={getValues}
                      getFieldState={getFieldState}
                      selectedInputDetails={field}
                      variableName={field.variableName}
                      validations={field.validations}
                      fullContainerClass="col-12"
                      // containerClass="col-12"
                      isMulti={field?.isMulti}
                    />
                  </div>
                ))}
                {/* </div> */}
                <div className="col-12 titleText mt-4">
                  {addTargetApiForm?.keyWords?.secondMainLine || ''}
                </div>
                <div className="col-12 mt-4">
                  {(addTargetApiForm?.inputListTwo || [])?.map((field) => (
                    <div key={field?.id} className="col-12 py-2 w-100">
                      <FormReusableDynamicInputLists
                        control={control}
                        register={register}
                        errors={errors}
                        setValue={setValue}
                        getValues={getValues}
                        getFieldState={getFieldState}
                        selectedInputDetails={field}
                        variableName={field.variableName}
                        validations={field.validations}
                        fullContainerClass="col-12"
                        containerClass="col-12"
                        isMulti={field?.isMulti}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-3 d-flex justify-content-between col-12">
                  <CustomButton
                    isSubmit
                    //   isFilled
                    title="Save"
                    buttonStyle={{ width: '45%' }}
                  />
                  <CustomButton
                    isSubmit
                    isFilled
                    title="Next"
                    buttonStyle={{ width: '45%' }}
                  />
                </div>
              </CustomForm>
            </div>
          </div>
        );
      }
    }

    return <div />;
  };

  const modelTitleName = (selectedModal) => {
    if (selectedModal === 'first') {
      if (currentStage?.stage === 'create') {
        return 'Create My Integration';
      }

      if (currentStage?.stage === 'triggerpoint') {
        return 'Triggerpoint List';
      }
    }

    if (selectedModal === 'second') {
      if (currentSecondModalStage?.stage === 'createTriggerOne') {
        return 'Create My Triggerpoint (Integration Type)';
      }

      if (currentSecondModalStage?.stage === 'createTriggerTwo') {
        return 'Create My Triggerpoint (Validation/Transformation)';
      }

      if (currentSecondModalStage?.stage === 'addTargetApi') {
        return 'Add Target API';
      }
    }

    if (selectedModal === 'third') {
      if (currentThirdModalStage?.stage === 'addTargetApi') {
        return 'Add Target API';
      }
    }

    return '';
  };

  return {
    actions,
    modelTitleName,
    handleRefresh,
    handleColumnReorder,
    handleExport,
    handleRowReorder,
    handleSubmit,
    renderCreateForm,
    isModalOpen,
    setIsModalOpen,
    loading,
    setLoading,
    columns,
    setColumns,
    cellData,
    setCellData,
    currentStage,
    currentSecondModalStage,
    currentThirdModalStage,
    setCurrentThirdModalStage,
    payload,
    control,
    register,
    errors,
    getValues,
    getFieldState,
    setValue,
    apisConfiguration,
    setApisCongiguration,
    handleOnAddMoreAPIsButton,
  };
};

export default useLogic;
