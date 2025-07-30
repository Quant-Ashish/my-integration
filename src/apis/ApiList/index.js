import { APIUrlStrings } from '../endpoints';
import authClient from '../authClient';
import masterApiClient from '../masterApiClient';
import apiClient from '../apiClient';
import useLoginAPIs from './Login';
import { useIntegrationAPIs } from './Integration';
import { useProductAPIs } from './Product';

const ApiList = () => {
  const allLoginApi = useLoginAPIs(authClient, APIUrlStrings);
  const allProductAPi = useProductAPIs(masterApiClient, APIUrlStrings);
  const allIntegrationApi = useIntegrationAPIs(apiClient, APIUrlStrings);

  return {
    ...allLoginApi,
    ...allProductAPi,
    ...allIntegrationApi,
  };
};

export default ApiList;
