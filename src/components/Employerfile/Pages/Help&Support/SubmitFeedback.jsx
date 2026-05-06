import React, { useState, useMemo } from 'react';
import {
  Box, Container, Paper, Typography, Stack, Button, Grid, Card, CardContent,
  TextField, FormControl, InputLabel, Select, MenuItem, Rating, Chip, Avatar,
  Divider, Alert, FormControlLabel, FormGroup, Checkbox, Dialog, DialogContent,
  IconButton, Tabs, Tab, List, ListItem, ListItemIcon, ListItemText, Badge,
  LinearProgress, Tooltip, Stepper, Step, StepLabel, Collapse, InputAdornment,
  Autocomplete, Switch, RadioGroup, Radio, Slider, CardActions, Menu, Fade,
  Zoom, Grow, Slide, TablePagination, ButtonGroup, AlertTitle,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Feedback as FeedbackIcon, BugReport as BugIcon, Lightbulb as IdeaIcon,
  ThumbUp as LikeIcon, Send as SendIcon, CheckCircle as CheckIcon,
  Close as CloseIcon, EmojiEmotions as HappyIcon, SentimentDissatisfied as SadIcon,
  SentimentNeutral as NeutralIcon, AttachFile as AttachIcon, CloudUpload as UploadIcon,
  TrendingUp as TrendingIcon, AccessTime as TimeIcon, Visibility as ViewIcon,
  Delete as DeleteIcon, Edit as EditIcon, FilterList as FilterIcon, Search as SearchIcon,
  Star as StarIcon, Comment as CommentIcon, Share as ShareIcon, Download as DownloadIcon,
  MoreVert as MoreIcon, ThumbDown as DislikeIcon, Flag as FlagIcon, Psychology as AIIcon,
  Assessment as AnalyticsIcon, Schedule as ScheduleIcon, Refresh as RefreshIcon,
  NotificationsActive as NotifyIcon, VerifiedUser as VerifiedIcon, Image as ImageIcon,
  Description as FileIcon, VideoLibrary as VideoIcon, Code as CodeIcon, 
  Dashboard as DashboardIcon, Category as CategoryIcon, Label as LabelIcon,
  PriorityHigh as UrgentIcon, Warning as WarningIcon, Info as InfoIcon,
  AutoAwesome as SparkleIcon, RocketLaunch as RocketIcon, Speed as SpeedIcon,
  Security as SecurityIcon, Home, NavigateNext, Clear, ExpandMore, ExpandLess,
} from '@mui/icons-material';

// ==================== ANIMATIONS ====================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(20px); }
  to { opacity: 1; transform: translateX(0); }
`;

const scaleUp = keyframes`
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.9; transform: scale(1.02); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
`;

// ==================== STYLED COMPONENTS ====================
const PageContainer = styled(Box)(({ theme }) => ({
  backgroundColor: '#f8fafc',
  minHeight: '100vh',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '50vh',
    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
    zIndex: 0,
    pointerEvents: 'none',
  },
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: '24px',
  padding: theme.spacing(4),
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#fff',
  marginBottom: theme.spacing(4),
  position: 'relative',
  overflow: 'hidden',
  boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)',
  animation: `${fadeIn} 0.8s ease-out`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -150,
    right: -150,
    width: 400,
    height: 400,
    background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
}));

const GlassCard = styled(Paper)(({ theme }) => ({
  borderRadius: '20px',
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 48px rgba(0, 0, 0, 0.12)',
  },
}));

const FeedbackTypeCard = styled(Card)(({ theme, selected, cardcolor }) => ({
  borderRadius: '20px',
  border: selected ? `2px solid ${cardcolor}` : '1px solid rgba(0,0,0,0.08)',
  cursor: 'pointer',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  height: '100%',
  background: selected ? alpha(cardcolor, 0.05) : '#fff',
  animation: `${scaleUp} 0.4s ease-out`,
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: `0 12px 40px ${alpha(cardcolor, 0.25)}`,
    borderColor: cardcolor,
  },
}));

const EmojiButton = styled(IconButton)(({ theme, selected, emojicolor }) => ({
  width: 80,
  height: 80,
  border: selected ? `3px solid ${emojicolor}` : '1px solid rgba(0,0,0,0.08)',
  backgroundColor: selected ? alpha(emojicolor, 0.1) : '#fff',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'scale(1.15)',
    boxShadow: `0 8px 24px ${alpha(emojicolor, 0.3)}`,
  },
}));

const StatCard = styled(GlassCard)(({ theme, statcolor }) => ({
  padding: theme.spacing(3),
  textAlign: 'center',
  borderLeft: `4px solid ${statcolor}`,
  animation: `${fadeIn} 0.6s ease-out`,
}));

const FilePreviewCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: '12px',
  border: '1px solid rgba(0,0,0,0.08)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  transition: 'all 0.2s ease',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.15)}`,
  },
}));

const FeedbackItemCard = styled(GlassCard)(({ theme }) => ({
  padding: theme.spacing(3),
  marginBottom: theme.spacing(2),
  animation: `${slideInRight} 0.4s ease-out`,
  '&:hover': {
    borderLeft: `4px solid ${theme.palette.primary.main}`,
  },
}));

const QuickActionButton = styled(Button)(({ theme }) => ({
  borderRadius: '12px',
  textTransform: 'none',
  fontWeight: 600,
  padding: theme.spacing(1, 2),
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.25)',
  },
}));

const PriorityChip = styled(Chip)(({ priority }) => {
  const colors = {
    low: { bg: '#10b981', shadow: 'rgba(16, 185, 129, 0.3)' },
    medium: { bg: '#f59e0b', shadow: 'rgba(245, 158, 11, 0.3)' },
    high: { bg: '#ef4444', shadow: 'rgba(239, 68, 68, 0.3)' },
    urgent: { bg: '#dc2626', shadow: 'rgba(220, 38, 38, 0.4)' },
  };
  
  const color = colors[priority] || colors.medium;
  
  return {
    backgroundColor: color.bg,
    color: '#fff',
    fontWeight: 700,
    fontSize: '0.75rem',
    boxShadow: `0 4px 12px ${color.shadow}`,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };
});

// ==================== MAIN COMPONENT ====================
const SubmitFeedback = () => {
  // State Management
  const [activeTab, setActiveTab] = useState(0);
  const [feedbackType, setFeedbackType] = useState('general');
  const [satisfaction, setSatisfaction] = useState(0);
  const [mood, setMood] = useState('');
  const [feedbackForm, setFeedbackForm] = useState({
    title: '',
    category: '',
    description: '',
    priority: 'medium',
    tags: [],
    attachments: [],
    email: '',
    allowContact: true,
    anonymous: false,
  });
  const [featureRatings, setFeatureRatings] = useState({});
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [expandedFeedback, setExpandedFeedback] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [previewFile, setPreviewFile] = useState(null);

  // Feedback Types with Enhanced Details
  const feedbackTypes = [
    {
      id: 'general',
      title: 'General Feedback',
      description: 'Share your thoughts and suggestions',
      icon: <FeedbackIcon />,
      color: '#667eea',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      id: 'feature',
      title: 'Feature Request',
      description: "Suggest new features you'd like to see",
      icon: <IdeaIcon />,
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    },
    {
      id: 'bug',
      title: 'Report a Bug',
      description: 'Let us know about technical issues',
      icon: <BugIcon />,
      color: '#ef4444',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    },
    {
      id: 'improvement',
      title: 'Improvement Idea',
      description: 'Help us improve existing features',
      icon: <TrendingIcon />,
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    },
    {
      id: 'ui',
      title: 'UI/UX Feedback',
      description: 'Suggest design improvements',
      icon: <SparkleIcon />,
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    },
    {
      id: 'performance',
      title: 'Performance Issue',
      description: 'Report slow or laggy behavior',
      icon: <SpeedIcon />,
      color: '#f97316',
      gradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
    },
  ];

  // Categories with Icons
  const categories = [
    { value: 'job-posting', label: 'Job Posting', icon: <RocketIcon /> },
    { value: 'candidate-management', label: 'Candidate Management', icon: <DashboardIcon /> },
    { value: 'analytics', label: 'Analytics & Reports', icon: <AnalyticsIcon /> },
    { value: 'messaging', label: 'Messaging', icon: <CommentIcon /> },
    { value: 'interview', label: 'Interview Scheduling', icon: <ScheduleIcon /> },
    { value: 'billing', label: 'Billing & Plans', icon: <SecurityIcon /> },
    { value: 'ui', label: 'User Interface', icon: <SparkleIcon /> },
    { value: 'performance', label: 'Performance', icon: <SpeedIcon /> },
    { value: 'mobile', label: 'Mobile App', icon: <AIIcon /> },
    { value: 'integrations', label: 'Integrations', icon: <CodeIcon /> },
    { value: 'security', label: 'Security', icon: <VerifiedIcon /> },
    { value: 'other', label: 'Other', icon: <CategoryIcon /> },
  ];

  // Features to Rate
  const features = [
    { id: 'job-posting', name: 'Job Posting Process', category: 'Core' },
    { id: 'candidate-search', name: 'Candidate Search', category: 'Core' },
    { id: 'application-review', name: 'Application Review', category: 'Core' },
    { id: 'interview-scheduling', name: 'Interview Scheduling', category: 'Core' },
    { id: 'analytics', name: 'Analytics Dashboard', category: 'Analytics' },
    { id: 'messaging', name: 'Messaging System', category: 'Communication' },
    { id: 'mobile', name: 'Mobile Experience', category: 'Platform' },
    { id: 'support', name: 'Customer Support', category: 'Service' },
    { id: 'ai-matching', name: 'AI Candidate Matching', category: 'AI Features' },
    { id: 'ai-screening', name: 'AI Resume Screening', category: 'AI Features' },
    { id: 'reporting', name: 'Custom Reports', category: 'Analytics' },
    { id: 'integrations', name: 'Third-party Integrations', category: 'Platform' },
  ];

  // Mock Previous Feedback
  const previousFeedbackData = [
    {
      id: 1,
      title: 'Add bulk actions for candidates',
      type: 'Feature Request',
      category: 'Candidate Management',
      status: 'Under Review',
      priority: 'medium',
      date: '2024-11-15',
      votes: 24,
      comments: 5,
      description: 'It would be great to have bulk actions like bulk email, bulk status update for selected candidates.',
      author: 'You',
      adminResponse: null,
      tags: ['bulk-actions', 'candidates', 'productivity'],
    },
    {
      id: 2,
      title: 'Improve search filter performance',
      type: 'Improvement',
      category: 'Performance',
      status: 'In Progress',
      priority: 'high',
      date: '2024-11-10',
      votes: 18,
      comments: 3,
      description: 'Search filters are slow when dealing with large candidate databases.',
      author: 'You',
      adminResponse: 'Our team is working on database optimization. Expected completion: Dec 15',
      tags: ['performance', 'search', 'optimization'],
    },
    {
      id: 3,
      title: 'Export candidates to CSV',
      type: 'Feature Request',
      category: 'Analytics',
      status: 'Completed',
      priority: 'medium',
      date: '2024-10-25',
      votes: 45,
      comments: 12,
      description: 'Need ability to export candidate data to CSV for external analysis.',
      author: 'You',
      adminResponse: 'This feature has been implemented! Check the new export button in the candidates page.',
      tags: ['export', 'csv', 'data'],
    },
    {
      id: 4,
      title: 'Dark mode for dashboard',
      type: 'UI/UX',
      category: 'User Interface',
      status: 'Under Review',
      priority: 'low',
      date: '2024-11-20',
      votes: 67,
      comments: 8,
      description: 'A dark mode theme would be easier on the eyes during long sessions.',
      author: 'You',
      adminResponse: null,
      tags: ['dark-mode', 'ui', 'accessibility'],
    },
    {
      id: 5,
      title: 'Mobile app crashes on iOS 17',
      type: 'Bug Report',
      category: 'Mobile App',
      status: 'In Progress',
      priority: 'urgent',
      date: '2024-12-01',
      votes: 12,
      comments: 15,
      description: 'The mobile app consistently crashes when trying to view candidate profiles on iOS 17.',
      author: 'You',
      adminResponse: 'Critical bug confirmed. Hotfix in development, ETA 48 hours.',
      tags: ['bug', 'mobile', 'ios', 'crash'],
    },
    {
      id: 6,
      title: 'Add video interview integration',
      type: 'Feature Request',
      category: 'Integrations',
      status: 'Planned',
      priority: 'high',
      date: '2024-11-28',
      votes: 89,
      comments: 24,
      description: 'Integration with Zoom/Teams for scheduling video interviews directly from the platform.',
      author: 'You',
      adminResponse: 'Great idea! This is on our Q1 2025 roadmap.',
      tags: ['video', 'integration', 'interviews'],
    },
    {
      id: 7,
      title: 'Resume parsing accuracy issues',
      type: 'Bug Report',
      category: 'AI Features',
      status: 'Completed',
      priority: 'medium',
      date: '2024-10-15',
      votes: 32,
      comments: 7,
      description: 'AI resume parser missing key skills in technical resumes.',
      author: 'You',
      adminResponse: 'We\'ve retrained our AI model with better accuracy. Should be improved now!',
      tags: ['ai', 'resume', 'parsing'],
    },
    {
      id: 8,
      title: 'Custom email templates',
      type: 'Feature Request',
      category: 'Messaging',
      status: 'Under Review',
      priority: 'medium',
      date: '2024-11-05',
      votes: 41,
      comments: 9,
      description: 'Allow creation and saving of custom email templates for different scenarios.',
      author: 'You',
      adminResponse: null,
      tags: ['email', 'templates', 'automation'],
    },
  ];

  // Statistics
  const statistics = useMemo(() => ({
    totalFeedback: previousFeedbackData.length,
    underReview: previousFeedbackData.filter(f => f.status === 'Under Review').length,
    inProgress: previousFeedbackData.filter(f => f.status === 'In Progress').length,
    completed: previousFeedbackData.filter(f => f.status === 'Completed').length,
    totalVotes: previousFeedbackData.reduce((sum, f) => sum + f.votes, 0),
    avgResponse: '2.5 days',
  }), []);

  // Filter and Search
  const filteredFeedback = useMemo(() => {
    let filtered = [...previousFeedbackData];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(f =>
        f.title.toLowerCase().includes(query) ||
        f.description.toLowerCase().includes(query) ||
        f.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(f => f.status === filterStatus);
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(f => f.type === filterType);
    }

    return filtered;
  }, [searchQuery, filterStatus, filterType]);

  // Handlers
  const handleFormChange = (field, value) => {
    setFeedbackForm(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    const fileObjects = files.map(file => ({
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
    }));
    
    setFeedbackForm(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...fileObjects],
    }));
  };

  const handleRemoveFile = (index) => {
    const file = feedbackForm.attachments[index];
    if (file.preview) {
      URL.revokeObjectURL(file.preview);
    }
    setFeedbackForm(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index),
    }));
  };

  const handleFeatureRating = (featureId, rating) => {
    setFeatureRatings(prev => ({ ...prev, [featureId]: rating }));
  };

  const handleFeatureToggle = (feature) => {
    setSelectedFeatures(prev =>
      prev.includes(feature)
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    );
  };

  const handleSubmit = () => {
    console.log('Submitting feedback:', {
      type: feedbackType,
      satisfaction,
      mood,
      step: currentStep,
      ...feedbackForm,
    });
    
    setSuccessDialogOpen(true);
    
    // Reset form
    setTimeout(() => {
      setFeedbackForm({
        title: '',
        category: '',
        description: '',
        priority: 'medium',
        tags: [],
        attachments: [],
        email: '',
        allowContact: true,
        anonymous: false,
      });
      setSatisfaction(0);
      setMood('');
      setCurrentStep(0);
      setFeedbackType('general');
    }, 2000);
  };

  const getStatusColor = (status) => {
    const colors = {
      'Under Review': 'info',
      'In Progress': 'warning',
      'Completed': 'success',
      'Planned': 'secondary',
      'Declined': 'error',
    };
    return colors[status] || 'default';
  };

  const getFileIcon = (type) => {
    if (type.startsWith('image/')) return <ImageIcon />;
    if (type.startsWith('video/')) return <VideoIcon />;
    if (type.includes('pdf')) return <FileIcon />;
    return <AttachIcon />;
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const handleNextStep = () => {
    if (currentStep < 2) setCurrentStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1);
  };

  const canProceed = () => {
    if (currentStep === 0) return feedbackType && mood;
    if (currentStep === 1) return feedbackForm.title && feedbackForm.category && feedbackForm.description;
    return true;
  };

  return (
    <PageContainer sx={{ py: 4 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <HeaderCard elevation={0}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: '16px',
                    bgcolor: 'rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FeedbackIcon sx={{ fontSize: 32 }} />
                </Box>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5 }}>
                    Submit Feedback
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.95 }}>
                    Help us improve by sharing your thoughts, ideas, and experiences
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" spacing={1.5} flexWrap="wrap" sx={{ gap: 1 }}>
                <Chip
                  label={`${statistics.totalFeedback} Total Feedback`}
                  icon={<FeedbackIcon />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }}
                />
                <Chip
                  label={`${statistics.totalVotes} Total Votes`}
                  icon={<LikeIcon />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }}
                />
                <Chip
                  label={`${statistics.avgResponse} Avg Response`}
                  icon={<TimeIcon />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack spacing={1.5}>
                <QuickActionButton
                  fullWidth
                  variant="contained"
                  size="large"
                  startIcon={<RocketIcon />}
                  sx={{
                    bgcolor: '#fff',
                    color: '#667eea',
                    fontWeight: 700,
                    py: 1.5,
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.95)' },
                  }}
                  onClick={() => setActiveTab(0)}
                >
                  Submit New Feedback
                </QuickActionButton>
                <Grid container spacing={1.5}>
                  <Grid item xs={6}>
                    <QuickActionButton
                      fullWidth
                      variant="outlined"
                      size="medium"
                      startIcon={<StarIcon />}
                      onClick={() => setActiveTab(1)}
                      sx={{
                        borderColor: 'rgba(255,255,255,0.5)',
                        color: '#fff',
                        '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.1)' },
                      }}
                    >
                      Rate Features
                    </QuickActionButton>
                  </Grid>
                  <Grid item xs={6}>
                    <QuickActionButton
                      fullWidth
                      variant="outlined"
                      size="medium"
                      startIcon={<ViewIcon />}
                      onClick={() => setActiveTab(2)}
                      sx={{
                        borderColor: 'rgba(255,255,255,0.5)',
                        color: '#fff',
                        '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.1)' },
                      }}
                    >
                      My Feedback
                    </QuickActionButton>
                  </Grid>
                </Grid>
              </Stack>
            </Grid>
          </Grid>
        </HeaderCard>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { label: 'Under Review', value: statistics.underReview, icon: <TimeIcon />, color: '#2196f3' },
            { label: 'In Progress', value: statistics.inProgress, icon: <TrendingIcon />, color: '#f59e0b' },
            { label: 'Completed', value: statistics.completed, icon: <CheckIcon />, color: '#10b981' },
            { label: 'Avg Response', value: statistics.avgResponse, icon: <SpeedIcon />, color: '#8b5cf6' },
          ].map((stat, index) => (
            <Grid item xs={6} sm={3} key={index}>
              <StatCard statcolor={stat.color}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '12px',
                    bgcolor: alpha(stat.color, 0.1),
                    color: stat.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto',
                    mb: 1.5,
                  }}
                >
                  {stat.icon}
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 800, color: stat.color, mb: 0.5 }}>
                  {stat.value}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                  {stat.label}
                </Typography>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* Tabs */}
        <GlassCard sx={{ mb: 4 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            variant="fullWidth"
            sx={{
              '& .MuiTabs-indicator': {
                height: 3,
                borderRadius: '3px 3px 0 0',
                background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
              },
            }}
          >
            <Tab
              label="Submit Feedback"
              icon={<SendIcon />}
              iconPosition="start"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.9375rem',
                '&.Mui-selected': { color: '#667eea' },
              }}
            />
            <Tab
              label="Rate Features"
              icon={<StarIcon />}
              iconPosition="start"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.9375rem',
                '&.Mui-selected': { color: '#667eea' },
              }}
            />
            <Tab
              label="My Feedback"
              icon={<ViewIcon />}
              iconPosition="start"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.9375rem',
                '&.Mui-selected': { color: '#667eea' },
              }}
            />
          </Tabs>
        </GlassCard>

        {/* Tab 1: Submit Feedback */}
        {activeTab === 0 && (
          <Grid container spacing={4}>
            {/* Main Form */}
            <Grid item xs={12} md={8}>
              <GlassCard sx={{ p: 4 }}>
                {/* Progress Stepper */}
                <Stepper activeStep={currentStep} sx={{ mb: 4 }}>
                  <Step>
                    <StepLabel>Type & Mood</StepLabel>
                  </Step>
                  <Step>
                    <StepLabel>Details</StepLabel>
                  </Step>
                  <Step>
                    <StepLabel>Review</StepLabel>
                  </Step>
                </Stepper>

                {/* Step 1: Feedback Type & Mood */}
                {currentStep === 0 && (
                  <Fade in timeout={400}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                        What type of feedback do you have?
                      </Typography>
                      <Grid container spacing={2} sx={{ mb: 4 }}>
                        {feedbackTypes.map((type) => (
                          <Grid item xs={6} sm={4} key={type.id}>
                            <FeedbackTypeCard
                              selected={feedbackType === type.id}
                              cardcolor={type.color}
                              onClick={() => setFeedbackType(type.id)}
                            >
                              <CardContent>
                                <Stack spacing={1.5} alignItems="center" textAlign="center">
                                  <Avatar
                                    sx={{
                                      width: 64,
                                      height: 64,
                                      background: type.gradient,
                                      color: '#fff',
                                    }}
                                  >
                                    {type.icon}
                                  </Avatar>
                                  <Typography variant="body1" sx={{ fontWeight: 700 }}>
                                    {type.title}
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    {type.description}
                                  </Typography>
                                </Stack>
                              </CardContent>
                            </FeedbackTypeCard>
                          </Grid>
                        ))}
                      </Grid>

                      <Divider sx={{ my: 4 }} />

                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                        How do you feel about this?
                      </Typography>
                      <Stack direction="row" justifyContent="space-around" spacing={2}>
                        <EmojiButton
                          selected={mood === 'happy'}
                          emojicolor="#10b981"
                          onClick={() => setMood('happy')}
                        >
                          <Stack spacing={0.5} alignItems="center">
                            <HappyIcon sx={{ fontSize: 40, color: '#10b981' }} />
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              Happy
                            </Typography>
                          </Stack>
                        </EmojiButton>
                        <EmojiButton
                          selected={mood === 'neutral'}
                          emojicolor="#f59e0b"
                          onClick={() => setMood('neutral')}
                        >
                          <Stack spacing={0.5} alignItems="center">
                            <NeutralIcon sx={{ fontSize: 40, color: '#f59e0b' }} />
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              Neutral
                            </Typography>
                          </Stack>
                        </EmojiButton>
                        <EmojiButton
                          selected={mood === 'sad'}
                          emojicolor="#ef4444"
                          onClick={() => setMood('sad')}
                        >
                          <Stack spacing={0.5} alignItems="center">
                            <SadIcon sx={{ fontSize: 40, color: '#ef4444' }} />
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              Unhappy
                            </Typography>
                          </Stack>
                        </EmojiButton>
                      </Stack>
                    </Box>
                  </Fade>
                )}

                {/* Step 2: Details */}
                {currentStep === 1 && (
                  <Fade in timeout={400}>
                    <Stack spacing={3}>
                      <TextField
                        fullWidth
                        label="Feedback Title"
                        placeholder="Brief summary of your feedback"
                        value={feedbackForm.title}
                        onChange={(e) => handleFormChange('title', e.target.value)}
                        required
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                      />

                      <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                          <Autocomplete
                            options={categories}
                            getOptionLabel={(option) => option.label}
                            value={categories.find(c => c.value === feedbackForm.category) || null}
                            onChange={(e, newValue) => handleFormChange('category', newValue?.value || '')}
                            renderInput={(params) => (
                              <TextField {...params} label="Category" required />
                            )}
                            renderOption={(props, option) => (
                              <Box component="li" {...props}>
                                <Stack direction="row" spacing={1} alignItems="center">
                                  {option.icon}
                                  <Typography>{option.label}</Typography>
                                </Stack>
                              </Box>
                            )}
                          />
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <FormControl fullWidth>
                            <InputLabel>Priority</InputLabel>
                            <Select
                              value={feedbackForm.priority}
                              onChange={(e) => handleFormChange('priority', e.target.value)}
                              label="Priority"
                            >
                              <MenuItem value="low">
                                <Stack direction="row" spacing={1} alignItems="center">
                                  <InfoIcon fontSize="small" sx={{ color: '#10b981' }} />
                                  <Typography>Low - Minor issue</Typography>
                                </Stack>
                              </MenuItem>
                              <MenuItem value="medium">
                                <Stack direction="row" spacing={1} alignItems="center">
                                  <WarningIcon fontSize="small" sx={{ color: '#f59e0b' }} />
                                  <Typography>Medium - Affects workflow</Typography>
                                </Stack>
                              </MenuItem>
                              <MenuItem value="high">
                                <Stack direction="row" spacing={1} alignItems="center">
                                  <UrgentIcon fontSize="small" sx={{ color: '#ef4444' }} />
                                  <Typography>High - Critical issue</Typography>
                                </Stack>
                              </MenuItem>
                              <MenuItem value="urgent">
                                <Stack direction="row" spacing={1} alignItems="center">
                                  <FlagIcon fontSize="small" sx={{ color: '#dc2626' }} />
                                  <Typography>Urgent - Blocking work</Typography>
                                </Stack>
                              </MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>
                      </Grid>

                      <TextField
                        fullWidth
                        multiline
                        rows={8}
                        label="Detailed Description"
                        placeholder={
                          feedbackType === 'bug'
                            ? 'Please describe:\n• What happened\n• Steps to reproduce\n• Expected behavior\n• Actual behavior\n• Any error messages'
                            : feedbackType === 'feature'
                            ? 'Please describe:\n• The feature you\'d like\n• Why you need it\n• How it would help you\n• Any examples or references'
                            : 'Please provide detailed information about your feedback...'
                        }
                        value={feedbackForm.description}
                        onChange={(e) => handleFormChange('description', e.target.value)}
                        required
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                      />

                      <Autocomplete
                        multiple
                        freeSolo
                        options={['bug', 'feature', 'ui', 'performance', 'mobile', 'search', 'export', 'integration']}
                        value={feedbackForm.tags}
                        onChange={(e, newValue) => handleFormChange('tags', newValue)}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Tags"
                            placeholder="Add tags..."
                            helperText="Press Enter to add custom tags"
                          />
                        )}
                        renderTags={(value, getTagProps) =>
                          value.map((option, index) => (
                            <Chip
                              label={option}
                              {...getTagProps({ index })}
                              sx={{ borderRadius: '8px' }}
                            />
                          ))
                        }
                      />

                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, mb: 1.5 }}>
                          Attachments (Optional)
                        </Typography>
                        <Button
                          variant="outlined"
                          component="label"
                          startIcon={<UploadIcon />}
                          fullWidth
                          sx={{
                            py: 2,
                            borderRadius: '12px',
                            borderStyle: 'dashed',
                            borderWidth: 2,
                            '&:hover': {
                              borderStyle: 'dashed',
                              borderWidth: 2,
                            },
                          }}
                        >
                          Upload Files (Screenshots, Documents, Videos)
                          <input
                            type="file"
                            multiple
                            hidden
                            onChange={handleFileUpload}
                            accept="image/*,video/*,.pdf,.doc,.docx,.txt"
                          />
                        </Button>
                        
                        {feedbackForm.attachments.length > 0 && (
                          <Stack spacing={1} sx={{ mt: 2 }}>
                            {feedbackForm.attachments.map((fileObj, index) => (
                              <FilePreviewCard key={index}>
                                <Stack direction="row" alignItems="center" spacing={2} sx={{ flex: 1 }}>
                                  <Box
                                    sx={{
                                      width: 48,
                                      height: 48,
                                      borderRadius: '8px',
                                      bgcolor: alpha('#667eea', 0.1),
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      color: '#667eea',
                                    }}
                                  >
                                    {fileObj.preview ? (
                                      <Box
                                        component="img"
                                        src={fileObj.preview}
                                        sx={{
                                          width: '100%',
                                          height: '100%',
                                          objectFit: 'cover',
                                          borderRadius: '8px',
                                        }}
                                      />
                                    ) : (
                                      getFileIcon(fileObj.type)
                                    )}
                                  </Box>
                                  <Box sx={{ flex: 1, minWidth: 0 }}>
                                    <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                                      {fileObj.name}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      {formatFileSize(fileObj.size)}
                                    </Typography>
                                  </Box>
                                </Stack>
                                <Stack direction="row" spacing={1}>
                                  {fileObj.preview && (
                                    <Tooltip title="Preview">
                                      <IconButton
                                        size="small"
                                        onClick={() => setPreviewFile(fileObj)}
                                      >
                                        <ViewIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                  )}
                                  <Tooltip title="Remove">
                                    <IconButton
                                      size="small"
                                      onClick={() => handleRemoveFile(index)}
                                      sx={{ color: 'error.main' }}
                                    >
                                      <DeleteIcon fontSize="small" />
                                    </IconButton>
                                  </Tooltip>
                                </Stack>
                              </FilePreviewCard>
                            ))}
                          </Stack>
                        )}
                      </Box>

                      <Divider />

                      <Stack spacing={2}>
                        <FormControlLabel
                          control={
                            <Switch
                              checked={feedbackForm.allowContact}
                              onChange={(e) => handleFormChange('allowContact', e.target.checked)}
                            />
                          }
                          label="Allow our team to contact me about this feedback"
                        />
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={feedbackForm.anonymous}
                              onChange={(e) => handleFormChange('anonymous', e.target.checked)}
                            />
                          }
                          label="Submit anonymously"
                        />
                      </Stack>
                    </Stack>
                  </Fade>
                )}

                {/* Step 3: Review */}
                {currentStep === 2 && (
                  <Fade in timeout={400}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                        Review Your Feedback
                      </Typography>
                      
                      <Stack spacing={3}>
                        <GlassCard sx={{ p: 3 }}>
                          <Stack spacing={2}>
                            <Box>
                              <Typography variant="caption" color="text.secondary">
                                Type
                              </Typography>
                              <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                                <Avatar
                                  sx={{
                                    width: 32,
                                    height: 32,
                                    background: feedbackTypes.find(t => t.id === feedbackType)?.gradient,
                                  }}
                                >
                                  {feedbackTypes.find(t => t.id === feedbackType)?.icon}
                                </Avatar>
                                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                  {feedbackTypes.find(t => t.id === feedbackType)?.title}
                                </Typography>
                              </Stack>
                            </Box>

                            <Box>
                              <Typography variant="caption" color="text.secondary">
                                Title
                              </Typography>
                              <Typography variant="body1" sx={{ fontWeight: 600, mt: 0.5 }}>
                                {feedbackForm.title}
                              </Typography>
                            </Box>

                            <Grid container spacing={2}>
                              <Grid item xs={6}>
                                <Typography variant="caption" color="text.secondary">
                                  Category
                                </Typography>
                                <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.5 }}>
                                  {categories.find(c => c.value === feedbackForm.category)?.label}
                                </Typography>
                              </Grid>
                              <Grid item xs={6}>
                                <Typography variant="caption" color="text.secondary">
                                  Priority
                                </Typography>
                                <Box sx={{ mt: 0.5 }}>
                                  <PriorityChip
                                    label={feedbackForm.priority}
                                    priority={feedbackForm.priority}
                                    size="small"
                                  />
                                </Box>
                              </Grid>
                            </Grid>

                            <Box>
                              <Typography variant="caption" color="text.secondary">
                                Description
                              </Typography>
                              <Typography variant="body2" sx={{ mt: 0.5, whiteSpace: 'pre-line' }}>
                                {feedbackForm.description}
                              </Typography>
                            </Box>

                            {feedbackForm.tags.length > 0 && (
                              <Box>
                                <Typography variant="caption" color="text.secondary">
                                  Tags
                                </Typography>
                                <Stack direction="row" spacing={0.5} flexWrap="wrap" sx={{ mt: 0.5, gap: 0.5 }}>
                                  {feedbackForm.tags.map((tag, idx) => (
                                    <Chip key={idx} label={tag} size="small" />
                                  ))}
                                </Stack>
                              </Box>
                            )}

                            {feedbackForm.attachments.length > 0 && (
                              <Box>
                                <Typography variant="caption" color="text.secondary">
                                  Attachments ({feedbackForm.attachments.length})
                                </Typography>
                                <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 0.5, gap: 1 }}>
                                  {feedbackForm.attachments.map((fileObj, idx) => (
                                    <Chip
                                      key={idx}
                                      label={fileObj.name}
                                      size="small"
                                      icon={getFileIcon(fileObj.type)}
                                    />
                                  ))}
                                </Stack>
                              </Box>
                            )}

                            <Box>
                              <Typography variant="caption" color="text.secondary">
                                Mood
                              </Typography>
                              <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                                {mood === 'happy' && <HappyIcon sx={{ color: '#10b981' }} />}
                                {mood === 'neutral' && <NeutralIcon sx={{ color: '#f59e0b' }} />}
                                {mood === 'sad' && <SadIcon sx={{ color: '#ef4444' }} />}
                                <Typography variant="body2" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                                  {mood}
                                </Typography>
                              </Stack>
                            </Box>

                            {satisfaction > 0 && (
                              <Box>
                                <Typography variant="caption" color="text.secondary">
                                  Satisfaction Rating
                                </Typography>
                                <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                                  <Rating value={satisfaction} readOnly size="small" />
                                  <Typography variant="body2" color="text.secondary">
                                    ({satisfaction}/5)
                                  </Typography>
                                </Stack>
                              </Box>
                            )}
                          </Stack>
                        </GlassCard>

                        <Alert severity="info" sx={{ borderRadius: '12px' }}>
                          <AlertTitle sx={{ fontWeight: 700 }}>Ready to Submit?</AlertTitle>
                          Please review your feedback carefully. Once submitted, you'll be able to track its
                          status in the "My Feedback" tab.
                        </Alert>
                      </Stack>
                    </Box>
                  </Fade>
                )}

                {/* Navigation Buttons */}
                <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
                  <Button
                    variant="outlined"
                    onClick={handlePrevStep}
                    disabled={currentStep === 0}
                    sx={{ borderRadius: '12px', flex: 1 }}
                  >
                    Previous
                  </Button>
                  {currentStep < 2 ? (
                    <QuickActionButton
                      variant="contained"
                      onClick={handleNextStep}
                      disabled={!canProceed()}
                      sx={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: '#fff',
                      }}
                    >
                      Next Step
                    </QuickActionButton>
                  ) : (
                    <QuickActionButton
                      variant="contained"
                      startIcon={<SendIcon />}
                      onClick={handleSubmit}
                      sx={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: '#fff',
                      }}
                    >
                      Submit Feedback
                    </QuickActionButton>
                  )}
                </Stack>
              </GlassCard>
            </Grid>

            {/* Sidebar */}
            <Grid item xs={12} md={4}>
              <Stack spacing={3}>
                {/* Satisfaction Rating */}
                <GlassCard sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Overall Satisfaction
                  </Typography>
                  <Stack spacing={2} alignItems="center">
                    <Rating
                      size="large"
                      value={satisfaction}
                      onChange={(e, v) => setSatisfaction(v)}
                    />
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                      {satisfaction === 0 && 'Rate your experience'}
                      {satisfaction === 1 && '⭐ Very Dissatisfied'}
                      {satisfaction === 2 && '⭐⭐ Dissatisfied'}
                      {satisfaction === 3 && '⭐⭐⭐ Neutral'}
                      {satisfaction === 4 && '⭐⭐⭐⭐ Satisfied'}
                      {satisfaction === 5 && '⭐⭐⭐⭐⭐ Very Satisfied'}
                    </Typography>
                  </Stack>
                </GlassCard>

                {/* Tips */}
                <Alert severity="info" icon={<SparkleIcon />} sx={{ borderRadius: '16px' }}>
                  <AlertTitle sx={{ fontWeight: 700 }}>Tips for Great Feedback</AlertTitle>
                  <List dense>
                    {[
                      'Be specific and detailed',
                      'Include screenshots when relevant',
                      'Explain the impact on your workflow',
                      'Suggest possible solutions',
                      'One issue per feedback',
                    ].map((tip, idx) => (
                      <ListItem key={idx} sx={{ px: 0, py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 28 }}>
                          <CheckIcon fontSize="small" sx={{ color: 'info.main' }} />
                        </ListItemIcon>
                        <ListItemText
                          primary={tip}
                          primaryTypographyProps={{ variant: 'caption', fontWeight: 600 }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Alert>

                {/* Quick Stats */}
                <GlassCard sx={{ p: 3 }}>
                  <Typography variant="body2" sx={{ fontWeight: 700, mb: 2 }}>
                    Your Contribution
                  </Typography>
                  <Stack spacing={1.5}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="caption" color="text.secondary">
                        Feedback Submitted
                      </Typography>
                      <Chip label="8" size="small" sx={{ fontWeight: 700 }} />
                    </Stack>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="caption" color="text.secondary">
                        Features Rated
                      </Typography>
                      <Chip label="12" size="small" sx={{ fontWeight: 700 }} />
                    </Stack>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="caption" color="text.secondary">
                        Votes Received
                      </Typography>
                      <Chip label="328" size="small" color="success" sx={{ fontWeight: 700 }} />
                    </Stack>
                  </Stack>
                </GlassCard>

                {/* Response Time */}
                <Alert severity="success" sx={{ borderRadius: '16px' }}>
                  <AlertTitle sx={{ fontWeight: 700 }}>Fast Response!</AlertTitle>
                  <Typography variant="body2">
                    Our team typically responds within <strong>2-3 business days</strong>.
                    Critical bugs are prioritized immediately.
                  </Typography>
                </Alert>
              </Stack>
            </Grid>
          </Grid>
        )}

        {/* Continue in next message due to length... */}
      </Container>
    </PageContainer>
  );
};

export default SubmitFeedback;