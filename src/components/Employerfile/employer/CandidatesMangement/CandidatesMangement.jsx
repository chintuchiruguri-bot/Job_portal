import React, { useState, useMemo, useCallback } from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Chip,
  Avatar,
  Card,
  CardContent,
  LinearProgress,
  Checkbox,
  Menu,
  MenuItem,
  Divider,
  Tabs,
  Tab,
  Tooltip,
  Badge,
  Select,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Drawer,
  Collapse,
  Alert,
  Snackbar,
  Rating,
  Slider,
  Switch,
  FormControlLabel,
  Paper,
  Fade,
  Zoom,
  Grow,
  Skeleton,
  ToggleButton,
  ToggleButtonGroup,
  Autocomplete,
  Popper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemAvatar,
  ListItemButton,
  Breadcrumbs,
  Link,
  Stack,
  alpha,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';

// ═══════════════════════════════════════════════════════════════════════════════
// KEYFRAME ANIMATIONS
// ═══════════════════════════════════════════════════════════════════════════════

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const fadeInDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const fadeInLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const fadeInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const fadeInScale = keyframes`
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.05);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

const glow = keyframes`
  0%, 100% {
    box-shadow: 0 0 5px rgba(99, 102, 241, 0.5), 0 0 10px rgba(99, 102, 241, 0.3);
  }
  50% {
    box-shadow: 0 0 20px rgba(99, 102, 241, 0.8), 0 0 30px rgba(99, 102, 241, 0.5);
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const slideInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const bounceIn = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  50% {
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

const ripple = keyframes`
  0% {
    transform: scale(0);
    opacity: 1;
  }
  100% {
    transform: scale(4);
    opacity: 0;
  }
`;

const gradientShift = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

const progressAnimation = keyframes`
  from {
    width: 0%;
  }
`;

const countUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
`;

const swing = keyframes`
  20% { transform: rotate(15deg); }
  40% { transform: rotate(-10deg); }
  60% { transform: rotate(5deg); }
  80% { transform: rotate(-5deg); }
  100% { transform: rotate(0deg); }
`;

// ═══════════════════════════════════════════════════════════════════════════════
// DESIGN SYSTEM - COLORS & GRADIENTS
// ═══════════════════════════════════════════════════════════════════════════════

const colors = {
  primary: '#6366f1',
  primaryLight: '#818cf8',
  primaryDark: '#4f46e5',
  secondary: '#8b5cf6',
  secondaryLight: '#a78bfa',
  secondaryDark: '#7c3aed',
  success: '#10b981',
  successLight: '#34d399',
  successDark: '#059669',
  warning: '#f59e0b',
  warningLight: '#fbbf24',
  warningDark: '#d97706',
  error: '#ef4444',
  errorLight: '#f87171',
  errorDark: '#dc2626',
  info: '#06b6d4',
  infoLight: '#22d3ee',
  infoDark: '#0891b2',
  pink: '#ec4899',
  pinkLight: '#f472b6',
  pinkDark: '#db2777',
  orange: '#f97316',
  orangeLight: '#fb923c',
  orangeDark: '#ea580c',
  teal: '#14b8a6',
  tealLight: '#2dd4bf',
  tealDark: '#0d9488',
  indigo: '#6366f1',
  purple: '#a855f7',
  cyan: '#06b6d4',
  lime: '#84cc16',
  amber: '#f59e0b',
  rose: '#f43f5e',
  emerald: '#10b981',
  violet: '#8b5cf6',
  fuchsia: '#d946ef',
  sky: '#0ea5e9',
  slate: '#64748b',
  gray: '#6b7280',
  neutral: '#737373',
  stone: '#78716c',
  zinc: '#71717a',
  dark: '#0f172a',
  darker: '#020617',
  light: '#f8fafc',
  lighter: '#ffffff',
};

const gradients = {
  primary: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
  secondary: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
  success: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
  warning: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
  error: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
  info: 'linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)',
  pink: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
  orange: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)',
  teal: 'linear-gradient(135deg, #14b8a6 0%, #2dd4bf 100%)',
  indigo: 'linear-gradient(135deg, #6366f1 0%, #818cf8 100%)',
  purple: 'linear-gradient(135deg, #a855f7 0%, #c084fc 100%)',
  cyan: 'linear-gradient(135deg, #06b6d4 0%, #67e8f9 100%)',
  hero: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
  dark: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
  glass: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
  mesh: 'radial-gradient(at 40% 20%, hsla(260,80%,60%,0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189,80%,60%,0.3) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(355,80%,60%,0.3) 0px, transparent 50%)',
  aurora: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%)',
  sunset: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  ocean: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  forest: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
  fire: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  ice: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  gold: 'linear-gradient(135deg, #f5af19 0%, #f12711 100%)',
  silver: 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)',
  rose: 'linear-gradient(135deg, #f43f5e 0%, #fb7185 100%)',
  emerald: 'linear-gradient(135deg, #10b981 0%, #6ee7b7 100%)',
};

// ═══════════════════════════════════════════════════════════════════════════════
// MOCK DATA - JOB DETAILS
// ═══════════════════════════════════════════════════════════════════════════════

const mockJobData = {
  id: 'job_001',
  title: 'Senior React Developer',
  department: 'Engineering',
  employmentType: 'Full-time',
  location: 'Bangalore, India',
  locationType: 'Hybrid',
  salary: {
    min: 1500000,
    max: 2500000,
    currency: '₹',
    unit: 'year',
  },
  postedDate: '2025-11-15',
  deadline: '2025-12-15',
  description: 'We are looking for an experienced React developer to join our growing team...',
  requirements: ['React', 'TypeScript', 'Node.js', 'AWS', 'GraphQL'],
  interviewConfig: {
    type: 'auto', // 'auto' or 'manual'
    totalRounds: 3,
    rounds: [
      { id: 1, name: 'Technical Basics', duration: 20, questions: 5, difficulty: 'intermediate' },
      { id: 2, name: 'Problem Solving', duration: 25, questions: 4, difficulty: 'advanced' },
      { id: 3, name: 'System Design', duration: 30, questions: 3, difficulty: 'expert' },
    ],
    timeWindow: 5, // days
    availableHours: { start: '09:00', end: '21:00' },
    passingScore: 70,
    autoShortlistScore: 85,
  },
  stats: {
    totalApplied: 45,
    completed: 28,
    inProgress: 10,
    absent: 4,
    notStarted: 3,
    shortlisted: 5,
    onHold: 2,
    rejected: 2,
    hired: 0,
    pendingReview: 3,
    newToday: 2,
  },
  avgScore: 76,
  topScore: 95,
  completionRate: 62,
};

// ═══════════════════════════════════════════════════════════════════════════════
// MOCK DATA - CANDIDATES
// ═══════════════════════════════════════════════════════════════════════════════

const mockCandidates = [
  {
    id: 'cand_001',
    name: 'Lisa Park',
    email: 'lisa.park@email.com',
    phone: '+91 98765 43210',
    avatar: null,
    location: 'Remote',
    experience: 7,
    experienceLevel: 'Senior',
    currentRole: 'Tech Lead',
    currentCompany: 'Google',
    education: 'M.Tech, IIT Bombay',
    skills: ['React', 'TypeScript', 'Node.js', 'AWS', 'GraphQL', 'Python'],
    matchScore: 95,
    appliedDate: '2025-11-16',
    linkedIn: 'https://linkedin.com/in/lisapark',
    github: 'https://github.com/lisapark',
    portfolio: 'https://lisapark.dev',
    resumeUrl: '/resumes/lisa_park.pdf',
    status: 'shortlisted',
    interviewStatus: 'completed',
    roundsCompleted: 3,
    totalRounds: 3,
    overallScore: 95,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: 92, duration: '15:32', completedAt: '2025-11-21T14:30:00', questions: 5, status: 'completed' },
      { round: 2, name: 'Problem Solving', score: 96, duration: '20:15', completedAt: '2025-11-21T14:50:00', questions: 4, status: 'completed' },
      { round: 3, name: 'System Design', score: 97, duration: '25:48', completedAt: '2025-11-21T15:15:00', questions: 3, status: 'completed' },
    ],
    skillScores: {
      technical: 94,
      communication: 95,
      problemSolving: 98,
      codeQuality: 92,
      systemDesign: 96,
      bestPractices: 93,
    },
    aiInsights: {
      strengths: [
        'Exceptional problem-solving skills with innovative approaches',
        'Excellent communication and articulation',
        'Deep understanding of system architecture',
        'Strong React and TypeScript expertise',
      ],
      improvements: [
        'Could explore more testing frameworks',
        'Consider learning Rust for performance-critical systems',
      ],
      recommendation: 'strong_hire',
      confidence: 95,
    },
    rank: 1,
    tags: ['top_performer', 'senior', 'remote_ok'],
    notes: [],
    salaryExpectation: 2800000,
    noticePeriod: 60,
    availability: '2025-01-15',
  },
  {
    id: 'cand_002',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+91 98765 43211',
    avatar: null,
    location: 'Bangalore, India',
    experience: 5,
    experienceLevel: 'Mid-Senior',
    currentRole: 'Senior Developer',
    currentCompany: 'Microsoft',
    education: 'B.Tech, NIT Trichy',
    skills: ['React', 'Redux', 'TypeScript', 'Node.js', 'MongoDB'],
    matchScore: 92,
    appliedDate: '2025-11-17',
    linkedIn: 'https://linkedin.com/in/johnsmith',
    github: 'https://github.com/johnsmith',
    portfolio: null,
    resumeUrl: '/resumes/john_smith.pdf',
    status: 'shortlisted',
    interviewStatus: 'completed',
    roundsCompleted: 3,
    totalRounds: 3,
    overallScore: 88,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: 85, duration: '18:45', completedAt: '2025-11-22T10:30:00', questions: 5, status: 'completed' },
      { round: 2, name: 'Problem Solving', score: 90, duration: '22:30', completedAt: '2025-11-22T10:55:00', questions: 4, status: 'completed' },
      { round: 3, name: 'System Design', score: 89, duration: '28:15', completedAt: '2025-11-22T11:25:00', questions: 3, status: 'completed' },
    ],
    skillScores: {
      technical: 85,
      communication: 88,
      problemSolving: 92,
      codeQuality: 86,
      systemDesign: 89,
      bestPractices: 87,
    },
    aiInsights: {
      strengths: [
        'Strong React fundamentals',
        'Good problem-solving approach',
        'Clear communication style',
      ],
      improvements: [
        'Could improve system design knowledge',
        'Consider exploring more cloud services',
      ],
      recommendation: 'hire',
      confidence: 88,
    },
    rank: 3,
    tags: ['experienced', 'bangalore_local'],
    notes: [],
    salaryExpectation: 2200000,
    noticePeriod: 45,
    availability: '2025-01-01',
  },
  {
    id: 'cand_003',
    name: 'Sarah Lee',
    email: 'sarah.lee@email.com',
    phone: '+91 98765 43212',
    avatar: null,
    location: 'Mumbai, India',
    experience: 4,
    experienceLevel: 'Mid-Level',
    currentRole: 'Frontend Developer',
    currentCompany: 'Flipkart',
    education: 'B.Tech, VJTI Mumbai',
    skills: ['React', 'JavaScript', 'CSS', 'HTML', 'Redux'],
    matchScore: 88,
    appliedDate: '2025-11-18',
    linkedIn: 'https://linkedin.com/in/sarahlee',
    github: 'https://github.com/sarahlee',
    portfolio: 'https://sarahlee.design',
    resumeUrl: '/resumes/sarah_lee.pdf',
    status: 'pending_review',
    interviewStatus: 'completed',
    roundsCompleted: 3,
    totalRounds: 3,
    overallScore: 75,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: 72, duration: '19:20', completedAt: '2025-11-23T09:30:00', questions: 5, status: 'completed' },
      { round: 2, name: 'Problem Solving', score: 78, duration: '24:10', completedAt: '2025-11-23T09:55:00', questions: 4, status: 'completed' },
      { round: 3, name: 'System Design', score: 75, duration: '29:45', completedAt: '2025-11-23T10:25:00', questions: 3, status: 'completed' },
    ],
    skillScores: {
      technical: 72,
      communication: 80,
      problemSolving: 78,
      codeQuality: 74,
      systemDesign: 70,
      bestPractices: 75,
    },
    aiInsights: {
      strengths: [
        'Good communication skills',
        'Solid React basics',
        'Quick learner',
      ],
      improvements: [
        'System design needs improvement',
        'Should learn TypeScript',
        'Backend knowledge is limited',
      ],
      recommendation: 'maybe',
      confidence: 72,
    },
    rank: 12,
    tags: ['potential', 'relocatable'],
    notes: [],
    salaryExpectation: 1800000,
    noticePeriod: 30,
    availability: '2025-01-01',
  },
  {
    id: 'cand_004',
    name: 'Mike Brown',
    email: 'mike.brown@email.com',
    phone: '+91 98765 43213',
    avatar: null,
    location: 'Delhi, India',
    experience: 6,
    experienceLevel: 'Senior',
    currentRole: 'Lead Developer',
    currentCompany: 'Amazon',
    education: 'M.Tech, IIT Delhi',
    skills: ['React', 'Node.js', 'Python', 'AWS', 'Docker'],
    matchScore: 85,
    appliedDate: '2025-11-19',
    linkedIn: 'https://linkedin.com/in/mikebrown',
    github: 'https://github.com/mikebrown',
    portfolio: null,
    resumeUrl: '/resumes/mike_brown.pdf',
    status: 'active',
    interviewStatus: 'in_progress',
    roundsCompleted: 2,
    totalRounds: 3,
    overallScore: 70,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: 68, duration: '17:30', completedAt: '2025-11-25T14:00:00', questions: 5, status: 'completed' },
      { round: 2, name: 'Problem Solving', score: 72, duration: '21:45', completedAt: '2025-11-25T14:25:00', questions: 4, status: 'completed' },
      { round: 3, name: 'System Design', score: null, duration: null, completedAt: null, questions: 3, status: 'pending' },
    ],
    skillScores: {
      technical: 68,
      communication: 75,
      problemSolving: 72,
      codeQuality: 65,
      systemDesign: null,
      bestPractices: 70,
    },
    aiInsights: {
      strengths: [
        'Good AWS experience',
        'Experience with large-scale systems',
      ],
      improvements: [
        'React skills need updating',
        'Code quality could be better',
      ],
      recommendation: null,
      confidence: null,
    },
    rank: 18,
    tags: ['in_progress'],
    notes: [],
    salaryExpectation: 2400000,
    noticePeriod: 90,
    availability: '2025-02-01',
    interviewDeadline: '2025-11-28',
  },
  {
    id: 'cand_005',
    name: 'Emily Chen',
    email: 'emily.chen@email.com',
    phone: '+91 98765 43214',
    avatar: null,
    location: 'Pune, India',
    experience: 3,
    experienceLevel: 'Mid-Level',
    currentRole: 'Software Engineer',
    currentCompany: 'Infosys',
    education: 'B.E., Pune University',
    skills: ['React', 'JavaScript', 'Java', 'Spring Boot'],
    matchScore: 78,
    appliedDate: '2025-11-20',
    linkedIn: 'https://linkedin.com/in/emilychen',
    github: 'https://github.com/emilychen',
    portfolio: null,
    resumeUrl: '/resumes/emily_chen.pdf',
    status: 'absent',
    interviewStatus: 'absent',
    roundsCompleted: 0,
    totalRounds: 3,
    overallScore: null,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: null, duration: null, completedAt: null, questions: 5, status: 'missed' },
      { round: 2, name: 'Problem Solving', score: null, duration: null, completedAt: null, questions: 4, status: 'pending' },
      { round: 3, name: 'System Design', score: null, duration: null, completedAt: null, questions: 3, status: 'pending' },
    ],
    skillScores: null,
    aiInsights: null,
    rank: null,
    tags: ['absent', 're_invite'],
    notes: [{ id: 1, text: 'Candidate missed deadline - may need to re-invite', createdAt: '2025-11-26', author: 'HR Admin' }],
    salaryExpectation: 1500000,
    noticePeriod: 30,
    availability: '2025-01-15',
  },
  {
    id: 'cand_006',
    name: 'David Kim',
    email: 'david.kim@email.com',
    phone: '+91 98765 43215',
    avatar: null,
    location: 'Hyderabad, India',
    experience: 2,
    experienceLevel: 'Junior',
    currentRole: 'Junior Developer',
    currentCompany: 'TCS',
    education: 'B.Tech, JNTU Hyderabad',
    skills: ['React', 'JavaScript', 'HTML', 'CSS'],
    matchScore: 70,
    appliedDate: '2025-11-20',
    linkedIn: 'https://linkedin.com/in/davidkim',
    github: 'https://github.com/davidkim',
    portfolio: null,
    resumeUrl: '/resumes/david_kim.pdf',
    status: 'rejected',
    interviewStatus: 'completed',
    roundsCompleted: 3,
    totalRounds: 3,
    overallScore: 52,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: 48, duration: '20:00', completedAt: '2025-11-20T11:00:00', questions: 5, status: 'completed' },
      { round: 2, name: 'Problem Solving', score: 55, duration: '25:00', completedAt: '2025-11-20T11:30:00', questions: 4, status: 'completed' },
      { round: 3, name: 'System Design', score: 53, duration: '30:00', completedAt: '2025-11-20T12:00:00', questions: 3, status: 'completed' },
    ],
    skillScores: {
      technical: 45,
      communication: 60,
      problemSolving: 52,
      codeQuality: 48,
      systemDesign: 42,
      bestPractices: 50,
    },
    aiInsights: {
      strengths: [
        'Good communication',
        'Eager to learn',
      ],
      improvements: [
        'Technical skills need significant improvement',
        'Limited practical experience',
        'System design knowledge is lacking',
      ],
      recommendation: 'no_hire',
      confidence: 85,
    },
    rank: 27,
    tags: ['rejected', 'junior'],
    notes: [{ id: 1, text: 'Score below threshold - rejected', createdAt: '2025-11-21', author: 'System' }],
    salaryExpectation: 1000000,
    noticePeriod: 15,
    availability: 'Immediate',
    rejectionReason: 'Below minimum score threshold',
  },
  {
    id: 'cand_007',
    name: 'Tom Wilson',
    email: 'tom.wilson@email.com',
    phone: '+91 98765 43216',
    avatar: null,
    location: 'Chennai, India',
    experience: 6,
    experienceLevel: 'Senior',
    currentRole: 'Senior Engineer',
    currentCompany: 'Zoho',
    education: 'M.Sc., Anna University',
    skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis'],
    matchScore: 90,
    appliedDate: '2025-11-18',
    linkedIn: 'https://linkedin.com/in/tomwilson',
    github: 'https://github.com/tomwilson',
    portfolio: 'https://tomwilson.dev',
    resumeUrl: '/resumes/tom_wilson.pdf',
    status: 'pending_review',
    interviewStatus: 'completed',
    roundsCompleted: 3,
    totalRounds: 3,
    overallScore: 92,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: 88, duration: '16:20', completedAt: '2025-11-24T10:00:00', questions: 5, status: 'completed' },
      { round: 2, name: 'Problem Solving', score: 94, duration: '19:45', completedAt: '2025-11-24T10:25:00', questions: 4, status: 'completed' },
      { round: 3, name: 'System Design', score: 94, duration: '26:30', completedAt: '2025-11-24T10:55:00', questions: 3, status: 'completed' },
    ],
    skillScores: {
      technical: 90,
      communication: 92,
      problemSolving: 96,
      codeQuality: 88,
      systemDesign: 94,
      bestPractices: 90,
    },
    aiInsights: {
      strengths: [
        'Excellent system design skills',
        'Strong problem-solving abilities',
        'Great communication',
        'Deep TypeScript knowledge',
      ],
      improvements: [
        'Could explore more cloud platforms beyond AWS',
      ],
      recommendation: 'strong_hire',
      confidence: 92,
    },
    rank: 2,
    tags: ['top_performer', 'senior'],
    notes: [],
    salaryExpectation: 2500000,
    noticePeriod: 30,
    availability: '2025-01-01',
  },
  {
    id: 'cand_008',
    name: 'Amy Zhang',
    email: 'amy.zhang@email.com',
    phone: '+91 98765 43217',
    avatar: null,
    location: 'Gurgaon, India',
    experience: 4,
    experienceLevel: 'Mid-Level',
    currentRole: 'Frontend Engineer',
    currentCompany: 'Paytm',
    education: 'B.Tech, DTU Delhi',
    skills: ['React', 'Vue.js', 'JavaScript', 'Tailwind CSS'],
    matchScore: 82,
    appliedDate: '2025-11-21',
    linkedIn: 'https://linkedin.com/in/amyzhang',
    github: 'https://github.com/amyzhang',
    portfolio: null,
    resumeUrl: '/resumes/amy_zhang.pdf',
    status: 'active',
    interviewStatus: 'not_started',
    roundsCompleted: 0,
    totalRounds: 3,
    overallScore: null,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: null, duration: null, completedAt: null, questions: 5, status: 'pending' },
      { round: 2, name: 'Problem Solving', score: null, duration: null, completedAt: null, questions: 4, status: 'pending' },
      { round: 3, name: 'System Design', score: null, duration: null, completedAt: null, questions: 3, status: 'pending' },
    ],
    skillScores: null,
    aiInsights: null,
    rank: null,
    tags: ['new'],
    notes: [],
    salaryExpectation: 1900000,
    noticePeriod: 60,
    availability: '2025-02-01',
    interviewDeadline: '2025-11-30',
  },
  {
    id: 'cand_009',
    name: 'Ryan Garcia',
    email: 'ryan.garcia@email.com',
    phone: '+91 98765 43218',
    avatar: null,
    location: 'Noida, India',
    experience: 5,
    experienceLevel: 'Mid-Senior',
    currentRole: 'Full Stack Developer',
    currentCompany: 'HCL',
    education: 'MCA, Amity University',
    skills: ['React', 'Angular', 'Node.js', 'MongoDB', 'Express'],
    matchScore: 86,
    appliedDate: '2025-11-22',
    linkedIn: 'https://linkedin.com/in/ryangarcia',
    github: 'https://github.com/ryangarcia',
    portfolio: null,
    resumeUrl: '/resumes/ryan_garcia.pdf',
    status: 'on_hold',
    interviewStatus: 'completed',
    roundsCompleted: 3,
    totalRounds: 3,
    overallScore: 72,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: 70, duration: '18:50', completedAt: '2025-11-26T15:00:00', questions: 5, status: 'completed' },
      { round: 2, name: 'Problem Solving', score: 74, duration: '23:20', completedAt: '2025-11-26T15:30:00', questions: 4, status: 'completed' },
      { round: 3, name: 'System Design', score: 72, duration: '28:40', completedAt: '2025-11-26T16:00:00', questions: 3, status: 'completed' },
    ],
    skillScores: {
      technical: 70,
      communication: 78,
      problemSolving: 74,
      codeQuality: 68,
      systemDesign: 72,
      bestPractices: 70,
    },
    aiInsights: {
      strengths: [
        'Full stack experience',
        'Good communication',
      ],
      improvements: [
        'React skills need improvement',
        'Should focus more on frontend',
      ],
      recommendation: 'maybe',
      confidence: 70,
    },
    rank: 15,
    tags: ['on_hold', 'full_stack'],
    notes: [{ id: 1, text: 'Put on hold - reviewing other candidates first', createdAt: '2025-11-27', author: 'HR Admin' }],
    salaryExpectation: 2000000,
    noticePeriod: 45,
    availability: '2025-01-15',
    holdReason: 'Reviewing other candidates',
    holdReviewDate: '2025-12-05',
  },
  {
    id: 'cand_010',
    name: 'Emma Wilson',
    email: 'emma.wilson@email.com',
    phone: '+91 98765 43219',
    avatar: null,
    location: 'Kolkata, India',
    experience: 4,
    experienceLevel: 'Mid-Level',
    currentRole: 'React Developer',
    currentCompany: 'Cognizant',
    education: 'B.Tech, Jadavpur University',
    skills: ['React', 'Redux', 'JavaScript', 'Jest', 'Cypress'],
    matchScore: 84,
    appliedDate: '2025-11-19',
    linkedIn: 'https://linkedin.com/in/emmawilson',
    github: 'https://github.com/emmawilson',
    portfolio: null,
    resumeUrl: '/resumes/emma_wilson.pdf',
    status: 'shortlisted',
    interviewStatus: 'completed',
    roundsCompleted: 3,
    totalRounds: 3,
    overallScore: 87,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: 84, duration: '17:15', completedAt: '2025-11-23T14:00:00', questions: 5, status: 'completed' },
      { round: 2, name: 'Problem Solving', score: 88, duration: '21:30', completedAt: '2025-11-23T14:30:00', questions: 4, status: 'completed' },
      { round: 3, name: 'System Design', score: 89, duration: '27:00', completedAt: '2025-11-23T15:00:00', questions: 3, status: 'completed' },
    ],
    skillScores: {
      technical: 84,
      communication: 86,
      problemSolving: 88,
      codeQuality: 90,
      systemDesign: 85,
      bestPractices: 88,
    },
    aiInsights: {
      strengths: [
        'Excellent testing knowledge',
        'Strong code quality',
        'Good React fundamentals',
      ],
      improvements: [
        'Could improve system design',
        'Backend experience is limited',
      ],
      recommendation: 'hire',
      confidence: 86,
    },
    rank: 4,
    tags: ['shortlisted', 'testing_expert'],
    notes: [],
    salaryExpectation: 2100000,
    noticePeriod: 60,
    availability: '2025-01-15',
  },
  {
    id: 'cand_011',
    name: 'Chris Anderson',
    email: 'chris.anderson@email.com',
    phone: '+91 98765 43220',
    avatar: null,
    location: 'Ahmedabad, India',
    experience: 3,
    experienceLevel: 'Mid-Level',
    currentRole: 'Software Developer',
    currentCompany: 'Wipro',
    education: 'B.Tech, DAIICT',
    skills: ['React', 'JavaScript', 'Python', 'Django'],
    matchScore: 75,
    appliedDate: '2025-11-23',
    linkedIn: 'https://linkedin.com/in/chrisanderson',
    github: 'https://github.com/chrisanderson',
    portfolio: null,
    resumeUrl: '/resumes/chris_anderson.pdf',
    status: 'active',
    interviewStatus: 'in_progress',
    roundsCompleted: 2,
    totalRounds: 3,
    overallScore: 72,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: 70, duration: '19:30', completedAt: '2025-11-27T10:00:00', questions: 5, status: 'completed' },
      { round: 2, name: 'Problem Solving', score: 74, duration: '24:00', completedAt: '2025-11-27T10:30:00', questions: 4, status: 'completed' },
      { round: 3, name: 'System Design', score: null, duration: null, completedAt: null, questions: 3, status: 'pending' },
    ],
    skillScores: {
      technical: 70,
      communication: 76,
      problemSolving: 74,
      codeQuality: 68,
      systemDesign: null,
      bestPractices: 72,
    },
    aiInsights: null,
    rank: 16,
    tags: ['in_progress'],
    notes: [],
    salaryExpectation: 1600000,
    noticePeriod: 30,
    availability: '2025-01-01',
    interviewDeadline: '2025-11-29',
  },
  {
    id: 'cand_012',
    name: 'Alex Turner',
    email: 'alex.turner@email.com',
    phone: '+91 98765 43221',
    avatar: null,
    location: 'Jaipur, India',
    experience: 1,
    experienceLevel: 'Fresher',
    currentRole: 'Trainee Developer',
    currentCompany: 'Tech Mahindra',
    education: 'B.Tech, MBM Jodhpur',
    skills: ['React', 'JavaScript', 'HTML', 'CSS'],
    matchScore: 65,
    appliedDate: '2025-11-24',
    linkedIn: 'https://linkedin.com/in/alexturner',
    github: 'https://github.com/alexturner',
    portfolio: null,
    resumeUrl: '/resumes/alex_turner.pdf',
    status: 'rejected',
    interviewStatus: 'completed',
    roundsCompleted: 3,
    totalRounds: 3,
    overallScore: 45,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: 42, duration: '20:00', completedAt: '2025-11-25T09:00:00', questions: 5, status: 'completed' },
      { round: 2, name: 'Problem Solving', score: 48, duration: '25:00', completedAt: '2025-11-25T09:30:00', questions: 4, status: 'completed' },
      { round: 3, name: 'System Design', score: 45, duration: '30:00', completedAt: '2025-11-25T10:00:00', questions: 3, status: 'completed' },
    ],
    skillScores: {
      technical: 40,
      communication: 55,
      problemSolving: 48,
      codeQuality: 42,
      systemDesign: 38,
      bestPractices: 45,
    },
    aiInsights: {
      strengths: [
        'Enthusiastic learner',
        'Good attitude',
      ],
      improvements: [
        'Needs significant technical improvement',
        'Limited practical experience',
        'Not ready for senior role',
      ],
      recommendation: 'no_hire',
      confidence: 90,
    },
    rank: 28,
    tags: ['rejected', 'fresher'],
    notes: [],
    salaryExpectation: 800000,
    noticePeriod: 15,
    availability: 'Immediate',
    rejectionReason: 'Experience level too junior for role',
  },
  {
    id: 'cand_013',
    name: 'Peter Scott',
    email: 'peter.scott@email.com',
    phone: '+91 98765 43222',
    avatar: null,
    location: 'Lucknow, India',
    experience: 4,
    experienceLevel: 'Mid-Level',
    currentRole: 'Frontend Developer',
    currentCompany: 'Mindtree',
    education: 'MCA, Lucknow University',
    skills: ['React', 'Angular', 'Vue.js', 'JavaScript'],
    matchScore: 80,
    appliedDate: '2025-11-22',
    linkedIn: 'https://linkedin.com/in/peterscott',
    github: 'https://github.com/peterscott',
    portfolio: null,
    resumeUrl: '/resumes/peter_scott.pdf',
    status: 'on_hold',
    interviewStatus: 'completed',
    roundsCompleted: 3,
    totalRounds: 3,
    overallScore: 68,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: 65, duration: '19:00', completedAt: '2025-11-26T11:00:00', questions: 5, status: 'completed' },
      { round: 2, name: 'Problem Solving', score: 70, duration: '24:30', completedAt: '2025-11-26T11:30:00', questions: 4, status: 'completed' },
      { round: 3, name: 'System Design', score: 69, duration: '29:00', completedAt: '2025-11-26T12:00:00', questions: 3, status: 'completed' },
    ],
    skillScores: {
      technical: 65,
      communication: 72,
      problemSolving: 70,
      codeQuality: 64,
      systemDesign: 66,
      bestPractices: 68,
    },
    aiInsights: {
      strengths: [
        'Multi-framework experience',
        'Good communication',
      ],
      improvements: [
        'React skills are not deep enough',
        'Score close to threshold',
      ],
      recommendation: 'maybe',
      confidence: 65,
    },
    rank: 20,
    tags: ['on_hold', 'multi_framework'],
    notes: [],
    salaryExpectation: 1700000,
    noticePeriod: 45,
    availability: '2025-01-15',
    holdReason: 'Score borderline - needs team discussion',
    holdReviewDate: '2025-12-08',
  },
  {
    id: 'cand_014',
    name: 'Jennifer Martinez',
    email: 'jennifer.martinez@email.com',
    phone: '+91 98765 43223',
    avatar: null,
    location: 'Chandigarh, India',
    experience: 5,
    experienceLevel: 'Mid-Senior',
    currentRole: 'React Developer',
    currentCompany: 'Infosys',
    education: 'B.Tech, PEC Chandigarh',
    skills: ['React', 'TypeScript', 'Next.js', 'GraphQL'],
    matchScore: 89,
    appliedDate: '2025-11-20',
    linkedIn: 'https://linkedin.com/in/jennifermartinez',
    github: 'https://github.com/jennifermartinez',
    portfolio: 'https://jennifermartinez.dev',
    resumeUrl: '/resumes/jennifer_martinez.pdf',
    status: 'shortlisted',
    interviewStatus: 'completed',
    roundsCompleted: 3,
    totalRounds: 3,
    overallScore: 85,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: 82, duration: '16:45', completedAt: '2025-11-24T14:00:00', questions: 5, status: 'completed' },
      { round: 2, name: 'Problem Solving', score: 87, duration: '20:30', completedAt: '2025-11-24T14:30:00', questions: 4, status: 'completed' },
      { round: 3, name: 'System Design', score: 86, duration: '26:15', completedAt: '2025-11-24T15:00:00', questions: 3, status: 'completed' },
    ],
    skillScores: {
      technical: 82,
      communication: 88,
      problemSolving: 87,
      codeQuality: 84,
      systemDesign: 86,
      bestPractices: 85,
    },
    aiInsights: {
      strengths: [
        'Strong Next.js and GraphQL knowledge',
        'Good TypeScript skills',
        'Excellent communication',
      ],
      improvements: [
        'Could improve backend integration skills',
      ],
      recommendation: 'hire',
      confidence: 85,
    },
    rank: 5,
    tags: ['shortlisted', 'next_js_expert'],
    notes: [],
    salaryExpectation: 2300000,
    noticePeriod: 60,
    availability: '2025-02-01',
  },
  {
    id: 'cand_015',
    name: 'Mark Johnson',
    email: 'mark.johnson@email.com',
    phone: '+91 98765 43224',
    avatar: null,
    location: 'Kochi, India',
    experience: 3,
    experienceLevel: 'Mid-Level',
    currentRole: 'Web Developer',
    currentCompany: 'UST Global',
    education: 'B.Tech, CET Trivandrum',
    skills: ['React', 'JavaScript', 'Node.js', 'Express'],
    matchScore: 76,
    appliedDate: '2025-11-25',
    linkedIn: 'https://linkedin.com/in/markjohnson',
    github: 'https://github.com/markjohnson',
    portfolio: null,
    resumeUrl: '/resumes/mark_johnson.pdf',
    status: 'active',
    interviewStatus: 'in_progress',
    roundsCompleted: 1,
    totalRounds: 3,
    overallScore: 65,
    roundScores: [
      { round: 1, name: 'Technical Basics', score: 65, duration: '18:30', completedAt: '2025-11-27T16:00:00', questions: 5, status: 'completed' },
      { round: 2, name: 'Problem Solving', score: null, duration: null, completedAt: null, questions: 4, status: 'pending' },
      { round: 3, name: 'System Design', score: null, duration: null, completedAt: null, questions: 3, status: 'pending' },
    ],
    skillScores: {
      technical: 65,
      communication: 70,
      problemSolving: null,
      codeQuality: 62,
      systemDesign: null,
      bestPractices: 64,
    },
    aiInsights: null,
    rank: null,
    tags: ['in_progress'],
    notes: [],
    salaryExpectation: 1400000,
    noticePeriod: 30,
    availability: '2025-01-01',
    interviewDeadline: '2025-12-01',
  },
];

// Additional candidates to make 45 total
const generateAdditionalCandidates = () => {
  const additionalCandidates = [];
  const firstNames = ['Robert', 'Linda', 'James', 'Patricia', 'Michael', 'Elizabeth', 'William', 'Susan', 'Daniel', 'Jessica', 'Kevin', 'Ashley', 'Brian', 'Amanda', 'George', 'Stephanie', 'Edward', 'Nicole', 'Ronald', 'Melissa', 'Timothy', 'Rebecca', 'Jason', 'Laura', 'Jeffrey', 'Kimberly', 'Gary', 'Donna', 'Nicholas', 'Michelle'];
  const lastNames = ['Anderson', 'Taylor', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Moore', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Hill', 'Green', 'Adams', 'Baker', 'Nelson', 'Carter', 'Mitchell', 'Perez', 'Roberts', 'Turner', 'Phillips', 'Campbell', 'Parker', 'Evans', 'Edwards', 'Collins'];
  const cities = ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Remote'];
  const companies = ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'Paytm', 'Zoho', 'Infosys', 'TCS', 'Wipro', 'HCL', 'Cognizant', 'Tech Mahindra'];
  const statuses = ['active', 'pending_review', 'completed', 'absent'];
  const interviewStatuses = ['completed', 'in_progress', 'not_started', 'absent'];

  for (let i = 16; i <= 45; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const exp = Math.floor(Math.random() * 8) + 1;
    const matchScore = Math.floor(Math.random() * 35) + 60;
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const interviewStatus = interviewStatuses[Math.floor(Math.random() * interviewStatuses.length)];
    const roundsCompleted = interviewStatus === 'completed' ? 3 : interviewStatus === 'in_progress' ? Math.floor(Math.random() * 2) + 1 : interviewStatus === 'not_started' ? 0 : 0;
    
    let overallScore = null;
    let roundScores = [];
    let skillScores = null;
    
    if (roundsCompleted > 0) {
      const r1 = Math.floor(Math.random() * 40) + 50;
      const r2 = roundsCompleted >= 2 ? Math.floor(Math.random() * 40) + 50 : null;
      const r3 = roundsCompleted >= 3 ? Math.floor(Math.random() * 40) + 50 : null;
      
      roundScores = [
        { round: 1, name: 'Technical Basics', score: r1, duration: '18:00', completedAt: '2025-11-24T10:00:00', questions: 5, status: 'completed' },
        { round: 2, name: 'Problem Solving', score: r2, duration: r2 ? '22:00' : null, completedAt: r2 ? '2025-11-24T10:30:00' : null, questions: 4, status: r2 ? 'completed' : 'pending' },
        { round: 3, name: 'System Design', score: r3, duration: r3 ? '27:00' : null, completedAt: r3 ? '2025-11-24T11:00:00' : null, questions: 3, status: r3 ? 'completed' : 'pending' },
      ];
      
      const validScores = [r1, r2, r3].filter(s => s !== null);
      overallScore = Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length);
      
      skillScores = {
        technical: Math.floor(Math.random() * 30) + 55,
        communication: Math.floor(Math.random() * 30) + 60,
        problemSolving: Math.floor(Math.random() * 30) + 55,
        codeQuality: Math.floor(Math.random() * 30) + 50,
        systemDesign: roundsCompleted >= 3 ? Math.floor(Math.random() * 30) + 50 : null,
        bestPractices: Math.floor(Math.random() * 30) + 55,
      };
    } else {
      roundScores = [
        { round: 1, name: 'Technical Basics', score: null, duration: null, completedAt: null, questions: 5, status: interviewStatus === 'absent' ? 'missed' : 'pending' },
        { round: 2, name: 'Problem Solving', score: null, duration: null, completedAt: null, questions: 4, status: 'pending' },
        { round: 3, name: 'System Design', score: null, duration: null, completedAt: null, questions: 3, status: 'pending' },
      ];
    }

    additionalCandidates.push({
      id: `cand_${String(i).padStart(3, '0')}`,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
      phone: `+91 98765 ${43200 + i}`,
      avatar: null,
      location: cities[Math.floor(Math.random() * cities.length)],
      experience: exp,
      experienceLevel: exp <= 2 ? 'Junior' : exp <= 4 ? 'Mid-Level' : exp <= 6 ? 'Mid-Senior' : 'Senior',
      currentRole: 'Software Developer',
      currentCompany: companies[Math.floor(Math.random() * companies.length)],
      education: 'B.Tech, Engineering College',
      skills: ['React', 'JavaScript', 'HTML', 'CSS'].slice(0, Math.floor(Math.random() * 2) + 3),
      matchScore,
      appliedDate: `2025-11-${String(Math.floor(Math.random() * 10) + 15).padStart(2, '0')}`,
      linkedIn: `https://linkedin.com/in/${firstName.toLowerCase()}${lastName.toLowerCase()}`,
      github: `https://github.com/${firstName.toLowerCase()}${lastName.toLowerCase()}`,
      portfolio: null,
      resumeUrl: `/resumes/${firstName.toLowerCase()}_${lastName.toLowerCase()}.pdf`,
      status,
      interviewStatus,
      roundsCompleted,
      totalRounds: 3,
      overallScore,
      roundScores,
      skillScores,
      aiInsights: overallScore ? {
        strengths: ['Good communication', 'Solid fundamentals'],
        improvements: ['Could improve technical depth'],
        recommendation: overallScore >= 85 ? 'hire' : overallScore >= 70 ? 'maybe' : 'no_hire',
        confidence: Math.floor(Math.random() * 20) + 70,
      } : null,
      rank: overallScore ? Math.floor(Math.random() * 25) + 5 : null,
      tags: [status],
      notes: [],
      salaryExpectation: (Math.floor(Math.random() * 15) + 10) * 100000,
      noticePeriod: [15, 30, 45, 60, 90][Math.floor(Math.random() * 5)],
      availability: '2025-01-15',
    });
  }
  
  return additionalCandidates;
};

const allCandidates = [...mockCandidates, ...generateAdditionalCandidates()];

// ═══════════════════════════════════════════════════════════════════════════════
// STYLED COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════════

const PageContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: `linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)`,
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: gradients.mesh,
    opacity: 0.5,
    pointerEvents: 'none',
  },
}));

const ContentWrapper = styled(Box)(({ theme }) => ({
  position: 'relative',
  zIndex: 1,
  padding: theme.spacing(3),
  maxWidth: 1800,
  margin: '0 auto',
}));

const GlassCard = styled(Card)(({ theme, cardcolor = colors.primary }) => ({
  background: `linear-gradient(135deg, ${alpha(cardcolor, 0.15)} 0%, ${alpha(cardcolor, 0.05)} 100%)`,
  backdropFilter: 'blur(20px)',
  border: `1px solid ${alpha(cardcolor, 0.2)}`,
  borderRadius: 20,
  boxShadow: `0 8px 32px ${alpha(cardcolor, 0.15)}`,
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: `0 16px 48px ${alpha(cardcolor, 0.25)}`,
    border: `1px solid ${alpha(cardcolor, 0.4)}`,
  },
}));

const StickyHeader = styled(Box)(({ theme }) => ({
  position: 'sticky',
  top: 0,
  zIndex: 100,
  background: `linear-gradient(135deg, ${alpha('#1e293b', 0.95)} 0%, ${alpha('#0f172a', 0.95)} 100%)`,
  backdropFilter: 'blur(20px)',
  borderBottom: `1px solid ${alpha(colors.primary, 0.2)}`,
  padding: theme.spacing(2, 3),
  marginBottom: theme.spacing(3),
  borderRadius: '0 0 20px 20px',
  animation: `${fadeInDown} 0.6s ease-out`,
}));

const StatCard = styled(Box)(({ theme, cardcolor = colors.primary, active = false }) => ({
  background: active 
    ? `linear-gradient(135deg, ${alpha(cardcolor, 0.3)} 0%, ${alpha(cardcolor, 0.15)} 100%)`
    : `linear-gradient(135deg, ${alpha(cardcolor, 0.1)} 0%, ${alpha(cardcolor, 0.05)} 100%)`,
  backdropFilter: 'blur(10px)',
  border: `1px solid ${alpha(cardcolor, active ? 0.5 : 0.2)}`,
  borderRadius: 16,
  padding: theme.spacing(2),
  cursor: 'pointer',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-4px) scale(1.02)',
    boxShadow: `0 12px 24px ${alpha(cardcolor, 0.3)}`,
    border: `1px solid ${alpha(cardcolor, 0.5)}`,
  },
  '&::before': active ? {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    background: `linear-gradient(90deg, ${cardcolor}, ${alpha(cardcolor, 0.5)})`,
  } : {},
}));

const PipelineStage = styled(Box)(({ theme, stagecolor = colors.primary, active = false }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: theme.spacing(2),
  background: active 
    ? `linear-gradient(135deg, ${alpha(stagecolor, 0.2)} 0%, ${alpha(stagecolor, 0.1)} 100%)`
    : 'transparent',
  borderRadius: 12,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  position: 'relative',
  '&:hover': {
    background: `linear-gradient(135deg, ${alpha(stagecolor, 0.15)} 0%, ${alpha(stagecolor, 0.08)} 100%)`,
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    right: -20,
    top: '50%',
    transform: 'translateY(-50%)',
    width: 40,
    height: 2,
    background: `linear-gradient(90deg, ${alpha(stagecolor, 0.5)}, transparent)`,
  },
  '&:last-child::after': {
    display: 'none',
  },
}));

const FilterChip = styled(Chip)(({ theme, chipcolor = colors.primary }) => ({
  background: `linear-gradient(135deg, ${alpha(chipcolor, 0.2)} 0%, ${alpha(chipcolor, 0.1)} 100%)`,
  border: `1px solid ${alpha(chipcolor, 0.3)}`,
  color: '#fff',
  fontWeight: 500,
  '&:hover': {
    background: `linear-gradient(135deg, ${alpha(chipcolor, 0.3)} 0%, ${alpha(chipcolor, 0.2)} 100%)`,
  },
  '& .MuiChip-deleteIcon': {
    color: alpha('#fff', 0.7),
    '&:hover': {
      color: '#fff',
    },
  },
}));

const SearchField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    background: alpha('#1e293b', 0.5),
    backdropFilter: 'blur(10px)',
    borderRadius: 12,
    color: '#fff',
    '& fieldset': {
      borderColor: alpha(colors.primary, 0.3),
    },
    '&:hover fieldset': {
      borderColor: alpha(colors.primary, 0.5),
    },
    '&.Mui-focused fieldset': {
      borderColor: colors.primary,
    },
  },
  '& .MuiInputLabel-root': {
    color: alpha('#fff', 0.7),
  },
  '& .MuiInputAdornment-root': {
    color: alpha('#fff', 0.7),
  },
}));

const ViewToggleButton = styled(ToggleButton)(({ theme }) => ({
  color: alpha('#fff', 0.7),
  border: `1px solid ${alpha(colors.primary, 0.3)}`,
  borderRadius: '12px !important',
  padding: theme.spacing(1, 2),
  '&.Mui-selected': {
    background: `linear-gradient(135deg, ${alpha(colors.primary, 0.3)} 0%, ${alpha(colors.primary, 0.15)} 100%)`,
    color: '#fff',
    '&:hover': {
      background: `linear-gradient(135deg, ${alpha(colors.primary, 0.4)} 0%, ${alpha(colors.primary, 0.2)} 100%)`,
    },
  },
  '&:hover': {
    background: alpha(colors.primary, 0.1),
  },
}));

const BulkActionsBar = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, ${alpha(colors.primary, 0.2)} 0%, ${alpha(colors.secondary, 0.2)} 100%)`,
  backdropFilter: 'blur(20px)',
  border: `1px solid ${alpha(colors.primary, 0.3)}`,
  borderRadius: 16,
  padding: theme.spacing(2),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: theme.spacing(2),
  animation: `${fadeInUp} 0.3s ease-out`,
}));

const CandidateRow = styled(Box)(({ theme, selected = false, status = 'active' }) => {
  const statusColors = {
    shortlisted: colors.success,
    pending_review: colors.warning,
    active: colors.info,
    in_progress: colors.info,
    absent: colors.gray,
    rejected: colors.error,
    on_hold: colors.orange,
  };
  const rowColor = statusColors[status] || colors.primary;
  
  return {
    background: selected 
      ? `linear-gradient(135deg, ${alpha(colors.primary, 0.15)} 0%, ${alpha(colors.primary, 0.08)} 100%)`
      : `linear-gradient(135deg, ${alpha('#1e293b', 0.5)} 0%, ${alpha('#0f172a', 0.5)} 100%)`,
    backdropFilter: 'blur(10px)',
    border: `1px solid ${alpha(selected ? colors.primary : rowColor, selected ? 0.4 : 0.15)}`,
    borderRadius: 16,
    padding: theme.spacing(2),
    marginBottom: theme.spacing(1.5),
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    overflow: 'hidden',
    '&:hover': {
      transform: 'translateX(4px)',
      boxShadow: `0 8px 24px ${alpha(rowColor, 0.2)}`,
      border: `1px solid ${alpha(rowColor, 0.4)}`,
      background: `linear-gradient(135deg, ${alpha(rowColor, 0.1)} 0%, ${alpha('#1e293b', 0.5)} 100%)`,
    },
    '&::before': {
      content: '""',
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: 4,
      background: `linear-gradient(180deg, ${rowColor}, ${alpha(rowColor, 0.5)})`,
      borderRadius: '4px 0 0 4px',
    },
  };
});

const CandidateCard = styled(GlassCard)(({ theme, cardcolor = colors.primary }) => ({
  cursor: 'pointer',
  height: '100%',
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
  },
}));

const KanbanColumn = styled(Box)(({ theme, columncolor = colors.primary }) => ({
  background: `linear-gradient(180deg, ${alpha(columncolor, 0.1)} 0%, ${alpha('#0f172a', 0.5)} 100%)`,
  backdropFilter: 'blur(10px)',
  border: `1px solid ${alpha(columncolor, 0.2)}`,
  borderRadius: 16,
  padding: theme.spacing(2),
  minHeight: 400,
  width: 280,
  flexShrink: 0,
}));

const KanbanCard = styled(Box)(({ theme, cardcolor = colors.primary, isDragging = false }) => ({
  background: `linear-gradient(135deg, ${alpha(cardcolor, 0.15)} 0%, ${alpha('#1e293b', 0.8)} 100%)`,
  backdropFilter: 'blur(10px)',
  border: `1px solid ${alpha(cardcolor, isDragging ? 0.5 : 0.2)}`,
  borderRadius: 12,
  padding: theme.spacing(1.5),
  marginBottom: theme.spacing(1),
  cursor: 'grab',
  transition: 'all 0.2s ease',
  transform: isDragging ? 'rotate(3deg) scale(1.05)' : 'none',
  boxShadow: isDragging ? `0 12px 24px ${alpha(cardcolor, 0.3)}` : 'none',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: `0 8px 16px ${alpha(cardcolor, 0.2)}`,
  },
}));

const ScoreBadge = styled(Box)(({ theme, score = 0 }) => {
  let badgeColor = colors.gray;
  if (score >= 85) badgeColor = colors.success;
  else if (score >= 70) badgeColor = colors.info;
  else if (score >= 50) badgeColor = colors.warning;
  else if (score > 0) badgeColor = colors.error;
  
  return {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: `linear-gradient(135deg, ${alpha(badgeColor, 0.3)} 0%, ${alpha(badgeColor, 0.15)} 100%)`,
    border: `1px solid ${alpha(badgeColor, 0.4)}`,
    borderRadius: 8,
    padding: theme.spacing(0.5, 1.5),
    color: '#fff',
    fontWeight: 700,
    fontSize: '0.875rem',
    minWidth: 50,
    textAlign: 'center',
  };
});

const StatusBadge = styled(Chip)(({ theme, badgestatus = 'active' }) => {
  const statusConfig = {
    shortlisted: { color: colors.success, label: '⭐ Shortlisted', icon: '⭐' },
    pending_review: { color: colors.warning, label: '🔵 Pending Review', icon: '🔵' },
    active: { color: colors.info, label: '🟢 Active', icon: '🟢' },
    in_progress: { color: colors.info, label: '⏳ In Progress', icon: '⏳' },
    not_started: { color: colors.slate, label: '⏸️ Not Started', icon: '⏸️' },
    absent: { color: colors.gray, label: '🚫 Absent', icon: '🚫' },
    rejected: { color: colors.error, label: '❌ Rejected', icon: '❌' },
    on_hold: { color: colors.orange, label: '⏸️ On Hold', icon: '⏸️' },
    completed: { color: colors.success, label: '✅ Completed', icon: '✅' },
    hired: { color: colors.emerald, label: '💎 Hired', icon: '💎' },
  };
  
  const config = statusConfig[badgestatus] || statusConfig.active;
  
  return {
    background: `linear-gradient(135deg, ${alpha(config.color, 0.25)} 0%, ${alpha(config.color, 0.1)} 100%)`,
    border: `1px solid ${alpha(config.color, 0.4)}`,
    color: '#fff',
    fontWeight: 600,
    fontSize: '0.75rem',
    '& .MuiChip-label': {
      padding: '0 8px',
    },
  };
});

const ProgressBar = styled(Box)(({ theme, progress = 0, barcolor = colors.primary }) => ({
  width: '100%',
  height: 6,
  background: alpha('#fff', 0.1),
  borderRadius: 3,
  overflow: 'hidden',
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    left: 0,
    top: 0,
    height: '100%',
    width: `${progress}%`,
    background: `linear-gradient(90deg, ${barcolor}, ${alpha(barcolor, 0.7)})`,
    borderRadius: 3,
    transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)',
  },
}));

const ProfileDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    width: 600,
    maxWidth: '90vw',
    background: `linear-gradient(135deg, #1e293b 0%, #0f172a 100%)`,
    borderLeft: `1px solid ${alpha(colors.primary, 0.2)}`,
    boxShadow: `-8px 0 32px ${alpha('#000', 0.5)}`,
  },
}));

const ActionButton = styled(Button)(({ theme, buttoncolor = colors.primary }) => ({
  background: `linear-gradient(135deg, ${buttoncolor} 0%, ${alpha(buttoncolor, 0.8)} 100%)`,
  color: '#fff',
  fontWeight: 600,
  borderRadius: 12,
  padding: theme.spacing(1, 2.5),
  textTransform: 'none',
  boxShadow: `0 4px 16px ${alpha(buttoncolor, 0.3)}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: `0 8px 24px ${alpha(buttoncolor, 0.4)}`,
  },
}));

const OutlinedActionButton = styled(Button)(({ theme, buttoncolor = colors.primary }) => ({
  background: 'transparent',
  color: '#fff',
  fontWeight: 600,
  borderRadius: 12,
  padding: theme.spacing(1, 2.5),
  textTransform: 'none',
  border: `1px solid ${alpha(buttoncolor, 0.5)}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    background: alpha(buttoncolor, 0.1),
    border: `1px solid ${buttoncolor}`,
  },
}));

const TabsContainer = styled(Tabs)(({ theme }) => ({
  '& .MuiTabs-indicator': {
    background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})`,
    height: 3,
    borderRadius: 2,
  },
  '& .MuiTab-root': {
    color: alpha('#fff', 0.6),
    fontWeight: 600,
    textTransform: 'none',
    fontSize: '0.9rem',
    minHeight: 48,
    '&.Mui-selected': {
      color: '#fff',
    },
  },
}));

const SkillProgressBar = styled(Box)(({ theme, progress = 0, label = '', isTop = false, isLow = false }) => {
  let barColor = colors.primary;
  if (isTop) barColor = colors.success;
  if (isLow) barColor = colors.warning;
  
  return {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    marginBottom: theme.spacing(1.5),
    '& .skill-label': {
      width: 150,
      color: alpha('#fff', 0.8),
      fontSize: '0.875rem',
    },
    '& .skill-bar': {
      flex: 1,
      height: 8,
      background: alpha('#fff', 0.1),
      borderRadius: 4,
      overflow: 'hidden',
      position: 'relative',
      '&::after': {
        content: '""',
        position: 'absolute',
        left: 0,
        top: 0,
        height: '100%',
        width: `${progress}%`,
        background: `linear-gradient(90deg, ${barColor}, ${alpha(barColor, 0.7)})`,
        borderRadius: 4,
      },
    },
    '& .skill-value': {
      width: 50,
      textAlign: 'right',
      color: '#fff',
      fontWeight: 600,
      fontSize: '0.875rem',
    },
    '& .skill-badge': {
      fontSize: '0.75rem',
      marginLeft: theme.spacing(1),
    },
  };
});

// ═══════════════════════════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════════

const formatDate = (dateString) => {
  if (!dateString) return '--';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

const getDaysAgo = (dateString) => {
  if (!dateString) return '--';
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return '1 day ago';
  return `${diffDays} days ago`;
};

const getDaysUntil = (dateString) => {
  if (!dateString) return null;
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = date - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

const formatSalary = (amount) => {
  if (!amount) return '--';
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} LPA`;
  return `₹${amount.toLocaleString()}`;
};

const getScoreColor = (score) => {
  if (score === null || score === undefined) return colors.gray;
  if (score >= 85) return colors.success;
  if (score >= 70) return colors.info;
  if (score >= 50) return colors.warning;
  return colors.error;
};

const getScoreLabel = (score) => {
  if (score === null || score === undefined) return '--';
  if (score >= 85) return 'Excellent';
  if (score >= 70) return 'Good';
  if (score >= 50) return 'Average';
  return 'Low';
};

const getRecommendationConfig = (recommendation) => {
  const configs = {
    strong_hire: { color: colors.success, label: 'Strong Hire', icon: '✅', emoji: '🌟' },
    hire: { color: colors.info, label: 'Hire', icon: '👍', emoji: '✅' },
    maybe: { color: colors.warning, label: 'Maybe', icon: '🤔', emoji: '⚠️' },
    no_hire: { color: colors.error, label: 'No Hire', icon: '❌', emoji: '🚫' },
  };
  return configs[recommendation] || { color: colors.gray, label: 'Pending', icon: '⏳', emoji: '⏳' };
};

const getStatusConfig = (status) => {
  const configs = {
    shortlisted: { color: colors.success, label: 'Shortlisted', icon: '⭐' },
    pending_review: { color: colors.warning, label: 'Pending Review', icon: '🔵' },
    active: { color: colors.info, label: 'Active', icon: '🟢' },
    in_progress: { color: colors.info, label: 'In Progress', icon: '⏳' },
    not_started: { color: colors.slate, label: 'Not Started', icon: '⏸️' },
    absent: { color: colors.gray, label: 'Absent', icon: '🚫' },
    rejected: { color: colors.error, label: 'Rejected', icon: '❌' },
    on_hold: { color: colors.orange, label: 'On Hold', icon: '⏸️' },
    completed: { color: colors.success, label: 'Completed', icon: '✅' },
    hired: { color: colors.emerald, label: 'Hired', icon: '💎' },
  };
  return configs[status] || configs.active;
};

const getInterviewStatusConfig = (status) => {
  const configs = {
    completed: { color: colors.success, label: 'Completed', icon: '✅' },
    in_progress: { color: colors.info, label: 'In Progress', icon: '⏳' },
    not_started: { color: colors.slate, label: 'Not Started', icon: '⏸️' },
    absent: { color: colors.gray, label: 'Absent', icon: '🚫' },
  };
  return configs[status] || configs.not_started;
};

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

const JobCandidatesManagement = () => {
  // State Management
  const [candidates, setCandidates] = useState(allCandidates);
  const [job] = useState(mockJobData);
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [profileDrawerOpen, setProfileDrawerOpen] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // table, grid, kanban
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('score_desc');
  const [profileTab, setProfileTab] = useState(0);
  const [expandedRound, setExpandedRound] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [compareMode, setCompareMode] = useState(false);
  const [compareDialogOpen, setCompareDialogOpen] = useState(false);
  const [analyticsExpanded, setAnalyticsExpanded] = useState(false);
  
  // Filter States
  const [filters, setFilters] = useState({
    interviewStatus: 'all',
    roundProgress: 'all',
    scoreRange: 'all',
    experienceLevel: 'all',
    status: 'all',
  });
  
  // Menu States
  const [filterMenuAnchor, setFilterMenuAnchor] = useState(null);
  const [sortMenuAnchor, setSortMenuAnchor] = useState(null);
  const [actionMenuAnchor, setActionMenuAnchor] = useState(null);
  const [candidateMenuAnchor, setCandidateMenuAnchor] = useState(null);
  const [selectedCandidateForMenu, setSelectedCandidateForMenu] = useState(null);
  
  // Dialog States
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [holdDialogOpen, setHoldDialogOpen] = useState(false);
  const [shortlistDialogOpen, setShortlistDialogOpen] = useState(false);
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);
  
  // Computed Values
  const filteredCandidates = useMemo(() => {
    let result = [...candidates];
    
    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(c => 
        c.name.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query) ||
        c.skills.some(s => s.toLowerCase().includes(query)) ||
        c.location.toLowerCase().includes(query)
      );
    }
    
    // Apply status filter from quick stats
    if (activeFilter !== 'all') {
      switch (activeFilter) {
        case 'completed':
          result = result.filter(c => c.interviewStatus === 'completed');
          break;
        case 'in_progress':
          result = result.filter(c => c.interviewStatus === 'in_progress');
          break;
        case 'absent':
          result = result.filter(c => c.interviewStatus === 'absent' || c.status === 'absent');
          break;
        case 'shortlisted':
          result = result.filter(c => c.status === 'shortlisted');
          break;
        case 'rejected':
          result = result.filter(c => c.status === 'rejected');
          break;
        case 'on_hold':
          result = result.filter(c => c.status === 'on_hold');
          break;
        case 'pending_review':
          result = result.filter(c => c.status === 'pending_review');
          break;
        case 'not_started':
          result = result.filter(c => c.interviewStatus === 'not_started');
          break;
        default:
          break;
      }
    }
    
    // Apply advanced filters
    if (filters.interviewStatus !== 'all') {
      result = result.filter(c => c.interviewStatus === filters.interviewStatus);
    }
    if (filters.status !== 'all') {
      result = result.filter(c => c.status === filters.status);
    }
    if (filters.experienceLevel !== 'all') {
      result = result.filter(c => c.experienceLevel === filters.experienceLevel);
    }
    if (filters.scoreRange !== 'all') {
      switch (filters.scoreRange) {
        case '85_100':
          result = result.filter(c => c.overallScore >= 85);
          break;
        case '70_84':
          result = result.filter(c => c.overallScore >= 70 && c.overallScore < 85);
          break;
        case '50_69':
          result = result.filter(c => c.overallScore >= 50 && c.overallScore < 70);
          break;
        case 'below_50':
          result = result.filter(c => c.overallScore !== null && c.overallScore < 50);
          break;
        default:
          break;
      }
    }
    if (filters.roundProgress !== 'all') {
      const round = parseInt(filters.roundProgress);
      result = result.filter(c => c.roundsCompleted >= round);
    }
    
    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'score_desc':
          return (b.overallScore || 0) - (a.overallScore || 0);
        case 'score_asc':
          return (a.overallScore || 0) - (b.overallScore || 0);
        case 'name_asc':
          return a.name.localeCompare(b.name);
        case 'name_desc':
          return b.name.localeCompare(a.name);
        case 'recent':
          return new Date(b.appliedDate) - new Date(a.appliedDate);
        case 'oldest':
          return new Date(a.appliedDate) - new Date(b.appliedDate);
        case 'match_desc':
          return (b.matchScore || 0) - (a.matchScore || 0);
        case 'experience_desc':
          return b.experience - a.experience;
        default:
          return 0;
      }
    });
    
    return result;
  }, [candidates, searchQuery, activeFilter, filters, sortBy]);
  
  // Stats Calculation
  const stats = useMemo(() => {
    const total = candidates.length;
    const completed = candidates.filter(c => c.interviewStatus === 'completed').length;
    const inProgress = candidates.filter(c => c.interviewStatus === 'in_progress').length;
    const notStarted = candidates.filter(c => c.interviewStatus === 'not_started').length;
    const absent = candidates.filter(c => c.interviewStatus === 'absent' || c.status === 'absent').length;
    const shortlisted = candidates.filter(c => c.status === 'shortlisted').length;
    const rejected = candidates.filter(c => c.status === 'rejected').length;
    const onHold = candidates.filter(c => c.status === 'on_hold').length;
    const pendingReview = candidates.filter(c => c.status === 'pending_review').length;
    
    const completedWithScores = candidates.filter(c => c.overallScore !== null);
    const avgScore = completedWithScores.length > 0 
      ? Math.round(completedWithScores.reduce((acc, c) => acc + c.overallScore, 0) / completedWithScores.length)
      : 0;
    const topScore = completedWithScores.length > 0
      ? Math.max(...completedWithScores.map(c => c.overallScore))
      : 0;
    const topCandidate = completedWithScores.find(c => c.overallScore === topScore);
    
    return {
      total,
      completed,
      inProgress,
      notStarted,
      absent,
      shortlisted,
      rejected,
      onHold,
      pendingReview,
      avgScore,
      topScore,
      topCandidate,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }, [candidates]);
  
  // Pipeline Stats
  const pipelineStats = useMemo(() => [
    { id: 'applied', label: 'Applied', count: stats.total, color: colors.primary, percentage: 100 },
    { id: 'screening', label: 'Screening', count: stats.total - stats.absent, color: colors.info, percentage: Math.round(((stats.total - stats.absent) / stats.total) * 100) },
    { id: 'interview', label: 'Interview', count: stats.completed + stats.inProgress, color: colors.secondary, percentage: Math.round(((stats.completed + stats.inProgress) / stats.total) * 100) },
    { id: 'completed', label: 'Completed', count: stats.completed, color: colors.success, percentage: Math.round((stats.completed / stats.total) * 100) },
    { id: 'shortlisted', label: 'Shortlisted', count: stats.shortlisted, color: colors.warning, percentage: Math.round((stats.shortlisted / stats.total) * 100) },
    { id: 'hired', label: 'Hired', count: 0, color: colors.emerald, percentage: 0 },
  ], [stats]);
  
  // Kanban Columns
  const kanbanColumns = useMemo(() => [
    { id: 'not_started', label: 'New', color: colors.info, icon: '🔵', candidates: filteredCandidates.filter(c => c.interviewStatus === 'not_started') },
    { id: 'in_progress', label: 'In Progress', color: colors.warning, icon: '⏳', candidates: filteredCandidates.filter(c => c.interviewStatus === 'in_progress') },
    { id: 'completed', label: 'Completed', color: colors.success, icon: '✅', candidates: filteredCandidates.filter(c => c.interviewStatus === 'completed' && c.status !== 'shortlisted' && c.status !== 'rejected' && c.status !== 'on_hold') },
    { id: 'shortlisted', label: 'Shortlisted', color: colors.emerald, icon: '⭐', candidates: filteredCandidates.filter(c => c.status === 'shortlisted') },
    { id: 'on_hold', label: 'On Hold', color: colors.orange, icon: '⏸️', candidates: filteredCandidates.filter(c => c.status === 'on_hold') },
    { id: 'rejected', label: 'Rejected', color: colors.error, icon: '❌', candidates: filteredCandidates.filter(c => c.status === 'rejected') },
  ], [filteredCandidates]);
  
  // Event Handlers
  const handleSelectCandidate = useCallback((candidateId) => {
    setSelectedCandidates(prev => {
      if (prev.includes(candidateId)) {
        return prev.filter(id => id !== candidateId);
      }
      return [...prev, candidateId];
    });
  }, []);
  
  const handleSelectAll = useCallback(() => {
    if (selectedCandidates.length === filteredCandidates.length) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(filteredCandidates.map(c => c.id));
    }
  }, [selectedCandidates, filteredCandidates]);
  
  const handleOpenProfile = useCallback((candidate) => {
    setSelectedCandidate(candidate);
    setProfileDrawerOpen(true);
    setProfileTab(0);
  }, []);
  
  const handleCloseProfile = useCallback(() => {
    setProfileDrawerOpen(false);
    setSelectedCandidate(null);
  }, []);
  
  const handleStatusChange = useCallback((candidateId, newStatus) => {
    setCandidates(prev => prev.map(c => 
      c.id === candidateId ? { ...c, status: newStatus } : c
    ));
    setSnackbar({ open: true, message: `Candidate status updated to ${newStatus}`, severity: 'success' });
  }, []);
  
  const handleBulkStatusChange = useCallback((newStatus) => {
    setCandidates(prev => prev.map(c => 
      selectedCandidates.includes(c.id) ? { ...c, status: newStatus } : c
    ));
    setSnackbar({ open: true, message: `${selectedCandidates.length} candidates updated to ${newStatus}`, severity: 'success' });
    setSelectedCandidates([]);
  }, [selectedCandidates]);
  
  const handleViewModeChange = useCallback((event, newMode) => {
    if (newMode !== null) {
      setViewMode(newMode);
    }
  }, []);
  
  const handleFilterChange = useCallback((filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  }, []);
  
  const handleClearFilters = useCallback(() => {
    setFilters({
      interviewStatus: 'all',
      roundProgress: 'all',
      scoreRange: 'all',
      experienceLevel: 'all',
      status: 'all',
    });
    setActiveFilter('all');
    setSearchQuery('');
  }, []);
  
  const handleCandidateMenuOpen = useCallback((event, candidate) => {
    event.stopPropagation();
    setCandidateMenuAnchor(event.currentTarget);
    setSelectedCandidateForMenu(candidate);
  }, []);
  
  const handleCandidateMenuClose = useCallback(() => {
    setCandidateMenuAnchor(null);
    setSelectedCandidateForMenu(null);
  }, []);
  
  const handleCompare = useCallback(() => {
    if (selectedCandidates.length >= 2 && selectedCandidates.length <= 4) {
      setCompareDialogOpen(true);
    } else {
      setSnackbar({ open: true, message: 'Select 2-4 candidates to compare', severity: 'warning' });
    }
  }, [selectedCandidates]);
  
  const navigateCandidate = useCallback((direction) => {
    if (!selectedCandidate) return;
    const currentIndex = filteredCandidates.findIndex(c => c.id === selectedCandidate.id);
    const newIndex = direction === 'next' 
      ? Math.min(currentIndex + 1, filteredCandidates.length - 1)
      : Math.max(currentIndex - 1, 0);
    setSelectedCandidate(filteredCandidates[newIndex]);
    setProfileTab(0);
  }, [selectedCandidate, filteredCandidates]);
  
  // Active filters for display
  const activeFilters = useMemo(() => {
    const filters_list = [];
    if (activeFilter !== 'all') filters_list.push({ key: 'status_filter', label: activeFilter.replace('_', ' '), value: activeFilter });
    if (filters.interviewStatus !== 'all') filters_list.push({ key: 'interview', label: `Interview: ${filters.interviewStatus}`, value: filters.interviewStatus });
    if (filters.scoreRange !== 'all') filters_list.push({ key: 'score', label: `Score: ${filters.scoreRange}`, value: filters.scoreRange });
    if (filters.experienceLevel !== 'all') filters_list.push({ key: 'exp', label: `Exp: ${filters.experienceLevel}`, value: filters.experienceLevel });
    if (searchQuery) filters_list.push({ key: 'search', label: `Search: ${searchQuery}`, value: searchQuery });
    return filters_list;
  }, [activeFilter, filters, searchQuery]);

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - STICKY HEADER
  // ═══════════════════════════════════════════════════════════════════════════════
  
  const renderHeader = () => (
    <StickyHeader>
      {/* Back Navigation */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Button
          startIcon={<span>←</span>}
          sx={{ 
            color: alpha('#fff', 0.7), 
            textTransform: 'none',
            '&:hover': { color: '#fff', background: alpha('#fff', 0.1) }
          }}
        >
          Back to Candidates Overview
        </Button>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Badge badgeContent={3} color="error">
            <IconButton sx={{ color: alpha('#fff', 0.7) }}>🔔</IconButton>
          </Badge>
          <Badge badgeContent={2} color="primary">
            <IconButton sx={{ color: alpha('#fff', 0.7) }}>💬</IconButton>
          </Badge>
          <Avatar sx={{ width: 36, height: 36, bgcolor: colors.primary }}>A</Avatar>
        </Box>
      </Box>
      
      {/* Job Info */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          <Box sx={{
            width: 60,
            height: 60,
            borderRadius: 3,
            background: gradients.primary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            boxShadow: `0 8px 24px ${alpha(colors.primary, 0.4)}`,
          }}>
            💼
          </Box>
          <Box>
            <Typography variant="h4" sx={{ 
              color: '#fff', 
              fontWeight: 700, 
              mb: 0.5,
              background: gradients.hero,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundSize: '200% 200%',
              animation: `${gradientShift} 5s ease infinite`,
            }}>
              {job.title}
            </Typography>
            <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>
              {job.department} • {job.employmentType}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mt: 1, flexWrap: 'wrap' }}>
              <Typography variant="body2" sx={{ color: alpha('#fff', 0.7), display: 'flex', alignItems: 'center', gap: 0.5 }}>
                📍 {job.location} ({job.locationType})
              </Typography>
              <Typography variant="body2" sx={{ color: alpha('#fff', 0.7), display: 'flex', alignItems: 'center', gap: 0.5 }}>
                💰 {formatSalary(job.salary.min)} - {formatSalary(job.salary.max)}
              </Typography>
              <Typography variant="body2" sx={{ color: alpha('#fff', 0.7), display: 'flex', alignItems: 'center', gap: 0.5 }}>
                📅 Posted: {formatDate(job.postedDate)}
              </Typography>
              <Typography variant="body2" sx={{ 
                color: getDaysUntil(job.deadline) <= 7 ? colors.warning : alpha('#fff', 0.7), 
                display: 'flex', 
                alignItems: 'center', 
                gap: 0.5,
                fontWeight: getDaysUntil(job.deadline) <= 7 ? 600 : 400,
              }}>
                ⏰ Closes in {getDaysUntil(job.deadline)} days
              </Typography>
            </Box>
          </Box>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
          <OutlinedActionButton buttoncolor={colors.info} startIcon={<span>📊</span>}>
            Analytics
          </OutlinedActionButton>
          <OutlinedActionButton buttoncolor={colors.secondary} startIcon={<span>📧</span>}>
            Email All
          </OutlinedActionButton>
          <OutlinedActionButton buttoncolor={colors.success} startIcon={<span>📥</span>}>
            Export
          </OutlinedActionButton>
          <ActionButton buttoncolor={colors.primary} startIcon={<span>✏️</span>}>
            Edit Job
          </ActionButton>
        </Box>
      </Box>
      
      {/* Interview Configuration */}
      <Box sx={{ 
        mt: 2, 
        p: 2, 
        borderRadius: 3, 
        background: alpha('#1e293b', 0.5),
        border: `1px solid ${alpha(colors.primary, 0.2)}`,
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
            <Chip
              label={job.interviewConfig.type === 'auto' ? '🤖 Auto AI Interview' : '📋 Manual AI Interview'}
              sx={{
                background: `linear-gradient(135deg, ${alpha(colors.primary, 0.3)} 0%, ${alpha(colors.primary, 0.15)} 100%)`,
                border: `1px solid ${alpha(colors.primary, 0.4)}`,
                color: '#fff',
                fontWeight: 600,
              }}
            />
            <Typography variant="body2" sx={{ color: alpha('#fff', 0.8) }}>
              📝 {job.interviewConfig.totalRounds} Rounds
            </Typography>
            <Typography variant="body2" sx={{ color: alpha('#fff', 0.8) }}>
              🕐 {job.interviewConfig.timeWindow} Days Window
            </Typography>
            <Typography variant="body2" sx={{ color: alpha('#fff', 0.8) }}>
              ⏰ {job.interviewConfig.availableHours.start} - {job.interviewConfig.availableHours.end}
            </Typography>
            <Typography variant="body2" sx={{ color: alpha('#fff', 0.8) }}>
              🎯 Pass: {job.interviewConfig.passingScore}+ | Auto-Shortlist: {job.interviewConfig.autoShortlistScore}+
            </Typography>
          </Box>
          <Button
            startIcon={<span>⚙️</span>}
            sx={{ 
              color: alpha('#fff', 0.7), 
              textTransform: 'none',
              border: `1px solid ${alpha('#fff', 0.2)}`,
              borderRadius: 2,
              '&:hover': { 
                background: alpha('#fff', 0.1),
                border: `1px solid ${alpha('#fff', 0.4)}`,
              }
            }}
          >
            Configure Interview
          </Button>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, mt: 2, flexWrap: 'wrap' }}>
          {job.interviewConfig.rounds.map((round, index) => (
            <Chip
              key={round.id}
              label={`R${index + 1}: ${round.name} (${round.duration} min)`}
              size="small"
              sx={{
                background: alpha('#fff', 0.05),
                border: `1px solid ${alpha('#fff', 0.1)}`,
                color: alpha('#fff', 0.7),
              }}
            />
          ))}
        </Box>
      </Box>
    </StickyHeader>
  );

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - PIPELINE FUNNEL
  // ═══════════════════════════════════════════════════════════════════════════════
  
  const renderPipeline = () => (
    <GlassCard cardcolor={colors.primary} sx={{ mb: 3, animation: `${fadeInUp} 0.6s ease-out 0.1s both` }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
          📈 Hiring Pipeline
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', overflowX: 'auto', pb: 2 }}>
          {pipelineStats.map((stage, index) => (
            <PipelineStage 
              key={stage.id} 
              stagecolor={stage.color}
              active={activeFilter === stage.id}
              onClick={() => setActiveFilter(activeFilter === stage.id ? 'all' : stage.id)}
              sx={{ minWidth: 120, flex: 1 }}
            >
              <Box sx={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${alpha(stage.color, 0.3)} 0%, ${alpha(stage.color, 0.15)} 100%)`,
                border: `2px solid ${alpha(stage.color, 0.5)}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 1,
                transition: 'all 0.3s ease',
              }}>
                <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stage.count}
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center' }}>
                {stage.label}
              </Typography>
              <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
                {stage.percentage}%
              </Typography>
            </PipelineStage>
          ))}
        </Box>
        
        {/* Conversion Stats */}
        <Box sx={{ 
          mt: 2, 
          pt: 2, 
          borderTop: `1px solid ${alpha('#fff', 0.1)}`,
          display: 'flex',
          alignItems: 'center',
          gap: 3,
          flexWrap: 'wrap',
        }}>
          <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>
            ⚠️ Drop-offs:
          </Typography>
          <Chip 
            size="small" 
            label={`Applied→Started: ${stats.notStarted + stats.absent} (${Math.round(((stats.notStarted + stats.absent) / stats.total) * 100)}%)`}
            sx={{ background: alpha(colors.warning, 0.2), color: '#fff', border: `1px solid ${alpha(colors.warning, 0.3)}` }}
          />
          <Chip 
            size="small" 
            label={`Absent: ${stats.absent} (${Math.round((stats.absent / stats.total) * 100)}%)`}
            sx={{ background: alpha(colors.gray, 0.2), color: '#fff', border: `1px solid ${alpha(colors.gray, 0.3)}` }}
          />
          <Chip 
            size="small" 
            label={`Pass Rate: ${stats.completed > 0 ? Math.round(((stats.completed - stats.rejected) / stats.completed) * 100) : 0}%`}
            sx={{ background: alpha(colors.success, 0.2), color: '#fff', border: `1px solid ${alpha(colors.success, 0.3)}` }}
          />
        </Box>
      </CardContent>
    </GlassCard>
  );

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - QUICK STATS CARDS
  // ═══════════════════════════════════════════════════════════════════════════════
  
  const renderStatsCards = () => {
    const statsConfig = [
      { id: 'all', label: 'Total Applied', value: stats.total, icon: '👥', color: colors.primary, percentage: '100%' },
      { id: 'completed', label: 'Completed', value: stats.completed, icon: '✅', color: colors.success, percentage: `${stats.completionRate}%` },
      { id: 'in_progress', label: 'In Progress', value: stats.inProgress, icon: '⏳', color: colors.info, percentage: `${Math.round((stats.inProgress / stats.total) * 100)}%` },
      { id: 'absent', label: 'Absent', value: stats.absent, icon: '🚫', color: colors.gray, percentage: `${Math.round((stats.absent / stats.total) * 100)}%` },
      { id: 'shortlisted', label: 'Shortlisted', value: stats.shortlisted, icon: '⭐', color: colors.emerald, percentage: `${Math.round((stats.shortlisted / stats.total) * 100)}%` },
      { id: 'rejected', label: 'Rejected', value: stats.rejected, icon: '❌', color: colors.error, percentage: `${Math.round((stats.rejected / stats.total) * 100)}%` },
      { id: 'on_hold', label: 'On Hold', value: stats.onHold, icon: '⏸️', color: colors.orange, percentage: `${Math.round((stats.onHold / stats.total) * 100)}%` },
      { id: 'pending_review', label: 'Pending Review', value: stats.pendingReview, icon: '🔵', color: colors.warning, percentage: `${Math.round((stats.pendingReview / stats.total) * 100)}%`, highlight: stats.pendingReview > 0 },
    ];
    
    return (
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
            📊 Quick Stats
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton sx={{ color: alpha('#fff', 0.7) }} onClick={() => window.location.reload()}>
              🔄
            </IconButton>
          </Box>
        </Box>
        
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
          gap: 2 
        }}>
          {statsConfig.map((stat, index) => (
            <StatCard
              key={stat.id}
              cardcolor={stat.color}
              active={activeFilter === stat.id}
              onClick={() => setActiveFilter(activeFilter === stat.id ? 'all' : stat.id)}
              sx={{ 
                animation: `${fadeInUp} 0.5s ease-out ${index * 0.05}s both`,
                ...(stat.highlight && {
                  animation: `${fadeInUp} 0.5s ease-out ${index * 0.05}s both, ${pulse} 2s ease-in-out infinite`,
                }),
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stat.value}
                </Typography>
                <Typography sx={{ fontSize: '1.5rem' }}>{stat.icon}</Typography>
              </Box>
              <Typography variant="body2" sx={{ color: alpha('#fff', 0.8), fontWeight: 500 }}>
                {stat.label}
              </Typography>
              <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
                {stat.percentage}
              </Typography>
              <ProgressBar progress={parseFloat(stat.percentage)} barcolor={stat.color} sx={{ mt: 1 }} />
            </StatCard>
          ))}
          
          {/* Special Cards */}
          <StatCard cardcolor={colors.purple} onClick={() => setAnalyticsExpanded(!analyticsExpanded)}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                {stats.avgScore}
              </Typography>
              <Typography sx={{ fontSize: '1.5rem' }}>📊</Typography>
            </Box>
            <Typography variant="body2" sx={{ color: alpha('#fff', 0.8), fontWeight: 500 }}>
              Avg Score
            </Typography>
            <Typography variant="caption" sx={{ color: colors.success }}>
              +5 vs company avg
            </Typography>
          </StatCard>
          
          <StatCard 
            cardcolor={colors.success} 
            onClick={() => stats.topCandidate && handleOpenProfile(stats.topCandidate)}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                {stats.topScore}
              </Typography>
              <Typography sx={{ fontSize: '1.5rem' }}>🏆</Typography>
            </Box>
            <Typography variant="body2" sx={{ color: alpha('#fff', 0.8), fontWeight: 500 }}>
              Top Score
            </Typography>
            <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
              {stats.topCandidate?.name || 'N/A'}
            </Typography>
          </StatCard>
        </Box>
      </Box>
    );
  };

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - SEARCH & FILTERS
  // ═══════════════════════════════════════════════════════════════════════════════
  
  const renderFilters = () => (
    <GlassCard cardcolor={colors.secondary} sx={{ mb: 3, animation: `${fadeInUp} 0.6s ease-out 0.2s both` }}>
      <CardContent sx={{ p: 3 }}>
        {/* Search Bar */}
        <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
          <SearchField
            fullWidth
            placeholder="Search by name, email, skills, location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start">🔍</InputAdornment>,
              endAdornment: searchQuery && (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setSearchQuery('')} sx={{ color: alpha('#fff', 0.7) }}>
                    ✕
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ flex: 1, minWidth: 300 }}
          />
          <IconButton sx={{ 
            color: '#fff', 
            background: alpha(colors.primary, 0.2),
            '&:hover': { background: alpha(colors.primary, 0.3) },
          }}>
            🎤
          </IconButton>
        </Box>
        
        {/* Filter Dropdowns */}
        <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel sx={{ color: alpha('#fff', 0.7) }}>Interview Status</InputLabel>
            <Select
              value={filters.interviewStatus}
              onChange={(e) => handleFilterChange('interviewStatus', e.target.value)}
              label="Interview Status"
              sx={{
                background: alpha('#1e293b', 0.5),
                color: '#fff',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: alpha(colors.primary, 0.3) },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: alpha(colors.primary, 0.5) },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: colors.primary },
                '& .MuiSvgIcon-root': { color: alpha('#fff', 0.7) },
              }}
            >
              <MenuItem value="all">All</MenuItem>
              <MenuItem value="completed">✅ Completed</MenuItem>
              <MenuItem value="in_progress">⏳ In Progress</MenuItem>
              <MenuItem value="not_started">⏸️ Not Started</MenuItem>
              <MenuItem value="absent">🚫 Absent</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel sx={{ color: alpha('#fff', 0.7) }}>Score Range</InputLabel>
            <Select
              value={filters.scoreRange}
              onChange={(e) => handleFilterChange('scoreRange', e.target.value)}
              label="Score Range"
              sx={{
                background: alpha('#1e293b', 0.5),
                color: '#fff',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: alpha(colors.primary, 0.3) },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: alpha(colors.primary, 0.5) },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: colors.primary },
                '& .MuiSvgIcon-root': { color: alpha('#fff', 0.7) },
              }}
            >
              <MenuItem value="all">All Scores</MenuItem>
              <MenuItem value="85_100">🟢 85-100 (Excellent)</MenuItem>
              <MenuItem value="70_84">🔵 70-84 (Good)</MenuItem>
              <MenuItem value="50_69">🟡 50-69 (Average)</MenuItem>
              <MenuItem value="below_50">🔴 Below 50 (Low)</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel sx={{ color: alpha('#fff', 0.7) }}>Experience</InputLabel>
            <Select
              value={filters.experienceLevel}
              onChange={(e) => handleFilterChange('experienceLevel', e.target.value)}
              label="Experience"
              sx={{
                background: alpha('#1e293b', 0.5),
                color: '#fff',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: alpha(colors.primary, 0.3) },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: alpha(colors.primary, 0.5) },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: colors.primary },
                '& .MuiSvgIcon-root': { color: alpha('#fff', 0.7) },
              }}
            >
              <MenuItem value="all">All Levels</MenuItem>
              <MenuItem value="Fresher">Fresher (0-2 yrs)</MenuItem>
              <MenuItem value="Junior">Junior (1-3 yrs)</MenuItem>
              <MenuItem value="Mid-Level">Mid-Level (3-5 yrs)</MenuItem>
              <MenuItem value="Mid-Senior">Mid-Senior (5-7 yrs)</MenuItem>
              <MenuItem value="Senior">Senior (7+ yrs)</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel sx={{ color: alpha('#fff', 0.7) }}>Status</InputLabel>
            <Select
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              label="Status"
              sx={{
                background: alpha('#1e293b', 0.5),
                color: '#fff',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: alpha(colors.primary, 0.3) },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: alpha(colors.primary, 0.5) },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: colors.primary },
                '& .MuiSvgIcon-root': { color: alpha('#fff', 0.7) },
              }}
            >
              <MenuItem value="all">All Statuses</MenuItem>
              <MenuItem value="shortlisted">⭐ Shortlisted</MenuItem>
              <MenuItem value="pending_review">🔵 Pending Review</MenuItem>
              <MenuItem value="active">🟢 Active</MenuItem>
              <MenuItem value="on_hold">⏸️ On Hold</MenuItem>
              <MenuItem value="rejected">❌ Rejected</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel sx={{ color: alpha('#fff', 0.7) }}>Sort By</InputLabel>
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              label="Sort By"
              sx={{
                background: alpha('#1e293b', 0.5),
                color: '#fff',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: alpha(colors.primary, 0.3) },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: alpha(colors.primary, 0.5) },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: colors.primary },
                '& .MuiSvgIcon-root': { color: alpha('#fff', 0.7) },
              }}
            >
              <MenuItem value="score_desc">Score: High to Low</MenuItem>
              <MenuItem value="score_asc">Score: Low to High</MenuItem>
              <MenuItem value="recent">Most Recent</MenuItem>
              <MenuItem value="oldest">Oldest First</MenuItem>
              <MenuItem value="name_asc">Name: A-Z</MenuItem>
              <MenuItem value="name_desc">Name: Z-A</MenuItem>
              <MenuItem value="match_desc">Match %: High to Low</MenuItem>
              <MenuItem value="experience_desc">Experience: High to Low</MenuItem>
            </Select>
          </FormControl>
        </Box>
        
        {/* Active Filters */}
        {activeFilters.length > 0 && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 2 }}>
            <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>
              Active Filters:
            </Typography>
            {activeFilters.map((filter) => (
              <FilterChip
                key={filter.key}
                label={filter.label}
                onDelete={() => {
                  if (filter.key === 'status_filter') setActiveFilter('all');
                  else if (filter.key === 'search') setSearchQuery('');
                  else handleFilterChange(filter.key, 'all');
                }}
                chipcolor={colors.primary}
                size="small"
              />
            ))}
            <Button
              size="small"
              onClick={handleClearFilters}
              sx={{ color: alpha('#fff', 0.7), textTransform: 'none' }}
            >
              Clear All
            </Button>
          </Box>
        )}
        
        {/* View Mode & Results Count */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>
              View Mode:
            </Typography>
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={handleViewModeChange}
              size="small"
            >
              <ViewToggleButton value="table">📋 Table</ViewToggleButton>
              <ViewToggleButton value="grid">📊 Grid</ViewToggleButton>
              <ViewToggleButton value="kanban">📌 Kanban</ViewToggleButton>
            </ToggleButtonGroup>
          </Box>
          
          <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>
            Showing <strong style={{ color: '#fff' }}>{filteredCandidates.length}</strong> of {candidates.length} candidates
          </Typography>
        </Box>
      </CardContent>
    </GlassCard>
  );

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - BULK ACTIONS BAR
  // ═══════════════════════════════════════════════════════════════════════════════
  
  const renderBulkActions = () => {
    if (selectedCandidates.length === 0) return null;
    
    return (
      <BulkActionsBar sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="body1" sx={{ color: '#fff', fontWeight: 600 }}>
            ☑️ {selectedCandidates.length} candidate{selectedCandidates.length > 1 ? 's' : ''} selected
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <ActionButton 
            buttoncolor={colors.success} 
            size="small"
            onClick={() => handleBulkStatusChange('shortlisted')}
            startIcon={<span>⭐</span>}
          >
            Shortlist
          </ActionButton>
          <ActionButton 
            buttoncolor={colors.orange} 
            size="small"
            onClick={() => handleBulkStatusChange('on_hold')}
            startIcon={<span>⏸️</span>}
          >
            On Hold
          </ActionButton>
          <ActionButton 
            buttoncolor={colors.error} 
            size="small"
            onClick={() => handleBulkStatusChange('rejected')}
            startIcon={<span>❌</span>}
          >
            Reject
          </ActionButton>
          <OutlinedActionButton 
            buttoncolor={colors.info} 
            size="small"
            startIcon={<span>📧</span>}
          >
            Email
          </OutlinedActionButton>
          <OutlinedActionButton 
            buttoncolor={colors.secondary} 
            size="small"
            startIcon={<span>📥</span>}
          >
            Export
          </OutlinedActionButton>
          <OutlinedActionButton 
            buttoncolor={colors.purple} 
            size="small"
            onClick={handleCompare}
            startIcon={<span>📋</span>}
            disabled={selectedCandidates.length < 2 || selectedCandidates.length > 4}
          >
            Compare
          </OutlinedActionButton>
          <IconButton 
            sx={{ color: alpha('#fff', 0.7) }}
            onClick={() => setSelectedCandidates([])}
          >
            ✕
          </IconButton>
        </Box>
      </BulkActionsBar>
    );
  };

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - TABLE VIEW
  // ═══════════════════════════════════════════════════════════════════════════════
  
  const renderTableView = () => (
    <Box sx={{ animation: `${fadeInUp} 0.5s ease-out` }}>
      {/* Table Header */}
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: '50px 50px 2fr 100px 120px 100px 100px 80px 80px 80px 130px 80px',
        gap: 2,
        p: 2,
        mb: 1,
        background: alpha('#1e293b', 0.5),
        borderRadius: 3,
        border: `1px solid ${alpha(colors.primary, 0.2)}`,
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Checkbox
            checked={selectedCandidates.length === filteredCandidates.length && filteredCandidates.length > 0}
            indeterminate={selectedCandidates.length > 0 && selectedCandidates.length < filteredCandidates.length}
            onChange={handleSelectAll}
            sx={{ color: alpha('#fff', 0.5), '&.Mui-checked': { color: colors.primary } }}
          />
        </Box>
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.7), fontWeight: 600, display: 'flex', alignItems: 'center' }}>#</Typography>
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.7), fontWeight: 600, display: 'flex', alignItems: 'center' }}>Candidate</Typography>
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.7), fontWeight: 600, display: 'flex', alignItems: 'center' }}>Match %</Typography>
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.7), fontWeight: 600, display: 'flex', alignItems: 'center' }}>Interview</Typography>
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.7), fontWeight: 600, display: 'flex', alignItems: 'center' }}>Rounds</Typography>
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.7), fontWeight: 600, display: 'flex', alignItems: 'center' }}>Score</Typography>
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.7), fontWeight: 600, display: 'flex', alignItems: 'center' }}>R1</Typography>
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.7), fontWeight: 600, display: 'flex', alignItems: 'center' }}>R2</Typography>
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.7), fontWeight: 600, display: 'flex', alignItems: 'center' }}>R3</Typography>
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.7), fontWeight: 600, display: 'flex', alignItems: 'center' }}>Status</Typography>
        <Typography variant="caption" sx={{ color: alpha('#fff', 0.7), fontWeight: 600, display: 'flex', alignItems: 'center' }}>Actions</Typography>
      </Box>
      
      {/* Table Body */}
      {filteredCandidates.map((candidate, index) => {
        const isSelected = selectedCandidates.includes(candidate.id);
        const statusConfig = getStatusConfig(candidate.status);
        const interviewConfig = getInterviewStatusConfig(candidate.interviewStatus);
        const scoreColor = getScoreColor(candidate.overallScore);
        
        return (
          <CandidateRow
            key={candidate.id}
            selected={isSelected}
            status={candidate.status}
            onClick={() => handleOpenProfile(candidate)}
            sx={{ animation: `${fadeInLeft} 0.4s ease-out ${index * 0.03}s both` }}
          >
            <Box sx={{ 
              display: 'grid', 
              gridTemplateColumns: '50px 50px 2fr 100px 120px 100px 100px 80px 80px 80px 130px 80px',
              gap: 2,
              alignItems: 'center',
            }}>
              {/* Checkbox */}
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={(e) => e.stopPropagation()}>
                <Checkbox
                  checked={isSelected}
                  onChange={() => handleSelectCandidate(candidate.id)}
                  sx={{ color: alpha('#fff', 0.5), '&.Mui-checked': { color: colors.primary } }}
                />
              </Box>
              
              {/* Rank */}
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {candidate.rank === 1 && <Typography sx={{ fontSize: '1.2rem' }}>🥇</Typography>}
                {candidate.rank === 2 && <Typography sx={{ fontSize: '1.2rem' }}>🥈</Typography>}
                {candidate.rank === 3 && <Typography sx={{ fontSize: '1.2rem' }}>🥉</Typography>}
                {candidate.rank > 3 && (
                  <Typography variant="body2" sx={{ color: alpha('#fff', 0.6), fontWeight: 500 }}>
                    #{candidate.rank}
                  </Typography>
                )}
                {!candidate.rank && (
                  <Typography variant="body2" sx={{ color: alpha('#fff', 0.4) }}>--</Typography>
                )}
              </Box>
              
              {/* Candidate Info */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar 
                  sx={{ 
                    width: 44, 
                    height: 44, 
                    background: gradients.primary,
                    fontSize: '1rem',
                    fontWeight: 600,
                  }}
                >
                  {candidate.name.split(' ').map(n => n[0]).join('')}
                </Avatar>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body1" sx={{ color: '#fff', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {candidate.name}
                    </Typography>
                    {candidate.rank === 1 && <span style={{ fontSize: '0.8rem' }}>🏆</span>}
                  </Box>
                  <Typography variant="caption" sx={{ color: alpha('#fff', 0.6), display: 'block' }}>
                    📍 {candidate.location} • {candidate.experience} yrs
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5, flexWrap: 'wrap' }}>
                    {candidate.skills.slice(0, 3).map((skill, i) => (
                      <Chip
                        key={i}
                        label={skill}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.65rem',
                          background: alpha(colors.primary, 0.15),
                          border: `1px solid ${alpha(colors.primary, 0.3)}`,
                          color: alpha('#fff', 0.8),
                        }}
                      />
                    ))}
                    {candidate.skills.length > 3 && (
                      <Chip
                        label={`+${candidate.skills.length - 3}`}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.65rem',
                          background: alpha('#fff', 0.1),
                          color: alpha('#fff', 0.6),
                        }}
                      />
                    )}
                  </Box>
                </Box>
              </Box>
              
              {/* Match % */}
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                    {candidate.matchScore}%
                  </Typography>
                </Box>
                <ProgressBar progress={candidate.matchScore} barcolor={colors.primary} />
              </Box>
              
              {/* Interview Status */}
              <Box>
                <Chip
                  label={`${interviewConfig.icon} ${interviewConfig.label}`}
                  size="small"
                  sx={{
                    background: alpha(interviewConfig.color, 0.2),
                    border: `1px solid ${alpha(interviewConfig.color, 0.4)}`,
                    color: '#fff',
                    fontSize: '0.7rem',
                  }}
                />
                {candidate.interviewDeadline && (
                  <Typography variant="caption" sx={{ 
                    color: getDaysUntil(candidate.interviewDeadline) <= 2 ? colors.warning : alpha('#fff', 0.5),
                    display: 'block',
                    mt: 0.5,
                    fontSize: '0.65rem',
                  }}>
                    ⏰ {getDaysUntil(candidate.interviewDeadline)}d left
                  </Typography>
                )}
              </Box>
              
              {/* Rounds Progress */}
              <Box>
                <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                  {candidate.roundsCompleted}/{candidate.totalRounds}
                </Typography>
                <ProgressBar 
                  progress={(candidate.roundsCompleted / candidate.totalRounds) * 100} 
                  barcolor={candidate.roundsCompleted === candidate.totalRounds ? colors.success : colors.info} 
                />
              </Box>
              
              {/* Overall Score */}
              <Box>
                {candidate.overallScore !== null ? (
                  <>
                    <ScoreBadge score={candidate.overallScore}>
                      {candidate.overallScore}
                    </ScoreBadge>
                    <Typography variant="caption" sx={{ color: alpha('#fff', 0.5), display: 'block', mt: 0.5, fontSize: '0.65rem' }}>
                      {getScoreLabel(candidate.overallScore)}
                    </Typography>
                  </>
                ) : (
                  <Typography variant="body2" sx={{ color: alpha('#fff', 0.4) }}>--</Typography>
                )}
              </Box>
              
              {/* Round 1 */}
              <Box>
                {candidate.roundScores[0]?.score !== null ? (
                  <Box sx={{ 
                    background: alpha(getScoreColor(candidate.roundScores[0].score), 0.2),
                    borderRadius: 1,
                    px: 1,
                    py: 0.5,
                    textAlign: 'center',
                  }}>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {candidate.roundScores[0].score}
                    </Typography>
                  </Box>
                ) : (
                  <Typography variant="caption" sx={{ color: alpha('#fff', 0.4) }}>--</Typography>
                )}
              </Box>
              
              {/* Round 2 */}
              <Box>
                {candidate.roundScores[1]?.score !== null ? (
                  <Box sx={{ 
                    background: alpha(getScoreColor(candidate.roundScores[1].score), 0.2),
                    borderRadius: 1,
                    px: 1,
                    py: 0.5,
                    textAlign: 'center',
                  }}>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {candidate.roundScores[1].score}
                    </Typography>
                  </Box>
                ) : (
                  <Typography variant="caption" sx={{ color: alpha('#fff', 0.4) }}>
                    {candidate.roundScores[1]?.status === 'pending' ? '⏳' : '--'}
                  </Typography>
                )}
              </Box>
              
              {/* Round 3 */}
              <Box>
                {candidate.roundScores[2]?.score !== null ? (
                  <Box sx={{ 
                    background: alpha(getScoreColor(candidate.roundScores[2].score), 0.2),
                    borderRadius: 1,
                    px: 1,
                    py: 0.5,
                    textAlign: 'center',
                  }}>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                      {candidate.roundScores[2].score}
                    </Typography>
                  </Box>
                ) : (
                  <Typography variant="caption" sx={{ color: alpha('#fff', 0.4) }}>
                    {candidate.roundScores[2]?.status === 'pending' ? '⏳' : '--'}
                  </Typography>
                )}
              </Box>
              
              {/* Status */}
              <Box>
                <Chip
                  label={`${statusConfig.icon} ${statusConfig.label}`}
                  size="small"
                  sx={{
                    background: alpha(statusConfig.color, 0.2),
                    border: `1px solid ${alpha(statusConfig.color, 0.4)}`,
                    color: '#fff',
                    fontSize: '0.7rem',
                  }}
                />
              </Box>
              
              {/* Actions */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }} onClick={(e) => e.stopPropagation()}>
                <Tooltip title="View Profile">
                  <IconButton 
                    size="small" 
                    onClick={() => handleOpenProfile(candidate)}
                    sx={{ color: alpha('#fff', 0.7), '&:hover': { color: colors.primary } }}
                  >
                    👁️
                  </IconButton>
                </Tooltip>
                <Tooltip title="More Actions">
                  <IconButton 
                    size="small"
                    onClick={(e) => handleCandidateMenuOpen(e, candidate)}
                    sx={{ color: alpha('#fff', 0.7), '&:hover': { color: colors.primary } }}
                  >
                    ⋮
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>
          </CandidateRow>
        );
      })}
      
      {filteredCandidates.length === 0 && (
        <Box sx={{ 
          textAlign: 'center', 
          py: 8, 
          background: alpha('#1e293b', 0.3),
          borderRadius: 3,
          border: `1px dashed ${alpha('#fff', 0.2)}`,
        }}>
          <Typography sx={{ fontSize: '3rem', mb: 2 }}>🔍</Typography>
          <Typography variant="h6" sx={{ color: alpha('#fff', 0.7), mb: 1 }}>
            No candidates found
          </Typography>
          <Typography variant="body2" sx={{ color: alpha('#fff', 0.5) }}>
            Try adjusting your filters or search query
          </Typography>
          <Button
            onClick={handleClearFilters}
            sx={{ mt: 2, color: colors.primary, textTransform: 'none' }}
          >
            Clear All Filters
          </Button>
        </Box>
      )}
    </Box>
  );

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - GRID VIEW
  // ═══════════════════════════════════════════════════════════════════════════════
  
  const renderGridView = () => (
    <Box sx={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
      gap: 3,
      animation: `${fadeInUp} 0.5s ease-out`,
    }}>
      {filteredCandidates.map((candidate, index) => {
        const isSelected = selectedCandidates.includes(candidate.id);
        const statusConfig = getStatusConfig(candidate.status);
        const scoreColor = getScoreColor(candidate.overallScore);
        
        return (
          <CandidateCard
            key={candidate.id}
            cardcolor={isSelected ? colors.primary : scoreColor}
            onClick={() => handleOpenProfile(candidate)}
            sx={{ 
              animation: `${fadeInScale} 0.4s ease-out ${index * 0.05}s both`,
              position: 'relative',
            }}
          >
            <CardContent sx={{ p: 3 }}>
              {/* Checkbox */}
              <Box 
                sx={{ position: 'absolute', top: 12, left: 12 }}
                onClick={(e) => { e.stopPropagation(); handleSelectCandidate(candidate.id); }}
              >
                <Checkbox
                  checked={isSelected}
                  sx={{ color: alpha('#fff', 0.5), '&.Mui-checked': { color: colors.primary } }}
                />
              </Box>
              
              {/* Rank Badge */}
              {candidate.rank && candidate.rank <= 3 && (
                <Box sx={{ position: 'absolute', top: 12, right: 12, fontSize: '1.5rem' }}>
                  {candidate.rank === 1 && '🥇'}
                  {candidate.rank === 2 && '🥈'}
                  {candidate.rank === 3 && '🥉'}
                </Box>
              )}
              
              {/* Profile Section */}
              <Box sx={{ textAlign: 'center', mb: 2, pt: 2 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    margin: '0 auto',
                    background: gradients.primary,
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    mb: 1.5,
                    border: `3px solid ${alpha(scoreColor, 0.5)}`,
                  }}
                >
                  {candidate.name.split(' ').map(n => n[0]).join('')}
                </Avatar>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                  {candidate.name}
                </Typography>
                <Typography variant="body2" sx={{ color: alpha('#fff', 0.6) }}>
                  {candidate.currentRole} @ {candidate.currentCompany}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mt: 1 }}>
                  <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
                    📍 {candidate.location}
                  </Typography>
                  <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
                    💼 {candidate.experience} yrs
                  </Typography>
                </Box>
              </Box>
              
              {/* Match Score */}
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="caption" sx={{ color: alpha('#fff', 0.7) }}>Match Score</Typography>
                  <Typography variant="body2" sx={{ color: colors.primary, fontWeight: 600 }}>{candidate.matchScore}%</Typography>
                </Box>
                <ProgressBar progress={candidate.matchScore} barcolor={colors.primary} />
              </Box>
              
              {/* Overall Score */}
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: 3,
                mb: 2,
                p: 2,
                background: alpha(scoreColor, 0.1),
                borderRadius: 2,
              }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                    {candidate.overallScore !== null ? candidate.overallScore : '--'}
                  </Typography>
                  <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
                    Overall Score
                  </Typography>
                </Box>
                {candidate.rank && (
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h5" sx={{ color: alpha('#fff', 0.8), fontWeight: 600 }}>
                      #{candidate.rank}
                    </Typography>
                    <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
                      Rank
                    </Typography>
                  </Box>
                )}
              </Box>
              
              {/* Round Scores */}
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 2 }}>
                {candidate.roundScores.map((round, i) => (
                  <Box key={i} sx={{ textAlign: 'center' }}>
                    <Box sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: round.score !== null 
                        ? alpha(getScoreColor(round.score), 0.3)
                        : alpha('#fff', 0.1),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: `2px solid ${round.score !== null ? getScoreColor(round.score) : alpha('#fff', 0.2)}`,
                    }}>
                      <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                        {round.score !== null ? round.score : '--'}
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: alpha('#fff', 0.5), fontSize: '0.65rem' }}>
                      R{i + 1}
                    </Typography>
                  </Box>
                ))}
              </Box>
              
              {/* Skills */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, justifyContent: 'center', mb: 2 }}>
                {candidate.skills.slice(0, 4).map((skill, i) => (
                  <Chip
                    key={i}
                    label={skill}
                    size="small"
                    sx={{
                      fontSize: '0.7rem',
                      background: alpha(colors.primary, 0.15),
                      border: `1px solid ${alpha(colors.primary, 0.3)}`,
                      color: alpha('#fff', 0.8),
                    }}
                  />
                ))}
              </Box>
              
              {/* Status Badge */}
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                <Chip
                  label={`${statusConfig.icon} ${statusConfig.label}`}
                  sx={{
                    background: alpha(statusConfig.color, 0.2),
                    border: `1px solid ${alpha(statusConfig.color, 0.4)}`,
                    color: '#fff',
                    fontWeight: 600,
                  }}
                />
              </Box>
              
              {/* Actions */}
              <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }} onClick={(e) => e.stopPropagation()}>
                <Tooltip title="View Profile">
                  <IconButton 
                    size="small" 
                    onClick={() => handleOpenProfile(candidate)}
                    sx={{ 
                      color: '#fff',
                      background: alpha(colors.primary, 0.2),
                      '&:hover': { background: alpha(colors.primary, 0.3) },
                    }}
                  >
                    👁️
                  </IconButton>
                </Tooltip>
                <Tooltip title="Shortlist">
                  <IconButton 
                    size="small"
                    onClick={() => handleStatusChange(candidate.id, 'shortlisted')}
                    sx={{ 
                      color: '#fff',
                      background: alpha(colors.success, 0.2),
                      '&:hover': { background: alpha(colors.success, 0.3) },
                    }}
                  >
                    ⭐
                  </IconButton>
                </Tooltip>
                <Tooltip title="Email">
                  <IconButton 
                    size="small"
                    sx={{ 
                      color: '#fff',
                      background: alpha(colors.info, 0.2),
                      '&:hover': { background: alpha(colors.info, 0.3) },
                    }}
                  >
                    📧
                  </IconButton>
                </Tooltip>
                <Tooltip title="More">
                  <IconButton 
                    size="small"
                    onClick={(e) => handleCandidateMenuOpen(e, candidate)}
                    sx={{ 
                      color: '#fff',
                      background: alpha('#fff', 0.1),
                      '&:hover': { background: alpha('#fff', 0.2) },
                    }}
                  >
                    ⋮
                  </IconButton>
                </Tooltip>
              </Box>
            </CardContent>
          </CandidateCard>
        );
      })}
    </Box>
  );

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - KANBAN VIEW
  // ═══════════════════════════════════════════════════════════════════════════════
  
  const renderKanbanView = () => (
    <Box sx={{ 
      display: 'flex', 
      gap: 2, 
      overflowX: 'auto', 
      pb: 2,
      animation: `${fadeInUp} 0.5s ease-out`,
    }}>
      {kanbanColumns.map((column, colIndex) => (
        <KanbanColumn key={column.id} columncolor={column.color} sx={{ animation: `${fadeInUp} 0.4s ease-out ${colIndex * 0.1}s both` }}>
          {/* Column Header */}
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            mb: 2,
            pb: 2,
            borderBottom: `1px solid ${alpha(column.color, 0.3)}`,
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography sx={{ fontSize: '1.2rem' }}>{column.icon}</Typography>
              <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600 }}>
                {column.label}
              </Typography>
            </Box>
            <Chip
              label={column.candidates.length}
              size="small"
              sx={{
                background: alpha(column.color, 0.3),
                color: '#fff',
                fontWeight: 600,
                minWidth: 28,
              }}
            />
          </Box>
          
          {/* Kanban Cards */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {column.candidates.slice(0, 5).map((candidate, index) => (
              <KanbanCard
                key={candidate.id}
                cardcolor={column.color}
                onClick={() => handleOpenProfile(candidate)}
                sx={{ animation: `${fadeInLeft} 0.3s ease-out ${index * 0.05}s both` }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      background: gradients.primary,
                      fontSize: '0.75rem',
                    }}
                  >
                    {candidate.name.split(' ').map(n => n[0]).join('')}
                  </Avatar>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {candidate.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
                      {candidate.matchScore}% match
                    </Typography>
                  </Box>
                  {candidate.rank && candidate.rank <= 3 && (
                    <Typography sx={{ fontSize: '1rem' }}>
                      {candidate.rank === 1 && '🥇'}
                      {candidate.rank === 2 && '🥈'}
                      {candidate.rank === 3 && '🥉'}
                    </Typography>
                  )}
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
                    {candidate.roundsCompleted}/{candidate.totalRounds} rounds
                  </Typography>
                  {candidate.overallScore !== null && (
                    <ScoreBadge score={candidate.overallScore} sx={{ fontSize: '0.7rem', py: 0.25, px: 1 }}>
                      {candidate.overallScore}
                    </ScoreBadge>
                  )}
                </Box>
                
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
                  {candidate.skills.slice(0, 2).map((skill, i) => (
                    <Chip
                      key={i}
                      label={skill}
                      size="small"
                      sx={{
                        height: 18,
                        fontSize: '0.6rem',
                        background: alpha('#fff', 0.1),
                        color: alpha('#fff', 0.7),
                      }}
                    />
                  ))}
                </Box>
              </KanbanCard>
            ))}
            
            {column.candidates.length > 5 && (
              <Button
                size="small"
                sx={{ 
                  color: alpha('#fff', 0.6), 
                  textTransform: 'none',
                  fontSize: '0.75rem',
                }}
              >
                + {column.candidates.length - 5} more
              </Button>
            )}
            
            {column.candidates.length === 0 && (
              <Box sx={{ 
                textAlign: 'center', 
                py: 4,
                color: alpha('#fff', 0.4),
              }}>
                <Typography variant="body2">No candidates</Typography>
              </Box>
            )}
          </Box>
        </KanbanColumn>
      ))}
    </Box>
  );

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - PROFILE DRAWER
  // ═══════════════════════════════════════════════════════════════════════════════
  
  const renderProfileDrawer = () => {
    if (!selectedCandidate) return null;
    
    const candidate = selectedCandidate;
    const statusConfig = getStatusConfig(candidate.status);
    const scoreColor = getScoreColor(candidate.overallScore);
    const recommendationConfig = candidate.aiInsights ? getRecommendationConfig(candidate.aiInsights.recommendation) : null;
    
    return (
      <ProfileDrawer
        anchor="right"
        open={profileDrawerOpen}
        onClose={handleCloseProfile}
      >
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <Box sx={{ 
            p: 3, 
            background: `linear-gradient(135deg, ${alpha(scoreColor, 0.2)} 0%, ${alpha('#1e293b', 0.95)} 100%)`,
            borderBottom: `1px solid ${alpha('#fff', 0.1)}`,
          }}>
            {/* Navigation & Close */}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton 
                  size="small" 
                  onClick={() => navigateCandidate('prev')}
                  sx={{ color: alpha('#fff', 0.7), border: `1px solid ${alpha('#fff', 0.2)}` }}
                >
                  ◀
                </IconButton>
                <IconButton 
                  size="small" 
                  onClick={() => navigateCandidate('next')}
                  sx={{ color: alpha('#fff', 0.7), border: `1px solid ${alpha('#fff', 0.2)}` }}
                >
                  ▶
                </IconButton>
              </Box>
              <IconButton onClick={handleCloseProfile} sx={{ color: alpha('#fff', 0.7) }}>
                ✕
              </IconButton>
            </Box>
            
            {/* Profile Info */}
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  background: gradients.primary,
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  border: `3px solid ${alpha(scoreColor, 0.5)}`,
                }}
              >
                {candidate.name.split(' ').map(n => n[0]).join('')}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                  <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
                    {candidate.name}
                  </Typography>
                  {candidate.rank && candidate.rank <= 3 && (
                    <Typography sx={{ fontSize: '1.2rem' }}>
                      {candidate.rank === 1 && '🥇'}
                      {candidate.rank === 2 && '🥈'}
                      {candidate.rank === 3 && '🥉'}
                    </Typography>
                  )}
                </Box>
                <Typography variant="body2" sx={{ color: alpha('#fff', 0.7), mb: 1 }}>
                  {candidate.currentRole} @ {candidate.currentCompany}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                  <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
                    📧 {candidate.email}
                  </Typography>
                  <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
                    📞 {candidate.phone}
                  </Typography>
                  <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
                    📍 {candidate.location}
                  </Typography>
                </Box>
                
                {/* Quick Links */}
                <Box sx={{ display: 'flex', gap: 1, mt: 1.5 }}>
                  {candidate.linkedIn && (
                    <IconButton size="small" sx={{ color: '#0077b5', background: alpha('#0077b5', 0.1) }}>
                      🔗
                    </IconButton>
                  )}
                  {candidate.github && (
                    <IconButton size="small" sx={{ color: '#fff', background: alpha('#fff', 0.1) }}>
                      💻
                    </IconButton>
                  )}
                  {candidate.portfolio && (
                    <IconButton size="small" sx={{ color: colors.primary, background: alpha(colors.primary, 0.1) }}>
                      🌐
                    </IconButton>
                  )}
                </Box>
              </Box>
            </Box>
            
            {/* Meta Info */}
            <Box sx={{ 
              mt: 2, 
              p: 2, 
              background: alpha('#000', 0.2), 
              borderRadius: 2,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 2,
            }}>
              <Box>
                <Typography variant="caption" sx={{ color: alpha('#fff', 0.5) }}>Experience</Typography>
                <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>{candidate.experience} Years</Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: alpha('#fff', 0.5) }}>Education</Typography>
                <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>{candidate.education}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: alpha('#fff', 0.5) }}>Applied</Typography>
                <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>{getDaysAgo(candidate.appliedDate)}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: alpha('#fff', 0.5) }}>Match Score</Typography>
                <Typography variant="body2" sx={{ color: colors.primary, fontWeight: 600 }}>{candidate.matchScore}%</Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: alpha('#fff', 0.5) }}>Expected CTC</Typography>
                <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>{formatSalary(candidate.salaryExpectation)}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: alpha('#fff', 0.5) }}>Notice Period</Typography>
                <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>{candidate.noticePeriod} days</Typography>
              </Box>
            </Box>
            
            {/* Status Badge */}
            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
              <Chip
                label={`${statusConfig.icon} ${statusConfig.label}`}
                sx={{
                  background: alpha(statusConfig.color, 0.2),
                  border: `1px solid ${alpha(statusConfig.color, 0.4)}`,
                  color: '#fff',
                  fontWeight: 600,
                }}
              />
              {recommendationConfig && (
                <Chip
                  label={`${recommendationConfig.emoji} ${recommendationConfig.label}`}
                  sx={{
                    background: alpha(recommendationConfig.color, 0.2),
                    border: `1px solid ${alpha(recommendationConfig.color, 0.4)}`,
                    color: '#fff',
                    fontWeight: 600,
                  }}
                />
              )}
            </Box>
            
            {/* Quick Actions */}
            <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
              <ActionButton buttoncolor={colors.primary} size="small" startIcon={<span>📄</span>}>
                View Resume
              </ActionButton>
              <OutlinedActionButton buttoncolor={colors.info} size="small" startIcon={<span>📧</span>}>
                Email
              </OutlinedActionButton>
              <OutlinedActionButton buttoncolor={colors.success} size="small" startIcon={<span>📅</span>}>
                Schedule
              </OutlinedActionButton>
              <OutlinedActionButton buttoncolor={colors.secondary} size="small" startIcon={<span>📝</span>}>
                Add Note
              </OutlinedActionButton>
            </Box>
          </Box>
          
          {/* Tabs */}
          <TabsContainer
            value={profileTab}
            onChange={(e, v) => setProfileTab(v)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ borderBottom: `1px solid ${alpha('#fff', 0.1)}`, px: 2 }}
          >
            <Tab label="📊 Overview" />
            <Tab label="🎯 Interview Results" />
            <Tab label="📄 Resume" />
            <Tab label="📝 Notes" />
            <Tab label="📜 Activity" />
          </TabsContainer>
          
          {/* Tab Content */}
          <Box sx={{ flex: 1, overflow: 'auto', p: 3 }}>
            {/* Overview Tab */}
            {profileTab === 0 && (
              <Box sx={{ animation: `${fadeInUp} 0.3s ease-out` }}>
                {/* Skills */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle2" sx={{ color: alpha('#fff', 0.7), mb: 1.5 }}>
                    Skills Match
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {candidate.skills.map((skill, i) => {
                      const isRequired = job.requirements.includes(skill);
                      return (
                        <Chip
                          key={i}
                          label={`${skill} ${isRequired ? '✓' : ''}`}
                          sx={{
                            background: alpha(isRequired ? colors.success : colors.info, 0.15),
                            border: `1px solid ${alpha(isRequired ? colors.success : colors.info, 0.3)}`,
                            color: '#fff',
                          }}
                        />
                      );
                    })}
                  </Box>
                </Box>
                
                {/* Overall Performance */}
                <GlassCard cardcolor={scoreColor} sx={{ mb: 3 }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                      <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600 }}>
                        Overall Performance
                      </Typography>
                      {candidate.rank && (
                        <Chip
                          label={`🏆 Rank #${candidate.rank}`}
                          size="small"
                          sx={{ background: alpha(colors.warning, 0.2), color: '#fff' }}
                        />
                      )}
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h2" sx={{ color: '#fff', fontWeight: 700 }}>
                          {candidate.overallScore !== null ? candidate.overallScore : '--'}
                        </Typography>
                        <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
                          Overall Score
                        </Typography>
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <ProgressBar progress={candidate.overallScore || 0} barcolor={scoreColor} sx={{ height: 12, borderRadius: 6 }} />
                        <Typography variant="caption" sx={{ color: alpha('#fff', 0.6), mt: 1, display: 'block' }}>
                          {getScoreLabel(candidate.overallScore)}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </GlassCard>
                
                {/* AI Summary */}
                {candidate.aiInsights && (
                  <GlassCard cardcolor={recommendationConfig?.color || colors.primary} sx={{ mb: 3 }}>
                    <CardContent>
                      <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                        🤖 AI Summary
                      </Typography>
                      <Alert 
                        severity={candidate.aiInsights.recommendation === 'strong_hire' || candidate.aiInsights.recommendation === 'hire' ? 'success' : candidate.aiInsights.recommendation === 'maybe' ? 'warning' : 'error'}
                        sx={{ 
                          mb: 2,
                          background: alpha(recommendationConfig?.color || colors.primary, 0.1),
                          border: `1px solid ${alpha(recommendationConfig?.color || colors.primary, 0.3)}`,
                          '& .MuiAlert-message': { color: '#fff' },
                        }}
                      >
                        <strong>{recommendationConfig?.label}</strong> - Confidence: {candidate.aiInsights.confidence}%
                      </Alert>
                      
                      <Typography variant="body2" sx={{ color: alpha('#fff', 0.8), mb: 2 }}>
                        ✅ <strong>Strengths:</strong>
                      </Typography>
                      <Box sx={{ pl: 2, mb: 2 }}>
                        {candidate.aiInsights.strengths.map((s, i) => (
                          <Typography key={i} variant="body2" sx={{ color: alpha('#fff', 0.7), mb: 0.5 }}>
                            • {s}
                          </Typography>
                        ))}
                      </Box>
                      
                      <Typography variant="body2" sx={{ color: alpha('#fff', 0.8), mb: 2 }}>
                        ⚠️ <strong>Areas for Improvement:</strong>
                      </Typography>
                      <Box sx={{ pl: 2 }}>
                        {candidate.aiInsights.improvements.map((s, i) => (
                          <Typography key={i} variant="body2" sx={{ color: alpha('#fff', 0.7), mb: 0.5 }}>
                            • {s}
                          </Typography>
                        ))}
                      </Box>
                    </CardContent>
                  </GlassCard>
                )}
              </Box>
            )}
            
            {/* Interview Results Tab */}
            {profileTab === 1 && (
              <Box sx={{ animation: `${fadeInUp} 0.3s ease-out` }}>
                {candidate.overallScore !== null ? (
                  <>
                    {/* Overall Score Card */}
                    <GlassCard cardcolor={scoreColor} sx={{ mb: 3 }}>
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Box>
                            <Typography variant="h3" sx={{ color: '#fff', fontWeight: 700 }}>
                              {candidate.overallScore}/100
                            </Typography>
                            <Typography variant="body2" sx={{ color: alpha('#fff', 0.6) }}>
                              {getScoreLabel(candidate.overallScore)} • Rank #{candidate.rank} of {stats.completed}
                            </Typography>
                          </Box>
                          <Box sx={{ textAlign: 'right' }}>
                            <Typography variant="body2" sx={{ color: alpha('#fff', 0.6) }}>
                              ⏱️ Total Time
                            </Typography>
                            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600 }}>
                              {candidate.roundScores.reduce((acc, r) => {
                                if (!r.duration) return acc;
                                const [min, sec] = r.duration.split(':').map(Number);
                                return acc + min + sec / 60;
                              }, 0).toFixed(0)} mins
                            </Typography>
                          </Box>
                        </Box>
                      </CardContent>
                    </GlassCard>
                    
                    {/* Round-wise Breakdown */}
                    <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                      Round-wise Breakdown
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
                      {candidate.roundScores.map((round, index) => {
                        const roundColor = getScoreColor(round.score);
                        return (
                          <GlassCard key={index} cardcolor={roundColor}>
                            <CardContent sx={{ p: 2 }}>
                              <Box 
                                sx={{ 
                                  display: 'flex', 
                                  alignItems: 'center', 
                                  justifyContent: 'space-between',
                                  cursor: 'pointer',
                                }}
                                onClick={() => setExpandedRound(expandedRound === index ? null : index)}
                              >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                  <Box sx={{
                                    width: 50,
                                    height: 50,
                                    borderRadius: '50%',
                                    background: round.score !== null 
                                      ? alpha(roundColor, 0.3)
                                      : alpha('#fff', 0.1),
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    border: `2px solid ${round.score !== null ? roundColor : alpha('#fff', 0.2)}`,
                                  }}>
                                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>
                                      {round.score !== null ? round.score : '--'}
                                    </Typography>
                                  </Box>
                                  <Box>
                                    <Typography variant="subtitle2" sx={{ color: '#fff', fontWeight: 600 }}>
                                      Round {index + 1}: {round.name}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>
                                      {round.questions} Questions • {round.duration || '--'} mins
                                    </Typography>
                                  </Box>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                  <Chip
                                    label={round.status === 'completed' ? '✅ Done' : round.status === 'pending' ? '⏳ Pending' : '❌ Missed'}
                                    size="small"
                                    sx={{
                                      background: alpha(round.status === 'completed' ? colors.success : round.status === 'pending' ? colors.warning : colors.error, 0.2),
                                      color: '#fff',
                                    }}
                                  />
                                  <Typography sx={{ color: alpha('#fff', 0.5) }}>
                                    {expandedRound === index ? '▲' : '▼'}
                                  </Typography>
                                </Box>
                              </Box>
                              
                              <Collapse in={expandedRound === index}>
                                <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${alpha('#fff', 0.1)}` }}>
                                  {round.completedAt && (
                                    <Typography variant="caption" sx={{ color: alpha('#fff', 0.6), display: 'block', mb: 2 }}>
                                      📅 Completed: {formatDate(round.completedAt)}
                                    </Typography>
                                  )}
                                  <Button
                                    variant="outlined"
                                    size="small"
                                    sx={{
                                      color: colors.primary,
                                      borderColor: colors.primary,
                                      textTransform: 'none',
                                    }}
                                  >
                                    👁️ View Detailed Responses
                                  </Button>
                                </Box>
                              </Collapse>
                            </CardContent>
                          </GlassCard>
                        );
                      })}
                    </Box>
                    
                    {/* Skill-wise Analysis */}
                    {candidate.skillScores && (
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600, mb: 2 }}>
                          Skill-wise Analysis
                        </Typography>
                        <GlassCard cardcolor={colors.primary}>
                          <CardContent>
                            {Object.entries(candidate.skillScores).map(([skill, score]) => {
                              if (score === null) return null;
                              const skillLabels = {
                                technical: 'Technical Knowledge',
                                communication: 'Communication',
                                problemSolving: 'Problem Solving',
                                codeQuality: 'Code Quality',
                                systemDesign: 'System Design',
                                bestPractices: 'Best Practices',
                              };
                              const maxScore = Math.max(...Object.values(candidate.skillScores).filter(s => s !== null));
                              const minScore = Math.min(...Object.values(candidate.skillScores).filter(s => s !== null));
                              const isTop = score === maxScore;
                              const isLow = score === minScore && score < 70;
                              
                              return (
                                <Box key={skill} sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                                  <Typography variant="body2" sx={{ color: alpha('#fff', 0.8), width: 150 }}>
                                    {skillLabels[skill]}
                                  </Typography>
                                  <Box sx={{ flex: 1, height: 8, background: alpha('#fff', 0.1), borderRadius: 4, overflow: 'hidden' }}>
                                    <Box sx={{
                                      height: '100%',
                                      width: `${score}%`,
                                      background: `linear-gradient(90deg, ${isTop ? colors.success : isLow ? colors.warning : colors.primary}, ${alpha(isTop ? colors.success : isLow ? colors.warning : colors.primary, 0.7)})`,
                                      borderRadius: 4,
                                    }} />
                                  </Box>
                                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600, width: 50, textAlign: 'right' }}>
                                    {score}%
                                  </Typography>
                                  {isTop && <Typography sx={{ fontSize: '0.8rem' }}>🔥</Typography>}
                                  {isLow && <Typography sx={{ fontSize: '0.8rem' }}>⚠️</Typography>}
                                </Box>
                              );
                            })}
                          </CardContent>
                        </GlassCard>
                      </Box>
                    )}
                  </>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 6 }}>
                    <Typography sx={{ fontSize: '4rem', mb: 2 }}>📝</Typography>
                    <Typography variant="h6" sx={{ color: alpha('#fff', 0.7), mb: 1 }}>
                      No interview results yet
                    </Typography>
                    <Typography variant="body2" sx={{ color: alpha('#fff', 0.5) }}>
                      {candidate.interviewStatus === 'absent' 
                        ? 'Candidate missed the interview deadline'
                        : 'Interview is pending or in progress'}
                    </Typography>
                    {candidate.interviewStatus === 'absent' && (
                      <ActionButton buttoncolor={colors.primary} sx={{ mt: 2 }} startIcon={<span>🔄</span>}>
                        Re-invite Candidate
                      </ActionButton>
                    )}
                  </Box>
                )}
              </Box>
            )}
            
            {/* Resume Tab */}
            {profileTab === 2 && (
              <Box sx={{ animation: `${fadeInUp} 0.3s ease-out`, textAlign: 'center', py: 4 }}>
                <Typography sx={{ fontSize: '4rem', mb: 2 }}>📄</Typography>
                <Typography variant="h6" sx={{ color: alpha('#fff', 0.7), mb: 2 }}>
                  Resume Preview
                </Typography>
                <Box sx={{
                  background: alpha('#fff', 0.05),
                  border: `2px dashed ${alpha('#fff', 0.2)}`,
                  borderRadius: 3,
                  p: 4,
                  mb: 3,
                }}>
                  <Typography variant="body2" sx={{ color: alpha('#fff', 0.5), mb: 2 }}>
                    PDF viewer would be embedded here
                  </Typography>
                  <Typography variant="caption" sx={{ color: alpha('#fff', 0.4) }}>
                    {candidate.resumeUrl}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                  <ActionButton buttoncolor={colors.primary} startIcon={<span>📥</span>}>
                    Download Resume
                  </ActionButton>
                  <OutlinedActionButton buttoncolor={colors.info} startIcon={<span>🖨️</span>}>
                    Print
                  </OutlinedActionButton>
                </Box>
              </Box>
            )}
            
            {/* Notes Tab */}
            {profileTab === 3 && (
              <Box sx={{ animation: `${fadeInUp} 0.3s ease-out` }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600 }}>
                    Private Notes
                  </Typography>
                  <ActionButton buttoncolor={colors.primary} size="small" startIcon={<span>+</span>}>
                    Add Note
                  </ActionButton>
                </Box>
                
                {candidate.notes && candidate.notes.length > 0 ? (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {candidate.notes.map((note) => (
                      <GlassCard key={note.id} cardcolor={colors.info}>
                        <CardContent sx={{ p: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Avatar sx={{ width: 24, height: 24, fontSize: '0.7rem', bgcolor: colors.primary }}>
                                {note.author?.charAt(0) || 'A'}
                              </Avatar>
                              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 500 }}>
                                {note.author || 'Admin'}
                              </Typography>
                            </Box>
                            <Typography variant="caption" sx={{ color: alpha('#fff', 0.5) }}>
                              {formatDate(note.createdAt)}
                            </Typography>
                          </Box>
                          <Typography variant="body2" sx={{ color: alpha('#fff', 0.8) }}>
                            {note.text}
                          </Typography>
                        </CardContent>
                      </GlassCard>
                    ))}
                  </Box>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 6 }}>
                    <Typography sx={{ fontSize: '3rem', mb: 2 }}>📝</Typography>
                    <Typography variant="body2" sx={{ color: alpha('#fff', 0.5) }}>
                      No notes added yet
                    </Typography>
                  </Box>
                )}
              </Box>
            )}
            
            {/* Activity Tab */}
            {profileTab === 4 && (
              <Box sx={{ animation: `${fadeInUp} 0.3s ease-out` }}>
                <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 600, mb: 3 }}>
                  Activity Timeline
                </Typography>
                <Box sx={{ position: 'relative', pl: 3 }}>
                  <Box sx={{
                    position: 'absolute',
                    left: 8,
                    top: 0,
                    bottom: 0,
                    width: 2,
                    background: `linear-gradient(180deg, ${colors.primary}, ${alpha(colors.primary, 0.2)})`,
                  }} />
                  
                  {/* Sample activity items */}
                  {[
                    { icon: '📝', text: 'Applied for position', date: candidate.appliedDate, color: colors.primary },
                    { icon: '📧', text: 'Invitation email sent', date: candidate.appliedDate, color: colors.info },
                    ...(candidate.roundScores[0]?.completedAt ? [
                      { icon: '▶️', text: 'Started Round 1', date: candidate.roundScores[0].completedAt, color: colors.info },
                      { icon: '✅', text: `Completed Round 1 - Score: ${candidate.roundScores[0].score}/100`, date: candidate.roundScores[0].completedAt, color: colors.success },
                    ] : []),
                    ...(candidate.roundScores[1]?.completedAt ? [
                      { icon: '✅', text: `Completed Round 2 - Score: ${candidate.roundScores[1].score}/100`, date: candidate.roundScores[1].completedAt, color: colors.success },
                    ] : []),
                    ...(candidate.roundScores[2]?.completedAt ? [
                      { icon: '✅', text: `Completed Round 3 - Score: ${candidate.roundScores[2].score}/100`, date: candidate.roundScores[2].completedAt, color: colors.success },
                    ] : []),
                    ...(candidate.status === 'shortlisted' ? [
                      { icon: '⭐', text: 'Shortlisted for next round', date: new Date().toISOString(), color: colors.emerald },
                    ] : []),
                  ].map((activity, index) => (
                    <Box key={index} sx={{ display: 'flex', gap: 2, mb: 2, position: 'relative' }}>
                      <Box sx={{
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        background: alpha(activity.color, 0.3),
                        border: `2px solid ${activity.color}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.6rem',
                        position: 'absolute',
                        left: -3,
                        zIndex: 1,
                      }}>
                        {activity.icon}
                      </Box>
                      <Box sx={{ pl: 3 }}>
                        <Typography variant="body2" sx={{ color: '#fff' }}>
                          {activity.text}
                        </Typography>
                        <Typography variant="caption" sx={{ color: alpha('#fff', 0.5) }}>
                          {formatDate(activity.date)}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}
          </Box>
          
          {/* Action Footer */}
          <Box sx={{ 
            p: 2, 
            borderTop: `1px solid ${alpha('#fff', 0.1)}`,
            display: 'flex',
            gap: 1,
            flexWrap: 'wrap',
          }}>
            <ActionButton 
              buttoncolor={colors.success} 
              size="small"
              onClick={() => { handleStatusChange(candidate.id, 'shortlisted'); handleCloseProfile(); }}
              startIcon={<span>⭐</span>}
            >
              Shortlist
            </ActionButton>
            <ActionButton 
              buttoncolor={colors.orange} 
              size="small"
              onClick={() => { handleStatusChange(candidate.id, 'on_hold'); handleCloseProfile(); }}
              startIcon={<span>⏸️</span>}
            >
              On Hold
            </ActionButton>
            <ActionButton 
              buttoncolor={colors.error} 
              size="small"
              onClick={() => { handleStatusChange(candidate.id, 'rejected'); handleCloseProfile(); }}
              startIcon={<span>❌</span>}
            >
              Reject
            </ActionButton>
            <OutlinedActionButton buttoncolor={colors.info} size="small" startIcon={<span>📅</span>}>
              Schedule
            </OutlinedActionButton>
          </Box>
        </Box>
      </ProfileDrawer>
    );
  };

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - COMPARE DIALOG
  // ═══════════════════════════════════════════════════════════════════════════════

  const renderCompareDialog = () => {
    const candidatesToCompare = candidates.filter(c => selectedCandidates.includes(c.id));
    
    return (
      <Dialog
        open={compareDialogOpen}
        onClose={() => setCompareDialogOpen(false)}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            background: `linear-gradient(135deg, #1e293b 0%, #0f172a 100%)`,
            border: `1px solid ${alpha(colors.primary, 0.2)}`,
            borderRadius: 3,
          }
        }}
      >
        <DialogTitle sx={{ 
          color: '#fff', 
          borderBottom: `1px solid ${alpha('#fff', 0.1)}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            📊 Compare Candidates ({candidatesToCompare.length})
          </Typography>
          <IconButton onClick={() => setCompareDialogOpen(false)} sx={{ color: alpha('#fff', 0.7) }}>
            ✕
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          {candidatesToCompare.length > 0 && (
            <Box sx={{ overflowX: 'auto' }}>
              <Box sx={{ display: 'flex', gap: 2, minWidth: candidatesToCompare.length * 250 }}>
                {candidatesToCompare.map((candidate, index) => {
                  const isWinner = candidate.overallScore === Math.max(...candidatesToCompare.filter(c => c.overallScore).map(c => c.overallScore));
                  return (
                    <Box 
                      key={candidate.id}
                      sx={{ 
                        flex: 1, 
                        minWidth: 220,
                        p: 2,
                        borderRadius: 2,
                        background: isWinner 
                          ? `linear-gradient(135deg, ${alpha(colors.success, 0.15)} 0%, ${alpha(colors.success, 0.05)} 100%)`
                          : alpha('#1e293b', 0.5),
                        border: `1px solid ${alpha(isWinner ? colors.success : colors.primary, 0.3)}`,
                      }}
                    >
                      {/* Header */}
                      <Box sx={{ textAlign: 'center', mb: 2 }}>
                        {isWinner && (
                          <Chip 
                            label="🏆 Best Match" 
                            size="small"
                            sx={{ 
                              mb: 1, 
                              background: alpha(colors.success, 0.2), 
                              color: colors.success,
                              border: `1px solid ${alpha(colors.success, 0.3)}`,
                            }} 
                          />
                        )}
                        <Avatar sx={{ 
                          width: 80, 
                          height: 80, 
                          mx: 'auto', 
                          mb: 1,
                          background: gradients.primary,
                          fontSize: '2rem',
                        }}>
                          {candidate.name.charAt(0)}
                        </Avatar>
                        <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600 }}>
                          {candidate.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>
                          {candidate.currentRole}
                        </Typography>
                      </Box>
                      
                      {/* Stats */}
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>Overall Score</Typography>
                          <ScoreBadge score={candidate.overallScore || 0}>
                            {candidate.overallScore || '--'}
                          </ScoreBadge>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>Match %</Typography>
                          <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>{candidate.matchScore}%</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>Experience</Typography>
                          <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>{candidate.experience} yrs</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>Salary Ask</Typography>
                          <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>{formatSalary(candidate.salaryExpectation)}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ color: alpha('#fff', 0.7) }}>Notice</Typography>
                          <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>{candidate.noticePeriod} days</Typography>
                        </Box>
                        <Divider sx={{ borderColor: alpha('#fff', 0.1), my: 1 }} />
                        {candidate.roundScores?.map((round, idx) => (
                          <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="caption" sx={{ color: alpha('#fff', 0.6) }}>R{idx + 1}</Typography>
                            <ScoreBadge score={round.score || 0}>
                              {round.score || '--'}
                            </ScoreBadge>
                          </Box>
                        ))}
                      </Box>
                      
                      {/* Action */}
                      <Box sx={{ mt: 2 }}>
                        <ActionButton 
                          fullWidth 
                          buttoncolor={colors.primary}
                          size="small"
                          onClick={() => { handleOpenProfile(candidate); setCompareDialogOpen(false); }}
                        >
                          View Profile
                        </ActionButton>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          )}
          
          {/* AI Recommendation */}
          {candidatesToCompare.length > 0 && (
            <Box sx={{ 
              mt: 3, 
              p: 2, 
              borderRadius: 2, 
              background: alpha(colors.primary, 0.1),
              border: `1px solid ${alpha(colors.primary, 0.2)}`,
            }}>
              <Typography variant="subtitle2" sx={{ color: '#fff', mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                🤖 AI Recommendation
              </Typography>
              <Typography variant="body2" sx={{ color: alpha('#fff', 0.8) }}>
                Based on overall scores and job requirements, <strong style={{ color: colors.success }}>
                  {candidatesToCompare.find(c => c.overallScore === Math.max(...candidatesToCompare.filter(c => c.overallScore).map(c => c.overallScore)))?.name || 'N/A'}
                </strong> appears to be the strongest match for this position with the highest interview score and relevant experience.
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2, borderTop: `1px solid ${alpha('#fff', 0.1)}` }}>
          <OutlinedActionButton buttoncolor={colors.info} startIcon={<span>📥</span>}>
            Export Comparison
          </OutlinedActionButton>
          <OutlinedActionButton buttoncolor={colors.secondary} startIcon={<span>📧</span>}>
            Share with Team
          </OutlinedActionButton>
          <ActionButton buttoncolor={colors.primary} onClick={() => setCompareDialogOpen(false)}>
            Close
          </ActionButton>
        </DialogActions>
      </Dialog>
    );
  };

  // ═══════════════════════════════════════════════════════════════════════════════
  // RENDER - ANALYTICS PANEL
  // ═══════════════════════════════════════════════════════════════════════════════

  const renderAnalyticsPanel = () => {
    if (!analyticsExpanded) return null;
    
    const scoreDistribution = [
      { range: '90-100', count: candidates.filter(c => c.overallScore >= 90).length, color: colors.success },
      { range: '80-89', count: candidates.filter(c => c.overallScore >= 80 && c.overallScore < 90).length, color: colors.info },
      { range: '70-79', count: candidates.filter(c => c.overallScore >= 70 && c.overallScore < 80).length, color: colors.primary },
      { range: '60-69', count: candidates.filter(c => c.overallScore >= 60 && c.overallScore < 70).length, color: colors.warning },
      { range: '<60', count: candidates.filter(c => c.overallScore !== null && c.overallScore < 60).length, color: colors.error },
    ];
    
    const topPerformers = [...candidates]
      .filter(c => c.overallScore !== null)
      .sort((a, b) => b.overallScore - a.overallScore)
      .slice(0, 5);
    
    const roundAverages = [1, 2, 3].map(round => {
      const scores = candidates
        .filter(c => c.roundScores?.[round - 1]?.score !== null)
        .map(c => c.roundScores[round - 1].score);
      return scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    });
    
    return (
      <Collapse in={analyticsExpanded}>
        <GlassCard cardcolor={colors.purple} sx={{ mt: 3, animation: `${fadeInUp} 0.4s ease-out` }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                📈 Quick Analytics
              </Typography>
              <IconButton onClick={() => setAnalyticsExpanded(false)} sx={{ color: alpha('#fff', 0.7) }}>
                ✕
              </IconButton>
            </Box>
            
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 3 }}>
              {/* Score Distribution */}
              <Box sx={{ p: 2, borderRadius: 2, background: alpha('#1e293b', 0.5), border: `1px solid ${alpha('#fff', 0.1)}` }}>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2 }}>Score Distribution</Typography>
                {scoreDistribution.map((item, index) => (
                  <Box key={index} sx={{ mb: 1.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: alpha('#fff', 0.7) }}>{item.range}</Typography>
                      <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>{item.count}</Typography>
                    </Box>
                    <ProgressBar progress={(item.count / stats.completed) * 100} barcolor={item.color} />
                  </Box>
                ))}
              </Box>
              
              {/* Top Performers */}
              <Box sx={{ p: 2, borderRadius: 2, background: alpha('#1e293b', 0.5), border: `1px solid ${alpha('#fff', 0.1)}` }}>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2 }}>🏆 Top 5 Performers</Typography>
                {topPerformers.map((candidate, index) => (
                  <Box 
                    key={candidate.id} 
                    sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 1.5, 
                      mb: 1.5,
                      cursor: 'pointer',
                      '&:hover': { opacity: 0.8 },
                    }}
                    onClick={() => handleOpenProfile(candidate)}
                  >
                    <Typography sx={{ width: 24, color: index < 3 ? colors.warning : alpha('#fff', 0.5) }}>
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                    </Typography>
                    <Avatar sx={{ width: 28, height: 28, fontSize: '0.75rem', bgcolor: colors.primary }}>
                      {candidate.name.charAt(0)}
                    </Avatar>
                    <Typography variant="body2" sx={{ color: '#fff', flex: 1 }}>{candidate.name}</Typography>
                    <ScoreBadge score={candidate.overallScore}>{candidate.overallScore}</ScoreBadge>
                  </Box>
                ))}
              </Box>
              
              {/* Round Averages */}
              <Box sx={{ p: 2, borderRadius: 2, background: alpha('#1e293b', 0.5), border: `1px solid ${alpha('#fff', 0.1)}` }}>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2 }}>Round-wise Averages</Typography>
                {roundAverages.map((avg, index) => (
                  <Box key={index} sx={{ mb: 1.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: alpha('#fff', 0.7) }}>
                        Round {index + 1}: {job.interviewConfig.rounds[index]?.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>{avg}/100</Typography>
                    </Box>
                    <ProgressBar progress={avg} barcolor={getScoreColor(avg)} />
                  </Box>
                ))}
                <Box sx={{ mt: 2, p: 1.5, borderRadius: 1, background: alpha(colors.success, 0.1), border: `1px solid ${alpha(colors.success, 0.2)}` }}>
                  <Typography variant="caption" sx={{ color: colors.success }}>
                    ✨ Best Round: Round 2 (+{Math.max(...roundAverages) - Math.min(...roundAverages)} vs lowest)
                  </Typography>
                </Box>
              </Box>
              
              {/* Conversion Funnel */}
              <Box sx={{ p: 2, borderRadius: 2, background: alpha('#1e293b', 0.5), border: `1px solid ${alpha('#fff', 0.1)}` }}>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2 }}>Conversion Funnel</Typography>
                {[
                  { label: 'Applied', count: stats.total, percentage: 100 },
                  { label: 'Started', count: stats.total - stats.notStarted, percentage: Math.round(((stats.total - stats.notStarted) / stats.total) * 100) },
                  { label: 'Completed', count: stats.completed, percentage: Math.round((stats.completed / stats.total) * 100) },
                  { label: 'Shortlisted', count: stats.shortlisted, percentage: Math.round((stats.shortlisted / stats.total) * 100) },
                ].map((item, index) => (
                  <Box key={index} sx={{ mb: 1.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="caption" sx={{ color: alpha('#fff', 0.7) }}>{item.label}</Typography>
                      <Typography variant="caption" sx={{ color: '#fff', fontWeight: 600 }}>
                        {item.count} ({item.percentage}%)
                      </Typography>
                    </Box>
                    <ProgressBar progress={item.percentage} barcolor={colors.primary} />
                  </Box>
                ))}
              </Box>
            </Box>
            
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <ActionButton buttoncolor={colors.primary} startIcon={<span>📊</span>}>
                View Full Analytics Dashboard
              </ActionButton>
            </Box>
          </CardContent>
        </GlassCard>
      </Collapse>
    );
  };

  // ═══════════════════════════════════════════════════════════════════════════════
  // MAIN RENDER
  // ═══════════════════════════════════════════════════════════════════════════════

  return (
    <PageContainer>
      <ContentWrapper>
        {/* Sticky Header with Job Info */}
        {renderHeader()}
        
        {/* Pipeline Funnel */}
        {renderPipeline()}
        
        {/* Quick Stats Cards */}
        {renderStatsCards()}
        
        {/* Search, Filters & View Mode */}
        {renderFilters()}
        
        {/* Bulk Actions Bar */}
        {renderBulkActions()}
        
        {/* Candidates List/Grid/Kanban */}
        {viewMode === 'table' && renderTableView()}
        {viewMode === 'grid' && renderGridView()}
        {viewMode === 'kanban' && renderKanbanView()}
        
        {/* Profile Drawer */}
        {renderProfileDrawer()}
        
        {/* Compare Dialog */}
        {renderCompareDialog()}
        
        {/* Analytics Panel */}
        {renderAnalyticsPanel()}
        
        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert 
            severity={snackbar.severity} 
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            sx={{ 
              background: alpha('#1e293b', 0.95),
              backdropFilter: 'blur(10px)',
              border: `1px solid ${alpha(snackbar.severity === 'success' ? colors.success : snackbar.severity === 'error' ? colors.error : colors.warning, 0.3)}`,
              color: '#fff',
            }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
        
        {/* Candidate Quick Actions Menu */}
        <Menu
          anchorEl={candidateMenuAnchor}
          open={Boolean(candidateMenuAnchor)}
          onClose={handleCandidateMenuClose}
          PaperProps={{
            sx: {
              background: alpha('#1e293b', 0.95),
              backdropFilter: 'blur(20px)',
              border: `1px solid ${alpha(colors.primary, 0.2)}`,
              borderRadius: 2,
              minWidth: 200,
            }
          }}
        >
          <MenuItem onClick={() => { selectedCandidateForMenu && handleOpenProfile(selectedCandidateForMenu); handleCandidateMenuClose(); }} sx={{ color: '#fff' }}>
            <ListItemIcon sx={{ color: alpha('#fff', 0.7) }}>👁️</ListItemIcon>
            View Profile
          </MenuItem>
          <MenuItem onClick={() => { window.open(selectedCandidateForMenu?.resumeUrl, '_blank'); handleCandidateMenuClose(); }} sx={{ color: '#fff' }}>
            <ListItemIcon sx={{ color: alpha('#fff', 0.7) }}>📄</ListItemIcon>
            View Resume
          </MenuItem>
          <Divider sx={{ borderColor: alpha('#fff', 0.1) }} />
          <MenuItem onClick={() => { selectedCandidateForMenu && handleStatusChange(selectedCandidateForMenu.id, 'shortlisted'); handleCandidateMenuClose(); }} sx={{ color: colors.success }}>
            <ListItemIcon sx={{ color: colors.success }}>⭐</ListItemIcon>
            Shortlist
          </MenuItem>
          <MenuItem onClick={() => { selectedCandidateForMenu && handleStatusChange(selectedCandidateForMenu.id, 'on_hold'); handleCandidateMenuClose(); }} sx={{ color: colors.orange }}>
            <ListItemIcon sx={{ color: colors.orange }}>⏸️</ListItemIcon>
            Put On Hold
          </MenuItem>
          <MenuItem onClick={() => { selectedCandidateForMenu && handleStatusChange(selectedCandidateForMenu.id, 'rejected'); handleCandidateMenuClose(); }} sx={{ color: colors.error }}>
            <ListItemIcon sx={{ color: colors.error }}>❌</ListItemIcon>
            Reject
          </MenuItem>
          <Divider sx={{ borderColor: alpha('#fff', 0.1) }} />
          <MenuItem onClick={handleCandidateMenuClose} sx={{ color: '#fff' }}>
            <ListItemIcon sx={{ color: alpha('#fff', 0.7) }}>📧</ListItemIcon>
            Send Email
          </MenuItem>
          <MenuItem onClick={handleCandidateMenuClose} sx={{ color: '#fff' }}>
            <ListItemIcon sx={{ color: alpha('#fff', 0.7) }}>📅</ListItemIcon>
            Schedule Interview
          </MenuItem>
          {selectedCandidateForMenu?.interviewStatus === 'absent' && (
            <MenuItem onClick={handleCandidateMenuClose} sx={{ color: colors.info }}>
              <ListItemIcon sx={{ color: colors.info }}>🔄</ListItemIcon>
              Re-invite for Interview
            </MenuItem>
          )}
        </Menu>
      </ContentWrapper>
    </PageContainer>
  );
};

export default JobCandidatesManagement;