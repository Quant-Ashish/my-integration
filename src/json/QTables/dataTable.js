export const dataTable = {
  inputFeilds: [
    {
      id: 1,
      placeholder: 'Enter Name',
      title: 'Name',
      type: 'textField',
      variableName: 'dataTableName',
      validations: {
        fieldType: 'string',
        isRequired: false,
        maxLength: 25,
        maxLengthError: 'Name cannot exceed 25 characters',
        errorMessages: { invalid: 'Please enter valid Name.' },
      },
    },
    {
      id: 2,
      placeholder: 'Select Module Type',
      title: 'Module',
      type: 'reactSelect',
      variableName: 'dataTableModule',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 3,
      placeholder: 'Select Group Type',
      title: 'Group',
      type: 'reactSelect',
      variableName: 'dataTableGroup',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 4,
      placeholder: 'Select Search Type',
      title: 'Search',
      type: 'reactSelect',
      variableName: 'dataTableSearch',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 5,
      placeholder: 'Select Context Type',
      title: 'Context',
      type: 'reactSelect',
      variableName: 'dataTableContext',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 6,
      placeholder: 'Select Configuration Management',
      title: 'Configuration Management',
      type: 'reactSelect',
      variableName: 'dataTableConfigurationManagement',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 7,
      placeholder: 'Select Maintained By',
      title: 'Maintained By',
      type: 'reactSelect',
      variableName: 'dataTableMaintainedBy',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 8,
      placeholder: 'Select Code Table',
      title: 'Code Table',
      type: 'reactSelect',
      variableName: 'dataTableCodeTable',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 9,
      placeholder: 'Select Auto-generate PK',
      title: 'Auto-generate PK',
      type: 'reactSelect',
      variableName: 'dataTableAutogeneratePK',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 10,
      placeholder: 'Select Update Records Remotely',
      title: 'Update Records Remotely',
      type: 'reactSelect',
      variableName: 'dataTableUpdateRecordsRemotely',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 11,
      placeholder: 'Select Is Small',
      title: 'Is Small',
      type: 'reactSelect',
      variableName: 'dataTableIsSmall',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
  ],
  qButtonCode: [
    {
      id: 1,
      title: 'Add',
      onClick: 'addData',
    },
    // {
    //   id: 2,
    //   title: 'Search',
    //   onClick: 'searchData',
    // },
    // {
    //   id: 3,
    //   title: 'Import deployment package',
    //   onClick: 'importData',
    // },
    {
      id: 4,
      title: 'Upload Excel',
      onClick: 'uploadExcelData',
    },
    // {
    //   id: 5,
    //   title: 'Export deployment package',
    //   onClick: 'exportData',
    // },
    // {
    //   id: 6,
    //   title: 'Download All',
    //   onClick: 'downloadAllData',
    // },
    // {
    //   id: 7,
    //   title: 'Download Selected',
    //   onClick: 'downloadSelectedData',
    // },
  ],
  searchButtonCode: [
    {
      id: 1,
      title: 'Search',
      onClick: 'searchData',
    },
    {
      id: 2,
      title: 'Reset',
      onClick: 'resetData',
    },
  ],
};

export const addtable = {
  inputFeilds: [
    {
      id: 1,
      placeholder: 'Enter Name',
      title: 'Name',
      type: 'textField',
      variableName: 'dataTableName',
      validations: {
        fieldType: 'string',
        isRequired: false,
        maxLength: 25,
        maxLengthError: 'Name cannot exceed 25 characters',
        errorMessages: { invalid: 'Please enter valid Name.' },
      },
    },
    {
      id: 2,
      placeholder: 'Select Module Type',
      title: 'Module',
      type: 'reactSelect',
      variableName: 'dataTableModule',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 3,
      placeholder: 'Select Group Type',
      title: 'Group',
      type: 'reactSelect',
      variableName: 'dataTableGroup',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 4,
      placeholder: 'Select Search Type',
      title: 'Search',
      type: 'reactSelect',
      variableName: 'dataTableSearch',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 5,
      placeholder: 'Select Context Type',
      title: 'Context',
      type: 'reactSelect',
      variableName: 'dataTableContext',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 6,
      placeholder: 'Select Configuration Management',
      title: 'Configuration Management',
      type: 'reactSelect',
      variableName: 'dataTableConfigurationManagement',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
    {
      id: 7,
      placeholder: 'Select Maintained By',
      title: 'Maintained By',
      type: 'reactSelect',
      variableName: 'dataTableMaintainedBy',
      validations: {
        isRequired: false,
      },
      options: [{ id: 1, label: 'ABC', value: 1 }],
    },
  ],
  searchButtonCode: [
    {
      id: 1,
      title: 'Add',
    },
    {
      id: 2,
      title: 'Cancel',
    },
  ],
};
