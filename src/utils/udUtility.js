import { displayToast } from '../components/toast/toastUtils';
import { loadFromStorage } from '../helpers/commonValue';
import { StorageKeys } from '../store/storageKeys';

import { hierarchyAddEditJsonConfig } from '../json/UserPrivilege/UserHierarchy/addEditFormConfig';
import { roleAddEditJsonConfig } from '../json/UserPrivilege/Role/addEditFormConfig';
import { sidebarJsonConfig } from '../json/Layout/sidebarConfig';
import { userAddEditJsonConfig } from '../json/UserPrivilege/User/addEditFormConfig';
import { userTypeAddEditJsonConfig } from '../json/UserPrivilege/UserType/addEditFormConfig';

// Base configurations
const baseConfigs = (selectedProps) => ({
  userTypeAddEdit: userTypeAddEditJsonConfig(selectedProps),
  roleAddEdit: roleAddEditJsonConfig(selectedProps),
  userAddEdit: userAddEditJsonConfig(selectedProps),
  hierarchyAddEdit: hierarchyAddEditJsonConfig(selectedProps),
  sidebar: sidebarJsonConfig(),
  // Add more page configurations here as needed
});

export const getUserDetails = () => {
  try {
    const userData = loadFromStorage(StorageKeys?.U_D);
    if (!userData || !userData.user_login_type) {
      displayToast({
        type: 'error',
        title: 'Invalid user data',
      });
    }

    const userType = userData.user_login_type.toLowerCase();
    return {
      userType,
      isQuantique: userType === 'quantique',
      isTenantSuper: userType === 'tenant super',
      isNormalUser: userType === 'user',
      isValid: true,
    };
  } catch (error) {
    // displayToast({
    //   type: 'error',
    //   title: 'Error loading user data:',
    //   error,
    // });
    return {
      userType: 'unknown',
      isQuantique: false,
      isTenantSuper: false,
      isNormalUser: false,
      isValid: false,
    };
  }
};

// Secure configuration getter
export const getFormConfig = (formName, isEditMode = false, propData = {}) => {
  const user = getUserDetails();

  if (!user.isValid) {
    displayToast({
      type: 'error',
      title: 'Invalid user, returning empty config',
    });
    return { keyWordAndPhrases: {}, inputList: [] };
  }

  const baseConfig = baseConfigs(propData)[formName];
  if (!baseConfig) {
    displayToast({
      type: 'error',
      title: `Form configuration not found for: ${formName}`,
    });
    return { keyWordAndPhrases: {}, inputList: [] };
  }

  const userTypeConfig = user.isQuantique ? 'quantique' : 'normal';
  const mode = isEditMode ? 'edit' : 'add';

  // 1. Extract the dynamic `inputList` first
  const inputList = baseConfig[userTypeConfig][mode];

  // 2. Destructure the other properties you want to exclude
  const {
    keyWordAndPhrases,
    filesInputList,
    [userTypeConfig]: userTypeData,
    ...allRemainingData
  } = baseConfig;

  // 3. Remove the `mode` from the nested `userTypeConfig` in `allRemainingData`
  if (allRemainingData[userTypeConfig]) {
    const { [mode]: _, ...remainingUserTypeConfig } = allRemainingData[userTypeConfig];
    allRemainingData[userTypeConfig] = remainingUserTypeConfig;
  }

  return {
    keyWordAndPhrases,
    inputList,
    filesInputList: filesInputList || [],
    allData: baseConfig,
    allRemainingData,
  };
};
