import React, { createContext, useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
    membership: 'Premium Member',
    stats: {
      applicationsSent: 250,
      aiInterviews: 42,
      responseRate: 68,
      savedJobs: 0,
      skillMatch: 58,
      aiResumeScore: 92,
      interviewSuccess: 74,
      profileViews: 1284,
    },
    profileStrength: 56,
  });

  // Sample saved jobs (used as initial seed if none in localStorage)
  const sampleSavedJobs = [
    {
      id: 'adobe-senior-ui-developer',
      company: 'Adobe',
      position: 'Senior UI Developer',
      location: 'San Jose, CA',
      salary: '$130K - $170K',
      type: 'Full-time',
      deadline: '5 days left',
      status: 'Active',
      tags: ['Remote', 'Senior Level'],
      matchScore: 92,
      savedDate: '2 days ago'
    },
    {
      id: 'twitter-frontend-engineer',
      company: 'Twitter',
      position: 'Frontend Engineer',
      location: 'San Francisco, CA',
      salary: '$140K - $180K',
      type: 'Full-time',
      deadline: '3 days left',
      status: 'Urgent',
      tags: ['Hybrid', 'Mid-Senior Level'],
      matchScore: 88,
      savedDate: '1 week ago'
    },
    {
      id: 'linkedin-react-developer',
      company: 'LinkedIn',
      position: 'React Developer',
      location: 'Sunnyvale, CA',
      salary: '$125K - $165K',
      type: 'Full-time',
      deadline: '1 week left',
      status: 'Active',
      tags: ['Onsite', 'Mid Level'],
      matchScore: 95,
      savedDate: '3 days ago'
    }
  ];

  // Initialize savedJobs from localStorage if present, else use sample seed
  const _persisted = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('savedJobs') || 'null') : null;
  const initialSaved = _persisted && Array.isArray(_persisted) ? _persisted : sampleSavedJobs;

  // Shared list of saved jobs across the app
  const [savedJobs, setSavedJobs] = useState(initialSaved);

  // keep user.stats.savedJobs in sync and persist savedJobs to localStorage
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
      }
    } catch (e) {
      // ignore localStorage errors
    }
    setUser((u) => ({ ...u, stats: { ...u.stats, savedJobs: savedJobs.length } }));
  }, [savedJobs]);

  const addSavedJob = (job) => {
    setSavedJobs((prev) => {
      // prevent duplicates by id or unique position+company
      const exists = prev.some((j) => j.id && job.id ? j.id === job.id : (j.position === job.position && j.company === job.company));
      if (exists) return prev;
      const next = [job, ...prev];
      // keep stats in sync
      setUser((u) => ({ ...u, stats: { ...u.stats, savedJobs: next.length } }));
      return next;
    });
  };

  const removeSavedJob = (jobIdOrObj) => {
    setSavedJobs((prev) => {
      const next = prev.filter((j) => {
        if (typeof jobIdOrObj === 'object') {
          return !(j.id && jobIdOrObj.id ? j.id === jobIdOrObj.id : (j.position === jobIdOrObj.position && j.company === jobIdOrObj.company));
        }
        return j.id ? j.id !== jobIdOrObj : !(j.position === jobIdOrObj.position && j.company === jobIdOrObj.company);
      });
      setUser((u) => ({ ...u, stats: { ...u.stats, savedJobs: next.length } }));
      return next;
    });
  };

  const isJobSaved = (job) => {
    return savedJobs.some((j) => j.id && job.id ? j.id === job.id : (j.position === job.position && j.company === job.company));
  };

  const updateUser = (updates) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  const value = {
    user,
    updateUser,
    savedJobs,
    addSavedJob,
    removeSavedJob,
    isJobSaved,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

UserProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
