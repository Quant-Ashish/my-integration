import masterApiClient from '../apis/masterApiClient';

// Helper to build query string
const buildQueryString = (paramsObj) => {
  const params = new URLSearchParams();
  Object.entries(paramsObj).forEach(([key, value]) => {
    if (value !== null && value !== '') {
      params.append(key, value);
    }
  });
  return params.toString();
};

// Generic API getter
const fetchList = (baseUrl, filters) => {
  const queryString = buildQueryString(filters);
  return masterApiClient.get(`${baseUrl}${queryString ? `?${queryString}` : ''}`);
};

export default fetchList;
