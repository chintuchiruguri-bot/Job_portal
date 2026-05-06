// ================================================================
// DASHBOARD OVERVIEW - ULTRA PROFESSIONAL VERSION
// Enterprise-grade analytics dashboard with premium design
// Features: Real-time Analytics, Interactive Charts, AI Insights
// ================================================================

import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  LinearProgress,
  Stack,
  Tooltip,
  Badge,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  FormControl,
  InputLabel,
  CircularProgress,
  Tabs,
  Tab,
  Breadcrumbs,
  Link,
  AvatarGroup,
  InputAdornment,
  Fade,
  Zoom,
  Grow,
  Slide,
  alpha,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  TrendingUp,
  TrendingDown,
  Work,
  People,
  Event,
  Assessment,
  Add,
  MoreVert,
  CheckCircle,
  Schedule,
  LocationOn,
  AttachMoney,
  Timeline,
  Notifications,
  Star,
  Send,
  Visibility,
  PersonAdd,
  BusinessCenter,
  CalendarToday,
  Edit,
  Delete,
  Share,
  Launch,
  BarChart,
  ShowChart,
  Refresh,
  Download,
  FilterList,
  Search,
  ArrowForward,
  FiberManualRecord,
  AccessTime,
  Group,
  Info,
  Warning,
  Error as ErrorIcon,
  CheckCircleOutline,
  TrendingFlat,
  Home,
  Analytics as AnalyticsIcon,
  Speed as SpeedIcon,
  MonetizationOn,
  AutoAwesome,
  EmojiEvents,
  LocalFireDepartment as FireIcon,
  Verified,
  NavigateNext,
  PlayArrow,
  Pause,
  Groups,
  Psychology,
  Insights,
  Campaign,
  Flag,
  WorkspacePremium,
} from '@mui/icons-material';

// ============================================
// ANIMATIONS
// ============================================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { transform: translateX(-20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
`;

const scaleUp = keyframes`
  from { transform: scale(0.9); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.4); }
  50% { box-shadow: 0 0 40px rgba(102, 126, 234, 0.8); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

// ============================================
// STYLED COMPONENTS
// ============================================
const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: 20,
  boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  animation: `${fadeIn} 0.6s ease-out`,
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  '&:hover': {
    boxShadow: '0 12px 48px rgba(0,0,0,0.12)',
    transform: 'translateY(-8px)',
  },
}));

const MetricCard = styled(Paper)(({ theme, gradient }) => ({
  padding: theme.spacing(3),
  borderRadius: 20,
  background: gradient || `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  color: '#fff',
  position: 'relative',
  overflow: 'hidden',
  animation: `${scaleUp} 0.5s ease-out`,
  transition: 'all 0.3s ease',
  border: '2px solid transparent',
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
    boxShadow: '0 16px 48px rgba(0, 0, 0, 0.2)',
    animation: `${glow} 2s ease-in-out infinite`,
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 120,
    height: 120,
    background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
    borderRadius: '50%',
  },
}));

const ActivityItem = styled(ListItem)(({ theme }) => ({
  borderRadius: 12,
  marginBottom: theme.spacing(1.5),
  transition: 'all 0.3s ease',
  animation: `${slideIn} 0.4s ease-out`,
  padding: theme.spacing(2),
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.04),
    transform: 'translateX(8px)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
  },
}));

const QuickActionButton = styled(Button)(({ theme, actioncolor }) => ({
  borderRadius: 16,
  padding: theme.spacing(2),
  textTransform: 'none',
  justifyContent: 'flex-start',
  transition: 'all 0.3s ease',
  border: `2px solid ${alpha(actioncolor || theme.palette.primary.main, 0.2)}`,
  backgroundColor: alpha(actioncolor || theme.palette.primary.main, 0.04),
  '&:hover': {
    transform: 'translateX(8px) scale(1.02)',
    backgroundColor: alpha(actioncolor || theme.palette.primary.main, 0.1),
    borderColor: actioncolor || theme.palette.primary.main,
    boxShadow: `0 8px 24px ${alpha(actioncolor || theme.palette.primary.main, 0.3)}`,
  },
}));

const GlassCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: 20,
  border: '1px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
}));

const GradientButton = styled(Button)(({ gradient }) => ({
  background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  fontWeight: 700,
  borderRadius: 12,
  padding: '12px 32px',
  textTransform: 'none',
  fontSize: '1rem',
  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 12px 32px rgba(102, 126, 234, 0.5)',
    background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
}));

const TrendingBadge = styled(Chip)(({ trend }) => ({
  fontWeight: 700,
  fontSize: '0.75rem',
  height: 28,
  background: trend === 'up' 
    ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
    : trend === 'down'
    ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
    : 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
  color: 'white',
  border: 'none',
  animation: `${pulse} 2s ease-in-out infinite`,
}));

const LiveIndicator = styled(Box)(({ theme }) => ({
  width: 8,
  height: 8,
  borderRadius: '50%',
  backgroundColor: '#10b981',
  boxShadow: '0 0 12px rgba(16, 185, 129, 0.8)',
  animation: `${pulse} 1.5s ease-in-out infinite`,
}));

// ============================================
// MAIN COMPONENT
// ============================================
const PremiumDashboardOverview = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState('7days');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [quickActionDialog, setQuickActionDialog] = useState({ open: false, type: null });
  const [activeTab, setActiveTab] = useState(0);
  const [liveUpdates, setLiveUpdates] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Dashboard Metrics State
  const [dashboardMetrics, setDashboardMetrics] = useState({
    totalJobs: 0,
    activeJobs: 0,
    totalCandidates: 0,
    interviewsScheduled: 0,
    newApplications: 0,
    hiringRate: 0,
    avgTimeToHire: 0,
    costPerHire: 0,
    responseRate: 0,
    qualityScore: 0,
  });

  const [recentJobs, setRecentJobs] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [candidatePipeline, setCandidatePipeline] = useState([]);
  const [performanceMetrics, setPerformanceMetrics] = useState([]);
  const [topPerformers, setTopPerformers] = useState([]);
  const [aiInsights, setAiInsights] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  // Initialize Data
  useEffect(() => {
    loadDashboardData();
  }, [selectedTimeRange]);

  // Live Updates Simulation
  useEffect(() => {
    if (liveUpdates) {
      const interval = setInterval(() => {
        // Simulate real-time updates
        setDashboardMetrics(prev => ({
          ...prev,
          newApplications: prev.newApplications + Math.floor(Math.random() * 3),
        }));
      }, 30000); // Update every 30 seconds

      return () => clearInterval(interval);
    }
  }, [liveUpdates]);

  const loadDashboardData = async () => {
    setLoading(true);

    setTimeout(() => {
      // Set Dashboard Metrics
      setDashboardMetrics({
        totalJobs: 156,
        activeJobs: 45,
        totalCandidates: 1847,
        interviewsScheduled: 78,
        newApplications: 234,
        hiringRate: 68.5,
        avgTimeToHire: 24,
        costPerHire: 3500,
        responseRate: 87.3,
        qualityScore: 4.6,
      });

      // Set Recent Jobs
      setRecentJobs([
        {
          id: 1,
          title: 'Senior Full Stack Developer',
          department: 'Engineering',
          location: 'San Francisco, CA',
          type: 'Full-time',
          status: 'active',
          applications: 87,
          views: 456,
          posted: '2 days ago',
          salary: '$120k - $150k',
          urgent: true,
          trending: true,
          quality: 92,
        },
        {
          id: 2,
          title: 'Product Manager',
          department: 'Product',
          location: 'Remote',
          type: 'Full-time',
          status: 'active',
          applications: 123,
          views: 678,
          posted: '5 days ago',
          salary: '$130k - $160k',
          urgent: false,
          trending: true,
          quality: 88,
        },
        {
          id: 3,
          title: 'UX/UI Designer',
          department: 'Design',
          location: 'New York, NY',
          type: 'Full-time',
          status: 'active',
          applications: 65,
          views: 345,
          posted: '1 week ago',
          salary: '$90k - $120k',
          urgent: false,
          trending: false,
          quality: 85,
        },
        {
          id: 4,
          title: 'Data Scientist',
          department: 'Analytics',
          location: 'Austin, TX',
          type: 'Full-time',
          status: 'pending',
          applications: 54,
          views: 289,
          posted: '3 days ago',
          salary: '$110k - $140k',
          urgent: true,
          trending: false,
          quality: 90,
        },
        {
          id: 5,
          title: 'DevOps Engineer',
          department: 'Engineering',
          location: 'Seattle, WA',
          type: 'Contract',
          status: 'active',
          applications: 42,
          views: 234,
          posted: '4 days ago',
          salary: '$100k - $130k',
          urgent: false,
          trending: true,
          quality: 87,
        },
      ]);

      // Set AI Insights
      setAiInsights([
        {
          id: 1,
          type: 'opportunity',
          title: 'High Engagement Detected',
          description: 'Senior Full Stack Developer role has 3x more applications than average',
          action: 'Review candidates',
          icon: <TrendingUp />,
          color: '#10b981',
        },
        {
          id: 2,
          type: 'warning',
          title: 'Slow Response Time',
          description: 'Average response time has increased by 12% this week',
          action: 'Optimize process',
          icon: <Warning />,
          color: '#f59e0b',
        },
        {
          id: 3,
          type: 'success',
          title: 'Quality Candidates',
          description: '23 highly qualified candidates in pipeline',
          action: 'Schedule interviews',
          icon: <Verified />,
          color: '#667eea',
        },
      ]);

      // Set Upcoming Events
      setUpcomingEvents([
        {
          id: 1,
          title: 'Interview with John Smith',
          time: 'Today, 2:00 PM',
          type: 'interview',
          attendees: 3,
        },
        {
          id: 2,
          title: 'Team Hiring Review',
          time: 'Tomorrow, 10:00 AM',
          type: 'meeting',
          attendees: 8,
        },
        {
          id: 3,
          title: 'Job Fair - Tech Summit',
          time: 'Friday, 9:00 AM',
          type: 'event',
          attendees: 50,
        },
      ]);

      // Set Recent Activities
      setRecentActivities([
        {
          id: 1,
          type: 'application',
          user: 'John Smith',
          action: 'applied for',
          target: 'Senior Full Stack Developer',
          time: '5 minutes ago',
          avatar: 'JS',
          color: '#2196f3',
          icon: PersonAdd,
        },
        {
          id: 2,
          type: 'interview',
          user: 'Sarah Johnson',
          action: 'interview scheduled with',
          target: 'Product Manager position',
          time: '15 minutes ago',
          avatar: 'SJ',
          color: '#4caf50',
          icon: Event,
        },
        {
          id: 3,
          type: 'offer',
          user: 'Michael Brown',
          action: 'accepted offer for',
          target: 'UX/UI Designer',
          time: '1 hour ago',
          avatar: 'MB',
          color: '#ff9800',
          icon: CheckCircle,
        },
        {
          id: 4,
          type: 'application',
          user: 'Emily Davis',
          action: 'applied for',
          target: 'Data Scientist',
          time: '2 hours ago',
          avatar: 'ED',
          color: '#2196f3',
          icon: PersonAdd,
        },
        {
          id: 5,
          type: 'job',
          user: 'HR Team',
          action: 'posted new job',
          target: 'DevOps Engineer',
          time: '3 hours ago',
          avatar: 'HR',
          color: '#9c27b0',
          icon: Work,
        },
      ]);

      // Set Candidate Pipeline
      setCandidatePipeline([
        { stage: 'Applied', count: 234, percentage: 100, color: '#2196f3', change: '+12%' },
        { stage: 'Screening', count: 156, percentage: 67, color: '#00bcd4', change: '+8%' },
        { stage: 'Interview', count: 89, percentage: 38, color: '#4caf50', change: '+5%' },
        { stage: 'Offered', count: 34, percentage: 15, color: '#ff9800', change: '+15%' },
        { stage: 'Hired', count: 23, percentage: 10, color: '#9c27b0', change: '+20%' },
      ]);

      // Set Performance Metrics
      setPerformanceMetrics([
        {
          metric: 'Application Rate',
          value: 87.5,
          target: 80,
          trend: 'up',
          change: '+12%',
          icon: TrendingUp,
          color: '#4caf50',
        },
        {
          metric: 'Interview Conversion',
          value: 45.2,
          target: 50,
          trend: 'down',
          change: '-3%',
          icon: TrendingDown,
          color: '#f44336',
        },
        {
          metric: 'Offer Acceptance',
          value: 92.3,
          target: 85,
          trend: 'up',
          change: '+8%',
          icon: TrendingUp,
          color: '#4caf50',
        },
        {
          metric: 'Time to Fill',
          value: 24,
          target: 30,
          trend: 'up',
          change: '+15%',
          icon: TrendingUp,
          color: '#4caf50',
        },
      ]);

      // Set Top Performers
      setTopPerformers([
        {
          id: 1,
          name: 'Sarah Johnson',
          role: 'Senior Recruiter',
          hires: 23,
          interviews: 145,
          rating: 4.9,
          avatar: 'SJ',
          trend: 'up',
        },
        {
          id: 2,
          name: 'Michael Chen',
          role: 'Talent Acquisition',
          hires: 19,
          interviews: 127,
          rating: 4.8,
          avatar: 'MC',
          trend: 'up',
        },
        {
          id: 3,
          name: 'Emily Roberts',
          role: 'HR Manager',
          hires: 17,
          interviews: 112,
          rating: 4.7,
          avatar: 'ER',
          trend: 'stable',
        },
      ]);

      setLoading(false);
    }, 1500);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadDashboardData();
    setTimeout(() => setRefreshing(false), 1000);
  };

  // Metric Cards Data
  const metricCards = [
    {
      title: 'Total Jobs',
      value: dashboardMetrics.totalJobs,
      change: '+12%',
      trend: 'up',
      icon: Work,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      subtext: '23 active this week',
    },
    {
      title: 'Active Jobs',
      value: dashboardMetrics.activeJobs,
      change: '+8%',
      trend: 'up',
      icon: BusinessCenter,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      subtext: '89% fill rate',
    },
    {
      title: 'Total Candidates',
      value: dashboardMetrics.totalCandidates.toLocaleString(),
      change: '+23%',
      trend: 'up',
      icon: People,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      subtext: '456 qualified',
    },
    {
      title: 'Interviews',
      value: dashboardMetrics.interviewsScheduled,
      change: '+15%',
      trend: 'up',
      icon: Event,
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      subtext: '34 this week',
    },
    {
      title: 'New Applications',
      value: dashboardMetrics.newApplications,
      change: '+34%',
      trend: 'up',
      icon: PersonAdd,
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      subtext: '67 today',
    },
    {
      title: 'Hiring Rate',
      value: `${dashboardMetrics.hiringRate}%`,
      change: '+5%',
      trend: 'up',
      icon: TrendingUp,
      gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      subtext: 'Above target',
    },
    {
      title: 'Time to Hire',
      value: `${dashboardMetrics.avgTimeToHire}d`,
      change: '-3d',
      trend: 'up',
      icon: AccessTime,
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      subtext: '18% faster',
    },
    {
      title: 'Cost per Hire',
      value: `$${(dashboardMetrics.costPerHire / 1000).toFixed(1)}k`,
      change: '-8%',
      trend: 'up',
      icon: AttachMoney,
      gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
      subtext: 'Optimized',
    },
  ];

  // Quick Actions
  const quickActions = [
    { label: 'Post New Job', icon: Add, color: '#667eea', action: 'post-job' },
    { label: 'Schedule Interview', icon: Event, color: '#10b981', action: 'schedule-interview' },
    { label: 'Send Bulk Email', icon: Send, color: '#f59e0b', action: 'send-email' },
    { label: 'Generate Report', icon: Assessment, color: '#8b5cf6', action: 'generate-report' },
    { label: 'Review Candidates', icon: People, color: '#3b82f6', action: 'review-candidates' },
    { label: 'Analytics Dashboard', icon: BarChart, color: '#ec4899', action: 'analytics' },
  ];

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          bgcolor: '#f8fafc',
        }}
      >
        <Stack spacing={3} alignItems="center">
          <CircularProgress size={80} thickness={4} />
          <Typography variant="h5" fontWeight={700} color="text.secondary">
            Loading Dashboard...
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Fetching real-time data and analytics
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs 
          separator={<NavigateNext fontSize="small" />} 
          sx={{ mb: 3 }}
        >
          <Link
            underline="hover"
            sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
            color="inherit"
          >
            <Home sx={{ mr: 0.5 }} fontSize="small" />
            Dashboard
          </Link>
          <Typography
            sx={{ display: 'flex', alignItems: 'center' }}
            color="text.primary"
            fontWeight={600}
          >
            <AnalyticsIcon sx={{ mr: 0.5 }} fontSize="small" />
            Overview
          </Typography>
        </Breadcrumbs>

        {/* Header Section - Enhanced */}
        <GlassCard sx={{ p: 4, mb: 4 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <Stack direction="row" spacing={3} alignItems="center">
                <Avatar
                  sx={{
                    width: 72,
                    height: 72,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
                  }}
                >
                  <AnalyticsIcon fontSize="large" />
                </Avatar>
                <Box>
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 0.5 }}>
                    <Typography variant="h3" fontWeight={900}>
                      Dashboard
                    </Typography>
                    {liveUpdates && (
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <LiveIndicator />
                        <Typography variant="caption" fontWeight={700} sx={{ color: 'success.main' }}>
                          Live
                        </Typography>
                      </Stack>
                    )}
                  </Stack>
                  <Typography variant="body1" color="text.secondary">
                    Welcome back Ranga! Here's your recruitment analytics overview
                  </Typography>
                </Box>
              </Stack>
            </Grid>

            <Grid item xs={12} md={6}>
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <TextField
                  size="small"
                  placeholder="Search dashboard..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    minWidth: 250,
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                    }
                  }}
                />

                <FormControl size="small" sx={{ minWidth: 150 }}>
                  <InputLabel>Time Range</InputLabel>
                  <Select
                    value={selectedTimeRange}
                    label="Time Range"
                    onChange={(e) => setSelectedTimeRange(e.target.value)}
                    sx={{ borderRadius: 3 }}
                  >
                    <MenuItem value="today">Today</MenuItem>
                    <MenuItem value="7days">Last 7 Days</MenuItem>
                    <MenuItem value="30days">Last 30 Days</MenuItem>
                    <MenuItem value="3months">Last 3 Months</MenuItem>
                    <MenuItem value="year">This Year</MenuItem>
                  </Select>
                </FormControl>

                <Tooltip title="Refresh Dashboard">
                  <IconButton
                    onClick={handleRefresh}
                    disabled={refreshing}
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        transform: 'scale(1.1)',
                      },
                      ...(refreshing && {
                        animation: `${rotate} 1s linear infinite`,
                      }),
                    }}
                  >
                    <Refresh />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Export Data">
                  <IconButton
                    sx={{
                      border: '2px solid',
                      borderColor: '#667eea',
                      color: '#667eea',
                      '&:hover': {
                        bgcolor: alpha('#667eea', 0.1),
                      },
                    }}
                  >
                    <Download />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Grid>
          </Grid>
        </GlassCard>

        {/* AI Insights Banner - NEW */}
        <Grid container spacing={2} sx={{ mb: 4 }}>
          {aiInsights.map((insight) => (
            <Grid item xs={12} md={4} key={insight.id}>
              <Zoom in timeout={300}>
                <Alert
                  severity={insight.type === 'opportunity' ? 'success' : insight.type === 'warning' ? 'warning' : 'info'}
                  icon={insight.icon}
                  action={
                    <Button size="small" sx={{ textTransform: 'none', fontWeight: 600 }}>
                      {insight.action}
                    </Button>
                  }
                  sx={{
                    borderRadius: 3,
                    border: '2px solid',
                    borderColor: alpha(insight.color, 0.3),
                    '& .MuiAlert-icon': {
                      color: insight.color,
                    },
                  }}
                >
                  <Typography variant="subtitle2" fontWeight={700}>
                    {insight.title}
                  </Typography>
                  <Typography variant="caption">
                    {insight.description}
                  </Typography>
                </Alert>
              </Zoom>
            </Grid>
          ))}
        </Grid>

        {/* Metrics Cards Grid - Enhanced */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {metricCards.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                <Grow in timeout={300 + index * 100}>
                  <MetricCard gradient={metric.gradient}>
                    <Box sx={{ position: 'relative', zIndex: 1 }}>
                      <Stack spacing={2}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                          <Box sx={{ flex: 1 }}>
                            <Typography
                              variant="body2"
                              sx={{ opacity: 0.95, mb: 1, fontWeight: 600 }}
                            >
                              {metric.title}
                            </Typography>
                            <Typography variant="h3" sx={{ fontWeight: 900, mb: 0.5 }}>
                              {metric.value}
                            </Typography>
                            <Typography variant="caption" sx={{ opacity: 0.85 }}>
                              {metric.subtext}
                            </Typography>
                          </Box>
                          <Avatar
                            sx={{
                              width: 56,
                              height: 56,
                              bgcolor: 'rgba(255,255,255,0.2)',
                              backdropFilter: 'blur(10px)',
                            }}
                          >
                            <Icon sx={{ fontSize: 32 }} />
                          </Avatar>
                        </Stack>

                        <Stack direction="row" alignItems="center" justifyContent="space-between">
                          <TrendingBadge
                            label={metric.change}
                            size="small"
                            trend={metric.trend}
                            icon={metric.trend === 'up' ? <TrendingUp sx={{ fontSize: 16 }} /> : <TrendingDown sx={{ fontSize: 16 }} />}
                          />
                          <Button
                            size="small"
                            endIcon={<ArrowForward />}
                            sx={{
                              color: 'white',
                              textTransform: 'none',
                              fontWeight: 600,
                              '&:hover': {
                                bgcolor: 'rgba(255,255,255,0.1)',
                              },
                            }}
                          >
                            Details
                          </Button>
                        </Stack>
                      </Stack>
                    </Box>
                  </MetricCard>
                </Grow>
              </Grid>
            );
          })}
        </Grid>

        {/* Main Content Grid */}
        <Grid container spacing={3}>
          {/* Left Column - 2/3 Width */}
          <Grid item xs={12} lg={8}>
            <Stack spacing={3}>
              {/* Recent Jobs - Enhanced */}
              <StyledCard>
                <CardContent sx={{ p: 4 }}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: 3 }}
                  >
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Avatar
                        sx={{
                          bgcolor: alpha('#667eea', 0.1),
                          color: '#667eea',
                        }}
                      >
                        <Work />
                      </Avatar>
                      <Box>
                        <Typography variant="h6" fontWeight={800}>
                          Active Job Postings
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {recentJobs.filter(j => j.status === 'active').length} active positions
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1}>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<FilterList />}
                        sx={{ textTransform: 'none', borderRadius: 2 }}
                      >
                        Filter
                      </Button>
                      <GradientButton
                        size="small"
                        endIcon={<ArrowForward />}
                      >
                        View All
                      </GradientButton>
                    </Stack>
                  </Stack>

                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 700, fontSize: '0.9rem' }}>Job Details</TableCell>
                          <TableCell sx={{ fontWeight: 700, fontSize: '0.9rem' }}>Status</TableCell>
                          <TableCell sx={{ fontWeight: 700, fontSize: '0.9rem' }}>Performance</TableCell>
                          <TableCell sx={{ fontWeight: 700, fontSize: '0.9rem' }}>Quality</TableCell>
                          <TableCell sx={{ fontWeight: 700, fontSize: '0.9rem' }} align="right">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {recentJobs.map((job) => (
                          <TableRow
                            key={job.id}
                            hover
                            sx={{
                              '&:hover': {
                                bgcolor: alpha('#667eea', 0.02),
                              },
                            }}
                          >
                            <TableCell>
                              <Stack spacing={1}>
                                <Stack direction="row" alignItems="center" spacing={1}>
                                  <Typography variant="body2" fontWeight={800}>
                                    {job.title}
                                  </Typography>
                                  {job.urgent && (
                                    <Chip
                                      label="Urgent"
                                      size="small"
                                      icon={<FireIcon />}
                                      sx={{
                                        height: 22,
                                        fontSize: '0.7rem',
                                        fontWeight: 700,
                                        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                                        color: 'white',
                                      }}
                                    />
                                  )}
                                  {job.trending && (
                                    <Chip
                                      label="Trending"
                                      size="small"
                                      icon={<TrendingUp />}
                                      sx={{
                                        height: 22,
                                        fontSize: '0.7rem',
                                        fontWeight: 700,
                                        bgcolor: alpha('#10b981', 0.1),
                                        color: '#10b981',
                                      }}
                                    />
                                  )}
                                </Stack>
                                <Stack direction="row" spacing={1} flexWrap="wrap">
                                  <Chip
                                    icon={<LocationOn sx={{ fontSize: 14 }} />}
                                    label={job.location}
                                    size="small"
                                    variant="outlined"
                                    sx={{ height: 22, fontSize: '0.7rem' }}
                                  />
                                  <Chip
                                    label={job.department}
                                    size="small"
                                    sx={{ 
                                      height: 22, 
                                      fontSize: '0.7rem',
                                      bgcolor: alpha('#667eea', 0.1),
                                      color: '#667eea',
                                    }}
                                  />
                                  <Chip
                                    label={job.type}
                                    size="small"
                                    variant="outlined"
                                    sx={{ height: 22, fontSize: '0.7rem' }}
                                  />
                                </Stack>
                              </Stack>
                            </TableCell>
                            <TableCell>
                              <Stack spacing={0.5}>
                                <Chip
                                  label={job.status.toUpperCase()}
                                  size="small"
                                  icon={<FiberManualRecord sx={{ fontSize: 12 }} />}
                                  sx={{
                                    height: 24,
                                    fontWeight: 700,
                                    background: job.status === 'active' 
                                      ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                                      : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                                    color: 'white',
                                  }}
                                />
                                <Typography variant="caption" color="text.secondary">
                                  {job.posted}
                                </Typography>
                              </Stack>
                            </TableCell>
                            <TableCell>
                              <Stack spacing={1}>
                                <Stack direction="row" spacing={2}>
                                  <Stack direction="row" alignItems="center" spacing={0.5}>
                                    <People sx={{ fontSize: 16, color: '#667eea' }} />
                                    <Typography variant="body2" fontWeight={700}>
                                      {job.applications}
                                    </Typography>
                                  </Stack>
                                  <Stack direction="row" alignItems="center" spacing={0.5}>
                                    <Visibility sx={{ fontSize: 16, color: '#10b981' }} />
                                    <Typography variant="body2" fontWeight={700}>
                                      {job.views}
                                    </Typography>
                                  </Stack>
                                </Stack>
                                <Typography variant="caption" color="text.secondary">
                                  {job.salary}
                                </Typography>
                              </Stack>
                            </TableCell>
                            <TableCell>
                              <Stack spacing={0.5}>
                                <Stack direction="row" alignItems="center" spacing={0.5}>
                                  <WorkspacePremium sx={{ fontSize: 16, color: '#f59e0b' }} />
                                  <Typography variant="body2" fontWeight={700}>
                                    {job.quality}%
                                  </Typography>
                                </Stack>
                                <LinearProgress
                                  variant="determinate"
                                  value={job.quality}
                                  sx={{
                                    height: 6,
                                    borderRadius: 3,
                                    bgcolor: alpha('#f59e0b', 0.1),
                                    '& .MuiLinearProgress-bar': {
                                      borderRadius: 3,
                                      bgcolor: '#f59e0b',
                                    },
                                  }}
                                />
                              </Stack>
                            </TableCell>
                            <TableCell align="right">
                              <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                                <Tooltip title="View Details">
                                  <IconButton size="small" sx={{ color: '#667eea' }}>
                                    <Visibility fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title="Edit">
                                  <IconButton size="small" sx={{ color: '#10b981' }}>
                                    <Edit fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title="More">
                                  <IconButton 
                                    size="small"
                                    onClick={(e) => {
                                      setAnchorEl(e.currentTarget);
                                      setSelectedJob(job);
                                    }}
                                  >
                                    <MoreVert fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              </Stack>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </StyledCard>

              {/* Candidate Pipeline - Enhanced */}
              <StyledCard>
                <CardContent sx={{ p: 4 }}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: 3 }}
                  >
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Avatar
                        sx={{
                          bgcolor: alpha('#10b981', 0.1),
                          color: '#10b981',
                        }}
                      >
                        <Timeline />
                      </Avatar>
                      <Box>
                        <Typography variant="h6" fontWeight={800}>
                          Candidate Pipeline
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Real-time hiring funnel analytics
                        </Typography>
                      </Box>
                    </Stack>
                    <Tooltip title="View Detailed Analytics">
                      <IconButton size="small">
                        <ShowChart />
                      </IconButton>
                    </Tooltip>
                  </Stack>

                  <Stack spacing={2.5}>
                    {candidatePipeline.map((stage, index) => (
                      <Paper
                        key={index}
                        elevation={0}
                        sx={{
                          p: 2.5,
                          borderRadius: 3,
                          border: '2px solid',
                          borderColor: alpha(stage.color, 0.2),
                          bgcolor: alpha(stage.color, 0.02),
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            borderColor: stage.color,
                            transform: 'translateX(8px)',
                          },
                        }}
                      >
                        <Stack spacing={2}>
                          <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                          >
                            <Stack direction="row" alignItems="center" spacing={2}>
                              <Avatar
                                sx={{
                                  bgcolor: stage.color,
                                  width: 40,
                                  height: 40,
                                  fontWeight: 900,
                                }}
                              >
                                {index + 1}
                              </Avatar>
                              <Box>
                                <Typography variant="body1" fontWeight={800}>
                                  {stage.stage}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {stage.count} candidates
                                </Typography>
                              </Box>
                            </Stack>
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Chip
                                label={stage.change}
                                size="small"
                                sx={{
                                  bgcolor: alpha(stage.color, 0.1),
                                  color: stage.color,
                                  fontWeight: 700,
                                }}
                              />
                              <Typography variant="h5" fontWeight={900} color={stage.color}>
                                {stage.percentage}%
                              </Typography>
                            </Stack>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={stage.percentage}
                            sx={{
                              height: 12,
                              borderRadius: 6,
                              bgcolor: alpha(stage.color, 0.1),
                              '& .MuiLinearProgress-bar': {
                                bgcolor: stage.color,
                                borderRadius: 6,
                              },
                            }}
                          />
                        </Stack>
                      </Paper>
                    ))}
                  </Stack>

                  {/* Pipeline Summary */}
                  <Grid container spacing={2} sx={{ mt: 2 }}>
                    <Grid item xs={12} sm={4}>
                      <Paper
                        elevation={0}
                        sx={{
                          p: 2,
                          textAlign: 'center',
                          borderRadius: 3,
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                        }}
                      >
                        <Typography variant="h4" fontWeight={900}>
                          67%
                        </Typography>
                        <Typography variant="caption">
                          Conversion Rate
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <Paper
                        elevation={0}
                        sx={{
                          p: 2,
                          textAlign: 'center',
                          borderRadius: 3,
                          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                          color: 'white',
                        }}
                      >
                        <Typography variant="h4" fontWeight={900}>
                          24d
                        </Typography>
                        <Typography variant="caption">
                          Avg. Pipeline Time
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <Paper
                        elevation={0}
                        sx={{
                          p: 2,
                          textAlign: 'center',
                          borderRadius: 3,
                          background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                          color: 'white',
                        }}
                      >
                        <Typography variant="h4" fontWeight={900}>
                          89
                        </Typography>
                        <Typography variant="caption">
                          Active Now
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </CardContent>
              </StyledCard>

              {/* Performance Metrics - Enhanced */}
              <StyledCard>
                <CardContent sx={{ p: 4 }}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: 3 }}
                  >
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Avatar
                        sx={{
                          bgcolor: alpha('#f59e0b', 0.1),
                          color: '#f59e0b',
                        }}
                      >
                        <SpeedIcon />
                      </Avatar>
                      <Box>
                        <Typography variant="h6" fontWeight={800}>
                          Performance Metrics
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Key recruitment KPIs
                        </Typography>
                      </Box>
                    </Stack>
                  </Stack>

                  <Grid container spacing={2}>
                    {performanceMetrics.map((metric, index) => {
                      const Icon = metric.icon;
                      return (
                        <Grid item xs={12} sm={6} key={index}>
                          <Paper
                            elevation={0}
                            sx={{
                              p: 3,
                              borderRadius: 3,
                              border: `2px solid ${alpha(metric.color, 0.2)}`,
                              bgcolor: alpha(metric.color, 0.02),
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                borderColor: metric.color,
                                transform: 'translateY(-4px)',
                                boxShadow: `0 8px 24px ${alpha(metric.color, 0.2)}`,
                              },
                            }}
                          >
                            <Stack spacing={2}>
                              <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                              >
                                <Typography variant="body1" fontWeight={700}>
                                  {metric.metric}
                                </Typography>
                                <Avatar
                                  sx={{
                                    bgcolor: alpha(metric.color, 0.1),
                                    color: metric.color,
                                    width: 36,
                                    height: 36,
                                  }}
                                >
                                  <Icon sx={{ fontSize: 20 }} />
                                </Avatar>
                              </Stack>

                              <Stack direction="row" alignItems="baseline" spacing={1}>
                                <Typography variant="h4" fontWeight={900}>
                                  {typeof metric.value === 'number' && metric.metric !== 'Time to Fill'
                                    ? `${metric.value}%`
                                    : metric.value}
                                </Typography>
                                <Chip
                                  label={metric.change}
                                  size="small"
                                  icon={metric.trend === 'up' ? <TrendingUp sx={{ fontSize: 14 }} /> : <TrendingDown sx={{ fontSize: 14 }} />}
                                  sx={{
                                    height: 24,
                                    fontWeight: 700,
                                    bgcolor: alpha(metric.color, 0.1),
                                    color: metric.color,
                                  }}
                                />
                              </Stack>

                              <Box>
                                <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                                  <Typography variant="caption" color="text.secondary">
                                    Progress to target
                                  </Typography>
                                  <Typography variant="caption" fontWeight={700}>
                                    {((metric.value / metric.target) * 100).toFixed(0)}%
                                  </Typography>
                                </Stack>
                                <LinearProgress
                                  variant="determinate"
                                  value={(metric.value / metric.target) * 100}
                                  sx={{
                                    height: 8,
                                    borderRadius: 4,
                                    bgcolor: alpha(metric.color, 0.1),
                                    '& .MuiLinearProgress-bar': {
                                      bgcolor: metric.color,
                                      borderRadius: 4,
                                    },
                                  }}
                                />
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                  sx={{ mt: 0.5, display: 'block' }}
                                >
                                  Target: {typeof metric.target === 'number' && metric.metric !== 'Time to Fill' ? `${metric.target}%` : metric.target}
                                </Typography>
                              </Box>
                            </Stack>
                          </Paper>
                        </Grid>
                      );
                    })}
                  </Grid>
                </CardContent>
              </StyledCard>
            </Stack>
          </Grid>

          {/* Right Column - 1/3 Width */}
          <Grid item xs={12} lg={4}>
            <Stack spacing={3}>
              {/* Quick Actions - Enhanced */}
              <StyledCard>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                    <Avatar
                      sx={{
                        bgcolor: alpha('#667eea', 0.1),
                        color: '#667eea',
                      }}
                    >
                      <AutoAwesome />
                    </Avatar>
                    <Typography variant="h6" fontWeight={800}>
                      Quick Actions
                    </Typography>
                  </Stack>
                  <Stack spacing={1.5}>
                    {quickActions.map((action, index) => {
                      const Icon = action.icon;
                      return (
                        <QuickActionButton
                          key={index}
                          fullWidth
                          actioncolor={action.color}
                          startIcon={
                            <Avatar
                              sx={{
                                width: 36,
                                height: 36,
                                bgcolor: alpha(action.color, 0.1),
                                color: action.color,
                              }}
                            >
                              <Icon sx={{ fontSize: 20 }} />
                            </Avatar>
                          }
                          onClick={() => setQuickActionDialog({ open: true, type: action.action })}
                        >
                          <Typography variant="body2" fontWeight={700}>
                            {action.label}
                          </Typography>
                        </QuickActionButton>
                      );
                    })}
                  </Stack>
                </CardContent>
              </StyledCard>

              {/* Upcoming Events - NEW */}
              <StyledCard>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                    <Avatar
                      sx={{
                        bgcolor: alpha('#10b981', 0.1),
                        color: '#10b981',
                      }}
                    >
                      <CalendarToday />
                    </Avatar>
                    <Typography variant="h6" fontWeight={800}>
                      Upcoming Events
                    </Typography>
                  </Stack>
                  
                  <Stack spacing={2}>
                    {upcomingEvents.map((event) => (
                      <Paper
                        key={event.id}
                        elevation={0}
                        sx={{
                          p: 2,
                          borderRadius: 3,
                          border: '2px solid',
                          borderColor: alpha('#667eea', 0.2),
                          bgcolor: alpha('#667eea', 0.02),
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            borderColor: '#667eea',
                            transform: 'translateX(8px)',
                          },
                        }}
                      >
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar
                            sx={{
                              bgcolor: alpha('#667eea', 0.1),
                              color: '#667eea',
                            }}
                          >
                            <Event />
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="body2" fontWeight={700}>
                              {event.title}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {event.time}
                            </Typography>
                          </Box>
                          <Chip
                            label={`${event.attendees}`}
                            size="small"
                            icon={<Groups sx={{ fontSize: 14 }} />}
                            sx={{ fontWeight: 700 }}
                          />
                        </Stack>
                      </Paper>
                    ))}
                  </Stack>
                </CardContent>
              </StyledCard>

              {/* Recent Activity - Enhanced */}
              <StyledCard>
                <CardContent sx={{ p: 3 }}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: 2 }}
                  >
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Avatar
                        sx={{
                          bgcolor: alpha('#3b82f6', 0.1),
                          color: '#3b82f6',
                        }}
                      >
                        <Notifications />
                      </Avatar>
                      <Typography variant="h6" fontWeight={800}>
                        Recent Activity
                      </Typography>
                    </Stack>
                    <Tooltip title="View All">
                      <IconButton size="small">
                        <Launch fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Stack>

                  <List sx={{ p: 0 }}>
                    {recentActivities.map((activity) => {
                      const Icon = activity.icon;
                      return (
                        <ActivityItem key={activity.id} disablePadding>
                          <ListItemAvatar>
                            <Avatar
                              sx={{
                                bgcolor: alpha(activity.color, 0.1),
                                color: activity.color,
                                fontWeight: 800,
                              }}
                            >
                              {activity.avatar}
                            </Avatar>
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <Typography variant="body2">
                                <strong>{activity.user}</strong> {activity.action}{' '}
                                <span style={{ color: activity.color, fontWeight: 700 }}>
                                  {activity.target}
                                </span>
                              </Typography>
                            }
                            secondary={
                              <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mt: 0.5 }}>
                                <AccessTime sx={{ fontSize: 12 }} />
                                <Typography variant="caption">{activity.time}</Typography>
                              </Stack>
                            }
                          />
                          <Avatar
                            sx={{
                              bgcolor: alpha(activity.color, 0.1),
                              color: activity.color,
                              width: 32,
                              height: 32,
                            }}
                          >
                            <Icon sx={{ fontSize: 18 }} />
                          </Avatar>
                        </ActivityItem>
                      );
                    })}
                  </List>

                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{
                      mt: 2,
                      textTransform: 'none',
                      borderRadius: 3,
                      fontWeight: 700,
                      borderWidth: 2,
                    }}
                  >
                    View All Activities
                  </Button>
                </CardContent>
              </StyledCard>

              {/* Top Performers - Enhanced */}
              <StyledCard>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                    <Avatar
                      sx={{
                        bgcolor: alpha('#f59e0b', 0.1),
                        color: '#f59e0b',
                      }}
                    >
                      <EmojiEvents />
                    </Avatar>
                    <Typography variant="h6" fontWeight={800}>
                      Top Performers
                    </Typography>
                  </Stack>

                  <Stack spacing={2}>
                    {topPerformers.map((performer, index) => (
                      <Paper
                        key={performer.id}
                        elevation={0}
                        sx={{
                          p: 2.5,
                          borderRadius: 3,
                          border: `3px solid ${
                            index === 0 ? '#FFD700' : index === 1 ? '#C0C0C0' : '#CD7F32'
                          }`,
                          bgcolor: alpha(
                            index === 0 ? '#FFD700' : index === 1 ? '#C0C0C0' : '#CD7F32',
                            0.05
                          ),
                          position: 'relative',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: `0 8px 24px ${alpha(
                              index === 0 ? '#FFD700' : index === 1 ? '#C0C0C0' : '#CD7F32',
                              0.3
                            )}`,
                          },
                        }}
                      >
                        {index === 0 && (
                          <Box
                            sx={{
                              position: 'absolute',
                              top: -8,
                              right: -8,
                              animation: `${float} 3s ease-in-out infinite`,
                            }}
                          >
                            <EmojiEvents sx={{ fontSize: 32, color: '#FFD700' }} />
                          </Box>
                        )}
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Badge
                            badgeContent={index + 1}
                            sx={{
                              '& .MuiBadge-badge': {
                                fontSize: '0.8rem',
                                fontWeight: 900,
                                height: 24,
                                minWidth: 24,
                                background: index === 0 
                                  ? 'linear-gradient(135deg, #FFD700, #FFA500)'
                                  : index === 1
                                  ? 'linear-gradient(135deg, #C0C0C0, #808080)'
                                  : 'linear-gradient(135deg, #CD7F32, #8B4513)',
                                color: 'white',
                              },
                            }}
                          >
                            <Avatar
                              sx={{
                                width: 56,
                                height: 56,
                                bgcolor: alpha('#667eea', 0.1),
                                color: '#667eea',
                                fontWeight: 900,
                                fontSize: '1.2rem',
                                border: '3px solid white',
                              }}
                            >
                              {performer.avatar}
                            </Avatar>
                          </Badge>

                          <Box sx={{ flex: 1 }}>
                            <Typography variant="subtitle2" fontWeight={900}>
                              {performer.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" fontWeight={600}>
                              {performer.role}
                            </Typography>

                            <Stack
                              direction="row"
                              spacing={2}
                              sx={{ mt: 1 }}
                              divider={<Divider orientation="vertical" flexItem />}
                            >
                              <Tooltip title="Successful Hires">
                                <Chip
                                  icon={<CheckCircle sx={{ fontSize: 14 }} />}
                                  label={performer.hires}
                                  size="small"
                                  sx={{
                                    height: 24,
                                    fontWeight: 700,
                                    bgcolor: alpha('#10b981', 0.1),
                                    color: '#10b981',
                                  }}
                                />
                              </Tooltip>

                              <Tooltip title="Interviews">
                                <Chip
                                  icon={<Event sx={{ fontSize: 14 }} />}
                                  label={performer.interviews}
                                  size="small"
                                  sx={{
                                    height: 24,
                                    fontWeight: 700,
                                    bgcolor: alpha('#3b82f6', 0.1),
                                    color: '#3b82f6',
                                  }}
                                />
                              </Tooltip>

                              <Tooltip title="Rating">
                                <Chip
                                  icon={<Star sx={{ fontSize: 14 }} />}
                                  label={performer.rating}
                                  size="small"
                                  sx={{
                                    height: 24,
                                    fontWeight: 700,
                                    bgcolor: alpha('#f59e0b', 0.1),
                                    color: '#f59e0b',
                                  }}
                                />
                              </Tooltip>
                            </Stack>
                          </Box>
                        </Stack>
                      </Paper>
                    ))}
                  </Stack>
                </CardContent>
              </StyledCard>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      {/* Job Actions Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        PaperProps={{
          sx: { 
            borderRadius: 3, 
            minWidth: 220,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
          },
        }}
      >
        <MenuItem onClick={() => setAnchorEl(null)}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Visibility fontSize="small" />
            <Typography>View Details</Typography>
          </Stack>
        </MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Edit fontSize="small" />
            <Typography>Edit Job</Typography>
          </Stack>
        </MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Share fontSize="small" />
            <Typography>Share</Typography>
          </Stack>
        </MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Campaign fontSize="small" />
            <Typography>Promote</Typography>
          </Stack>
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => setAnchorEl(null)} sx={{ color: 'error.main' }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Delete fontSize="small" />
            <Typography>Delete</Typography>
          </Stack>
        </MenuItem>
      </Menu>

      {/* Quick Action Dialog - Enhanced */}
      <Dialog
        open={quickActionDialog.open}
        onClose={() => setQuickActionDialog({ open: false, type: null })}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 4 },
        }}
      >
        <DialogTitle>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar
              sx={{
                bgcolor: alpha('#667eea', 0.1),
                color: '#667eea',
              }}
            >
              <AutoAwesome />
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={800}>
                {quickActionDialog.type === 'post-job' && 'Post New Job'}
                {quickActionDialog.type === 'schedule-interview' && 'Schedule Interview'}
                {quickActionDialog.type === 'send-email' && 'Send Bulk Email'}
                {quickActionDialog.type === 'generate-report' && 'Generate Report'}
                {quickActionDialog.type === 'review-candidates' && 'Review Candidates'}
                {quickActionDialog.type === 'analytics' && 'Analytics Dashboard'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Complete the action quickly
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ borderRadius: 3, mb: 2 }}>
            Quick action form would be implemented here with full functionality
          </Alert>
          <Typography color="text.secondary">
            This dialog would contain the relevant form fields for the selected action...
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={() => setQuickActionDialog({ open: false, type: null })}
            sx={{ textTransform: 'none', fontWeight: 600 }}
          >
            Cancel
          </Button>
          <GradientButton
            onClick={() => setQuickActionDialog({ open: false, type: null })}
          >
            Submit
          </GradientButton>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PremiumDashboardOverview;