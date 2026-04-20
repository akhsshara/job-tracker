import React, { createContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { fetchMockJobs } from '../services/api';

export const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {
  const [applications, setApplications] = useLocalStorage('smart-job-tracker', []);
  const [hasLoadedMockData, setHasLoadedMockData] = useLocalStorage('mock-data-loaded', false);

  const loadMockData = useCallback(async () => {
    if (!hasLoadedMockData && applications.length === 0) {
      const mockJobs = await fetchMockJobs();
      setApplications(mockJobs);
      setHasLoadedMockData(true);
    }
  }, [applications.length, hasLoadedMockData, setApplications, setHasLoadedMockData]);

  const addApplication = useCallback((app) => {
    setApplications((prev) => [app, ...prev]);
  }, [setApplications]);

  const updateApplication = useCallback((updatedApp) => {
    setApplications((prev) => 
      prev.map((app) => (app.id === updatedApp.id ? updatedApp : app))
    );
  }, [setApplications]);

  const deleteApplication = useCallback((id) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  }, [setApplications]);

  const toggleBookmark = useCallback((id) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, bookmarked: !app.bookmarked } : app
      )
    );
  }, [setApplications]);

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        addApplication,
        updateApplication,
        deleteApplication,
        toggleBookmark,
        loadMockData
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};
