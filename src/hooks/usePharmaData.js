import { useQuery } from '@tanstack/react-query';
import { loadExcelData } from '../services/dataService';

/**
 * Custom hook to fetch pharmaceutical data from Excel file
 * Uses React Query for caching and state management
 */
export const usePharmaData = () => {
  return useQuery({
    queryKey: ['pharmaData'],
    queryFn: loadExcelData,
    staleTime: 5 * 60 * 1000, // Data is fresh for 5 minutes
    cacheTime: 10 * 60 * 1000, // Cache for 10 minutes
    retry: 2, // Retry 2 times on failure
    refetchOnWindowFocus: false, // Don't refetch on window focus
  });
};

