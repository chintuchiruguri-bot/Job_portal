import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const InterviewContext = createContext(null);

export const useInterviews = () => {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error('useInterviews must be used within InterviewProvider');
  }
  return context;
};

export const InterviewProvider = ({ children }) => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchInterviews();
  }, []);

  const fetchInterviews = useCallback(async () => {
    try {
      setLoading(true);
      const response = await mockFetchInterviewsAPI();
      if (response.success) setInterviews(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const scheduleInterview = useCallback(async (interviewData) => {
    try {
      setLoading(true);
      const response = await mockScheduleInterviewAPI(interviewData);
      if (response.success) {
        setInterviews((prev) => [response.data, ...prev]);
        return { success: true, data: response.data };
      }
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const rescheduleInterview = useCallback(async (interviewId, newDate, newTime) => {
    try {
      setLoading(true);
      const response = await mockRescheduleInterviewAPI(interviewId, newDate, newTime);
      if (response.success) {
        setInterviews((prev) =>
          prev.map((i) =>
            i.id === interviewId ? { ...i, date: newDate, time: newTime } : i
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

  const cancelInterview = useCallback(async (interviewId) => {
    try {
      setLoading(true);
      const response = await mockCancelInterviewAPI(interviewId);
      if (response.success) {
        setInterviews((prev) =>
          prev.map((i) => (i.id === interviewId ? { ...i, status: 'cancelled' } : i))
        );
        return { success: true };
      }
    } catch (err) {
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const addFeedback = useCallback(async (interviewId, feedbackData) => {
    try {
      setLoading(true);
      const response = await mockAddFeedbackAPI(interviewId, feedbackData);
      if (response.success) {
        setInterviews((prev) =>
          prev.map((i) =>
            i.id === interviewId ? { ...i, feedback: response.data } : i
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

  const value = {
    interviews,
    loading,
    error,
    fetchInterviews,
    scheduleInterview,
    rescheduleInterview,
    cancelInterview,
    addFeedback,
    stats: {
      total: interviews.length,
      scheduled: interviews.filter((i) => i.status === 'scheduled').length,
      completed: interviews.filter((i) => i.status === 'completed').length,
      cancelled: interviews.filter((i) => i.status === 'cancelled').length,
    },
  };

  return <InterviewContext.Provider value={value}>{children}</InterviewContext.Provider>;
};

const mockFetchInterviewsAPI = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: [
          {
            id: 1,
            candidateName: 'Sarah Johnson',
            jobTitle: 'Senior Frontend Developer',
            date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
            time: '14:00',
            status: 'scheduled',
          },
        ],
      });
    }, 800);
  });
};

const mockScheduleInterviewAPI = async (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: { id: Date.now(), ...data, status: 'scheduled' },
      });
    }, 1000);
  });
};

const mockRescheduleInterviewAPI = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 800);
  });
};

const mockCancelInterviewAPI = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 500);
  });
};

const mockAddFeedbackAPI = async (interviewId, feedbackData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: feedbackData });
    }, 800);
  });
};

export default InterviewContext;