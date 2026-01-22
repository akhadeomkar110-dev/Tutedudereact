import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for fetching data from an API
 * @param {string} url - The API endpoint URL to fetch data from
 * @returns {Object} - Object containing { data, loading, error }
 */
const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Use useCallback to memoize the fetch function
  const fetchData = useCallback(async () => {
    // Reset previous error when starting new fetch
    setError(null);
    setLoading(true);

    try {
      const response = await fetch(url);

      // Check if response is ok (status 200-299)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      // Handle network errors or JSON parsing errors
      setError(err.message || 'An error occurred while fetching data');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [url]);

  // useEffect to trigger fetch when URL changes
  useEffect(() => {
    if (!url) {
      setError('URL is required');
      return;
    }

    fetchData();
  }, [url, fetchData]);

  return { data, loading, error };
};

export default useFetch;
