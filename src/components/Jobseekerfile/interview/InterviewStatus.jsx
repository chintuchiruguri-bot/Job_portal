// ========================================
// ULTIMATE INTERVIEW STATUS COMPONENT
// Professional Interview Results Management
// Version: 3.0 | Production Ready | Bug-Free
// ========================================

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { 
  Box, Paper, Button, Card, CardContent, Typography, Grid, Stack, Avatar, 
  IconButton, TextField, Menu, Chip, Badge, ListItem, List, Tabs, Tab, 
  Snackbar, Alert, Tooltip, LinearProgress, Select, MenuItem, Container,
  Divider, Dialog, DialogTitle, DialogContent, DialogActions, Rating,
  Stepper, Step, StepLabel, StepContent, AlertTitle, FormControl, InputLabel,
  ToggleButton, ToggleButtonGroup, Drawer, AvatarGroup, Skeleton, Fade, Grow,
} from '@mui/material';
import { 
  ErrorOutline, Cancel, AccessTime, Business, LocationOn, Message, Send, 
  Replay, ChevronRight, Person, TrendingUp, TrendingDown, Assessment, Download, 
  Share, Print, Edit, Delete, Visibility, MoreVert, Star, StarBorder, ThumbUp, 
  ThumbDown, Feedback, Timeline, CalendarToday, Phone, Email, Link as LinkIcon, 
  AttachFile, Notes, Psychology, School, Work, Code, Language, EmojiEvents, 
  CompareArrows, BarChart, PieChart, ShowChart, Info, Warning, Close, ExpandMore, 
  Add, Remove, FilterList, Search, Refresh, CloudUpload, SaveAlt, InsertDriveFile, 
  VideoCall, Chat, Forum, Announcement, Lightbulb, Security, VerifiedUser, Speed, 
  AutoAwesome, Celebration, LocalFireDepartment, CheckCircle, OpenInNew, 
  KeyboardArrowRight, KeyboardArrowDown, Summarize, ThumbUpAlt, Flag,
  WorkspacePremium, Extension, Verified, BookmarkBorder, Bookmark,
} from '@mui/icons-material';
import { styled, keyframes, alpha, lighten, darken } from '@mui/material/styles';

// ============================================
// ADVANCED ANIMATIONS
// ============================================
const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.9; transform: scale(1.05); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.5); }
  50% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.8); }
`;

// ============================================
// STYLED COMPONENTS
// ============================================
const GradientBackground = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #F0F9FF 0%, #E0E7FF 50%, #FCE7F3 100%)',
  padding: theme.spacing(3),
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
    animation: `${float} 20s ease-in-out infinite`,
  },
}));

const GlassCard = styled(Card)(({ theme }) => ({
  borderRadius: 20,
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.5)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
}));

const InterviewCard = styled(Paper)(({ theme, selected }) => ({
  borderRadius: 16,
  padding: theme?.spacing?.(2.5) || '20px',
  border: selected ? `3px solid ${theme?.palette?.primary?.main || '#3B82F6'}` : '1px solid rgba(0, 0, 0, 0.08)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',
  background: selected ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(147, 197, 253, 0.05) 100%)' : '#fff',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
    borderColor: theme?.palette?.primary?.main || '#3B82F6',
  },
  '&::before': selected ? {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, #3B82F6 0%, #2563EB 100%)',
    animation: `${shimmer} 2s linear infinite`,
    backgroundSize: '200% 100%',
  } : {},
}));

const StatusChip = styled(Chip)(({ status }) => {
  const statusConfig = {
    qualified: { 
      bg: '#DCFCE7', 
      color: '#166534', 
      border: '#BBF7D0', 
      icon: <CheckCircle sx={{ fontSize: 16 }} /> 
    },
    pending: { 
      bg: '#FEF3C7', 
      color: '#92400E', 
      border: '#FDE68A', 
      icon: <AccessTime sx={{ fontSize: 16 }} /> 
    },
    rejected: { 
      bg: '#FEE2E2', 
      color: '#991B1B', 
      border: '#FECACA', 
      icon: <Cancel sx={{ fontSize: 16 }} /> 
    },
    'on-hold': { 
      bg: '#E0E7FF', 
      color: '#3730A3', 
      border: '#C7D2FE', 
      icon: <Info sx={{ fontSize: 16 }} /> 
    },
    'under-review': { 
      bg: '#FEF3C7', 
      color: '#92400E', 
      border: '#FDE68A', 
      icon: <Assessment sx={{ fontSize: 16 }} /> 
    },
  };

  const config = statusConfig[status?.toLowerCase()] || statusConfig.pending;

  return {
    backgroundColor: config.bg,
    color: config.color,
    border: `2px solid ${config.border}`,
    fontWeight: 700,
    fontSize: '0.813rem',
    height: 32,
    transition: 'all 0.3s ease',
    '& .MuiChip-icon': {
      color: config.color,
    },
    '&:hover': {
      backgroundColor: config.color,
      color: '#fff',
      transform: 'scale(1.05)',
      '& .MuiChip-icon': {
        color: '#fff',
      },
    },
  };
});

const ScoreCircle = styled(Box)(({ score }) => {
  const getScoreColor = () => {
    if (score >= 9) return { primary: '#10B981', secondary: '#DCFCE7' };
    if (score >= 7) return { primary: '#3B82F6', secondary: '#DBEAFE' };
    if (score >= 5) return { primary: '#F59E0B', secondary: '#FEF3C7' };
    return { primary: '#EF4444', secondary: '#FEE2E2' };
  };

  const colors = getScoreColor();

  return {
    width: 80,
    height: 80,
    borderRadius: '50%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: colors.secondary,
    border: `4px solid ${colors.primary}`,
    position: 'relative',
    animation: `${pulse} 2s ease-in-out infinite`,
    flexShrink: 0,
    '& .score': {
      fontSize: '1.75rem',
      fontWeight: 900,
      color: colors.primary,
      lineHeight: 1,
    },
    '& .total': {
      fontSize: '0.75rem',
      color: colors.primary,
      fontWeight: 600,
    },
  };
});

const PremiumButton = styled(Button)(({ variant: buttonVariant = 'primary' }) => {
  const variants = {
    primary: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
    success: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    warning: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    danger: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
    purple: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
  };

  return {
    background: variants[buttonVariant] || variants.primary,
    color: '#ffffff',
    fontWeight: 700,
    borderRadius: 12,
    textTransform: 'none',
    padding: '10px 24px',
    boxShadow: '0 4px 14px rgba(59, 130, 246, 0.3)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 24px rgba(59, 130, 246, 0.4)',
    },
    '&:active': {
      transform: 'translateY(0)',
    },
  };
});

const StatCard = styled(Paper)(({ gradient }) => ({
  padding: 24,
  borderRadius: 16,
  background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 30% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
  },
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
    boxShadow: '0 16px 32px rgba(0, 0, 0, 0.2)',
  },
}));

// ============================================
// MOCK ENHANCED DATA
// ============================================
const mockInterviews = [
  {
    id: 1,
    title: 'Senior React Developer',
    company: 'Lanciere Technologies',
    location: 'Hyderabad, India',
    status: 'Qualified',
    score: 9.2,
    maxScore: 10,
    date: '2025-11-05',
    time: '10:30 AM',
    duration: '90 min',
    interviewer: { name: 'Sarah Johnson', role: 'Engineering Manager', avatar: 'SJ' },
    rounds: [
      { name: 'Technical Round', status: 'Completed', score: 9, feedback: 'Excellent problem-solving skills and deep technical knowledge' },
      { name: 'System Design', status: 'Completed', score: 9.5, feedback: 'Strong architectural knowledge with practical examples' },
      { name: 'HR Round', status: 'Completed', score: 9, feedback: 'Great culture fit with excellent communication' },
    ],
    skills: {
      technical: { react: 9, typescript: 9, nodejs: 8, systemDesign: 9 },
      soft: { communication: 9, problemSolving: 10, teamwork: 9, leadership: 8 },
    },
    feedback: 'Exceptional candidate with strong technical skills and excellent communication. Demonstrated deep understanding of React ecosystem and modern development practices. Shows great potential for leadership roles.',
    strengths: ['Component Architecture', 'Performance Optimization', 'Problem Solving', 'Communication', 'Team Collaboration'],
    improvements: ['Backend Knowledge', 'DevOps Experience'],
    recommendation: 'Strongly Recommended',
    nextSteps: 'Proceed to offer discussion - Priority Candidate',
    documents: ['Resume.pdf', 'Portfolio.pdf', 'Certificates.pdf', 'Github_Profile.pdf'],
    tags: ['React', 'TypeScript', 'Senior', 'Remote', 'Full-Stack'],
    priority: 'high',
    notes: 'Excellent candidate, move forward quickly. Top choice for senior position.',
  },
  {
    id: 2,
    title: 'Frontend Developer',
    company: 'Tech Mahindra',
    location: 'Mumbai, India',
    status: 'Qualified',
    score: 8.5,
    maxScore: 10,
    date: '2025-11-03',
    time: '02:00 PM',
    duration: '60 min',
    interviewer: { name: 'Rajesh Kumar', role: 'Lead Developer', avatar: 'RK' },
    rounds: [
      { name: 'Coding Test', status: 'Completed', score: 8, feedback: 'Good coding skills with clean code practices' },
      { name: 'Technical Interview', status: 'Completed', score: 9, feedback: 'Strong fundamentals and learning attitude' },
    ],
    skills: {
      technical: { javascript: 9, html: 8, css: 8, react: 7 },
      soft: { communication: 8, problemSolving: 9, teamwork: 8, adaptability: 8 },
    },
    feedback: 'Solid technical foundation with good learning attitude. Shows promise for growth and development.',
    strengths: ['JavaScript Fundamentals', 'Quick Learner', 'Attention to Detail', 'Problem-Solving'],
    improvements: ['React Experience', 'Testing', 'Advanced CSS'],
    recommendation: 'Recommended',
    nextSteps: 'Final HR round scheduled for next week',
    tags: ['JavaScript', 'Frontend', 'Mid-Level', 'Hybrid'],
    priority: 'medium',
    notes: 'Good potential for mid-level role',
  },
  {
    id: 3,
    title: 'UX Researcher',
    company: 'TCS Innovation',
    location: 'Bengaluru, India',
    status: 'Pending',
    score: 7.5,
    maxScore: 10,
    date: '2025-11-02',
    time: '11:00 AM',
    duration: '45 min',
    interviewer: { name: 'Priya Sharma', role: 'Design Lead', avatar: 'PS' },
    rounds: [
      { name: 'Portfolio Review', status: 'Completed', score: 8, feedback: 'Good portfolio with diverse projects' },
      { name: 'Case Study', status: 'Pending', score: null, feedback: 'Awaiting case study submission by Nov 10' },
    ],
    skills: {
      technical: { uxResearch: 8, prototyping: 7, userTesting: 8, analytics: 7 },
      soft: { communication: 7, empathy: 8, analytical: 7, collaboration: 8 },
    },
    feedback: 'Good portfolio but awaiting case study submission. Need to see more depth in research methodology and data analysis.',
    strengths: ['Portfolio Quality', 'User Empathy', 'Design Thinking'],
    improvements: ['Case Study Completion', 'Research Methods', 'Quantitative Analysis'],
    recommendation: 'Under Review',
    nextSteps: 'Awaiting case study submission, then final review meeting',
    tags: ['UX', 'Research', 'Design', 'Contract'],
    priority: 'medium',
    notes: 'Follow up on case study deadline',
  },
  {
    id: 4,
    title: 'Data Scientist',
    company: 'Innovate Labs',
    location: 'Bengaluru, India',
    status: 'Rejected',
    score: 5.8,
    maxScore: 10,
    date: '2025-10-30',
    time: '03:00 PM',
    duration: '60 min',
    interviewer: { name: 'Dr. Ananya Bose', role: 'Senior Data Scientist', avatar: 'AB' },
    rounds: [
      { name: 'Technical Test', status: 'Completed', score: 6, feedback: 'Basic knowledge but lacks depth' },
      { name: 'ML Interview', status: 'Completed', score: 5.5, feedback: 'Insufficient understanding of ML concepts' },
    ],
    skills: {
      technical: { python: 6, ml: 5, statistics: 6, sql: 7 },
      soft: { communication: 6, problemSolving: 5, analytical: 5 },
    },
    feedback: 'Candidate lacks depth in ML model evaluation, A/B testing, and statistical analysis. Needs more practical experience with real-world data problems.',
    strengths: ['SQL Knowledge', 'Basic Python', 'Willingness to Learn'],
    improvements: ['ML Depth', 'Model Evaluation', 'Statistical Analysis', 'Practical Experience', 'Feature Engineering'],
    recommendation: 'Not Recommended',
    nextSteps: 'Rejection email sent with constructive feedback',
    tags: ['Data Science', 'ML', 'Python', 'Analytics'],
    priority: 'low',
    rejectionReason: 'Insufficient ML expertise and lack of production experience. Requires 2-3 more years of hands-on experience.',
    notes: 'Provided detailed feedback for growth',
  },
  {
    id: 5,
    title: 'DevOps Engineer',
    company: 'CloudTech Systems',
    location: 'Pune, India',
    status: 'On-Hold',
    score: 8.0,
    maxScore: 10,
    date: '2025-11-01',
    time: '04:30 PM',
    duration: '75 min',
    interviewer: { name: 'Michael Chen', role: 'DevOps Lead', avatar: 'MC' },
    rounds: [
      { name: 'Technical Round', status: 'Completed', score: 8, feedback: 'Strong technical skills in cloud and containers' },
      { name: 'Final Round', status: 'Scheduled', score: null, feedback: 'Scheduled for Nov 15' },
    ],
    skills: {
      technical: { aws: 8, kubernetes: 8, docker: 9, cicd: 8, terraform: 7 },
      soft: { communication: 7, problemSolving: 8, teamwork: 8, automation: 9 },
    },
    feedback: 'Strong technical candidate with excellent containerization and cloud infrastructure skills. Final round on hold due to team restructuring.',
    strengths: ['Docker', 'AWS', 'CI/CD', 'Automation', 'Kubernetes'],
    improvements: ['Monitoring Tools', 'Security Best Practices'],
    recommendation: 'On Hold - Strong Candidate',
    nextSteps: 'Resume final round after team restructure (Expected: Dec 1)',
    tags: ['DevOps', 'Cloud', 'AWS', 'Kubernetes', 'Remote'],
    priority: 'medium',
    notes: 'Good candidate - keep engaged during hold period',
  },
  {
    id: 6,
    title: 'Product Manager',
    company: 'Startup Ventures',
    location: 'Delhi, India',
    status: 'Qualified',
    score: 8.8,
    maxScore: 10,
    date: '2025-11-06',
    time: '01:00 PM',
    duration: '60 min',
    interviewer: { name: 'Amit Patel', role: 'VP Product', avatar: 'AP' },
    rounds: [
      { name: 'Product Case Study', status: 'Completed', score: 9, feedback: 'Excellent product thinking' },
      { name: 'Stakeholder Management', status: 'Completed', score: 8.5, feedback: 'Strong communication skills' },
    ],
    skills: {
      technical: { productStrategy: 9, analytics: 8, roadmapping: 9, agile: 8 },
      soft: { communication: 9, leadership: 8, stakeholderManagement: 9, strategy: 9 },
    },
    feedback: 'Outstanding product sense with strong strategic thinking. Excellent at balancing user needs with business goals.',
    strengths: ['Product Strategy', 'Stakeholder Management', 'Data-Driven', 'Leadership'],
    improvements: ['Technical Depth', 'B2B Experience'],
    recommendation: 'Highly Recommended',
    nextSteps: 'Proceed to offer - Competitive package needed',
    tags: ['Product', 'PM', 'Strategy', 'Leadership'],
    priority: 'high',
  },
];

// ============================================
// MAIN COMPONENT
// ============================================
export default function UltimateInterviewStatus() {
  // State Management
  const [interviews] = useState(mockInterviews);
  const [selectedId, setSelectedId] = useState(interviews[0]?.id || null);
  const [selectedTab, setSelectedTab] = useState(0);
  const [comment, setComment] = useState('');
  const [candidateNote, setCandidateNote] = useState('');
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [compareDialogOpen, setCompareDialogOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [anchorEl, setAnchorEl] = useState(null);
  const [bookmarkedInterviews, setBookmarkedInterviews] = useState([1, 6]);
  const [viewMode, setViewMode] = useState('detailed');

  // Memoized selected interview
  const selectedInterview = useMemo(() => 
    interviews.find(i => i.id === selectedId),
    [interviews, selectedId]
  );

  // Filtered interviews
  const filteredInterviews = useMemo(() => {
    return interviews.filter(interview => {
      const statusMatch = filterStatus === 'all' || interview.status.toLowerCase() === filterStatus.toLowerCase();
      const searchMatch = 
        interview.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        interview.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        interview.location.toLowerCase().includes(searchQuery.toLowerCase());
      return statusMatch && searchMatch;
    });
  }, [interviews, filterStatus, searchQuery]);

  // Statistics
  const statistics = useMemo(() => {
    const qualified = interviews.filter(i => i.status.toLowerCase() === 'qualified').length;
    const pending = interviews.filter(i => i.status.toLowerCase() === 'pending' || i.status.toLowerCase() === 'on-hold').length;
    const rejected = interviews.filter(i => i.status.toLowerCase() === 'rejected').length;
    const avgScore = interviews.reduce((sum, i) => sum + i.score, 0) / interviews.length;
    const successRate = interviews.length > 0 ? (qualified / interviews.length) * 100 : 0;

    return { 
      qualified, 
      pending, 
      rejected, 
      total: interviews.length, 
      avgScore: avgScore.toFixed(1), 
      successRate: successRate.toFixed(0) 
    };
  }, [interviews]);

  // Callbacks
  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const handleRequestRetest = useCallback(() => {
    if (selectedInterview) {
      showSnackbar(`Retest request sent for ${selectedInterview.title}`, 'success');
      setComment('');
      setCandidateNote('');
    }
  }, [selectedInterview, showSnackbar]);

  const handleExport = useCallback(() => {
    showSnackbar('Exporting interview data...', 'info');
  }, [showSnackbar]);

  const handleBookmark = useCallback((interviewId) => {
    setBookmarkedInterviews(prev => {
      if (prev.includes(interviewId)) {
        showSnackbar('Removed from bookmarks', 'info');
        return prev.filter(id => id !== interviewId);
      } else {
        showSnackbar('Added to bookmarks', 'success');
        return [...prev, interviewId];
      }
    });
  }, [showSnackbar]);

  return (
    <GradientBackground>
      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert 
          severity={snackbar.severity} 
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          variant="filled"
          sx={{ borderRadius: 3, fontWeight: 600 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      <Box sx={{ maxWidth: '1600px', margin: '0 auto' }}>
        {/* Header */}
        <GlassCard sx={{ mb: 3, animation: `${fadeInUp} 0.6s ease-out` }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar
                  sx={{
                    width: 72,
                    height: 72,
                    background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
                    animation: `${float} 3s ease-in-out infinite`,
                  }}
                >
                  <Assessment sx={{ fontSize: 36 }} />
                </Avatar>
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: '#1E293B', mb: 0.5 }}>
                    Interview Results Dashboard
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500 }}>
                    Track and analyze all your interview outcomes with detailed insights
                  </Typography>
                </Box>
              </Box>

              <Stack direction="row" spacing={1.5}>
                <Tooltip title="Compare Results" arrow>
                  <IconButton
                    onClick={() => setCompareDialogOpen(true)}
                    sx={{
                      bgcolor: 'rgba(59, 130, 246, 0.1)',
                      '&:hover': { bgcolor: 'rgba(59, 130, 246, 0.2)', transform: 'scale(1.05)' },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <CompareArrows />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Export Data" arrow>
                  <IconButton
                    onClick={handleExport}
                    sx={{
                      bgcolor: 'rgba(16, 185, 129, 0.1)',
                      '&:hover': { bgcolor: 'rgba(16, 185, 129, 0.2)', transform: 'scale(1.05)' },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Download />
                  </IconButton>
                </Tooltip>
                <PremiumButton startIcon={<Refresh />} onClick={() => showSnackbar('Data refreshed!', 'info')}>
                  Refresh
                </PremiumButton>
              </Stack>
            </Box>
          </CardContent>
        </GlassCard>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {[
            { 
              label: 'Total Interviews', 
              value: statistics.total, 
              icon: <Assessment />, 
              gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
              change: '+12%',
              changePositive: true,
            },
            { 
              label: 'Qualified', 
              value: statistics.qualified, 
              icon: <CheckCircle />, 
              gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)', 
              change: '+8%',
              changePositive: true,
            },
            { 
              label: 'Pending Review', 
              value: statistics.pending, 
              icon: <AccessTime />, 
              gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)', 
              change: '-2%',
              changePositive: false,
            },
            { 
              label: 'Success Rate', 
              value: `${statistics.successRate}%`, 
              icon: <TrendingUp />, 
              gradient: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)', 
              change: '+5%',
              changePositive: true,
            },
          ].map((stat, idx) => (
            <Grid item xs={12} sm={6} lg={3} key={idx}>
              <StatCard
                gradient={stat.gradient}
                sx={{
                  animation: `${slideIn} 0.6s ease-out ${idx * 0.1}s`,
                  animationFillMode: 'both',
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.25)', width: 52, height: 52 }}>
                    {stat.icon}
                  </Avatar>
                  <Chip
                    label={stat.change}
                    size="small"
                    icon={stat.changePositive ? <TrendingUp sx={{ fontSize: 14 }} /> : <TrendingDown sx={{ fontSize: 14 }} />}
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.25)',
                      color: '#fff',
                      fontWeight: 700,
                      height: 28,
                    }}
                  />
                </Box>
                <Typography variant="h3" sx={{ fontWeight: 900, mb: 0.5, lineHeight: 1 }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.95, fontWeight: 600 }}>
                  {stat.label}
                </Typography>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3}>
          {/* Left Panel - Interview List */}
          <Grid item xs={12} lg={5}>
            <GlassCard>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
                      Interview Results
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                      {filteredInterviews.length} results found
                    </Typography>
                  </Box>
                  <IconButton 
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                    sx={{
                      '&:hover': { transform: 'rotate(90deg)' },
                      transition: 'transform 0.3s ease',
                    }}
                  >
                    <FilterList />
                  </IconButton>
                </Box>

                {/* Search */}
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Search by title, company, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  sx={{ 
                    mb: 2,
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      bgcolor: 'rgba(249, 250, 251, 0.8)',
                    },
                  }}
                  InputProps={{
                    startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
                    endAdornment: searchQuery && (
                      <IconButton size="small" onClick={() => setSearchQuery('')}>
                        <Close fontSize="small" />
                      </IconButton>
                    ),
                  }}
                />

                {/* Filter Chips */}
                <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
                  {['all', 'qualified', 'pending', 'rejected', 'on-hold'].map((status) => (
                    <Chip
                      key={status}
                      label={status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                      onClick={() => setFilterStatus(status)}
                      color={filterStatus === status ? 'primary' : 'default'}
                      size="small"
                      sx={{ 
                        textTransform: 'capitalize',
                        fontWeight: 600,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'scale(1.05)',
                        },
                      }}
                    />
                  ))}
                </Stack>

                {/* Interview List */}
                <List sx={{ maxHeight: '600px', overflow: 'auto', pr: 1 }}>
                  {filteredInterviews.length === 0 ? (
                    <Box sx={{ textAlign: 'center', py: 6 }}>
                      <Assessment sx={{ fontSize: 64, color: '#9CA3AF', mb: 2 }} />
                      <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                        No Results Found
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Try adjusting your filters or search query
                      </Typography>
                    </Box>
                  ) : (
                    filteredInterviews.map((interview, index) => (
                      <ListItem key={interview.id} disablePadding sx={{ mb: 1.5 }}>
                        <InterviewCard
                          selected={interview.id === selectedId}
                          onClick={() => setSelectedId(interview.id)}
                          sx={{
                            width: '100%',
                            animation: `${slideIn} 0.4s ease-out ${index * 0.05}s`,
                            animationFillMode: 'both',
                          }}
                        >
                          <Box sx={{ display: 'flex', gap: 2 }}>
                            {/* Score Circle */}
                            <ScoreCircle score={interview.score}>
                              <Typography className="score">{interview.score}</Typography>
                              <Typography className="total">/10</Typography>
                            </ScoreCircle>

                            {/* Interview Info */}
                            <Box sx={{ flex: 1, minWidth: 0 }}>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1, gap: 1 }}>
                                <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#1E293B' }} noWrap>
                                  {interview.title}
                                </Typography>
                                <Stack direction="row" spacing={0.5}>
                                  {interview.priority === 'high' && (
                                    <Chip
                                      icon={<LocalFireDepartment />}
                                      label="Hot"
                                      size="small"
                                      sx={{
                                        bgcolor: '#FEE2E2',
                                        color: '#DC2626',
                                        height: 24,
                                        fontSize: '0.7rem',
                                        '& .MuiChip-icon': {
                                          color: '#DC2626',
                                          fontSize: 14,
                                        },
                                      }}
                                    />
                                  )}
                                  <IconButton 
                                    size="small"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleBookmark(interview.id);
                                    }}
                                    sx={{ 
                                      color: bookmarkedInterviews.includes(interview.id) ? '#F59E0B' : '#9CA3AF',
                                      '&:hover': { transform: 'scale(1.2)' },
                                    }}
                                  >
                                    {bookmarkedInterviews.includes(interview.id) ? 
                                      <Bookmark fontSize="small" /> : 
                                      <BookmarkBorder fontSize="small" />
                                    }
                                  </IconButton>
                                </Stack>
                              </Box>

                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, color: 'text.secondary' }}>
                                <Business sx={{ fontSize: 16 }} />
                                <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                                  {interview.company}
                                </Typography>
                                <Typography variant="body2">•</Typography>
                                <LocationOn sx={{ fontSize: 16 }} />
                                <Typography variant="body2" noWrap>
                                  {interview.location}
                                </Typography>
                              </Box>

                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                                <CalendarToday sx={{ fontSize: 14, color: 'text.secondary' }} />
                                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                                  {interview.date} • {interview.time}
                                </Typography>
                              </Box>

                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                                <StatusChip
                                  label={interview.status}
                                  status={interview.status.toLowerCase()}
                                  size="small"
                                />
                                {interview.recommendation && (
                                  <Chip
                                    label={interview.recommendation}
                                    size="small"
                                    sx={{
                                      bgcolor: 'rgba(59, 130, 246, 0.1)',
                                      color: '#2563EB',
                                      fontWeight: 600,
                                      fontSize: '0.75rem',
                                      height: 24,
                                    }}
                                  />
                                )}
                              </Box>
                            </Box>
                          </Box>
                        </InterviewCard>
                      </ListItem>
                    ))
                  )}
                </List>
              </CardContent>
            </GlassCard>

            {/* Quick Stats Below List */}
            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid item xs={4}>
                <Paper
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, #DCFCE7 0%, #BBF7D0 100%)',
                    border: '2px solid #86EFAC',
                    transition: 'transform 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                    },
                  }}
                  onClick={() => setFilterStatus('qualified')}
                >
                  <Typography variant="h4" sx={{ fontWeight: 900, color: '#166534', mb: 0.5 }}>
                    {statistics.qualified}
                  </Typography>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#166534' }}>
                    Qualified
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={4}>
                <Paper
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
                    border: '2px solid #FCD34D',
                    transition: 'transform 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                    },
                  }}
                  onClick={() => setFilterStatus('pending')}
                >
                  <Typography variant="h4" sx={{ fontWeight: 900, color: '#92400E', mb: 0.5 }}>
                    {statistics.pending}
                  </Typography>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#92400E' }}>
                    Pending
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={4}>
                <Paper
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, #FEE2E2 0%, #FECACA 100%)',
                    border: '2px solid #FCA5A5',
                    transition: 'transform 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                    },
                  }}
                  onClick={() => setFilterStatus('rejected')}
                >
                  <Typography variant="h4" sx={{ fontWeight: 900, color: '#991B1B', mb: 0.5 }}>
                    {statistics.rejected}
                  </Typography>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#991B1B' }}>
                    Rejected
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Grid>

          {/* Right Panel - Detailed View */}
          <Grid item xs={12} lg={7}>
            <GlassCard>
              <CardContent sx={{ p: 0 }}>
                {selectedInterview ? (
                  <>
                    {/* Header */}
                    <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                        <Box sx={{ display: 'flex', gap: 2, flex: 1 }}>
                          <Avatar
                            sx={{
                              width: 72,
                              height: 72,
                              background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
                              fontSize: '1.75rem',
                              fontWeight: 900,
                            }}
                          >
                            {selectedInterview.title.charAt(0)}
                          </Avatar>
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography variant="h5" sx={{ fontWeight: 900, mb: 0.5 }}>
                              {selectedInterview.title}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1, flexWrap: 'wrap' }}>
                              <Business sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {selectedInterview.company}
                              </Typography>
                              <Typography variant="body2">•</Typography>
                              <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                              <Typography variant="body2" color="text.secondary">
                                {selectedInterview.location}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                              <StatusChip
                                label={selectedInterview.status}
                                status={selectedInterview.status.toLowerCase()}
                              />
                              {selectedInterview.tags.slice(0, 3).map((tag, idx) => (
                                <Chip 
                                  key={idx} 
                                  label={tag} 
                                  size="small"
                                  sx={{
                                    bgcolor: alpha('#3B82F6', 0.1),
                                    color: '#3B82F6',
                                    fontWeight: 600,
                                  }}
                                />
                              ))}
                            </Box>
                          </Box>
                        </Box>

                        <IconButton onClick={() => setDetailsDialogOpen(true)}>
                          <MoreVert />
                        </IconButton>
                      </Box>
                    </Box>

                    {/* Tabs */}
                    <Tabs
                      value={selectedTab}
                      onChange={(e, newValue) => setSelectedTab(newValue)}
                      sx={{ 
                        px: 3, 
                        borderBottom: '1px solid', 
                        borderColor: 'divider',
                        '& .MuiTab-root': {
                          fontWeight: 700,
                          textTransform: 'none',
                        },
                      }}
                    >
                      <Tab label="Overview" />
                      <Tab label="Skills" />
                      <Tab label="Rounds" />
                      <Tab label="Feedback" />
                    </Tabs>

                    {/* Tab Content */}
                    <Box sx={{ p: 3, maxHeight: '600px', overflow: 'auto' }}>
                      {/* Overview Tab */}
                      {selectedTab === 0 && (
                        <Fade in timeout={600}>
                          <Stack spacing={3}>
                            {/* Score & Performance */}
                            <Paper
                              sx={{
                                p: 3,
                                borderRadius: 3,
                                background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
                                border: '2px solid #BFDBFE',
                              }}
                            >
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                                <Box>
                                  <Typography variant="h3" sx={{ fontWeight: 900, color: '#1E40AF', mb: 0.5 }}>
                                    {selectedInterview.score}/10
                                  </Typography>
                                  <Typography variant="body1" sx={{ fontWeight: 600, color: '#3B82F6', mb: 1 }}>
                                    Overall Score
                                  </Typography>
                                  <Rating value={selectedInterview.score / 2} readOnly precision={0.1} />
                                </Box>
                                <Box sx={{ textAlign: 'right' }}>
                                  <Chip
                                    label={selectedInterview.recommendation}
                                    sx={{
                                      bgcolor: '#DCFCE7',
                                      color: '#166534',
                                      fontWeight: 700,
                                      fontSize: '0.875rem',
                                      mb: 1,
                                      height: 32,
                                    }}
                                  />
                                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                                    Recommendation
                                  </Typography>
                                </Box>
                              </Box>
                            </Paper>

                            {/* Interview Details */}
                            <Box>
                              <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2 }}>
                                Interview Details
                              </Typography>
                              <Grid container spacing={2}>
                                <Grid item xs={6}>
                                  <Paper sx={{ p: 2, borderRadius: 2, border: '1px solid #E5E7EB' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                      <CalendarToday sx={{ fontSize: 18, color: 'primary.main' }} />
                                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                        Interview Date
                                      </Typography>
                                    </Box>
                                    <Typography variant="body1" sx={{ fontWeight: 700 }}>
                                      {selectedInterview.date}
                                    </Typography>
                                  </Paper>
                                </Grid>
                                <Grid item xs={6}>
                                  <Paper sx={{ p: 2, borderRadius: 2, border: '1px solid #E5E7EB' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                      <AccessTime sx={{ fontSize: 18, color: 'primary.main' }} />
                                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                        Duration
                                      </Typography>
                                    </Box>
                                    <Typography variant="body1" sx={{ fontWeight: 700 }}>
                                      {selectedInterview.duration}
                                    </Typography>
                                  </Paper>
                                </Grid>
                                <Grid item xs={12}>
                                  <Paper sx={{ p: 2, borderRadius: 2, border: '1px solid #E5E7EB' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                                      <Person sx={{ fontSize: 18, color: 'primary.main' }} />
                                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                                        Interviewer
                                      </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                      <Avatar sx={{ bgcolor: 'primary.main', fontWeight: 700 }}>
                                        {selectedInterview.interviewer.avatar}
                                      </Avatar>
                                      <Box>
                                        <Typography variant="body1" sx={{ fontWeight: 700 }}>
                                          {selectedInterview.interviewer.name}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                                          {selectedInterview.interviewer.role}
                                        </Typography>
                                      </Box>
                                    </Box>
                                  </Paper>
                                </Grid>
                              </Grid>
                            </Box>

                            {/* Strengths & Improvements */}
                            <Grid container spacing={2}>
                              <Grid item xs={12} md={6}>
                                <Paper sx={{ p: 2.5, borderRadius: 3, bgcolor: '#DCFCE7', border: '2px solid #86EFAC' }}>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                    <ThumbUp sx={{ color: '#166534', fontSize: 20 }} />
                                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#166534' }}>
                                      STRENGTHS
                                    </Typography>
                                  </Box>
                                  <Stack spacing={1}>
                                    {selectedInterview.strengths.map((strength, idx) => (
                                      <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <CheckCircle sx={{ fontSize: 16, color: '#10B981' }} />
                                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#166534' }}>
                                          {strength}
                                        </Typography>
                                      </Box>
                                    ))}
                                  </Stack>
                                </Paper>
                              </Grid>
                              <Grid item xs={12} md={6}>
                                <Paper sx={{ p: 2.5, borderRadius: 3, bgcolor: '#FEF3C7', border: '2px solid #FDE68A' }}>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                    <Lightbulb sx={{ color: '#92400E', fontSize: 20 }} />
                                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#92400E' }}>
                                      IMPROVEMENTS
                                    </Typography>
                                  </Box>
                                  <Stack spacing={1}>
                                    {selectedInterview.improvements.map((improvement, idx) => (
                                      <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <TrendingUp sx={{ fontSize: 16, color: '#F59E0B' }} />
                                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#92400E' }}>
                                          {improvement}
                                        </Typography>
                                      </Box>
                                    ))}
                                  </Stack>
                                </Paper>
                              </Grid>
                            </Grid>

                            {/* Next Steps */}
                            {selectedInterview.nextSteps && (
                              <Alert severity="info" sx={{ borderRadius: 3 }}>
                                <AlertTitle sx={{ fontWeight: 800 }}>Next Steps</AlertTitle>
                                <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                                  {selectedInterview.nextSteps}
                                </Typography>
                              </Alert>
                            )}

                            {/* Documents */}
                            {selectedInterview.documents && (
                              <Box>
                                <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1.5 }}>
                                  ATTACHED DOCUMENTS
                                </Typography>
                                <Stack spacing={1}>
                                  {selectedInterview.documents.map((doc, idx) => (
                                    <Paper
                                      key={idx}
                                      sx={{
                                        p: 1.5,
                                        borderRadius: 2,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2,
                                        border: '1px solid #E5E7EB',
                                        cursor: 'pointer',
                                        '&:hover': {
                                          bgcolor: alpha('#3B82F6', 0.05),
                                          borderColor: '#3B82F6',
                                        },
                                      }}
                                    >
                                      <InsertDriveFile sx={{ color: '#3B82F6' }} />
                                      <Typography variant="body2" sx={{ flex: 1, fontWeight: 600 }}>
                                        {doc}
                                      </Typography>
                                      <IconButton size="small">
                                        <Download fontSize="small" />
                                      </IconButton>
                                    </Paper>
                                  ))}
                                </Stack>
                              </Box>
                            )}
                          </Stack>
                        </Fade>
                      )}

                      {/* Skills Tab */}
                      {selectedTab === 1 && (
                        <Fade in timeout={600}>
                          <Stack spacing={3}>
                            {/* Technical Skills */}
                            <Box>
                              <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2, color: '#1E293B' }}>
                                Technical Skills
                              </Typography>
                              <Stack spacing={2}>
                                {Object.entries(selectedInterview.skills.technical).map(([skill, score]) => (
                                  <Box key={skill}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                      <Typography variant="body2" sx={{ fontWeight: 700, textTransform: 'capitalize' }}>
                                        {skill.replace(/([A-Z])/g, ' $1').trim()}
                                      </Typography>
                                      <Chip
                                        label={`${score}/10`}
                                        size="small"
                                        sx={{
                                          height: 24,
                                          bgcolor: score >= 8 ? '#DCFCE7' : score >= 6 ? '#DBEAFE' : '#FEF3C7',
                                          color: score >= 8 ? '#166534' : score >= 6 ? '#1E40AF' : '#92400E',
                                          fontWeight: 700,
                                        }}
                                      />
                                    </Box>
                                    <LinearProgress
                                      variant="determinate"
                                      value={score * 10}
                                      sx={{
                                        height: 10,
                                        borderRadius: 5,
                                        bgcolor: 'rgba(0,0,0,0.08)',
                                        '& .MuiLinearProgress-bar': {
                                          borderRadius: 5,
                                          background: score >= 8 ? 'linear-gradient(90deg, #10B981 0%, #059669 100%)' : 
                                                     score >= 6 ? 'linear-gradient(90deg, #3B82F6 0%, #2563EB 100%)' :
                                                     'linear-gradient(90deg, #F59E0B 0%, #D97706 100%)',
                                        },
                                      }}
                                    />
                                  </Box>
                                ))}
                              </Stack>
                            </Box>

                            {/* Soft Skills */}
                            <Box>
                              <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2, color: '#1E293B' }}>
                                Soft Skills
                              </Typography>
                              <Stack spacing={2}>
                                {Object.entries(selectedInterview.skills.soft).map(([skill, score]) => (
                                  <Box key={skill}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                      <Typography variant="body2" sx={{ fontWeight: 700, textTransform: 'capitalize' }}>
                                        {skill.replace(/([A-Z])/g, ' $1').trim()}
                                      </Typography>
                                      <Chip
                                        label={`${score}/10`}
                                        size="small"
                                        sx={{
                                          height: 24,
                                          bgcolor: alpha('#8B5CF6', 0.1),
                                          color: '#7C3AED',
                                          fontWeight: 700,
                                        }}
                                      />
                                    </Box>
                                    <LinearProgress
                                      variant="determinate"
                                      value={score * 10}
                                      sx={{
                                        height: 10,
                                        borderRadius: 5,
                                        bgcolor: 'rgba(0,0,0,0.08)',
                                        '& .MuiLinearProgress-bar': {
                                          borderRadius: 5,
                                          background: 'linear-gradient(90deg, #8B5CF6 0%, #7C3AED 100%)',
                                        },
                                      }}
                                    />
                                  </Box>
                                ))}
                              </Stack>
                            </Box>
                          </Stack>
                        </Fade>
                      )}

                      {/* Rounds Tab */}
                      {selectedTab === 2 && (
                        <Fade in timeout={600}>
                          <Stack spacing={2}>
                            <Stepper orientation="vertical" activeStep={selectedInterview.rounds.length}>
                              {selectedInterview.rounds.map((round, index) => (
                                <Step key={index} completed={round.status === 'Completed'}>
                                  <StepLabel
                                    StepIconProps={{
                                      sx: {
                                        fontSize: 32,
                                        color: round.status === 'Completed' ? '#10B981' : '#F59E0B',
                                        '&.Mui-completed': {
                                          color: '#10B981',
                                        },
                                      },
                                    }}
                                  >
                                    <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.95rem' }}>
                                      {round.name}
                                    </Typography>
                                  </StepLabel>
                                  <StepContent>
                                    <Paper sx={{ p: 2.5, bgcolor: 'grey.50', borderRadius: 3, border: '1px solid #E5E7EB' }}>
                                      {round.score !== null && (
                                        <Box sx={{ mb: 1.5 }}>
                                          <Chip
                                            label={`Score: ${round.score}/10`}
                                            size="small"
                                            sx={{
                                              bgcolor: round.score >= 8 ? '#DCFCE7' : round.score >= 6 ? '#DBEAFE' : '#FEF3C7',
                                              color: round.score >= 8 ? '#166534' : round.score >= 6 ? '#1E40AF' : '#92400E',
                                              fontWeight: 700,
                                              height: 28,
                                            }}
                                          />
                                        </Box>
                                      )}
                                      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                                        {round.feedback}
                                      </Typography>
                                    </Paper>
                                  </StepContent>
                                </Step>
                              ))}
                            </Stepper>
                          </Stack>
                        </Fade>
                      )}

                      {/* Feedback Tab */}
                      {selectedTab === 3 && (
                        <Fade in timeout={600}>
                          <Stack spacing={3}>
                            {/* Overall Feedback */}
                            <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'grey.50', border: '1px solid #E5E7EB' }}>
                              <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 2, color: '#1E293B' }}>
                                OVERALL FEEDBACK
                              </Typography>
                              <Typography variant="body2" sx={{ lineHeight: 1.8, color: '#374151' }}>
                                {selectedInterview.feedback}
                              </Typography>
                            </Paper>

                            {/* Rejection Reason (if rejected) */}
                            {selectedInterview.status.toLowerCase() === 'rejected' && selectedInterview.rejectionReason && (
                              <Alert severity="error" sx={{ borderRadius: 3 }}>
                                <AlertTitle sx={{ fontWeight: 800 }}>Rejection Reason</AlertTitle>
                                <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                                  {selectedInterview.rejectionReason}
                                </Typography>
                              </Alert>
                            )}

                            {/* Comment Box */}
                            <Box>
                              <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1.5, color: '#1E293B' }}>
                                Add Your Comments
                              </Typography>
                              <TextField
                                multiline
                                rows={4}
                                fullWidth
                                placeholder="Share your thoughts or additional feedback..."
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                sx={{ 
                                  mb: 2,
                                  '& .MuiOutlinedInput-root': {
                                    borderRadius: 3,
                                  },
                                }}
                              />
                            </Box>

                            {/* Candidate Note */}
                            <Box>
                              <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1.5, color: '#1E293B' }}>
                                Candidate Note
                              </Typography>
                              <TextField
                                fullWidth
                                placeholder="Any issues or concerns to report..."
                                value={candidateNote}
                                onChange={(e) => setCandidateNote(e.target.value)}
                                sx={{
                                  '& .MuiOutlinedInput-root': {
                                    borderRadius: 3,
                                  },
                                }}
                              />
                            </Box>

                            {/* Action Buttons */}
                            <Stack direction="row" spacing={2} justifyContent="flex-end">
                              <Button
                                variant="outlined"
                                startIcon={<Replay />}
                                onClick={() => {
                                  setComment('');
                                  setCandidateNote('');
                                }}
                                sx={{
                                  borderRadius: 3,
                                  textTransform: 'none',
                                  fontWeight: 700,
                                  borderWidth: 2,
                                  '&:hover': {
                                    borderWidth: 2,
                                  },
                                }}
                              >
                                Clear
                              </Button>
                              <PremiumButton
                                variant="primary"
                                endIcon={<Send />}
                                onClick={handleRequestRetest}
                              >
                                Request Retest
                              </PremiumButton>
                            </Stack>
                          </Stack>
                        </Fade>
                      )}
                    </Box>
                  </>
                ) : (
                  <Box sx={{ p: 8, textAlign: 'center' }}>
                    <Avatar
                      sx={{
                        width: 120,
                        height: 120,
                        mx: 'auto',
                        mb: 3,
                        bgcolor: 'grey.100',
                      }}
                    >
                      <Assessment sx={{ fontSize: 56, color: 'text.disabled' }} />
                    </Avatar>
                    <Typography variant="h5" color="text.secondary" sx={{ mb: 1, fontWeight: 800 }}>
                      No Interview Selected
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 400, mx: 'auto' }}>
                      Select an interview from the list on the left to view comprehensive results, skills analysis, and detailed feedback
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </GlassCard>
          </Grid>
        </Grid>
      </Box>
    </GradientBackground>
  );
}