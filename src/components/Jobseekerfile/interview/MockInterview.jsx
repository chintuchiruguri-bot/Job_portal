import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  Stack,
  Chip,
  LinearProgress,
  Divider,
  TextField,
  IconButton,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Tabs,
  Tab,
  Alert,
  AlertTitle,
  Snackbar,
  Tooltip,
  FormControl,
  Select,
  InputLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Rating,
  Slider,
  CircularProgress,
  Badge,
  Switch,
} from '@mui/material';
import { styled, keyframes, alpha } from '@mui/material/styles';
import {
  VideoCall,
  Mic,
  MicOff,
  Videocam,
  VideocamOff,
  Settings,
  PlayArrow,
  Stop,
  Pause,
  Save,
  Assistant,
  Insights,
  Timeline,
  School,
  Assessment,
  Add,
  MoreVert,
  ThumbUp,
  ThumbDown,
  Flag,
  Star,
  Download,
  Share,
  Edit,
  Delete,
  Refresh,
  History,
  TrendingUp,
  CheckCircle,
  Error as ErrorIcon,
  Warning,
  Close,
  ExpandMore,
  Psychology,
  EmojiEvents,
  LocalFireDepartment,
  Lightbulb,
  Code,
  Business,
  HealthAndSafety,
  Campaign,
  DesignServices,
  Analytics,
  AccessTime,
  Timer,
  CalendarToday,
  QuestionAnswer,
  MenuBook,
  Visibility,
  Bookmark,
  Search,
} from '@mui/icons-material';

// Advanced Animations
const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.9; transform: scale(1.05); }
`;

const recording = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Styled Components
const GradientBackground = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #F0F9FF 0%, #E0E7FF 50%, #FEF3C7 100%)',
  backgroundSize: '400% 400%',
  animation: `${shimmer} 15s ease infinite`,
  position: 'relative',
  padding: theme.spacing(4),
}));

const GlassCard = styled(Card)(({ theme }) => ({
  borderRadius: 24,
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.5)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.4s ease',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 48px rgba(0, 0, 0, 0.15)',
  },
}));

const InterviewCard = styled(Card)(({ theme }) => ({
  height: '100%',
  borderRadius: 20,
  transition: 'all 0.3s ease',
  border: '2px solid transparent',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
    borderColor: theme?.palette?.primary?.main || '#1976d2',
  },
}));

const VideoPreview = styled(Box)(({ theme, isRecording }) => ({
  width: '100%',
  height: 480,
  backgroundColor: theme?.palette?.grey?.[900] || '#212121',
  borderRadius: 20,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme?.palette?.common?.white || '#ffffff',
  position: 'relative',
  overflow: 'hidden',
  border: isRecording ? `3px solid ${theme?.palette?.error?.main || '#d32f2f'}` : '3px solid transparent',
  animation: isRecording ? `${pulse} 2s ease-in-out infinite` : 'none',
}));

const RecordingIndicator = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 20,
  left: 20,
  background: theme?.palette?.error?.main || '#d32f2f',
  color: '#fff',
  padding: '8px 16px',
  borderRadius: 24,
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  fontWeight: 700,
  animation: `${recording} 1.5s ease-in-out infinite`,
  '&::before': {
    content: '""',
    width: 12,
    height: 12,
    borderRadius: '50%',
    backgroundColor: '#fff',
  },
}));

const StatCard = styled(Paper)(({ theme, color = 'primary' }) => {
  const colors = {
    primary: { bg: alpha(theme?.palette?.primary?.main || '#1976d2', 0.1), border: theme?.palette?.primary?.main || '#1976d2' },
    success: { bg: alpha(theme?.palette?.success?.main || '#388e3c', 0.1), border: theme?.palette?.success?.main || '#388e3c' },
    warning: { bg: alpha(theme?.palette?.warning?.main || '#f57c00', 0.1), border: theme?.palette?.warning?.main || '#f57c00' },
    error: { bg: alpha(theme?.palette?.error?.main || '#d32f2f', 0.1), border: theme?.palette?.error?.main || '#d32f2f' },
  };

  return {
    padding: theme?.spacing?.(3) || '24px',
    borderRadius: 16,
    background: colors[color].bg,
    border: `2px solid ${colors[color].border}`,
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-4px)',
      boxShadow: `0 8px 24px ${alpha(colors[color].border, 0.25)}`,
    },
  };
});

const PremiumButton = styled(Button)(({ variant: buttonVariant = 'primary' }) => {
  const variants = {
    primary: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
    success: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    error: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
    warning: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
  };

  return {
    background: variants[buttonVariant] || variants.primary,
    color: '#ffffff',
    fontWeight: 700,
    borderRadius: 12,
    textTransform: 'none',
    padding: '12px 32px',
    boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 24px rgba(59, 130, 246, 0.5)',
    },
  };
});

// Mock Data
const interviewCategories = [
  { id: 'technical', name: 'Technical', icon: <Code />, color: '#3B82F6' },
  { id: 'behavioral', name: 'Behavioral', icon: <Psychology />, color: '#8B5CF6' },
  { id: 'case-study', name: 'Case Study', icon: <Analytics />, color: '#10B981' },
  { id: 'system-design', name: 'System Design', icon: <DesignServices />, color: '#F59E0B' },
];

const mockInterviews = [
  {
    id: 1,
    title: 'Software Engineering - FAANG Prep',
    category: 'technical',
    industry: 'tech',
    difficulty: 'Expert',
    duration: 60,
    questions: 25,
    rating: 4.9,
    completions: 5234,
    image: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=800',
    description: 'Comprehensive technical interview covering data structures, algorithms, and system design',
    skills: ['Algorithms', 'Data Structures', 'Problem Solving', 'Coding'],
    level: 'L5-L6',
    companies: ['Google', 'Amazon', 'Meta', 'Microsoft'],
    topics: ['Arrays', 'Trees', 'Graphs', 'Dynamic Programming', 'System Design'],
  },
  {
    id: 2,
    title: 'Product Management Leadership',
    category: 'behavioral',
    industry: 'tech',
    difficulty: 'Advanced',
    duration: 45,
    questions: 15,
    rating: 4.7,
    completions: 3892,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
    description: 'Behavioral interview focusing on leadership, strategy, and stakeholder management',
    skills: ['Leadership', 'Strategy', 'Communication', 'Stakeholder Management'],
    level: 'Senior PM',
    companies: ['Google', 'Microsoft', 'Apple'],
    topics: ['Product Strategy', 'Team Leadership', 'Conflict Resolution', 'Metrics'],
  },
  {
    id: 3,
    title: 'Data Science & ML Engineering',
    category: 'technical',
    industry: 'tech',
    difficulty: 'Expert',
    duration: 75,
    questions: 30,
    rating: 4.8,
    completions: 2156,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    description: 'Advanced ML interview covering statistics, algorithms, and model deployment',
    skills: ['Machine Learning', 'Statistics', 'Python', 'Model Deployment'],
    level: 'Senior',
    companies: ['Netflix', 'Uber', 'Airbnb'],
    topics: ['ML Algorithms', 'Feature Engineering', 'Model Evaluation', 'A/B Testing'],
  },
  {
    id: 4,
    title: 'Management Consulting Case',
    category: 'case-study',
    industry: 'consulting',
    difficulty: 'Advanced',
    duration: 45,
    questions: 8,
    rating: 4.9,
    completions: 4567,
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800',
    description: 'McKinsey-style case interview with market sizing and profitability analysis',
    skills: ['Business Analysis', 'Market Sizing', 'Problem Solving', 'Communication'],
    level: 'Associate/Consultant',
    companies: ['McKinsey', 'BCG', 'Bain'],
    topics: ['Market Entry', 'Profitability', 'Growth Strategy', 'Operations'],
  },
  {
    id: 5,
    title: 'System Design - Scalability',
    category: 'system-design',
    industry: 'tech',
    difficulty: 'Expert',
    duration: 60,
    questions: 12,
    rating: 4.8,
    completions: 3421,
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
    description: 'Design scalable systems like Twitter, Uber, or Netflix',
    skills: ['System Architecture', 'Scalability', 'Databases', 'Distributed Systems'],
    level: 'Senior/Staff',
    companies: ['Amazon', 'Netflix', 'Uber', 'Twitter'],
    topics: ['Load Balancing', 'Caching', 'Database Design', 'Microservices'],
  },
  {
    id: 6,
    title: 'Frontend Engineering Interview',
    category: 'technical',
    industry: 'tech',
    difficulty: 'Intermediate',
    duration: 45,
    questions: 20,
    rating: 4.6,
    completions: 6789,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
    description: 'JavaScript, React, and web performance optimization interview',
    skills: ['JavaScript', 'React', 'CSS', 'Web Performance'],
    level: 'Mid-Senior',
    companies: ['Airbnb', 'Stripe', 'Shopify'],
    topics: ['React Hooks', 'State Management', 'Performance', 'Accessibility'],
  },
];

const performanceMetrics = {
  overall: 86,
  technical: 88,
  behavioral: 85,
  communication: 82,
  problemSolving: 92,
  coding: 87,
  systemDesign: 84,
  leadership: 79,
};

const recentSessions = [
  {
    id: 1,
    date: '2025-11-07',
    time: '14:30',
    interview: 'Software Engineering - FAANG Prep',
    score: 88,
    duration: '58 mins',
    questionsCompleted: 23,
    totalQuestions: 25,
    strengths: ['Problem Solving', 'Code Optimization', 'Clear Explanation'],
    improvements: ['Time Management', 'Edge Cases'],
    feedback: {
      technical: 90,
      communication: 85,
      problemSolving: 92,
    },
  },
  {
    id: 2,
    date: '2025-11-05',
    time: '10:15',
    interview: 'Product Management Leadership',
    score: 92,
    duration: '42 mins',
    questionsCompleted: 15,
    totalQuestions: 15,
    strengths: ['Leadership Examples', 'STAR Method', 'Stakeholder Management'],
    improvements: ['Conciseness'],
    feedback: {
      behavioral: 95,
      communication: 90,
      leadership: 91,
    },
  },
  {
    id: 3,
    date: '2025-11-03',
    time: '16:45',
    interview: 'System Design - Scalability',
    score: 85,
    duration: '62 mins',
    questionsCompleted: 11,
    totalQuestions: 12,
    strengths: ['Architecture Knowledge', 'Trade-off Analysis', 'Scalability Thinking'],
    improvements: ['Database Design', 'Caching Strategies'],
    feedback: {
      technical: 88,
      systemDesign: 84,
      communication: 83,
    },
  },
];

const aiInsights = [
  {
    id: 1,
    type: 'strength',
    title: 'Excellent Problem-Solving Approach',
    description: 'You consistently break down complex problems into manageable parts',
    impact: 'high',
    examples: ['Binary Search implementation', 'Dynamic Programming solutions'],
  },
  {
    id: 2,
    type: 'improvement',
    title: 'Reduce Filler Words',
    description: 'Noticed frequent use of "um" and "like" during explanations',
    impact: 'medium',
    suggestions: ['Practice speaking slower', 'Pause instead of using fillers'],
  },
  {
    id: 3,
    type: 'tip',
    title: 'Add More Concrete Examples',
    description: 'Your behavioral responses would benefit from specific metrics',
    impact: 'high',
    suggestions: ['Use numbers and percentages', 'Quantify impact'],
  },
  {
    id: 4,
    type: 'strength',
    title: 'Strong Technical Communication',
    description: 'You explain complex technical concepts clearly',
    impact: 'high',
    examples: ['System architecture explanations', 'Algorithm complexity analysis'],
  },
];

const questionBank = [
  {
    id: 1,
    category: 'technical',
    difficulty: 'Medium',
    question: 'Implement a function to reverse a linked list',
    topics: ['Linked Lists', 'Pointers'],
    timeLimit: 15,
    hints: [
      'Think about what you need to track as you traverse',
      'Consider using three pointers',
    ],
  },
  {
    id: 2,
    category: 'behavioral',
    difficulty: 'Easy',
    question: 'Tell me about a time you had to deal with conflict in your team',
    topics: ['Teamwork', 'Conflict Resolution'],
    timeLimit: 5,
    hints: [
      'Use the STAR method',
      'Focus on your actions and the outcome',
    ],
  },
  {
    id: 3,
    category: 'technical',
    difficulty: 'Hard',
    question: 'Design a distributed rate limiter',
    topics: ['System Design', 'Distributed Systems'],
    timeLimit: 30,
    hints: [
      'Consider using Redis or similar',
      'Think about race conditions',
    ],
  },
  {
    id: 4,
    category: 'case-study',
    difficulty: 'Medium',
    question: 'How many gas stations are there in the United States?',
    topics: ['Market Sizing', 'Estimation'],
    timeLimit: 10,
    hints: [
      'Break down the problem step by step',
      'Make reasonable assumptions',
    ],
  },
];

const mockQuestions = [
  {
    id: 1,
    text: 'Tell me about a challenging project you worked on and how you handled obstacles.',
    type: 'behavioral',
    timeLimit: 5,
    hints: ['Use STAR method', 'Be specific about your role', 'Quantify results'],
  },
  {
    id: 2,
    text: 'Describe a time when you had to work with a difficult team member.',
    type: 'behavioral',
    timeLimit: 5,
    hints: ['Focus on resolution', 'Show empathy', 'Highlight outcome'],
  },
  {
    id: 3,
    text: 'How would you implement a cache with LRU eviction policy?',
    type: 'technical',
    timeLimit: 20,
    hints: ['Think about data structures', 'Consider time complexity', 'Edge cases'],
  },
];

export default function UltimateMockInterviewPlatform() {
  const [currentTab, setCurrentTab] = useState(0);
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [interviewDialogOpen, setInterviewDialogOpen] = useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
  const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);
  const [sessionDetailsDialogOpen, setSessionDetailsDialogOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [micEnabled, setMicEnabled] = useState(true);
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const [transcriptEnabled, setTranscriptEnabled] = useState(true);
  const [interviewStep, setInterviewStep] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [showAICoach, setShowAICoach] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const [loading, setLoading] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [userResponses, setUserResponses] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const filteredInterviews = useMemo(() => {
    return mockInterviews.filter(interview => {
      if (filterCategory !== 'all' && interview.category !== filterCategory) return false;
      if (filterDifficulty !== 'all' && interview.difficulty !== filterDifficulty) return false;
      return true;
    });
  }, [filterCategory, filterDifficulty]);

  useEffect(() => {
    let interval;
    if (isRecording && !isPaused) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, isPaused]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartInterview = useCallback((interview) => {
    setSelectedInterview(interview);
    setInterviewDialogOpen(true);
    setInterviewStep(0);
    setCurrentQuestionIndex(0);
    setRecordingTime(0);
    setUserResponses([]);
    setTranscript('');
  }, []);

  const handleBeginRecording = useCallback(() => {
    setIsRecording(true);
    setInterviewStep(1);
    showSnackbar('Interview started! Good luck!', 'success');
  }, [showSnackbar]);

  const handleStopRecording = useCallback(() => {
    setIsRecording(false);
    setIsPaused(false);
    setInterviewStep(2);
    setLoading(true);
    showSnackbar('Interview completed! Analyzing your performance...', 'info');
    
    setTimeout(() => {
      setLoading(false);
      setFeedbackDialogOpen(true);
      setInterviewDialogOpen(false);
    }, 2000);
  }, [showSnackbar]);

  const handlePauseResume = useCallback(() => {
    setIsPaused(prev => !prev);
    showSnackbar(isPaused ? 'Interview resumed' : 'Interview paused', 'info');
  }, [isPaused, showSnackbar]);

  const handleNextQuestion = useCallback(() => {
    if (selectedInterview && currentQuestionIndex < mockQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      showSnackbar('Moving to next question', 'info');
      setTranscript('');
    } else {
      handleStopRecording();
    }
  }, [selectedInterview, currentQuestionIndex, showSnackbar, handleStopRecording]);

  const handlePreviousQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      showSnackbar('Moving to previous question', 'info');
    }
  }, [currentQuestionIndex, showSnackbar]);

  const handleSaveResponse = useCallback(() => {
    setUserResponses(prev => [...prev, {
      questionId: mockQuestions[currentQuestionIndex].id,
      response: transcript,
      duration: recordingTime,
      timestamp: new Date(),
    }]);
    showSnackbar('Response saved!', 'success');
  }, [currentQuestionIndex, transcript, recordingTime, showSnackbar]);

  const handleViewSessionDetails = useCallback((session) => {
    setSelectedSession(session);
    setSessionDetailsDialogOpen(true);
  }, []);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleDownloadRecording = useCallback(() => {
    showSnackbar('Recording downloaded successfully!', 'success');
    handleMenuClose();
  }, [showSnackbar]);

  const handleShareResults = useCallback(() => {
    showSnackbar('Share link copied to clipboard!', 'success');
    handleMenuClose();
  }, [showSnackbar]);

  return (
    <GradientBackground>
      <Container maxWidth="xl">
        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert severity={snackbar.severity} onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}>
            {snackbar.message}
          </Alert>
        </Snackbar>

        {/* Header */}
        <GlassCard sx={{ mb: 4, animation: `${fadeInUp} 0.6s ease-out` }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar
                  sx={{
                    width: 88,
                    height: 88,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    animation: `${float} 3s ease-in-out infinite`,
                    boxShadow: '0 8px 32px rgba(102, 126, 234, 0.4)',
                  }}
                >
                  <VideoCall sx={{ fontSize: 48 }} />
                </Avatar>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 900, color: '#1E293B', mb: 1 }}>
                    Mock Interview Platform
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Practice with AI-powered feedback, real-time analysis, and industry-specific interviews
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
                    <Chip
                      icon={<EmojiEvents />}
                      label="24 Interviews Completed"
                      size="small"
                      sx={{ bgcolor: '#FEF3C7', color: '#92400E', fontWeight: 700 }}
                    />
                    <Chip
                      icon={<LocalFireDepartment />}
                      label="7 Day Streak"
                      size="small"
                      sx={{ bgcolor: '#FEE2E2', color: '#991B1B', fontWeight: 700 }}
                    />
                  </Stack>
                </Box>
              </Box>

              <Stack direction="row" spacing={2}>
                <Tooltip title="Interview Settings">
                  <IconButton
                    onClick={() => setSettingsDialogOpen(true)}
                    sx={{
                      bgcolor: 'rgba(139, 92, 246, 0.1)',
                      '&:hover': { bgcolor: 'rgba(139, 92, 246, 0.2)' },
                    }}
                  >
                    <Settings />
                  </IconButton>
                </Tooltip>
                <Tooltip title="AI Career Coach">
                  <IconButton
                    onClick={() => setShowAICoach(true)}
                    sx={{
                      bgcolor: 'rgba(16, 185, 129, 0.1)',
                      '&:hover': { bgcolor: 'rgba(16, 185, 129, 0.2)' },
                    }}
                  >
                    <Assistant />
                  </IconButton>
                </Tooltip>
                <PremiumButton startIcon={<CalendarToday />}>
                  Schedule Practice
                </PremiumButton>
              </Stack>
            </Box>
          </CardContent>
        </GlassCard>

        {/* Quick Stats Dashboard */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { label: 'Interviews Completed', value: '24', change: '+3', icon: <Assessment />, color: 'primary' },
            { label: 'Average Score', value: '86%', change: '+5%', icon: <TrendingUp />, color: 'success' },
            { label: 'Hours Practiced', value: '18.5', change: '+2.5', icon: <AccessTime />, color: 'warning' },
            { label: 'Success Rate', value: '92%', change: '+8%', icon: <CheckCircle />, color: 'success' },
          ].map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <StatCard color={stat.color}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1.5 }}>
                  <Avatar
                    sx={{
                      bgcolor: stat.color === 'primary' ? '#3B82F6' :
                               stat.color === 'success' ? '#10B981' :
                               stat.color === 'warning' ? '#F59E0B' : '#EF4444',
                      width: 56,
                      height: 56,
                    }}
                  >
                    {stat.icon}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h4" sx={{ fontWeight: 900 }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Box>
                </Stack>
                <Chip
                  label={stat.change}
                  size="small"
                  icon={<TrendingUp sx={{ fontSize: 16 }} />}
                  sx={{
                    bgcolor: alpha('#10B981', 0.15),
                    color: '#10B981',
                    fontWeight: 700,
                  }}
                />
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* Main Content Tabs */}
        <GlassCard>
          <Tabs
            value={currentTab}
            onChange={(e, v) => setCurrentTab(v)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              px: 3,
              pt: 2,
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 700,
                fontSize: '1rem',
                minHeight: 64,
              },
            }}
          >
            <Tab label="Interview Library" icon={<MenuBook />} iconPosition="start" />
            <Tab label="My Performance" icon={<Assessment />} iconPosition="start" />
            <Tab label="Recent Sessions" icon={<History />} iconPosition="start" />
            <Tab label="AI Insights" icon={<Lightbulb />} iconPosition="start" />
            <Tab label="Question Bank" icon={<QuestionAnswer />} iconPosition="start" />
          </Tabs>

          <Divider />

          <CardContent sx={{ p: 4 }}>
            {/* Interview Library Tab */}
            {currentTab === 0 && (
              <Box>
                {/* Filters */}
                <Box sx={{ mb: 4 }}>
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} sm={6} md={3}>
                      <FormControl fullWidth>
                        <InputLabel>Category</InputLabel>
                        <Select
                          value={filterCategory}
                          onChange={(e) => setFilterCategory(e.target.value)}
                          label="Category"
                        >
                          <MenuItem value="all">All Categories</MenuItem>
                          {interviewCategories.map(cat => (
                            <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <FormControl fullWidth>
                        <InputLabel>Difficulty</InputLabel>
                        <Select
                          value={filterDifficulty}
                          onChange={(e) => setFilterDifficulty(e.target.value)}
                          label="Difficulty"
                        >
                          <MenuItem value="all">All Levels</MenuItem>
                          <MenuItem value="Beginner">Beginner</MenuItem>
                          <MenuItem value="Intermediate">Intermediate</MenuItem>
                          <MenuItem value="Advanced">Advanced</MenuItem>
                          <MenuItem value="Expert">Expert</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={12} md={6}>
                      <TextField
                        fullWidth
                        placeholder="Search interviews..."
                        InputProps={{
                          startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
                        }}
                      />
                    </Grid>
                  </Grid>
                </Box>

                {/* Category Quick Filters */}
                <Stack direction="row" spacing={2} sx={{ mb: 3, flexWrap: 'wrap', gap: 2 }}>
                  <Chip
                    label="All"
                    onClick={() => setFilterCategory('all')}
                    sx={{
                      bgcolor: filterCategory === 'all' ? '#3B82F6' : alpha('#3B82F6', 0.1),
                      color: filterCategory === 'all' ? '#fff' : '#3B82F6',
                      fontWeight: 700,
                      px: 2,
                      py: 2.5,
                    }}
                  />
                  {interviewCategories.map(category => (
                    <Chip
                      key={category.id}
                      icon={category.icon}
                      label={category.name}
                      onClick={() => setFilterCategory(category.id)}
                      sx={{
                        bgcolor: filterCategory === category.id ? category.color : alpha(category.color, 0.1),
                        color: filterCategory === category.id ? '#fff' : category.color,
                        fontWeight: 700,
                        px: 2,
                        py: 2.5,
                        '&:hover': {
                          bgcolor: filterCategory === category.id ? category.color : alpha(category.color, 0.2),
                        },
                      }}
                    />
                  ))}
                </Stack>

                {/* Interview Cards */}
                <Grid container spacing={3}>
                  {filteredInterviews.map((interview) => (
                    <Grid item xs={12} md={6} lg={4} key={interview.id}>
                      <InterviewCard>
                        <Box
                          sx={{
                            height: 200,
                            background: `url(${interview.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            position: 'relative',
                          }}
                        >
                          <Box
                            sx={{
                              position: 'absolute',
                              top: 12,
                              right: 12,
                              display: 'flex',
                              gap: 1,
                            }}
                          >
                            <Chip
                              label={interview.difficulty}
                              size="small"
                              sx={{
                                bgcolor: 'rgba(255, 255, 255, 0.95)',
                                fontWeight: 700,
                                backdropFilter: 'blur(10px)',
                                color: interview.difficulty === 'Expert' ? '#EF4444' :
                                       interview.difficulty === 'Advanced' ? '#F59E0B' :
                                       interview.difficulty === 'Intermediate' ? '#3B82F6' : '#10B981',
                              }}
                            />
                          </Box>
                          <Box
                            sx={{
                              position: 'absolute',
                              bottom: 0,
                              left: 0,
                              right: 0,
                              p: 2,
                              background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                              color: '#fff',
                            }}
                          >
                            <Stack direction="row" spacing={1}>
                              {interview.companies.slice(0, 3).map((company, idx) => (
                                <Chip
                                  key={idx}
                                  label={company}
                                  size="small"
                                  sx={{
                                    bgcolor: 'rgba(255, 255, 255, 0.2)',
                                    color: '#fff',
                                    fontWeight: 600,
                                    backdropFilter: 'blur(10px)',
                                  }}
                                />
                              ))}
                            </Stack>
                          </Box>
                        </Box>

                        <CardContent sx={{ p: 3 }}>
                          <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5 }}>
                            {interview.title}
                          </Typography>

                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, minHeight: 40 }}>
                            {interview.description}
                          </Typography>

                          <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
                            <Chip
                              label={`${interview.duration} mins`}
                              size="small"
                              icon={<AccessTime />}
                              sx={{ fontWeight: 600 }}
                            />
                            <Chip
                              label={`${interview.questions} Questions`}
                              size="small"
                              icon={<QuestionAnswer />}
                              sx={{ fontWeight: 600 }}
                            />
                            <Chip
                              label={interview.level}
                              size="small"
                              icon={<School />}
                              sx={{ fontWeight: 600 }}
                            />
                          </Stack>

                          <Box sx={{ mb: 2.5 }}>
                            <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 1 }}>
                              Key Topics:
                            </Typography>
                            <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                              {interview.topics.slice(0, 3).map((topic, idx) => (
                                <Chip
                                  key={idx}
                                  label={topic}
                                  size="small"
                                  sx={{
                                    bgcolor: '#EFF6FF',
                                    color: '#1E40AF',
                                    fontWeight: 600,
                                    fontSize: '0.7rem',
                                  }}
                                />
                              ))}
                            </Stack>
                          </Box>

                          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Rating value={interview.rating} precision={0.1} readOnly size="small" />
                              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                {interview.rating}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                ({interview.completions.toLocaleString()})
                              </Typography>
                            </Stack>
                          </Stack>

                          <PremiumButton
                            variant="primary"
                            fullWidth
                            startIcon={<PlayArrow />}
                            onClick={() => handleStartInterview(interview)}
                          >
                            Start Interview
                          </PremiumButton>
                        </CardContent>
                      </InterviewCard>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}

            {/* Performance Tab */}
            {currentTab === 1 && (
              <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                  <Paper sx={{ p: 3, borderRadius: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>
                      Skill Assessment
                    </Typography>
                    {Object.entries(performanceMetrics).map(([skill, value]) => (
                      <Box key={skill} sx={{ mb: 3 }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                          <Typography variant="body1" sx={{ fontWeight: 700, textTransform: 'capitalize' }}>
                            {skill.replace(/([A-Z])/g, ' $1').trim()}
                          </Typography>
                          <Chip
                            label={`${value}%`}
                            size="small"
                            sx={{
                              bgcolor: value >= 90 ? '#DCFCE7' :
                                      value >= 80 ? '#DBEAFE' :
                                      value >= 70 ? '#FEF3C7' : '#FEE2E2',
                              color: value >= 90 ? '#166534' :
                                     value >= 80 ? '#1E40AF' :
                                     value >= 70 ? '#92400E' : '#991B1B',
                              fontWeight: 800,
                            }}
                          />
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={value}
                          sx={{
                            height: 10,
                            borderRadius: 5,
                            bgcolor: '#E5E7EB',
                            '& .MuiLinearProgress-bar': {
                              bgcolor: value >= 90 ? '#10B981' :
                                      value >= 80 ? '#3B82F6' :
                                      value >= 70 ? '#F59E0B' : '#EF4444',
                              borderRadius: 5,
                            },
                          }}
                        />
                      </Box>
                    ))}
                  </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Paper sx={{ p: 3, borderRadius: 3, textAlign: 'center' }}>
                    <Avatar
                      sx={{
                        width: 120,
                        height: 120,
                        mx: 'auto',
                        mb: 2,
                        background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                        fontSize: '3rem',
                        fontWeight: 900,
                      }}
                    >
                      {performanceMetrics.overall}
                    </Avatar>
                    <Typography variant="h5" sx={{ fontWeight: 900, mb: 0.5 }}>
                      Overall Score
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      Top 10% of all users
                    </Typography>
                    <Chip
                      label="Excellent"
                      sx={{
                        bgcolor: '#DCFCE7',
                        color: '#166534',
                        fontWeight: 800,
                        fontSize: '1rem',
                        py: 2.5,
                      }}
                    />
                  </Paper>
                </Grid>
              </Grid>
            )}

            {/* Recent Sessions Tab */}
            {currentTab === 2 && (
              <Box>
                <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: '#F9FAFB' }}>
                        <TableCell sx={{ fontWeight: 800 }}>Date & Time</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Interview</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Score</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Duration</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Progress</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentSessions.map((session) => (
                        <TableRow key={session.id} hover>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>
                              {session.date}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {session.time}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {session.interview}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={`${session.score}%`}
                              sx={{
                                bgcolor: session.score >= 90 ? '#DCFCE7' : session.score >= 80 ? '#DBEAFE' : '#FEF3C7',
                                color: session.score >= 90 ? '#166534' : session.score >= 80 ? '#1E40AF' : '#92400E',
                                fontWeight: 800,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">{session.duration}</Typography>
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <LinearProgress
                                variant="determinate"
                                value={(session.questionsCompleted / session.totalQuestions) * 100}
                                sx={{ flex: 1, height: 8, borderRadius: 4 }}
                              />
                              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                                {session.questionsCompleted}/{session.totalQuestions}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1}>
                              <Tooltip title="View Details">
                                <IconButton
                                  size="small"
                                  onClick={() => handleViewSessionDetails(session)}
                                >
                                  <Visibility />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Download Recording">
                                <IconButton size="small" onClick={handleDownloadRecording}>
                                  <Download />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Share">
                                <IconButton size="small" onClick={handleShareResults}>
                                  <Share />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            )}

            {/* AI Insights Tab */}
            {currentTab === 3 && (
              <Grid container spacing={3}>
                {aiInsights.map((insight) => (
                  <Grid item xs={12} md={6} key={insight.id}>
                    <Paper
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        border: '2px solid',
                        borderColor: insight.type === 'strength' ? '#BBF7D0' :
                                    insight.type === 'improvement' ? '#FDE68A' : '#BFDBFE',
                        bgcolor: insight.type === 'strength' ? '#F0FDF4' :
                                insight.type === 'improvement' ? '#FEF3C7' : '#EFF6FF',
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Avatar
                            sx={{
                              bgcolor: insight.type === 'strength' ? '#10B981' :
                                      insight.type === 'improvement' ? '#F59E0B' : '#3B82F6',
                            }}
                          >
                            {insight.type === 'strength' && <ThumbUp />}
                            {insight.type === 'improvement' && <Warning />}
                            {insight.type === 'tip' && <Lightbulb />}
                          </Avatar>
                          <Typography variant="h6" sx={{ fontWeight: 800 }}>
                            {insight.title}
                          </Typography>
                        </Box>
                        <Chip
                          label={`${insight.impact} impact`}
                          size="small"
                          sx={{ fontWeight: 700, textTransform: 'capitalize' }}
                        />
                      </Box>

                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {insight.description}
                      </Typography>

                      {insight.examples && (
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 1 }}>
                            Examples:
                          </Typography>
                          <List dense>
                            {insight.examples.map((example, idx) => (
                              <ListItem key={idx}>
                                <ListItemText primary={`• ${example}`} />
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      )}

                      {insight.suggestions && (
                        <Box>
                          <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 1 }}>
                            Suggestions:
                          </Typography>
                          <List dense>
                            {insight.suggestions.map((suggestion, idx) => (
                              <ListItem key={idx}>
                                <ListItemText primary={`✓ ${suggestion}`} />
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      )}
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            )}

            {/* Question Bank Tab */}
            {currentTab === 4 && (
              <Box>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>
                    Practice Questions ({questionBank.length})
                  </Typography>
                  <Button startIcon={<Add />} variant="contained">
                    Add Custom Question
                  </Button>
                </Stack>

                <Grid container spacing={3}>
                  {questionBank.map((question) => (
                    <Grid item xs={12} key={question.id}>
                      <Accordion sx={{ borderRadius: 2, '&:before': { display: 'none' } }}>
                        <AccordionSummary expandIcon={<ExpandMore />}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
                            <Chip
                              label={question.category}
                              size="small"
                              sx={{ fontWeight: 700 }}
                            />
                            <Chip
                              label={question.difficulty}
                              size="small"
                              color={question.difficulty === 'Hard' ? 'error' : question.difficulty === 'Medium' ? 'warning' : 'success'}
                            />
                            <Typography variant="body1" sx={{ fontWeight: 600, flex: 1 }}>
                              {question.question}
                            </Typography>
                            <Chip
                              icon={<Timer />}
                              label={`${question.timeLimit} mins`}
                              size="small"
                            />
                          </Box>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                              Topics:
                            </Typography>
                            <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                              {question.topics.map((topic, idx) => (
                                <Chip key={idx} label={topic} size="small" />
                              ))}
                            </Stack>

                            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                              Hints:
                            </Typography>
                            <List dense>
                              {question.hints.map((hint, idx) => (
                                <ListItem key={idx}>
                                  <ListItemText primary={`${idx + 1}. ${hint}`} />
                                </ListItem>
                              ))}
                            </List>

                            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                              <Button variant="contained" startIcon={<PlayArrow />}>
                                Practice Now
                              </Button>
                              <Button startIcon={<Bookmark />}>
                                Bookmark
                              </Button>
                            </Stack>
                          </Box>
                        </AccordionDetails>
                      </Accordion>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </CardContent>
        </GlassCard>

        {/* Interview Dialog */}
        <Dialog
          open={interviewDialogOpen}
          onClose={() => !isRecording && setInterviewDialogOpen(false)}
          maxWidth="lg"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4, maxHeight: '90vh' } }}
        >
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  {selectedInterview?.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Question {currentQuestionIndex + 1} of {mockQuestions.length}
                </Typography>
              </Box>
              <Stack direction="row" spacing={1} alignItems="center">
                <Chip
                  icon={<Timer />}
                  label={formatTime(recordingTime)}
                  sx={{ fontWeight: 800, fontSize: '1rem' }}
                />
                {!isRecording && (
                  <IconButton onClick={() => setInterviewDialogOpen(false)}>
                    <Close />
                  </IconButton>
                )}
              </Stack>
            </Stack>
          </DialogTitle>

          <DialogContent>
            <Stepper activeStep={interviewStep} sx={{ mb: 3 }}>
              <Step>
                <StepLabel>Setup</StepLabel>
              </Step>
              <Step>
                <StepLabel>Interview</StepLabel>
              </Step>
              <Step>
                <StepLabel>Feedback</StepLabel>
              </Step>
            </Stepper>

            <VideoPreview isRecording={isRecording}>
              {isRecording && <RecordingIndicator>REC {formatTime(recordingTime)}</RecordingIndicator>}

              {!isRecording ? (
                <Stack alignItems="center" spacing={3}>
                  <Avatar
                    sx={{
                      width: 100,
                      height: 100,
                      bgcolor: '#3B82F6',
                    }}
                  >
                    <VideoCall sx={{ fontSize: 56 }} />
                  </Avatar>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    Ready to Start Interview
                  </Typography>
                  <Typography variant="body2" color="grey.400" sx={{ maxWidth: 400, textAlign: 'center' }}>
                    Make sure your camera and microphone are enabled. Click begin when you're ready.
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <PremiumButton
                      variant="primary"
                      startIcon={<PlayArrow />}
                      onClick={handleBeginRecording}
                      size="large"
                    >
                      Begin Interview
                    </PremiumButton>
                  </Stack>
                </Stack>
              ) : (
                <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
                  {/* Simulated video feed */}
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 20,
                      right: 20,
                      width: 200,
                      height: 120,
                      bgcolor: 'grey.800',
                      borderRadius: 2,
                      border: '3px solid',
                      borderColor: 'primary.main',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Avatar sx={{ width: 60, height: 60 }}>
                      <VideoCall />
                    </Avatar>
                  </Box>
                  
                  {/* Controls overlay */}
                  <Stack
                    direction="row"
                    spacing={2}
                    sx={{
                      position: 'absolute',
                      bottom: 20,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      p: 2,
                      borderRadius: 3,
                      bgcolor: 'rgba(0,0,0,0.7)',
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    <IconButton
                      sx={{ color: '#fff', bgcolor: 'rgba(255,255,255,0.1)' }}
                      onClick={() => setMicEnabled(!micEnabled)}
                    >
                      {micEnabled ? <Mic /> : <MicOff />}
                    </IconButton>
                    <IconButton
                      sx={{ color: '#fff', bgcolor: 'rgba(255,255,255,0.1)' }}
                      onClick={() => setCameraEnabled(!cameraEnabled)}
                    >
                      {cameraEnabled ? <Videocam /> : <VideocamOff />}
                    </IconButton>
                    <IconButton
                      sx={{ color: '#fff', bgcolor: 'rgba(255,255,255,0.1)' }}
                      onClick={handlePauseResume}
                    >
                      {isPaused ? <PlayArrow /> : <Pause />}
                    </IconButton>
                    <IconButton
                      color="error"
                      sx={{ bgcolor: 'error.main', '&:hover': { bgcolor: 'error.dark' } }}
                      onClick={handleStopRecording}
                    >
                      <Stop />
                    </IconButton>
                  </Stack>
                </Box>
              )}
            </VideoPreview>

            {isRecording && (
              <Box sx={{ mt: 3 }}>
                <Paper sx={{ p: 3, bgcolor: alpha('#3B82F6', 0.05), borderRadius: 2, border: '2px solid', borderColor: '#BFDBFE' }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1 }}>
                    Question {currentQuestionIndex + 1}:
                  </Typography>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    {mockQuestions[currentQuestionIndex].text}
                  </Typography>
                  
                  <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                    <Chip
                      label={mockQuestions[currentQuestionIndex].type}
                      size="small"
                      sx={{ fontWeight: 700 }}
                    />
                    <Chip
                      icon={<Timer />}
                      label={`${mockQuestions[currentQuestionIndex].timeLimit} mins`}
                      size="small"
                      sx={{ fontWeight: 700 }}
                    />
                  </Stack>

                  <Accordion>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        View Hints
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <List dense>
                        {mockQuestions[currentQuestionIndex].hints.map((hint, idx) => (
                          <ListItem key={idx}>
                            <ListItemText primary={`${idx + 1}. ${hint}`} />
                          </ListItem>
                        ))}
                      </List>
                    </AccordionDetails>
                  </Accordion>
                </Paper>

                {transcriptEnabled && (
                  <Paper sx={{ p: 2, mt: 2, borderRadius: 2, bgcolor: '#F9FAFB' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                      Live Transcript:
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                      {transcript || 'Listening...'}
                    </Typography>
                  </Paper>
                )}

                <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                  <Button
                    variant="outlined"
                    startIcon={<Flag />}
                    onClick={() => showSnackbar('Question flagged for review', 'info')}
                  >
                    Flag Question
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<Save />}
                    onClick={handleSaveResponse}
                  >
                    Save Response
                  </Button>
                  <Box sx={{ flex: 1 }} />
                  {currentQuestionIndex > 0 && (
                    <Button variant="outlined" onClick={handlePreviousQuestion}>
                      Previous
                    </Button>
                  )}
                  <PremiumButton variant="primary" onClick={handleNextQuestion}>
                    {currentQuestionIndex < mockQuestions.length - 1 ? 'Next Question' : 'Finish Interview'}
                  </PremiumButton>
                </Stack>
              </Box>
            )}
          </DialogContent>
        </Dialog>

        {/* Feedback Dialog */}
        <Dialog
          open={feedbackDialogOpen}
          onClose={() => setFeedbackDialogOpen(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          <DialogTitle>
            <Typography variant="h5" sx={{ fontWeight: 900 }}>
              Interview Feedback
            </Typography>
          </DialogTitle>
          <DialogContent>
            {loading ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 6 }}>
                <CircularProgress size={60} />
                <Typography variant="body1" sx={{ mt: 2 }}>
                  Analyzing your performance...
                </Typography>
              </Box>
            ) : (
              <Box>
                <Paper sx={{ p: 3, mb: 3, borderRadius: 3, bgcolor: '#F0FDF4', border: '2px solid #BBF7D0' }}>
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                    <Avatar sx={{ width: 80, height: 80, bgcolor: '#10B981', fontSize: '2rem', fontWeight: 900 }}>
                      88
                    </Avatar>
                    <Box>
                      <Typography variant="h5" sx={{ fontWeight: 900 }}>
                        Excellent Performance!
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        You scored above 85% - Great job!
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>

                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                  Detailed Analysis
                </Typography>

                <Grid container spacing={2} sx={{ mb: 3 }}>
                  {[
                    { label: 'Technical Skills', value: 90, color: '#10B981' },
                    { label: 'Communication', value: 85, color: '#3B82F6' },
                    { label: 'Problem Solving', value: 92, color: '#8B5CF6' },
                  ].map((metric, idx) => (
                    <Grid item xs={12} sm={4} key={idx}>
                      <Paper sx={{ p: 2, textAlign: 'center', borderRadius: 2 }}>
                        <Typography variant="h4" sx={{ fontWeight: 900, color: metric.color }}>
                          {metric.value}%
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {metric.label}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                  Strengths
                </Typography>
                <List>
                  {['Excellent problem-solving approach', 'Clear and concise explanations', 'Good use of examples'].map((strength, idx) => (
                    <ListItem key={idx}>
                      <ListItemIcon>
                        <CheckCircle sx={{ color: '#10B981' }} />
                      </ListItemIcon>
                      <ListItemText primary={strength} />
                    </ListItem>
                  ))}
                </List>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                  Areas for Improvement
                </Typography>
                <List>
                  {['Consider edge cases more thoroughly', 'Reduce use of filler words'].map((improvement, idx) => (
                    <ListItem key={idx}>
                      <ListItemIcon>
                        <Warning sx={{ color: '#F59E0B' }} />
                      </ListItemIcon>
                      <ListItemText primary={improvement} />
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setFeedbackDialogOpen(false)}>Close</Button>
            <PremiumButton variant="primary" startIcon={<Download />}>
              Download Report
            </PremiumButton>
          </DialogActions>
        </Dialog>

        {/* Session Details Dialog */}
        <Dialog
          open={sessionDetailsDialogOpen}
          onClose={() => setSessionDetailsDialogOpen(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          <DialogTitle>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              Session Details
            </Typography>
          </DialogTitle>
          <DialogContent>
            {selectedSession && (
              <Box>
                <Paper sx={{ p: 3, mb: 3, borderRadius: 2 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">
                        Interview
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 700 }}>
                        {selectedSession.interview}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">
                        Date & Time
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 700 }}>
                        {selectedSession.date} at {selectedSession.time}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">
                        Score
                      </Typography>
                      <Chip
                        label={`${selectedSession.score}%`}
                        sx={{
                          bgcolor: '#DCFCE7',
                          color: '#166534',
                          fontWeight: 800,
                          mt: 0.5,
                        }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">
                        Duration
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 700 }}>
                        {selectedSession.duration}
                      </Typography>
                    </Grid>
                  </Grid>
                </Paper>

                <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2 }}>
                  Strengths
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: 'wrap', gap: 1 }}>
                  {selectedSession.strengths.map((strength, idx) => (
                    <Chip
                      key={idx}
                      label={strength}
                      icon={<ThumbUp />}
                      color="success"
                      variant="outlined"
                    />
                  ))}
                </Stack>

                <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2 }}>
                  Improvements
                </Typography>
                <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                  {selectedSession.improvements.map((improvement, idx) => (
                    <Chip
                      key={idx}
                      label={improvement}
                      icon={<Flag />}
                      color="warning"
                      variant="outlined"
                    />
                  ))}
                </Stack>
              </Box>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setSessionDetailsDialogOpen(false)}>Close</Button>
          </DialogActions>
        </Dialog>

        {/* Settings Dialog */}
        <Dialog
          open={settingsDialogOpen}
          onClose={() => setSettingsDialogOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          <DialogTitle>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              Interview Settings
            </Typography>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 2 }}>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                  Recording Options
                </Typography>
                <Stack spacing={2}>
                  <FormControl fullWidth>
                    <InputLabel>Video Quality</InputLabel>
                    <Select defaultValue="hd" label="Video Quality">
                      <MenuItem value="sd">Standard (720p)</MenuItem>
                      <MenuItem value="hd">HD (1080p)</MenuItem>
                      <MenuItem value="4k">4K (2160p)</MenuItem>
                    </Select>
                  </FormControl>
                  <FormControl fullWidth>
                    <InputLabel>Audio Quality</InputLabel>
                    <Select defaultValue="high" label="Audio Quality">
                      <MenuItem value="normal">Normal</MenuItem>
                      <MenuItem value="high">High</MenuItem>
                      <MenuItem value="studio">Studio</MenuItem>
                    </Select>
                  </FormControl>
                </Stack>
              </Box>

              <Divider />

              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
                  AI Features
                </Typography>
                <Stack spacing={2}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        Real-time Transcription
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Live speech-to-text during interview
                      </Typography>
                    </Box>
                    <Switch checked={transcriptEnabled} onChange={() => setTranscriptEnabled(!transcriptEnabled)} />
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        AI Coaching
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Get real-time tips during practice
                      </Typography>
                    </Box>
                    <Switch defaultChecked />
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        Performance Analytics
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Track detailed metrics
                      </Typography>
                    </Box>
                    <Switch defaultChecked />
                  </Box>
                </Stack>
              </Box>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setSettingsDialogOpen(false)}>Cancel</Button>
            <PremiumButton
              variant="primary"
              onClick={() => {
                setSettingsDialogOpen(false);
                showSnackbar('Settings saved successfully!', 'success');
              }}
            >
              Save Settings
            </PremiumButton>
          </DialogActions>
        </Dialog>

        {/* AI Coach Dialog */}
        <Dialog
          open={showAICoach}
          onClose={() => setShowAICoach(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar sx={{ bgcolor: '#10B981' }}>
                <Assistant />
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  AI Career Coach
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Your personal interview assistant
                </Typography>
              </Box>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Paper sx={{ p: 3, borderRadius: 2, bgcolor: '#EFF6FF', border: '2px solid #BFDBFE' }}>
              <Typography variant="body1" sx={{ mb: 2 }}>
                Based on your recent performance, here are some personalized recommendations:
              </Typography>
              <List>
                {[
                  'Focus on system design interviews - your score is 84%',
                  'Practice STAR method for behavioral questions',
                  'Review database optimization techniques',
                ].map((tip, idx) => (
                  <ListItem key={idx}>
                    <ListItemIcon>
                      <Lightbulb sx={{ color: '#3B82F6' }} />
                    </ListItemIcon>
                    <ListItemText primary={tip} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setShowAICoach(false)}>Close</Button>
            <PremiumButton variant="primary">
              Start Recommended Practice
            </PremiumButton>
          </DialogActions>
        </Dialog>

        {/* Options Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          PaperProps={{ sx: { width: 220, borderRadius: 2 } }}
        >
          <MenuItem onClick={handleDownloadRecording}>
            <ListItemIcon>
              <Download fontSize="small" />
            </ListItemIcon>
            <ListItemText>Download Recording</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleShareResults}>
            <ListItemIcon>
              <Share fontSize="small" />
            </ListItemIcon>
            <ListItemText>Share Results</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleMenuClose}>
            <ListItemIcon>
              <Edit fontSize="small" />
            </ListItemIcon>
            <ListItemText>Retake Interview</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleMenuClose}>
            <ListItemIcon>
              <Delete fontSize="small" />
            </ListItemIcon>
            <ListItemText>Delete Session</ListItemText>
          </MenuItem>
        </Menu>
      </Container>
    </GradientBackground>
  );
}