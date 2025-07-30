import { useQuery } from '@tanstack/react-query';

export const useIntegrationAPIs = (apiClient, APIUrlStrings) => {
  const useMenuList = () => useQuery({
    queryKey: ['menu', 'list'],
    queryFn: async () => {
      const response = await apiClient.get(APIUrlStrings?.getMenuList);
      return response;
    },
    // ...options,
  });

  return {
    useMenuList,
  };
};
