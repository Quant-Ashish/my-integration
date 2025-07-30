import { useState, useCallback, useEffect } from 'react';
import gitlabApiClient from '../../apis/gitlabApiClient';
import { useLoader } from '../../contexts/LoaderProvider';
import { saveToStorage, loadFromStorage } from '../../helpers/commonValue';
import { StorageKeys } from '../../store/storageKeys';
import { displayToast } from '../toast/toastUtils'; // Uncommented and path assumed correct

const MAX_HISTORY_ITEMS = 20;

const useApiInteractionLogic = ({
  initialPath = '',
  initialMethod = 'GET',
  initialRequestBody = '',
} = {}) => {
  const [path, setPath] = useState(initialPath);
  const [method, setMethod] = useState(initialMethod);
  const [headers, setHeaders] = useState([{ key: '', value: '' }]);
  const [queryParams, setQueryParams] = useState([{ key: '', value: '' }]);
  const [requestBody, setRequestBody] = useState(initialRequestBody);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const [requestHistory, setRequestHistory] = useState([]);
  const [responseViewType, setResponseViewType] = useState('pretty'); // 'pretty', 'raw', 'table'

  const { setShowLoader } = useLoader();

  const exportRequestConfig = () => {
    // Gather current state into a serializable object
    const currentConfig = {
      url: path,
      method,
      headers: headers.reduce((acc, header) => {
        if (header.key) acc[header.key] = header.value;
        return acc;
      }, {}),
      params: queryParams.reduce((acc, param) => {
        if (param.key) acc[param.key] = param.value;
        return acc;
      }, {}),
      data: requestBody ? JSON.parse(requestBody) : null, // Assuming requestBody is valid JSON string
    };
    downloadJson(currentConfig, `gitlab_api_request_${Date.now()}.json`);
  };

  const importRequestConfig = (file) => {
    if (!file) {
      displayToast({ type: 'error', title: 'Import Error', message: 'No file selected.' });
      return;
    }
    if (file.type !== 'application/json') {
      displayToast({ type: 'error', title: 'Import Error', message: 'Invalid file type. Please select a JSON file.' });
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedConfig = JSON.parse(event.target.result);

        // Basic validation of imported structure (can be more thorough)
        if (typeof importedConfig.url !== 'string' || typeof importedConfig.method !== 'string') {
          throw new Error('Invalid configuration file structure.');
        }

        setPath(importedConfig.url || '');
        setMethod(importedConfig.method || 'GET');

        const headersArray = importedConfig.headers ?
          Object.entries(importedConfig.headers).map(([key, value]) => ({ key, value: String(value) }))
          : [];
        setHeaders(headersArray.length > 0 ? headersArray : [{ key: '', value: '' }]);

        const paramsArray = importedConfig.params ?
          Object.entries(importedConfig.params).map(([key, value]) => ({ key, value: String(value) }))
          : [];
        setQueryParams(paramsArray.length > 0 ? paramsArray : [{ key: '', value: '' }]);

        setRequestBody(importedConfig.data ? JSON.stringify(importedConfig.data, null, 2) : '');

        setResponse(null);
        setError(null);
        displayToast({ type: 'success', title: 'Import Successful', message: 'Request configuration loaded.' });

      } catch (e) {
        displayToast({ type: 'error', title: 'Import Error', message: e.message || 'Failed to parse JSON file.' });
        setError({ message: `Import failed: ${e.message}` });
      }
    };
    reader.onerror = () => {
      displayToast({ type: 'error', title: 'Import Error', message: 'Failed to read file.'});
      setError({ message: 'Failed to read file.' });
    };
    reader.readAsText(file);
  };

  useEffect(() => {
    // Load history on mount
    const loadedHistory = loadFromStorage(StorageKeys.GITLAB_REQUEST_HISTORY, false) || []; // false for localStorage
    setRequestHistory(loadedHistory);
  }, []);

  const saveRequestToHistory = (requestConfig) => {
    const newHistoryEntry = {
      ...requestConfig,
      timestamp: new Date().toISOString(),
      id: Date.now(), // Simple unique ID
    };
    // Add to start and keep history trimmed
    const updatedHistory = [newHistoryEntry, ...requestHistory].slice(0, MAX_HISTORY_ITEMS);
    setRequestHistory(updatedHistory);
    saveToStorage(updatedHistory, StorageKeys.GITLAB_REQUEST_HISTORY, false); // false for localStorage
  };

  const clearRequestHistory = () => {
    setRequestHistory([]);
    saveToStorage([], StorageKeys.GITLAB_REQUEST_HISTORY, false);
  };

  const loadRequestFromHistory = (historyEntry) => {
    setPath(historyEntry.url);
    setMethod(historyEntry.method);
    // Convert headers object back to array of {key, value}
    const headersArray = historyEntry.headers ?
      Object.entries(historyEntry.headers).map(([key, value]) => ({ key, value }))
      : [{ key: '', value: '' }];
    setHeaders(headersArray.length > 0 ? headersArray : [{ key: '', value: '' }]);

    // Convert params object back to array of {key, value}
    const paramsArray = historyEntry.params ?
      Object.entries(historyEntry.params).map(([key, value]) => ({ key, value }))
      : [{ key: '', value: '' }];
    setQueryParams(paramsArray.length > 0 ? paramsArray : [{ key: '', value: '' }]);

    setRequestBody(historyEntry.data ? JSON.stringify(historyEntry.data, null, 2) : '');
    setResponse(null); // Clear previous response
    setError(null); // Clear previous error
  };

  const handleHeaderChange = (index, field, value) => {
    const newHeaders = [...headers];
    newHeaders[index][field] = value;
    setHeaders(newHeaders);
  };

  const addHeaderRow = () => {
    setHeaders([...headers, { key: '', value: '' }]);
  };

  const removeHeaderRow = (index) => {
    const newHeaders = headers.filter((_, i) => i !== index);
    setHeaders(newHeaders);
  };

  const handleQueryParamChange = (index, field, value) => {
    const newQueryParams = [...queryParams];
    newQueryParams[index][field] = value;
    setQueryParams(newQueryParams);
  };

  const addQueryParamRow = () => {
    setQueryParams([...queryParams, { key: '', value: '' }]);
  };

  const removeQueryParamRow = (index) => {
    const newQueryParams = queryParams.filter((_, i) => i !== index);
    setQueryParams(newQueryParams);
  };

  const executeApiCall = useCallback(async () => {
    setShowLoader(true);
    setResponse(null);
    setError(null);

    const apiHeaders = headers.reduce((acc, header) => {
      if (header.key) {
        acc[header.key] = header.value;
      }
      return acc;
    }, {});

    const apiParams = queryParams.reduce((acc, param) => {
      if (param.key) {
        acc[param.key] = param.value;
      }
      return acc;
    }, {});

    let parsedBody = null;
    if (['POST', 'PUT', 'PATCH'].includes(method.toUpperCase()) && requestBody) {
      try {
        parsedBody = JSON.parse(requestBody);
      } catch (e) {
        setError({ message: 'Request body is not valid JSON.' });
        // displayToast({ type: 'error', title: 'Validation Error', message: 'Request body is not valid JSON.' });
        setShowLoader(false);
        return;
      }
    }

    try {
      // Construct the request configuration for gitlabApiClient
      const requestConfig = {
        url: path,
        method,
        headers: apiHeaders,
        params: apiParams,
        data: parsedBody,
      };

      // Use the generic 'any' method from our api client structure
      const result = await gitlabApiClient.any(requestConfig);

      if (result.ok) {
        setResponse(result.data);
        // Save successful request to history
        saveRequestToHistory(requestConfig);
      } else {
        // Error handling is now more reliant on the gitlabApiClient's response transform
        // which uses displayToast. We can still set a local error for UI feedback if needed.
        setError(result.data || { message: result.problem || 'API request failed' });
        // If displayToast is not comprehensive enough in gitlabApiClient, call it here too.
      }
    } catch (err) {
      // This catch block handles network errors or issues before the API client's transforms run
      setError({ message: err.message || 'An unexpected error occurred.' });
      // displayToast({ type: 'error', title: 'Network/Request Error', message: err.message });
    } finally {
      setShowLoader(false);
    }
  }, [path, method, headers, queryParams, requestBody, setShowLoader]);

  return {
    path,
    setPath,
    method,
    setMethod,
    headers,
    handleHeaderChange,
    addHeaderRow,
    removeHeaderRow,
    queryParams,
    handleQueryParamChange,
    addQueryParamRow,
    removeQueryParamRow,
    requestBody,
    setRequestBody,
    response,
    error,
    executeApiCall,
    // History related
    requestHistory,
    loadRequestFromHistory,
    clearRequestHistory,
    // Response view type
    responseViewType,
    setResponseViewType,
    // Export function
    exportRequestConfig,
    // Import function
    importRequestConfig,
  };
};

export default useApiInteractionLogic;

// Helper function to trigger download
function downloadJson(content, fileName) {
  const a = document.createElement('a');
  const file = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
  a.href = URL.createObjectURL(file);
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(a.href);
}
