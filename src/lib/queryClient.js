import { QueryClient } from "@tanstack/react-query";

const defaultQueryOptions = {
  queries: {
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
  },
};

export const queryClient = new QueryClient({
  defaultOptions: defaultQueryOptions,
});

// Default fetcher for react-query
const defaultFetcher = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Set up default query function
queryClient.setQueryDefaults([""], {
  queryFn: ({ queryKey }) => defaultFetcher(queryKey[0]),
});

// API request helper for mutations
export const apiRequest = async (url, options = {}) => {
  const config = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  const response = await fetch(url, config);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  return response.json();
};