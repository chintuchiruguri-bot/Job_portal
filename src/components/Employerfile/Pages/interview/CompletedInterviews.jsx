import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  IconButton,
  Stack,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  Avatar,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  AlertTitle,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Badge,
  Tooltip,
  LinearProgress,
  Rating,
  Menu,
  CircularProgress,
  Breadcrumbs,
  Link,
  Checkbox,
  ToggleButton,
  ToggleButtonGroup,
  Tabs,
  Tab,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
} from '@mui/material';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from '@mui/lab';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  CheckCircle,
  Cancel,
  ThumbUp,
  ThumbDown,
  Star,
  StarBorder,
  Event,
  Schedule,
  VideoCall,
  Call,
  Person,
  Group,
  LocationOn,
  AccessTime,
  CalendarToday,
  DateRange,
  Assignment,
  Description,
  Feedback,
  RateReview,
  Comment,
  InsertChart,
  TrendingUp,
  TrendingDown,
  Speed,
  EmojiEvents,
  Psychology,
  Visibility,
  Download,
  Print,
  Share,
  MoreVert,
  Close,
  Search,
  FilterList,
  Sort,
  Refresh,
  Email,
  Phone,
  Work,
  Business,
  Category,
  Label,
  Info,
  Warning,
  Error as ErrorIcon,
  AttachFile,
  GetApp,
  Launch,
  Edit,
  Delete,
  Archive,
  Unarchive,
  Assessment,
  BarChart,
  PieChart,
  ShowChart,
  Timeline as TimelineIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';

// Animations
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Styled Components
const PageContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  minHeight: '100vh',
  padding: theme.spacing(4, 0),
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(4),
  background: `linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)`,
  color: '#fff',
  marginBottom: theme.spacing(4),
  animation: `${fadeIn} 0.6s ease-out`,
}));

const StatCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2.5),
  borderRadius: '12px',
  textAlign: 'center',
  transition: 'all 0.3s ease',
  animation: `${fadeIn} 0.6s ease-out`,
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
  },
}));

const InterviewCard = styled(Card)(({ theme, selected, outcome }) => ({
  borderRadius: '16px',
  marginBottom: theme.spacing(2),
  border: `2px solid ${
    selected ? theme.palette.primary.main : 
    outcome === 'passed' ? theme.palette.success.main :
    outcome === 'failed' ? theme.palette.error.main :
    'transparent'
  }`,
  backgroundColor: selected 
    ? alpha(theme.palette.primary.main, 0.02) 
    : outcome === 'passed'
    ? alpha(theme.palette.success.main, 0.02)
    : outcome === 'failed'
    ? alpha(theme.palette.error.main, 0.02)
    : theme.palette.background.paper,
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.2)}`,
    transform: 'translateY(-2px)',
  },
}));

const OutcomeChip = styled(Chip)(({ outcome, theme }) => {
  const outcomeColors = {
    passed: { bg: '#4caf50', color: '#fff' },
    failed: { bg: '#f44336', color: '#fff' },
    'on-hold': { bg: '#ff9800', color: '#fff' },
    'move-forward': { bg: '#2196f3', color: '#fff' },
  };

  const color = outcomeColors[outcome] || outcomeColors['on-hold'];

  return {
    backgroundColor: color.bg,
    color: color.color,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const TypeChip = styled(Chip)(({ interviewtype, theme }) => {
  const typeColors = {
    phone: { bg: '#00bcd4', color: '#fff' },
    video: { bg: '#9c27b0', color: '#fff' },
    onsite: { bg: '#ff5722', color: '#fff' },
    technical: { bg: '#3f51b5', color: '#fff' },
    behavioral: { bg: '#009688', color: '#fff' },
    final: { bg: '#e91e63', color: '#fff' },
  };

  const color = typeColors[interviewtype] || typeColors.phone;

  return {
    backgroundColor: color.bg,
    color: color.color,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const ScoreCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: '12px',
  textAlign: 'center',
  height: '100%',
}));

const CompletedInterviews = () => {
  // State Management
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // grid, list, table
  const [tabValue, setTabValue] = useState(0); // 0: All, 1: Passed, 2: Failed, 3: On Hold
  const [interviews, setInterviews] = useState([]);
  const [filteredInterviews, setFilteredInterviews] = useState([]);
  const [selectedInterviews, setSelectedInterviews] = useState([]);
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterOutcome, setFilterOutcome] = useState('all');
  const [filterDate, setFilterDate] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(12);
  const [anchorEl, setAnchorEl] = useState(null);
  const [detailsDialog, setDetailsDialog] = useState(false);
  const [feedbackDialog, setFeedbackDialog] = useState(false);
  const [analyticsDialog, setAnalyticsDialog] = useState(false);

  // Statistics
  const [stats, setStats] = useState({
    total: 0,
    passed: 0,
    failed: 0,
    onHold: 0,
    avgScore: 0,
    thisWeek: 0,
    thisMonth: 0,
  });

  // Interview Types
  const interviewTypes = [
    { id: 'phone', name: 'Phone Screening', icon: <Call />, color: '#00bcd4' },
    { id: 'video', name: 'Video Interview', icon: <VideoCall />, color: '#9c27b0' },
    { id: 'onsite', name: 'Onsite', icon: <Business />, color: '#ff5722' },
    { id: 'technical', name: 'Technical Round', icon: <Assignment />, color: '#3f51b5' },
    { id: 'behavioral', name: 'Behavioral', icon: <Person />, color: '#009688' },
    { id: 'final', name: 'Final Round', icon: <Star />, color: '#e91e63' },
  ];

  // Load Interviews
  useEffect(() => {
    loadInterviews();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [interviews, searchQuery, filterType, filterOutcome, filterDate, sortBy, tabValue]);

  const loadInterviews = async () => {
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const mockInterviews = [
        {
          id: 1,
          candidateName: 'John Smith',
          candidateEmail: 'john.smith@email.com',
          candidateAvatar: 'JS',
          jobTitle: 'Senior Full Stack Developer',
          jobId: 1,
          type: 'technical',
          outcome: 'passed',
          completedDate: new Date('2025-11-15T14:30:00'),
          duration: 90,
          interviewer: 'David Lee',
          interviewerEmail: 'david.l@company.com',
          location: 'Google Meet',
          score: 95,
          technicalScore: 98,
          communicationScore: 92,
          cultureFitScore: 93,
          overallRating: 4.8,
          feedback: 'Outstanding technical skills. Solved complex problems efficiently with clean code. Strong system design knowledge. Highly recommended for next round.',
          strengths: ['Problem solving', 'Code quality', 'System design', 'Communication'],
          weaknesses: ['Could improve on optimization techniques'],
          recommendation: 'Strong Hire',
          nextSteps: 'Move to final round',
          round: 2,
          totalRounds: 4,
          tags: ['excellent', 'technical-strong'],
          notes: 'One of the best technical interviews this quarter.',
        },
        {
          id: 2,
          candidateName: 'Sarah Johnson',
          candidateEmail: 'sarah.j@email.com',
          candidateAvatar: 'SJ',
          jobTitle: 'Product Manager',
          jobId: 2,
          type: 'behavioral',
          outcome: 'passed',
          completedDate: new Date('2025-11-14T10:00:00'),
          duration: 60,
          interviewer: 'Jennifer Martinez',
          interviewerEmail: 'jennifer.m@company.com',
          location: 'Zoom Meeting',
          score: 92,
          technicalScore: 88,
          communicationScore: 96,
          cultureFitScore: 94,
          overallRating: 4.6,
          feedback: 'Excellent leadership experience and communication skills. Strong stakeholder management examples. Good cultural fit.',
          strengths: ['Leadership', 'Communication', 'Strategic thinking', 'Team collaboration'],
          weaknesses: ['Limited experience with B2B products'],
          recommendation: 'Hire',
          nextSteps: 'Proceed to final round with VP',
          round: 2,
          totalRounds: 3,
          tags: ['leadership', 'communication'],
          notes: 'Great candidate for the product role.',
        },
        {
          id: 3,
          candidateName: 'Michael Chen',
          candidateEmail: 'michael.chen@email.com',
          candidateAvatar: 'MC',
          jobTitle: 'Senior Full Stack Developer',
          jobId: 1,
          type: 'final',
          outcome: 'passed',
          completedDate: new Date('2025-11-13T15:00:00'),
          duration: 45,
          interviewer: 'CTO - Robert Wilson',
          interviewerEmail: 'robert.w@company.com',
          location: 'Office - Conference Room A',
          score: 98,
          technicalScore: 98,
          communicationScore: 96,
          cultureFitScore: 100,
          overallRating: 5.0,
          feedback: 'Exceptional candidate. Perfect fit for the senior role. Strong technical background, excellent communication, and aligns perfectly with company values.',
          strengths: ['Technical excellence', 'Leadership', 'Culture fit', 'Vision'],
          weaknesses: ['None identified'],
          recommendation: 'Strong Hire - Make Offer',
          nextSteps: 'Prepare offer letter immediately',
          round: 4,
          totalRounds: 4,
          tags: ['top-talent', 'offer-ready'],
          notes: 'Top candidate - expedite offer process.',
        },
        {
          id: 4,
          candidateName: 'Emily Davis',
          candidateEmail: 'emily.davis@email.com',
          candidateAvatar: 'ED',
          jobTitle: 'UX/UI Designer',
          jobId: 3,
          type: 'technical',
          outcome: 'failed',
          completedDate: new Date('2025-11-12T11:30:00'),
          duration: 90,
          interviewer: 'Amy Chen',
          interviewerEmail: 'amy.c@company.com',
          location: 'Zoom Meeting',
          score: 68,
          technicalScore: 65,
          communicationScore: 72,
          cultureFitScore: 70,
          overallRating: 3.2,
          feedback: 'Portfolio shows good visual design but lacks UX methodology. Limited experience with design systems and accessibility standards.',
          strengths: ['Visual design', 'Color theory', 'Typography'],
          weaknesses: ['UX research', 'Design systems', 'Accessibility', 'User testing'],
          recommendation: 'No Hire',
          nextSteps: 'Send rejection with encouragement',
          round: 2,
          totalRounds: 3,
          tags: ['not-qualified'],
          notes: 'Good designer but not at senior level yet.',
        },
        {
          id: 5,
          candidateName: 'James Wilson',
          candidateEmail: 'james.wilson@email.com',
          candidateAvatar: 'JW',
          jobTitle: 'Data Scientist',
          jobId: 4,
          type: 'video',
          outcome: 'on-hold',
          completedDate: new Date('2025-11-11T14:00:00'),
          duration: 60,
          interviewer: 'Robert Anderson',
          interviewerEmail: 'robert.a@company.com',
          location: 'Microsoft Teams',
          score: 80,
          technicalScore: 85,
          communicationScore: 75,
          cultureFitScore: 80,
          overallRating: 4.0,
          feedback: 'Good technical skills but team is undecided. Need to discuss with other stakeholders before final decision.',
          strengths: ['ML algorithms', 'Python', 'Data analysis'],
          weaknesses: ['Communication could be clearer', 'Limited production experience'],
          recommendation: 'On Hold',
          nextSteps: 'Team discussion needed',
          round: 3,
          totalRounds: 4,
          tags: ['on-hold', 'discuss'],
          notes: 'Solid candidate but have concerns about communication.',
        },
        {
          id: 6,
          candidateName: 'Amanda White',
          candidateEmail: 'amanda.white@email.com',
          candidateAvatar: 'AW',
          jobTitle: 'Marketing Manager',
          jobId: 6,
          type: 'phone',
          outcome: 'passed',
          completedDate: new Date('2025-11-10T09:30:00'),
          duration: 30,
          interviewer: 'Lisa Martinez',
          interviewerEmail: 'lisa.m@company.com',
          location: 'Phone Call',
          score: 88,
          technicalScore: 85,
          communicationScore: 92,
          cultureFitScore: 88,
          overallRating: 4.4,
          feedback: 'Great screening call. Strong digital marketing background. Good cultural fit. Recommend moving forward.',
          strengths: ['Digital marketing', 'SEO/SEM', 'Analytics', 'Leadership'],
          weaknesses: ['Limited B2B experience'],
          recommendation: 'Move Forward',
          nextSteps: 'Schedule in-depth interview',
          round: 1,
          totalRounds: 4,
          tags: ['promising'],
          notes: 'Strong initial impression.',
        },
        {
          id: 7,
          candidateName: 'Christopher Brown',
          candidateEmail: 'chris.brown@email.com',
          candidateAvatar: 'CB',
          jobTitle: 'DevOps Engineer',
          jobId: 5,
          type: 'technical',
          outcome: 'failed',
          completedDate: new Date('2025-11-09T13:00:00'),
          duration: 120,
          interviewer: 'Kevin Thompson',
          interviewerEmail: 'kevin.t@company.com',
          location: 'Google Meet',
          score: 62,
          technicalScore: 60,
          communicationScore: 65,
          cultureFitScore: 62,
          overallRating: 3.0,
          feedback: 'Struggled with Kubernetes and CI/CD pipeline questions. Limited hands-on experience with required tools.',
          strengths: ['Basic Docker knowledge', 'Enthusiasm to learn'],
          weaknesses: ['Kubernetes', 'Advanced AWS', 'CI/CD', 'Infrastructure as Code'],
          recommendation: 'No Hire',
          nextSteps: 'Reject and suggest junior role',
          round: 2,
          totalRounds: 3,
          tags: ['not-qualified', 'junior-level'],
          notes: 'Not enough experience for senior position.',
        },
        {
          id: 8,
          candidateName: 'Jessica Martinez',
          candidateEmail: 'jessica.m@email.com',
          candidateAvatar: 'JM',
          jobTitle: 'Senior Full Stack Developer',
          jobId: 1,
          type: 'behavioral',
          outcome: 'passed',
          completedDate: new Date('2025-11-08T15:30:00'),
          duration: 60,
          interviewer: 'Daniel Lee',
          interviewerEmail: 'daniel.l@company.com',
          location: 'Zoom Meeting',
          score: 90,
          technicalScore: 88,
          communicationScore: 94,
          cultureFitScore: 91,
          overallRating: 4.5,
          feedback: 'Excellent behavioral interview. Strong examples of leadership, problem-solving, and team collaboration. Great culture fit.',
          strengths: ['Leadership', 'Collaboration', 'Conflict resolution', 'Mentoring'],
          weaknesses: ['Could provide more metrics in examples'],
          recommendation: 'Move Forward',
          nextSteps: 'Schedule final round',
          round: 3,
          totalRounds: 4,
          tags: ['culture-fit', 'leadership'],
          notes: 'Strong team player.',
        },
        {
          id: 9,
          candidateName: 'Robert Taylor',
          candidateEmail: 'robert.taylor@email.com',
          candidateAvatar: 'RT',
          jobTitle: 'Product Manager',
          jobId: 2,
          type: 'onsite',
          outcome: 'passed',
          completedDate: new Date('2025-11-07T10:00:00'),
          duration: 180,
          interviewer: 'Panel (5 members)',
          interviewerEmail: 'hr@company.com',
          location: 'HQ - Building A',
          score: 93,
          technicalScore: 90,
          communicationScore: 96,
          cultureFitScore: 94,
          overallRating: 4.7,
          feedback: 'Excellent panel interview. Strong product sense, leadership, and strategic thinking. Team is very positive.',
          strengths: ['Product strategy', 'Leadership', 'Communication', 'Data-driven'],
          weaknesses: ['None significant'],
          recommendation: 'Strong Hire',
          nextSteps: 'Prepare offer',
          round: 3,
          totalRounds: 3,
          tags: ['panel-approved', 'offer-ready'],
          notes: 'Unanimous positive feedback from panel.',
        },
        {
          id: 10,
          candidateName: 'Michelle Garcia',
          candidateEmail: 'michelle.g@email.com',
          candidateAvatar: 'MG',
          jobTitle: 'Data Scientist',
          jobId: 4,
          type: 'technical',
          outcome: 'on-hold',
          completedDate: new Date('2025-11-06T16:00:00'),
          duration: 90,
          interviewer: 'Patricia Moore',
          interviewerEmail: 'patricia.m@company.com',
          location: 'Zoom Meeting',
          score: 78,
          technicalScore: 82,
          communicationScore: 74,
          cultureFitScore: 78,
          overallRating: 3.8,
          feedback: 'Good technical foundation but need to compare with other candidates before deciding. Concerns about production ML experience.',
          strengths: ['ML theory', 'Python', 'Research background'],
          weaknesses: ['Production ML', 'MLOps', 'Scalability'],
          recommendation: 'On Hold',
          nextSteps: 'Compare with other candidates',
          round: 2,
          totalRounds: 4,
          tags: ['on-hold', 'compare'],
          notes: 'Waiting for more candidates to interview.',
        },
      ];

      setInterviews(mockInterviews);
      calculateStats(mockInterviews);
      setLoading(false);
    }, 1000);
  };

  const calculateStats = (interviewList) => {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const totalScore = interviewList.reduce((sum, i) => sum + i.score, 0);

    const stats = {
      total: interviewList.length,
      passed: interviewList.filter(i => i.outcome === 'passed').length,
      failed: interviewList.filter(i => i.outcome === 'failed').length,
      onHold: interviewList.filter(i => i.outcome === 'on-hold').length,
      avgScore: interviewList.length > 0 ? Math.round(totalScore / interviewList.length) : 0,
      thisWeek: interviewList.filter(i => i.completedDate >= weekAgo).length,
      thisMonth: interviewList.filter(i => i.completedDate >= monthAgo).length,
    };

    setStats(stats);
  };

  const applyFilters = () => {
    let filtered = [...interviews];

    // Tab Filter
    switch (tabValue) {
      case 1: // Passed
        filtered = filtered.filter(i => i.outcome === 'passed');
        break;
      case 2: // Failed
        filtered = filtered.filter(i => i.outcome === 'failed');
        break;
      case 3: // On Hold
        filtered = filtered.filter(i => i.outcome === 'on-hold');
        break;
      default: // All
        break;
    }

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (interview) =>
          interview.candidateName.toLowerCase().includes(query) ||
          interview.jobTitle.toLowerCase().includes(query) ||
          interview.interviewer.toLowerCase().includes(query)
      );
    }

    // Type Filter
    if (filterType !== 'all') {
      filtered = filtered.filter((interview) => interview.type === filterType);
    }

    // Outcome Filter
    if (filterOutcome !== 'all') {
      filtered = filtered.filter((interview) => interview.outcome === filterOutcome);
    }

    // Date Filter
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    if (filterDate !== 'all') {
      switch (filterDate) {
        case 'week':
          filtered = filtered.filter(i => i.completedDate >= weekAgo);
          break;
        case 'month':
          filtered = filtered.filter(i => i.completedDate >= monthAgo);
          break;
        default:
          break;
      }
    }

    // Sort
    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => b.completedDate - a.completedDate);
        break;
      case 'oldest':
        filtered.sort((a, b) => a.completedDate - b.completedDate);
        break;
      case 'score':
        filtered.sort((a, b) => b.score - a.score);
        break;
      case 'candidate':
        filtered.sort((a, b) => a.candidateName.localeCompare(b.candidateName));
        break;
      default:
        break;
    }

    setFilteredInterviews(filtered);
    setPage(0);
  };

  const handleSelectInterview = (id) => {
    setSelectedInterviews((prev) =>
      prev.includes(id) ? prev.filter((iId) => iId !== id) : [...prev, id]
    );
  };

  const handleMenuOpen = (event, interview) => {
    setAnchorEl(event.currentTarget);
    setSelectedInterview(interview);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDateTime = (date) => {
    return `${formatDate(date)} at ${formatTime(date)}`;
  };

  const getDaysAgo = (date) => {
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays} days ago`;
  };

  const paginatedInterviews = filteredInterviews.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          bgcolor: 'background.default',
        }}
      >
        <Stack spacing={2} alignItems="center">
          <CircularProgress size={60} />
          <Typography variant="h6" color="text.secondary">
            Loading Completed Interviews...
          </Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Box sx={{ mb: 3 }}>
          <Breadcrumbs>
            <Link href="/dashboard" underline="hover" color="inherit">
              Dashboard
            </Link>
            <Link href="/interviews" underline="hover" color="inherit">
              Interviews
            </Link>
            <Typography color="text.primary">Completed Interviews</Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                Completed Interviews
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
                Review past interviews and analyze performance metrics
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Chip
                  label={`${stats.total} Total`}
                  icon={<CheckCircle />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${stats.passed} Passed`}
                  icon={<ThumbUp />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
                <Chip
                  label={`${stats.avgScore}% Avg Score`}
                  icon={<Speed />}
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff' }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack spacing={2}>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  startIcon={<InsertChart />}
                  onClick={() => setAnalyticsDialog(true)}
                  sx={{
                    bgcolor: '#fff',
                    color: 'primary.main',
                    borderRadius: '12px',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
                  }}
                >
                  View Analytics
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  startIcon={<Refresh />}
                  onClick={loadInterviews}
                  sx={{
                    borderColor: '#fff',
                    color: '#fff',
                    borderRadius: '12px',
                    '&:hover': {
                      borderColor: '#fff',
                      bgcolor: 'rgba(255,255,255,0.1)',
                    },
                  }}
                >
                  Refresh
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </HeaderCard>

        {/* Statistics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard onClick={() => setTabValue(0)}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#9c27b0', mb: 0.5 }}>
                {stats.total}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Total Completed
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard onClick={() => setTabValue(1)}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#4caf50', mb: 0.5 }}>
                {stats.passed}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Passed
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard onClick={() => setTabValue(2)}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#f44336', mb: 0.5 }}>
                {stats.failed}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Failed
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard onClick={() => setTabValue(3)}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#ff9800', mb: 0.5 }}>
                {stats.onHold}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                On Hold
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#2196f3', mb: 0.5 }}>
                {stats.avgScore}%
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Avg Score
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#00bcd4', mb: 0.5 }}>
                {stats.thisWeek}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                This Week
              </Typography>
            </StatCard>
          </Grid>
          <Grid item xs={6} sm={4} md={12/7}>
            <StatCard>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#009688', mb: 0.5 }}>
                {stats.thisMonth}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                This Month
              </Typography>
            </StatCard>
          </Grid>
        </Grid>

        {/* Tabs */}
        <Paper sx={{ borderRadius: '16px', mb: 3 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label={`All (${stats.total})`} icon={<CheckCircle />} iconPosition="start" />
            <Tab label={`Passed (${stats.passed})`} icon={<ThumbUp />} iconPosition="start" />
            <Tab label={`Failed (${stats.failed})`} icon={<ThumbDown />} iconPosition="start" />
            <Tab label={`On Hold (${stats.onHold})`} icon={<Schedule />} iconPosition="start" />
          </Tabs>
        </Paper>

        {/* Filters */}
        <Paper sx={{ p: 3, borderRadius: '16px', mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                placeholder="Search interviews..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Type</InputLabel>
                <Select
                  value={filterType}
                  label="Type"
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <MenuItem value="all">All Types</MenuItem>
                  {interviewTypes.map(type => (
                    <MenuItem key={type.id} value={type.id}>{type.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Outcome</InputLabel>
                <Select
                  value={filterOutcome}
                  label="Outcome"
                  onChange={(e) => setFilterOutcome(e.target.value)}
                >
                  <MenuItem value="all">All Outcomes</MenuItem>
                  <MenuItem value="passed">Passed</MenuItem>
                  <MenuItem value="failed">Failed</MenuItem>
                  <MenuItem value="on-hold">On Hold</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Date Range</InputLabel>
                <Select
                  value={filterDate}
                  label="Date Range"
                  onChange={(e) => setFilterDate(e.target.value)}
                >
                  <MenuItem value="all">All Time</MenuItem>
                  <MenuItem value="week">This Week</MenuItem>
                  <MenuItem value="month">This Month</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Sort By</InputLabel>
                <Select
                  value={sortBy}
                  label="Sort By"
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <MenuItem value="recent">Most Recent</MenuItem>
                  <MenuItem value="oldest">Oldest First</MenuItem>
                  <MenuItem value="score">Highest Score</MenuItem>
                  <MenuItem value="candidate">Candidate Name</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={1}>
              <Stack direction="row" spacing={1}>
                {selectedInterviews.length > 0 && (
                  <Badge badgeContent={selectedInterviews.length} color="primary">
                    <IconButton size="small">
                      <Assignment />
                    </IconButton>
                  </Badge>
                )}
              </Stack>
            </Grid>
          </Grid>
        </Paper>

        {/* Interviews Grid */}
        <Grid container spacing={3}>
          {paginatedInterviews.map((interview) => (
            <Grid item xs={12} lg={6} key={interview.id}>
              <InterviewCard
                selected={selectedInterviews.includes(interview.id)}
                outcome={interview.outcome}
              >
                <CardContent>
                  <Stack spacing={2}>
                    {/* Header */}
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Checkbox
                          checked={selectedInterviews.includes(interview.id)}
                          onChange={() => handleSelectInterview(interview.id)}
                        />
                        <Avatar
                          sx={{
                            width: 48,
                            height: 48,
                            bgcolor: alpha('#9c27b0', 0.1),
                            color: '#9c27b0',
                            fontWeight: 700,
                          }}
                        >
                          {interview.candidateAvatar}
                        </Avatar>
                      </Stack>

                      <IconButton
                        size="small"
                        onClick={(e) => handleMenuOpen(e, interview)}
                      >
                        <MoreVert sx={{ fontSize: 20 }} />
                      </IconButton>
                    </Stack>

                    {/* Interview Info */}
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {interview.candidateName}
                      </Typography>
                      <Typography variant="body2" color="primary" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {interview.jobTitle}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Completed {getDaysAgo(interview.completedDate)}
                      </Typography>
                    </Box>

                    {/* Type & Outcome */}
                    <Stack direction="row" spacing={1}>
                      <TypeChip
                        label={interviewTypes.find(t => t.id === interview.type)?.name || interview.type}
                        interviewtype={interview.type}
                        size="small"
                      />
                      <OutcomeChip
                        label={interview.outcome.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                        outcome={interview.outcome}
                        size="small"
                      />
                      <Chip
                        label={`Round ${interview.round}/${interview.totalRounds}`}
                        size="small"
                        variant="outlined"
                      />
                    </Stack>

                    <Divider />

                    {/* Scores */}
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <ScoreCard>
                          <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
                            {interview.score}%
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Overall Score
                          </Typography>
                        </ScoreCard>
                      </Grid>
                      <Grid item xs={6}>
                        <ScoreCard>
                          <Stack direction="row" justifyContent="center" alignItems="center" spacing={0.5}>
                            <Typography variant="h4" sx={{ fontWeight: 700 }}>
                              {interview.overallRating}
                            </Typography>
                            <Star sx={{ color: '#ffc107', fontSize: 28 }} />
                          </Stack>
                          <Typography variant="caption" color="text.secondary">
                            Rating
                          </Typography>
                        </ScoreCard>
                      </Grid>
                    </Grid>

                    {/* Score Breakdown */}
                    <Stack spacing={1}>
                      <Box>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                          <Typography variant="caption">Technical</Typography>
                          <Typography variant="caption">{interview.technicalScore}%</Typography>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={interview.technicalScore}
                          sx={{ height: 6, borderRadius: 3 }}
                          color={interview.technicalScore >= 80 ? 'success' : interview.technicalScore >= 60 ? 'warning' : 'error'}
                        />
                      </Box>
                      <Box>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                          <Typography variant="caption">Communication</Typography>
                          <Typography variant="caption">{interview.communicationScore}%</Typography>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={interview.communicationScore}
                          sx={{ height: 6, borderRadius: 3 }}
                          color={interview.communicationScore >= 80 ? 'success' : interview.communicationScore >= 60 ? 'warning' : 'error'}
                        />
                      </Box>
                      <Box>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                          <Typography variant="caption">Culture Fit</Typography>
                          <Typography variant="caption">{interview.cultureFitScore}%</Typography>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={interview.cultureFitScore}
                          sx={{ height: 6, borderRadius: 3 }}
                          color={interview.cultureFitScore >= 80 ? 'success' : interview.cultureFitScore >= 60 ? 'warning' : 'error'}
                        />
                      </Box>
                    </Stack>

                    {/* Recommendation */}
                    <Alert
                      severity={
                        interview.outcome === 'passed' ? 'success' :
                        interview.outcome === 'failed' ? 'error' :
                        'warning'
                      }
                      icon={
                        interview.outcome === 'passed' ? <ThumbUp /> :
                        interview.outcome === 'failed' ? <ThumbDown /> :
                        <Schedule />
                      }
                    >
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>
                        {interview.recommendation}
                      </Typography>
                    </Alert>

                    {/* Interviewer */}
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Person sx={{ fontSize: 18, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        By: <strong>{interview.interviewer}</strong>
                      </Typography>
                    </Stack>
                  </Stack>
                </CardContent>

                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Stack direction="row" spacing={1} sx={{ width: '100%' }}>
                    <Button
                      fullWidth
                      variant="outlined"
                      size="small"
                      startIcon={<Visibility />}
                      onClick={() => {
                        setSelectedInterview(interview);
                        setDetailsDialog(true);
                      }}
                    >
                      View Details
                    </Button>
                    <Button
                      fullWidth
                      variant="outlined"
                      size="small"
                      startIcon={<Download />}
                    >
                      Export
                    </Button>
                  </Stack>
                </CardActions>
              </InterviewCard>
            </Grid>
          ))}
        </Grid>

        {/* Pagination */}
        <Paper sx={{ mt: 3, borderRadius: '16px', p: 2 }}>
          <TablePagination
            component="div"
            count={filteredInterviews.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[12, 24, 48]}
          />
        </Paper>

        {/* Empty State */}
        {filteredInterviews.length === 0 && (
          <Paper sx={{ p: 6, borderRadius: '16px', textAlign: 'center' }}>
            <CheckCircle sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
              No Completed Interviews Found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Adjust your filters or wait for interviews to complete
            </Typography>
          </Paper>
        )}
      </Container>

      {/* Context Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{ sx: { borderRadius: '12px', minWidth: 220 } }}
      >
        <MenuItem onClick={() => {
          setDetailsDialog(true);
          handleMenuClose();
        }}>
          <ListItemIcon>
            <Visibility fontSize="small" />
          </ListItemIcon>
          <ListItemText>View Details</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => {
          setFeedbackDialog(true);
          handleMenuClose();
        }}>
          <ListItemIcon>
            <Feedback fontSize="small" />
          </ListItemIcon>
          <ListItemText>View Feedback</ListItemText>
        </MenuItem>
        <MenuItem>
          <ListItemIcon>
            <Download fontSize="small" />
          </ListItemIcon>
          <ListItemText>Export Report</ListItemText>
        </MenuItem>
        <MenuItem>
          <ListItemIcon>
            <Email fontSize="small" />
          </ListItemIcon>
          <ListItemText>Send to Candidate</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem>
          <ListItemIcon>
            <Archive fontSize="small" />
          </ListItemIcon>
          <ListItemText>Archive</ListItemText>
        </MenuItem>
      </Menu>

      {/* Details Dialog */}
      <Dialog
        open={detailsDialog}
        onClose={() => setDetailsDialog(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        {selectedInterview && (
          <>
            <DialogTitle>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  Interview Report
                </Typography>
                <IconButton onClick={() => setDetailsDialog(false)}>
                  <Close />
                </IconButton>
              </Stack>
            </DialogTitle>
            <DialogContent dividers>
              <Stack spacing={3}>
                {/* Candidate Info */}
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar
                    sx={{
                      width: 64,
                      height: 64,
                      bgcolor: alpha('#9c27b0', 0.1),
                      color: '#9c27b0',
                      fontSize: '1.5rem',
                      fontWeight: 700,
                    }}
                  >
                    {selectedInterview.candidateAvatar}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {selectedInterview.candidateName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {selectedInterview.candidateEmail}
                    </Typography>
                    <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>
                      {selectedInterview.jobTitle}
                    </Typography>
                  </Box>
                </Stack>

                <Divider />

                {/* Interview Details */}
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Interview Type
                    </Typography>
                    <Box sx={{ mt: 0.5 }}>
                      <TypeChip
                        label={interviewTypes.find(t => t.id === selectedInterview.type)?.name}
                        interviewtype={selectedInterview.type}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Outcome
                    </Typography>
                    <Box sx={{ mt: 0.5 }}>
                      <OutcomeChip
                        label={selectedInterview.outcome.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                        outcome={selectedInterview.outcome}
                      />
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Completed Date
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {formatDateTime(selectedInterview.completedDate)}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Duration
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {selectedInterview.duration} minutes
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Interviewer
                    </Typography>
                    <Typography variant="body2">{selectedInterview.interviewer}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Round
                    </Typography>
                    <Typography variant="body2">
                      Round {selectedInterview.round} of {selectedInterview.totalRounds}
                    </Typography>
                  </Grid>
                </Grid>

                <Divider />

                {/* Scores */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                    Assessment Scores
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6} sm={3}>
                      <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px' }}>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                          {selectedInterview.score}%
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Overall
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px' }}>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: 'success.main' }}>
                          {selectedInterview.technicalScore}%
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Technical
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px' }}>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: 'info.main' }}>
                          {selectedInterview.communicationScore}%
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Communication
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6} sm={3}>
                      <Paper sx={{ p: 2, textAlign: 'center', borderRadius: '12px' }}>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: 'warning.main' }}>
                          {selectedInterview.cultureFitScore}%
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Culture Fit
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </Box>

                <Divider />

                {/* Feedback */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Interviewer Feedback
                  </Typography>
                  <Alert severity="info">
                    {selectedInterview.feedback}
                  </Alert>
                </Box>

                {/* Strengths & Weaknesses */}
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Strengths
                    </Typography>
                    <List dense>
                      {selectedInterview.strengths.map((strength, index) => (
                        <ListItem key={index}>
                          <ListItemIcon>
                            <CheckCircle color="success" fontSize="small" />
                          </ListItemIcon>
                          <ListItemText primary={strength} />
                        </ListItem>
                      ))}
                    </List>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Areas for Improvement
                    </Typography>
                    <List dense>
                      {selectedInterview.weaknesses.map((weakness, index) => (
                        <ListItem key={index}>
                          <ListItemIcon>
                            <Warning color="warning" fontSize="small" />
                          </ListItemIcon>
                          <ListItemText primary={weakness} />
                        </ListItem>
                      ))}
                    </List>
                  </Grid>
                </Grid>

                <Divider />

                {/* Recommendation & Next Steps */}
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Recommendation
                    </Typography>
                    <Alert
                      severity={
                        selectedInterview.outcome === 'passed' ? 'success' :
                        selectedInterview.outcome === 'failed' ? 'error' :
                        'warning'
                      }
                    >
                      {selectedInterview.recommendation}
                    </Alert>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Next Steps
                    </Typography>
                    <Alert severity="info">
                      {selectedInterview.nextSteps}
                    </Alert>
                  </Grid>
                </Grid>
              </Stack>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setDetailsDialog(false)}>Close</Button>
              <Button variant="outlined" startIcon={<Download />}>
                Export PDF
              </Button>
              <Button variant="outlined" startIcon={<Email />}>
                Send to Candidate
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Analytics Dialog */}
      <Dialog
        open={analyticsDialog}
        onClose={() => setAnalyticsDialog(false)}
        maxWidth="lg"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px' } }}
      >
        <DialogTitle>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Interview Analytics
            </Typography>
            <IconButton onClick={() => setAnalyticsDialog(false)}>
              <Close />
            </IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Paper sx={{ p: 3, textAlign: 'center', borderRadius: '12px' }}>
                <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main', mb: 1 }}>
                  {stats.total}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Interviews
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper sx={{ p: 3, textAlign: 'center', borderRadius: '12px' }}>
                <Typography variant="h3" sx={{ fontWeight: 700, color: 'success.main', mb: 1 }}>
                  {Math.round((stats.passed / stats.total) * 100)}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Pass Rate
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper sx={{ p: 3, textAlign: 'center', borderRadius: '12px' }}>
                <Typography variant="h3" sx={{ fontWeight: 700, color: 'info.main', mb: 1 }}>
                  {stats.avgScore}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Avg Score
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper sx={{ p: 3, textAlign: 'center', borderRadius: '12px' }}>
                <Typography variant="h3" sx={{ fontWeight: 700, color: 'warning.main', mb: 1 }}>
                  {stats.thisMonth}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  This Month
                </Typography>
              </Paper>
            </Grid>
          </Grid>

          <Alert severity="info" sx={{ mt: 3 }}>
            <AlertTitle>Analytics Dashboard</AlertTitle>
            Comprehensive interview analytics and performance metrics coming soon.
          </Alert>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setAnalyticsDialog(false)}>Close</Button>
          <Button variant="contained" startIcon={<Download />}>
            Export Report
          </Button>
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
};

export default CompletedInterviews;