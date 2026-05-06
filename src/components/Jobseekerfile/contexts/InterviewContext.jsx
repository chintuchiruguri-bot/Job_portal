import React, { createContext, useState } from 'react';

import { Stack } from '@mui/material';
export const InterviewContext = createContext({
  interviewNotifications: [],
  addNotification: () => {},
  removeNotification: () => {},
  updateNotification: () => {}
});

// Already replaced in previous edit

export const InterviewProvider = ({ children }) => {
  const [interviewNotifications, setInterviewNotifications] = useState([
    {
      id: 1,
      company: "Google",
      position: "Senior Frontend Developer",
      status: "selected",
      message: "Congratulations! You've been selected for the next round.",
      time: "2 hours ago",
      date: "Nov 2, 2025",
      type: "Technical Interview"
    },
    {
      id: 2,
      company: "Microsoft",
      position: "Full Stack Engineer",
      status: "rejected",
      message: "Thank you for your interest. We've decided to move forward with other candidates.",
      time: "1 day ago",
      date: "Oct 29, 2025",
      type: "Final Interview"
    },
    {
      id: 3,
      company: "Amazon",
      position: "React Developer",
      status: "pending",
      message: "Your application is under review. We'll update you soon.",
      time: "3 hours ago",
      date: "Nov 1, 2025",
      type: "Initial Screening"
    },
    {
      id: 4,
      company: "Meta",
      position: "UI/UX Designer",
      status: "selected",
      message: "You've been shortlisted for the design challenge round.",
      time: "5 hours ago",
      date: "Nov 1, 2025",
      type: "Portfolio Review"
    }
  ]);

  const addNotification = (notification) => {
    setInterviewNotifications(prev => [...prev, notification]);
  };

  const removeNotification = (id) => {
    setInterviewNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const updateNotification = (id, updates) => {
    setInterviewNotifications(prev => prev.map(notif => 
      notif.id === id ? { ...notif, ...updates } : notif
    ));
  };

  return (
    <InterviewContext.Provider value={{
      interviewNotifications,
      addNotification,
      removeNotification,
      updateNotification
    }}>
      {children}
    </InterviewContext.Provider>
  );
};