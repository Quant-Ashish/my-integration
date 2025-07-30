import { useQuery } from '@tanstack/react-query';

export const useProductAPIs = (masterApiClient, APIUrlStrings) => {
  const useProductList = (options = {}) => useQuery({
    queryKey: ['products', 'list'],
    queryFn: async () => {
      const response = await masterApiClient.get(APIUrlStrings?.getProductJson);
      return response;
    },
    ...options,
  });

  return {
    useProductList,
  };
};
