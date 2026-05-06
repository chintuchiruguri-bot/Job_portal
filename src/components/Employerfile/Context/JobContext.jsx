import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

/**
 * JobContext - Global Jobs State Management
 * 
 * Provides jobs data and operations to all components.
 * Manages job listings, filters, and job-related actions.
 * 
 * Usage:
 * import { useJobs } from './context/JobContext';
 * const { jobs, createJob, updateJob } = useJobs();
 */

const JobContext = createContext(null);

export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJobs must be used within JobProvider');
  }
  return context;
};

export const JobProvider = ({ children }) => {
  // State
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    type: 'all',
    location: 'all',
    department: 'all',
    search: '',
  });
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  // Fetch jobs on mount
  useEffect(() => {
    fetchJobs();
  }, []);

  // Apply filters when jobs or filters change
  useEffect(() => {
    applyFilters();
  }, [jobs, filters, sortBy, sortOrder]);

  // Fetch all jobs
  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Call job service (replace with real API)
      const response = await mockFetchJobsAPI();

      if (response.success) {
        setJobs(response.data);
      } else {
        throw new Error(response.message || 'Failed to fetch jobs');
      }
    } catch (err) {
      setError(err.message);
      console.error('Fetch jobs error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Create new job
  const createJob = useCallback(async (jobData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await mockCreateJobAPI(jobData);

      if (response.success) {
        setJobs((prev) => [response.data, ...prev]);
        return { success: true, data: response.data };
      } else {
        throw new Error(response.message || 'Failed to create job');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  // Update existing job
  const updateJob = useCallback(async (jobId, updates) => {
    try {
      setLoading(true);
      setError(null);

      const response = await mockUpdateJobAPI(jobId, updates);

      if (response.success) {
        setJobs((prev) =>
          prev.map((job) => (job.id === jobId ? { ...job, ...updates } : job))
        );
        return { success: true, data: response.data };
      } else {
        throw new Error(response.message || 'Failed to update job');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete job
  const deleteJob = useCallback(async (jobId) => {
    try {
      setLoading(true);
      setError(null);

      const response = await mockDeleteJobAPI(jobId);

      if (response.success) {
        setJobs((prev) => prev.filter((job) => job.id !== jobId));
        return { success: true };
      } else {
        throw new Error(response.message || 'Failed to delete job');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  // Get single job by ID
  const getJobById = useCallback(
    (jobId) => {
      return jobs.find((job) => job.id === parseInt(jobId));
    },
    [jobs]
  );

  // Update job status
  const updateJobStatus = useCallback(
    async (jobId, newStatus) => {
      return updateJob(jobId, { status: newStatus });
    },
    [updateJob]
  );

  // Duplicate job
  const duplicateJob = useCallback(
    async (jobId) => {
      const job = getJobById(jobId);
      if (!job) return { success: false, error: 'Job not found' };

      const duplicatedJob = {
        ...job,
        title: `${job.title} (Copy)`,
        status: 'draft',
        applicationsCount: 0,
      };

      return createJob(duplicatedJob);
    },
    [getJobById, createJob]
  );

  // Apply filters and sorting
  const applyFilters = useCallback(() => {
    let filtered = [...jobs];

    // Status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter((job) => job.status === filters.status);
    }

    // Type filter
    if (filters.type !== 'all') {
      filtered = filtered.filter((job) => job.type === filters.type);
    }

    // Location filter
    if (filters.location !== 'all') {
      filtered = filtered.filter((job) => job.location === filters.location);
    }

    // Department filter
    if (filters.department !== 'all') {
      filtered = filtered.filter((job) => job.department === filters.department);
    }

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(searchLower) ||
          job.department.toLowerCase().includes(searchLower) ||
          job.location.toLowerCase().includes(searchLower)
      );
    }

    // Sorting
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'applicants':
          comparison = a.applicationsCount - b.applicationsCount;
          break;
        case 'date':
        default:
          comparison = new Date(a.postedDate) - new Date(b.postedDate);
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    setFilteredJobs(filtered);
  }, [jobs, filters, sortBy, sortOrder]);

  // Update filters
  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  // Reset filters
  const resetFilters = useCallback(() => {
    setFilters({
      status: 'all',
      type: 'all',
      location: 'all',
      department: 'all',
      search: '',
    });
  }, []);

  // Get jobs by status
  const getJobsByStatus = useCallback(
    (status) => {
      return jobs.filter((job) => job.status === status);
    },
    [jobs]
  );

  // Get job statistics
  const getJobStats = useCallback(() => {
    return {
      total: jobs.length,
      active: jobs.filter((j) => j.status === 'active').length,
      draft: jobs.filter((j) => j.status === 'draft').length,
      closed: jobs.filter((j) => j.status === 'closed').length,
      totalApplications: jobs.reduce((sum, j) => sum + j.applicationsCount, 0),
      averageApplications: Math.round(
        jobs.reduce((sum, j) => sum + j.applicationsCount, 0) / jobs.length || 0
      ),
    };
  }, [jobs]);

  const value = {
    // State
    jobs: filteredJobs,
    allJobs: jobs,
    loading,
    error,
    filters,
    sortBy,
    sortOrder,

    // Methods
    fetchJobs,
    createJob,
    updateJob,
    deleteJob,
    getJobById,
    updateJobStatus,
    duplicateJob,
    updateFilters,
    resetFilters,
    setSortBy,
    setSortOrder,
    getJobsByStatus,

    // Computed
    stats: getJobStats(),
    hasJobs: jobs.length > 0,
    filteredCount: filteredJobs.length,
  };

  return <JobContext.Provider value={value}>{children}</JobContext.Provider>;
};

// ============================================
// Mock API Functions
// ============================================

const mockFetchJobsAPI = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: [
          {
            id: 1,
            title: 'Senior Frontend Developer',
            department: 'Engineering',
            location: 'San Francisco, CA',
            type: 'Full-time',
            status: 'active',
            postedDate: new Date('2024-11-01'),
            salary: '$120,000 - $160,000',
            applicationsCount: 45,
          },
          {
            id: 2,
            title: 'Product Manager',
            department: 'Product',
            location: 'Remote',
            type: 'Full-time',
            status: 'active',
            postedDate: new Date('2024-11-05'),
            salary: '$130,000 - $170,000',
            applicationsCount: 32,
          },
        ],
      });
    }, 800);
  });
};

const mockCreateJobAPI = async (jobData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: {
          id: Date.now(),
          ...jobData,
          postedDate: new Date(),
          applicationsCount: 0,
        },
      });
    }, 1000);
  });
};

const mockUpdateJobAPI = async (jobId, updates) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: { id: jobId, ...updates } });
    }, 800);
  });
};

const mockDeleteJobAPI = async (jobId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 500);
  });
};

export default JobContext;