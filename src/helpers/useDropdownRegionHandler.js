//   Initialize the hook once

//   const {
//     regionData: countryData,
//     fetchRegionData: fetchCountries
//   } = useDropdownRegionHandler();

//   const {
//     regionData: stateData,
//     fetchRegionData: fetchStates
//   } = useDropdownRegionHandler();

//   const {
//     regionData: cityData,
//     fetchRegionData: fetchCities
//   } = useDropdownRegionHandler();

//   Fetch all data at once when needed

//   const {
//     regionData: allRegionData,
//     fetchRegionData: fetchAllRegions
//   } = useDropdownRegionHandler();

//   // Example usage in your component logic
//   const handleCountrySelect = (countryId) => {
//     fetchStates({ countryId });
//   };

//   const handleStateSelect = (stateId) => {
//     fetchCities({ stateId });
//   };

//   // Initial load - fetch countries
//   useEffect(() => {
//     fetchCountries({});
//   }, [fetchCountries]);

//   // Example: Fetch all data when a button is clicked
//   const handleFetchAll = () => {
//     fetchAllRegions({ fetchAll: true });
//   };

import {
  useCallback, useEffect, useRef, useState,
} from 'react';
import { displayToast } from '../components/toast/toastUtils';
import { useLoader } from '../contexts/LoaderProvider';
import useAPI from '../apis/ApiList';

const useDropdownRegionHandler = () => {
  const api = useAPI();
  const apiRef = useRef(api);
  const { setShowLoader } = useLoader();

  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiRef.current = api;
  }, [api]);

  const fetchRegionData = useCallback(
    async (options = {}) => {
      const { fetchAll = false, countryId = '', stateId = '' } = options;

      try {
        setShowLoader(true);

        if (fetchAll) {
          const [countries, states, cities] = await Promise.all([
            apiRef.current.countryDropdownList(''),
            apiRef.current.stateDropdownList(''),
            apiRef.current.cityDropdownList(''),
          ]);
          setData({
            countries: countries?.data || [],
            states: states?.data || [],
            cities: cities?.data || [],
          });
        } else if (countryId) {
          const states = await apiRef.current.stateDropdownList(countryId);
          setData(states?.data || []);
        } else if (stateId) {
          const cities = await apiRef.current.cityDropdownList(stateId);
          setData(cities?.data || []);
        } else {
          const countries = await apiRef.current.countryDropdownList('');
          setData(countries?.data || []);
        }
      } catch (err) {
        setError(err);
        displayToast({
          type: 'error',
          title:
            err?.message || err || 'Something went wrong. Please reload again',
        });
      } finally {
        setShowLoader(false);
      }
    },
    [setShowLoader],
  );

  return {
    regionData: data,
    regionError: error,
    fetchRegionData,
  };
};

export default useDropdownRegionHandler;
