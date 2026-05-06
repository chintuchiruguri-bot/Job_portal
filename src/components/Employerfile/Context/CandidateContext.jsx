import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CandidateContext = createContext(null);

export const useCandidates = () => {
  const context = useContext(CandidateContext);
  if (!context) {
    throw new Error('useCandidates must be used within CandidateProvider');
  }
  return context;
};

export const CandidateProvider = ({ children }) => {
  const [candidates, setCandidates] = useState([]);
  const [filteredCandidates, setFilteredCandidates] = useState([]);
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    job: 'all',
    matchScore: 'all',
    search: '',
  });

  useEffect(() => {
    fetchCandidates();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [candidates, filters]);

  const fetchCandidates = useCallback(async () => {
    try {
      setLoading(true);
      const response = await mockFetchCandidatesAPI();
      if (response.success) setCandidates(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateStatus = useCallback(async (candidateId, newStatus) => {
    try {
      setLoading(true);
      const response = await mockUpdateStatusAPI(candidateId, newStatus);
      if (response.success) {
        setCandidates((prev) =>
          prev.map((c) => (c.id === candidateId ? { ...c, status: newStatus } : c))
        );
        return { success: true };
      }
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const bulkUpdateStatus = useCallback(async (candidateIds, newStatus) => {
    try {
      setLoading(true);
      const response = await mockBulkUpdateStatusAPI(candidateIds, newStatus);
      if (response.success) {
        setCandidates((prev) =>
          prev.map((c) =>
            candidateIds.includes(c.id) ? { ...c, status: newStatus } : c
          )
        );
        return { success: true };
      }
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleSelection = useCallback((candidateId) => {
    setSelectedCandidates((prev) =>
      prev.includes(candidateId)
        ? prev.filter((id) => id !== candidateId)
        : [...prev, candidateId]
    );
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedCandidates([]);
  }, []);

  const applyFilters = useCallback(() => {
    let filtered = [...candidates];

    if (filters.status !== 'all') {
      filtered = filtered.filter((c) => c.status === filters.status);
    }

    if (filters.job !== 'all') {
      filtered = filtered.filter((c) => c.jobId === parseInt(filters.job));
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(searchLower) ||
          c.email.toLowerCase().includes(searchLower)
      );
    }

    setFilteredCandidates(filtered);
  }, [candidates, filters]);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const value = {
    candidates: filteredCandidates,
    allCandidates: candidates,
    selectedCandidates,
    loading,
    error,
    filters,
    fetchCandidates,
    updateStatus,
    bulkUpdateStatus,
    toggleSelection,
    clearSelection,
    updateFilters,
    stats: {
      total: candidates.length,
      applied: candidates.filter((c) => c.status === 'applied').length,
      screening: candidates.filter((c) => c.status === 'screening').length,
      interview: candidates.filter((c) => c.status === 'interview').length,
    },
  };

  return <CandidateContext.Provider value={value}>{children}</CandidateContext.Provider>;
};

const mockFetchCandidatesAPI = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: [
          {
            id: 1,
            name: 'Sarah Johnson',
            email: 'sarah.j@email.com',
            jobId: 1,
            status: 'interview',
            matchScore: 92,
          },
        ],
      });
    }, 800);
  });
};

const mockUpdateStatusAPI = async (candidateId, newStatus) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 500);
  });
};

const mockBulkUpdateStatusAPI = async (candidateIds, newStatus) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 800);
  });
};

export default CandidateContext;