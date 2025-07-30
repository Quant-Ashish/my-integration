// src/api/react-query-wrapper.js
import apiClient from './apiClient';

export const reactQueryFetcher = async ({ queryKey }) => {
  const [endpoint, params, method = 'get'] = queryKey;

  let response;
  switch (method.toLowerCase()) {
    case 'post':
      response = await apiClient.post(endpoint, params);
      break;
    case 'put':
      response = await apiClient.put(endpoint, params);
      break;
    case 'patch':
      response = await apiClient.patch(endpoint, params);
      break;
    case 'delete':
      response = await apiClient.delete(endpoint, { params });
      break;
    default:
      response = await apiClient.get(endpoint, { params });
  }

  if (!response.ok) {
    throw new Error(response.problem || 'Request failed');
  }

  return response.data;
};
