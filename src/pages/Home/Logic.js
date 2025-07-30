import {
  useCallback, useEffect, useRef, useState,
} from 'react';

import { homeJson } from '../../json/homeJson';
// import { a256, loadFromStorage } from '../../helpers/commonValue';
// import { StorageKeys } from '../../store/storageKeys';
// import { useLoader } from "../../contexts/LoaderProvider";
import useAPI from '../../apis/ApiList';

const useLogic = () => {
  // const apiCalled = useRef(false);
  const api = useAPI();
  const apiRef = useRef(api);
  // const { setShowLoader } = useLoader();

  const [pageJson, setPageJson] = useState(homeJson);
  const [isHovering, setIsHovering] = useState(false);
  const [hoveredIcon, setHoveredIcon] = useState(null);

  useEffect(() => {
    apiRef.current = api;
  }, [api]);

  // const { getMenuList } = useAPI();
  // const { data, isLoading, error } = useMenuList({
  //   staleTime: 1000 * 60 * 5, // 5 minutes cache
  // });

  const getAllData = useCallback(async () => {
    const response = await api?.getMenuList();
    console.log(response);
  }, [api]);

  useEffect(() => {
    getAllData();
  }, [getAllData]);

  // console.log(data, isLoading, error);

  return {
    pageJson,
    setPageJson,
    isHovering,
    setIsHovering,
    hoveredIcon,
    setHoveredIcon,
  };
};

export default useLogic;
