import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Avatar,
  Chip,
  Grid,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TextField,
  InputAdornment,
  Divider,
  Container,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  Card,
  CardContent,
  IconButton,
  Tooltip,
  Badge,
  Alert,
  AlertTitle,
  Snackbar,
  LinearProgress,
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Rating,
  Stepper,
  Step,
  StepLabel,
  StepContent,
} from '@mui/material';
import { styled, keyframes, alpha } from '@mui/material/styles';
import {
  Business,
  LocationOn,
  AccessTime,
  Search,
  CalendarToday,
  BookmarkRemove,
  TrendingUp,
  Bookmark,
  CheckCircle,
  Verified,
  Star,
  FilterList,
  Add,
  Edit,
  Delete,
  Share,
  Compare,
  Timeline,
  Assessment,
  Description,
  AttachFile,
  CloudUpload,
  Download,
  Send,
  Schedule,
  Notifications,
  NotificationsActive,
  NotificationsOff,
  ViewModule,
  ViewList,
  Sort,
  Close,
  ExpandMore,
  Info,
  Warning,
  ErrorOutline,
  CheckCircleOutline,
  WorkOutline,
  MonetizationOn,
  TrendingDown,
  ArrowUpward,
  ArrowDownward,
  ShowChart,
  BarChart,
  PieChart,
  InsertChart,
  Analytics,
  Psychology,
  AutoAwesome,
  Lightbulb,
  EmojiEvents,
  LocalFireDepartment,
  Flag,
  Label,
  Link as LinkIcon,
  OpenInNew,
  Refresh,
  Update,
  History,
  PersonAdd,
  Group,
  People,
  Forum,
  Message,
  Phone,
  Email,
  LinkedIn,
  Language,
  Public,
  WorkspacePremium,
  School,
  CardTravel,
  Speed,
  Timer,
  Event,
  Today,
  DateRange,
  Folder,
  FileCopy,
  CloudDone,
  Assignment,
  TaskAlt,
  PendingActions,
  HourglassEmpty,
  ThumbUp,
  ThumbDown,
  Favorite,
  FavoriteBorder,
  Visibility,
  VisibilityOff,
  Print,
  GetApp,
  MenuBook,
  Category,
  Settings,
  TuneOutlined,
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

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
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

const JobCard = styled(Paper)(({ theme, featured }) => ({
  padding: theme.spacing(4),
  borderRadius: 20,
  border: featured ? '2px solid #F59E0B' : '2px solid #E5E7EB',
  backgroundColor: '#ffffff',
  transition: 'all 0.3s ease',
  boxShadow: featured ? '0 8px 24px rgba(245, 158, 11, 0.15)' : '0 2px 8px rgba(0, 0, 0, 0.06)',
  position: 'relative',
  overflow: 'visible',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
    borderColor: featured ? '#F59E0B' : '#CBD5E1',
  },
}));

const FilterCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: 16,
  border: '2px solid #E5E7EB',
  backgroundColor: '#ffffff',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
}));

const StatCard = styled(Paper)(({ theme, color = 'primary' }) => {
  const colors = {
    primary: { bg: alpha(theme?.palette?.primary?.main || '#1976d2', 0.1), border: theme?.palette?.primary?.main || '#1976d2' },
    success: { bg: alpha(theme?.palette?.success?.main || '#388e3c', 0.1), border: theme?.palette?.success?.main || '#388e3c' },
    warning: { bg: alpha(theme?.palette?.warning?.main || '#f57c00', 0.1), border: theme?.palette?.warning?.main || '#f57c00' },
    error: { bg: alpha(theme?.palette?.error?.main || '#d32f2f', 0.1), border: theme?.palette?.error?.main || '#d32f2f' },
  };

  return {
    padding: theme.spacing(3),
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

const IconBox = styled(Box)(({ theme, bgcolor }) => ({
  width: 56,
  height: 56,
  borderRadius: 14,
  backgroundColor: bgcolor || '#F1F5F9',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: `2px solid ${bgcolor ? bgcolor.replace('50', '100') : '#E2E8F0'}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'scale(1.1)',
  },
}));

const PremiumButton = styled(Button)(({ variant: buttonVariant = 'primary' }) => {
  const variants = {
    primary: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
    success: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    warning: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    error: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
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

const FeaturedBadge = styled(Box)({
  position: 'absolute',
  top: -12,
  right: 20,
  background: 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)',
  color: '#ffffff',
  padding: '6px 16px',
  borderRadius: 24,
  fontWeight: 800,
  fontSize: '0.75rem',
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
  zIndex: 10,
  animation: `${pulse} 2s ease-in-out infinite`,
});

// Mock Enhanced Data
const mockSavedJobs = [
  {
    id: 1,
    position: 'Senior Software Engineer',
    company: 'Google',
    companyLogo: 'https://logo.clearbit.com/google.com',
    location: 'Mountain View, CA',
    type: 'Full-time',
    salary: '$150,000 - $200,000',
    deadline: 'Dec 15, 2025',
    savedDate: '2 days ago',
    status: 'Urgent',
    matchScore: 95,
    featured: true,
    tags: ['React', 'TypeScript', 'Node.js', 'AWS'],
    description: 'Join our team building next-generation cloud infrastructure...',
    requirements: ['5+ years experience', 'BS in Computer Science', 'Strong algorithms'],
    benefits: ['Health Insurance', 'Stock Options', '401k', 'Remote Flexible'],
    applicationDeadline: '2025-12-15',
    postedDate: '2025-11-01',
    applicants: 234,
    views: 1567,
    companyRating: 4.8,
    companySize: '10,000+',
    industry: 'Technology',
    experienceLevel: 'Senior',
    remote: true,
    sponsorship: true,
    applicationStatus: 'Not Applied',
    notes: '',
    documents: [],
    interviewDate: null,
    priority: 'high',
    category: 'saved',
  },
  {
    id: 2,
    position: 'Product Manager',
    company: 'Microsoft',
    companyLogo: 'https://logo.clearbit.com/microsoft.com',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$140,000 - $180,000',
    deadline: 'Dec 20, 2025',
    savedDate: '1 week ago',
    status: 'Active',
    matchScore: 88,
    featured: false,
    tags: ['Product Strategy', 'Agile', 'Leadership', 'Analytics'],
    description: 'Lead product development for Azure cloud services...',
    requirements: ['7+ years PM experience', 'Technical background', 'Leadership skills'],
    benefits: ['Comprehensive Health', 'Generous PTO', 'Learning Budget', 'Gym Membership'],
    applicationDeadline: '2025-12-20',
    postedDate: '2025-10-28',
    applicants: 189,
    views: 2341,
    companyRating: 4.6,
    companySize: '50,000+',
    industry: 'Technology',
    experienceLevel: 'Senior',
    remote: false,
    sponsorship: true,
    applicationStatus: 'In Progress',
    notes: 'Need to update resume for this position',
    documents: ['Resume_v2.pdf'],
    interviewDate: '2025-12-10',
    priority: 'medium',
    category: 'saved',
  },
  {
    id: 3,
    position: 'Data Scientist',
    company: 'Amazon',
    companyLogo: 'https://logo.clearbit.com/amazon.com',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$160,000 - $210,000',
    deadline: 'Dec 10, 2025',
    savedDate: '3 days ago',
    status: 'Urgent',
    matchScore: 92,
    featured: true,
    tags: ['Python', 'Machine Learning', 'TensorFlow', 'SQL'],
    description: 'Build ML models for personalization and recommendations...',
    requirements: ['PhD or MS in relevant field', '3+ years ML experience', 'Deep learning expertise'],
    benefits: ['Stock Options', 'Relocation Assistance', 'Health & Wellness', 'Career Growth'],
    applicationDeadline: '2025-12-10',
    postedDate: '2025-11-05',
    applicants: 312,
    views: 2890,
    companyRating: 4.5,
    companySize: '100,000+',
    industry: 'E-commerce',
    experienceLevel: 'Mid-Senior',
    remote: true,
    sponsorship: true,
    applicationStatus: 'Applied',
    notes: 'First round interview scheduled',
    documents: ['Resume.pdf', 'CoverLetter.pdf'],
    interviewDate: '2025-12-08',
    priority: 'high',
    category: 'applied',
  },
];

const applicationStatuses = [
  'Not Applied',
  'In Progress',
  'Applied',
  'Under Review',
  'Interview Scheduled',
  'Offer Received',
  'Rejected',
  'Withdrawn',
];

const priorityLevels = ['low', 'medium', 'high', 'urgent'];

export default function UltimateSavedJobsPlatform() {
  const [currentTab, setCurrentTab] = useState(0);
  const [savedJobs, setSavedJobs] = useState(mockSavedJobs);
  const [sortBy, setSortBy] = useState('newest');
  const [filterLocation, setFilterLocation] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedJob, setSelectedJob] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [compareDialogOpen, setCompareDialogOpen] = useState(false);
  const [applicationDialogOpen, setApplicationDialogOpen] = useState(false);
  const [notesDialogOpen, setNotesDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [selectedJobs, setSelectedJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const filteredJobs = useMemo(() => {
    return savedJobs
      .filter(job => {
        const matchesSearch = searchQuery === '' || 
          job.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesLocation = filterLocation === 'all' || job.location.includes(filterLocation);
        const matchesType = filterType === 'all' || job.type === filterType;
        const matchesStatus = filterStatus === 'all' || job.applicationStatus === filterStatus;
        return matchesSearch && matchesLocation && matchesType && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') return new Date(b.postedDate) - new Date(a.postedDate);
        if (sortBy === 'deadline') return new Date(a.applicationDeadline) - new Date(b.applicationDeadline);
        if (sortBy === 'matchScore') return b.matchScore - a.matchScore;
        if (sortBy === 'salary') return parseInt(b.salary.match(/\d+/)[0]) - parseInt(a.salary.match(/\d+/)[0]);
        if (sortBy === 'company') return a.company.localeCompare(b.company);
        return 0;
      });
  }, [savedJobs, searchQuery, filterLocation, filterType, filterStatus, sortBy]);

  const stats = useMemo(() => ({
    total: savedJobs.length,
    applied: savedJobs.filter(j => j.applicationStatus === 'Applied' || j.applicationStatus === 'Under Review').length,
    interviews: savedJobs.filter(j => j.applicationStatus === 'Interview Scheduled').length,
    urgent: savedJobs.filter(j => j.status === 'Urgent').length,
    avgMatch: Math.round(savedJobs.reduce((acc, j) => acc + j.matchScore, 0) / savedJobs.length),
  }), [savedJobs]);

  const handleRemoveJob = useCallback((jobId) => {
    setSavedJobs(prev => prev.filter(j => j.id !== jobId));
    showSnackbar('Job removed from saved list', 'success');
  }, [showSnackbar]);

  const handleViewDetails = useCallback((job) => {
    setSelectedJob(job);
    setDetailsDialogOpen(true);
  }, []);

  const handleCompareJobs = useCallback(() => {
    if (selectedJobs.length < 2) {
      showSnackbar('Please select at least 2 jobs to compare', 'warning');
      return;
    }
    setCompareDialogOpen(true);
  }, [selectedJobs, showSnackbar]);

  const handleApplyNow = useCallback((job) => {
    setSelectedJob(job);
    setApplicationDialogOpen(true);
  }, []);

  const handleUpdateStatus = useCallback((jobId, newStatus) => {
    setSavedJobs(prev => prev.map(j => j.id === jobId ? { ...j, applicationStatus: newStatus } : j));
    showSnackbar(`Application status updated to "${newStatus}"`, 'success');
  }, [showSnackbar]);

  const handleAddNotes = useCallback((jobId, notes) => {
    setSavedJobs(prev => prev.map(j => j.id === jobId ? { ...j, notes } : j));
    showSnackbar('Notes saved successfully', 'success');
  }, [showSnackbar]);

  const handleToggleJobSelection = useCallback((jobId) => {
    setSelectedJobs(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  }, []);

  const handleExportData = useCallback(() => {
    showSnackbar('Exporting data...', 'info');
    setTimeout(() => {
      showSnackbar('Data exported successfully!', 'success');
    }, 1500);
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

        {/* Header Section */}
        <GlassCard sx={{ mb: 4, animation: `${fadeInUp} 0.6s ease-out` }}>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'between', alignItems: 'center', flexWrap: 'wrap', gap: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar
                  sx={{
                    width: 88,
                    height: 88,
                    background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
                    animation: `${float} 3s ease-in-out infinite`,
                    boxShadow: '0 8px 32px rgba(59, 130, 246, 0.4)',
                  }}
                >
                  <Bookmark sx={{ fontSize: 48 }} />
                </Avatar>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 900, color: '#1E293B', mb: 1 }}>
                    Saved Opportunities
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Track and manage your bookmarked job opportunities with advanced analytics
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
                    <Chip
                      icon={<EmojiEvents />}
                      label={`${filteredJobs.length} Jobs Saved`}
                      size="small"
                      sx={{ bgcolor: '#FEF3C7', color: '#92400E', fontWeight: 700 }}
                    />
                    <Chip
                      icon={<LocalFireDepartment />}
                      label={`${stats.urgent} Urgent`}
                      size="small"
                      sx={{ bgcolor: '#FEE2E2', color: '#991B1B', fontWeight: 700 }}
                    />
                  </Stack>
                </Box>
              </Box>

              <Stack direction="row" spacing={2}>
                <Tooltip title="Compare Jobs">
                  <IconButton
                    onClick={handleCompareJobs}
                    disabled={selectedJobs.length < 2}
                    sx={{
                      bgcolor: 'rgba(59, 130, 246, 0.1)',
                      '&:hover': { bgcolor: 'rgba(59, 130, 246, 0.2)' },
                    }}
                  >
                    <Badge badgeContent={selectedJobs.length} color="primary">
                      <Compare />
                    </Badge>
                  </IconButton>
                </Tooltip>
                <Tooltip title="Export Data">
                  <IconButton
                    onClick={handleExportData}
                    sx={{
                      bgcolor: 'rgba(16, 185, 129, 0.1)',
                      '&:hover': { bgcolor: 'rgba(16, 185, 129, 0.2)' },
                    }}
                  >
                    <Download />
                  </IconButton>
                </Tooltip>
                <PremiumButton startIcon={<Settings />}>
                  Settings
                </PremiumButton>
              </Stack>
            </Box>
          </CardContent>
        </GlassCard>

        {/* Statistics Dashboard */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { label: 'Total Saved', value: stats.total, icon: <Bookmark />, color: 'primary', change: '+3' },
            { label: 'Applications', value: stats.applied, icon: <Send />, color: 'success', change: '+5' },
            { label: 'Interviews', value: stats.interviews, icon: <Event />, color: 'warning', change: '+2' },
            { label: 'Avg Match', value: `${stats.avgMatch}%`, icon: <TrendingUp />, color: 'success', change: '+8%' },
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

        {/* Main Content */}
        <GlassCard>
          {/* Tabs */}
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
            <Tab label="All Saved Jobs" icon={<Bookmark />} iconPosition="start" />
            <Tab label="Applications" icon={<Assignment />} iconPosition="start" />
            <Tab label="Interviews" icon={<Event />} iconPosition="start" />
            <Tab label="Analytics" icon={<Assessment />} iconPosition="start" />
            <Tab label="Documents" icon={<Folder />} iconPosition="start" />
          </Tabs>

          <Divider />

          <CardContent sx={{ p: 4 }}>
            {/* Filters Section */}
            {currentTab === 0 && (
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    Filter & Sort Options
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <ToggleButtonGroup
                      value={viewMode}
                      exclusive
                      onChange={(e, v) => v && setViewMode(v)}
                      size="small"
                    >
                      <ToggleButton value="grid">
                        <ViewModule />
                      </ToggleButton>
                      <ToggleButton value="list">
                        <ViewList />
                      </ToggleButton>
                    </ToggleButtonGroup>
                    <IconButton onClick={() => setShowFilters(!showFilters)}>
                      <TuneOutlined />
                    </IconButton>
                  </Box>
                </Box>

                {showFilters && (
                  <FilterCard sx={{ mb: 4 }}>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={3}>
                        <TextField
                          fullWidth
                          placeholder="Search jobs..."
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
                      <Grid item xs={12} md={2}>
                        <FormControl fullWidth>
                          <InputLabel>Sort By</InputLabel>
                          <Select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            label="Sort By"
                          >
                            <MenuItem value="newest">Newest First</MenuItem>
                            <MenuItem value="deadline">Deadline</MenuItem>
                            <MenuItem value="matchScore">Match Score</MenuItem>
                            <MenuItem value="salary">Salary</MenuItem>
                            <MenuItem value="company">Company</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <FormControl fullWidth>
                          <InputLabel>Location</InputLabel>
                          <Select
                            value={filterLocation}
                            onChange={(e) => setFilterLocation(e.target.value)}
                            label="Location"
                          >
                            <MenuItem value="all">All Locations</MenuItem>
                            <MenuItem value="CA">California</MenuItem>
                            <MenuItem value="WA">Washington</MenuItem>
                            <MenuItem value="NY">New York</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <FormControl fullWidth>
                          <InputLabel>Type</InputLabel>
                          <Select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            label="Type"
                          >
                            <MenuItem value="all">All Types</MenuItem>
                            <MenuItem value="Full-time">Full-time</MenuItem>
                            <MenuItem value="Contract">Contract</MenuItem>
                            <MenuItem value="Part-time">Part-time</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <FormControl fullWidth>
                          <InputLabel>Status</InputLabel>
                          <Select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            label="Status"
                          >
                            <MenuItem value="all">All Statuses</MenuItem>
                            {applicationStatuses.map(status => (
                              <MenuItem key={status} value={status}>{status}</MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                    </Grid>
                  </FilterCard>
                )}

                {/* Jobs Grid/List */}
                {filteredJobs.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Avatar
                      sx={{
                        width: 100,
                        height: 100,
                        mx: 'auto',
                        mb: 3,
                        bgcolor: '#EFF6FF',
                        color: '#3B82F6',
                      }}
                    >
                      <Bookmark sx={{ fontSize: 56 }} />
                    </Avatar>
                    <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
                      No Saved Jobs Yet
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      Start exploring and save jobs that interest you
                    </Typography>
                  </Box>
                ) : (
                  <Grid container spacing={3}>
                    {filteredJobs.map((job) => (
                      <Grid item xs={12} key={job.id}>
                        <JobCard featured={job.featured}>
                          {job.featured && (
                            <FeaturedBadge>
                              <Star sx={{ fontSize: 14 }} />
                              Featured
                            </FeaturedBadge>
                          )}

                          {/* Header Row */}
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                              <Avatar
                                src={job.companyLogo}
                                variant="rounded"
                                sx={{ width: 72, height: 72, border: '2px solid #E5E7EB' }}
                              />
                              <Box>
                                <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>
                                  {job.position}
                                </Typography>
                                <Typography variant="h6" sx={{ color: '#475569', fontWeight: 700, mb: 1 }}>
                                  {job.company}
                                </Typography>
                                <Stack direction="row" spacing={1}>
                                  <Chip
                                    icon={<Star />}
                                    label={job.companyRating}
                                    size="small"
                                    sx={{ fontWeight: 700 }}
                                  />
                                  <Chip
                                    label={job.companySize}
                                    size="small"
                                    sx={{ fontWeight: 600 }}
                                  />
                                  <Chip
                                    label={job.industry}
                                    size="small"
                                    sx={{ fontWeight: 600 }}
                                  />
                                </Stack>
                              </Box>
                            </Box>

                            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1.5 }}>
                              <Stack direction="row" spacing={1}>
                                <Chip
                                  label={job.status}
                                  sx={{
                                    bgcolor: job.status === 'Urgent' ? '#FEE2E2' : '#EFF6FF',
                                    color: job.status === 'Urgent' ? '#DC2626' : '#2563EB',
                                    fontWeight: 800,
                                    border: `2px solid ${job.status === 'Urgent' ? '#FCA5A5' : '#BFDBFE'}`,
                                  }}
                                />
                                <Chip
                                  icon={<TrendingUp />}
                                  label={`${job.matchScore}% Match`}
                                  sx={{
                                    bgcolor: '#DCFCE7',
                                    color: '#166534',
                                    fontWeight: 800,
                                    border: '2px solid #BBF7D0',
                                  }}
                                />
                              </Stack>
                              <Chip
                                label={job.applicationStatus}
                                sx={{
                                  bgcolor: job.applicationStatus === 'Applied' ? '#DBEAFE' :
                                          job.applicationStatus === 'Interview Scheduled' ? '#FEF3C7' :
                                          job.applicationStatus === 'Not Applied' ? '#F3F4F6' : '#DCFCE7',
                                  color: job.applicationStatus === 'Applied' ? '#1E40AF' :
                                         job.applicationStatus === 'Interview Scheduled' ? '#92400E' :
                                         job.applicationStatus === 'Not Applied' ? '#4B5563' : '#166534',
                                  fontWeight: 700,
                                }}
                              />
                            </Box>
                          </Box>

                          <Divider sx={{ mb: 3 }} />

                          {/* Details Grid */}
                          <Grid container spacing={3} sx={{ mb: 3 }}>
                            <Grid item xs={12} sm={3}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Avatar sx={{ bgcolor: '#EFF6FF', width: 48, height: 48 }}>
                                  <LocationOn sx={{ color: '#3B82F6' }} />
                                </Avatar>
                                <Box>
                                  <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', textTransform: 'uppercase', color: '#94A3B8' }}>
                                    Location
                                  </Typography>
                                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                    {job.location}
                                  </Typography>
                                </Box>
                              </Box>
                            </Grid>
                            <Grid item xs={12} sm={3}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Avatar sx={{ bgcolor: '#DCFCE7', width: 48, height: 48 }}>
                                  <WorkOutline sx={{ color: '#16A34A' }} />
                                </Avatar>
                                <Box>
                                  <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', textTransform: 'uppercase', color: '#94A3B8' }}>
                                    Type
                                  </Typography>
                                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                    {job.type}
                                  </Typography>
                                </Box>
                              </Box>
                            </Grid>
                            <Grid item xs={12} sm={3}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Avatar sx={{ bgcolor: '#FEF3C7', width: 48, height: 48 }}>
                                  <Timer sx={{ color: '#F59E0B' }} />
                                </Avatar>
                                <Box>
                                  <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', textTransform: 'uppercase', color: '#94A3B8' }}>
                                    Deadline
                                  </Typography>
                                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                    {job.deadline}
                                  </Typography>
                                </Box>
                              </Box>
                            </Grid>
                            <Grid item xs={12} sm={3}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Avatar sx={{ bgcolor: '#FEE2E2', width: 48, height: 48 }}>
                                  <People sx={{ color: '#DC2626' }} />
                                </Avatar>
                                <Box>
                                  <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', textTransform: 'uppercase', color: '#94A3B8' }}>
                                    Applicants
                                  </Typography>
                                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                    {job.applicants}
                                  </Typography>
                                </Box>
                              </Box>
                            </Grid>
                          </Grid>

                          {/* Salary and Tags */}
                          <Box sx={{ mb: 3 }}>
                            <Typography variant="h5" sx={{ fontWeight: 900, mb: 2, color: '#10B981' }}>
                              {job.salary}
                            </Typography>
                            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                              {job.tags.map((tag, idx) => (
                                <Chip
                                  key={idx}
                                  label={tag}
                                  sx={{
                                    bgcolor: '#EFF6FF',
                                    color: '#1E40AF',
                                    fontWeight: 700,
                                    border: '1px solid #BFDBFE',
                                  }}
                                />
                              ))}
                              {job.remote && <Chip label="Remote" sx={{ bgcolor: '#DCFCE7', color: '#166534', fontWeight: 700 }} />}
                              {job.sponsorship && <Chip label="Visa Sponsorship" sx={{ bgcolor: '#FEF3C7', color: '#92400E', fontWeight: 700 }} />}
                            </Stack>
                          </Box>

                          <Divider sx={{ mb: 3 }} />

                          {/* Action Buttons */}
                          <Stack direction="row" spacing={2}>
                            <PremiumButton
                              variant="primary"
                              fullWidth
                              startIcon={<Send />}
                              onClick={() => handleApplyNow(job)}
                            >
                              Apply Now
                            </PremiumButton>
                            <Button
                              variant="outlined"
                              startIcon={<Visibility />}
                              onClick={() => handleViewDetails(job)}
                              sx={{
                                textTransform: 'none',
                                fontWeight: 700,
                                borderRadius: 2,
                                px: 3,
                              }}
                            >
                              Details
                            </Button>
                            <IconButton
                              onClick={() => handleToggleJobSelection(job.id)}
                              sx={{
                                border: '2px solid',
                                borderColor: selectedJobs.includes(job.id) ? '#3B82F6' : '#E5E7EB',
                                bgcolor: selectedJobs.includes(job.id) ? '#EFF6FF' : 'transparent',
                              }}
                            >
                              <Compare sx={{ color: selectedJobs.includes(job.id) ? '#3B82F6' : '#64748B' }} />
                            </IconButton>
                            <IconButton
                              onClick={() => handleRemoveJob(job.id)}
                              sx={{
                                border: '2px solid #FEE2E2',
                                '&:hover': { bgcolor: '#FEE2E2' },
                              }}
                            >
                              <BookmarkRemove sx={{ color: '#DC2626' }} />
                            </IconButton>
                          </Stack>
                        </JobCard>
                      </Grid>
                    ))}
                  </Grid>
                )}
              </Box>
            )}

            {/* Applications Tab */}
            {currentTab === 1 && (
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                  Application Tracker
                </Typography>
                <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: '#F9FAFB' }}>
                        <TableCell sx={{ fontWeight: 800 }}>Company</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Position</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Applied Date</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Next Step</TableCell>
                        <TableCell sx={{ fontWeight: 800 }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {savedJobs.filter(j => j.applicationStatus !== 'Not Applied').map((job) => (
                        <TableRow key={job.id} hover>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <Avatar src={job.companyLogo} variant="rounded" />
                              <Typography sx={{ fontWeight: 700 }}>{job.company}</Typography>
                            </Box>
                          </TableCell>
                          <TableCell>{job.position}</TableCell>
                          <TableCell>
                            <Chip label={job.applicationStatus} size="small" sx={{ fontWeight: 700 }} />
                          </TableCell>
                          <TableCell>{job.postedDate}</TableCell>
                          <TableCell>
                            {job.interviewDate ? (
                              <Chip
                                icon={<Event />}
                                label={job.interviewDate}
                                size="small"
                                sx={{ fontWeight: 700 }}
                              />
                            ) : (
                              <Typography variant="body2" color="text.secondary">
                                Pending
                              </Typography>
                            )}
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1}>
                              <IconButton size="small" onClick={() => handleViewDetails(job)}>
                                <Visibility />
                              </IconButton>
                              <IconButton size="small">
                                <Edit />
                              </IconButton>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            )}

            {/* Interviews Tab */}
            {currentTab === 2 && (
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                  Upcoming Interviews
                </Typography>
                <Grid container spacing={3}>
                  {savedJobs.filter(j => j.interviewDate).map((job) => (
                    <Grid item xs={12} md={6} key={job.id}>
                      <Paper sx={{ p: 3, borderRadius: 3, border: '2px solid #E5E7EB' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                          <Box sx={{ display: 'flex', gap: 2 }}>
                            <Avatar src={job.companyLogo} variant="rounded" sx={{ width: 56, height: 56 }} />
                            <Box>
                              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                                {job.position}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {job.company}
                              </Typography>
                            </Box>
                          </Box>
                          <Chip
                            icon={<Event />}
                            label={job.interviewDate}
                            sx={{ fontWeight: 700, bgcolor: '#FEF3C7', color: '#92400E' }}
                          />
                        </Box>
                        <Stack spacing={2}>
                          <PremiumButton variant="primary" startIcon={<Schedule />} fullWidth>
                            Join Interview
                          </PremiumButton>
                          <Button variant="outlined" startIcon={<Description />} fullWidth>
                            Preparation Notes
                          </Button>
                        </Stack>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}

            {/* Analytics Tab */}
            {currentTab === 3 && (
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                  Application Analytics
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, borderRadius: 3 }}>
                      <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                        Application Status Distribution
                      </Typography>
                      <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography variant="body1" color="text.secondary">
                          Chart Visualization Here
                        </Typography>
                      </Box>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, borderRadius: 3 }}>
                      <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                        Match Score Trends
                      </Typography>
                      <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography variant="body1" color="text.secondary">
                          Chart Visualization Here
                        </Typography>
                      </Box>
                    </Paper>
                  </Grid>
                </Grid>
              </Box>
            )}

            {/* Documents Tab */}
            {currentTab === 4 && (
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>
                    Application Documents
                  </Typography>
                  <PremiumButton startIcon={<CloudUpload />}>
                    Upload Document
                  </PremiumButton>
                </Box>
                <Grid container spacing={3}>
                  {['Resume_v2.pdf', 'CoverLetter.pdf', 'Portfolio.pdf'].map((doc, idx) => (
                    <Grid item xs={12} sm={6} md={4} key={idx}>
                      <Paper sx={{ p: 3, borderRadius: 3, border: '2px solid #E5E7EB', textAlign: 'center' }}>
                        <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: '#FEE2E2' }}>
                          <Description sx={{ fontSize: 40, color: '#DC2626' }} />
                        </Avatar>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1 }}>
                          {doc}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Last modified: 2 days ago
                        </Typography>
                        <Stack direction="row" spacing={1} sx={{ mt: 2 }} justifyContent="center">
                          <IconButton size="small">
                            <Visibility />
                          </IconButton>
                          <IconButton size="small">
                            <Download />
                          </IconButton>
                          <IconButton size="small">
                            <Delete />
                          </IconButton>
                        </Stack>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </CardContent>
        </GlassCard>

        {/* Job Details Dialog */}
        <Dialog
          open={detailsDialogOpen}
          onClose={() => setDetailsDialogOpen(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          {selectedJob && (
            <>
              <DialogTitle>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Avatar src={selectedJob.companyLogo} variant="rounded" sx={{ width: 64, height: 64 }} />
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 800 }}>
                        {selectedJob.position}
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        {selectedJob.company}
                      </Typography>
                    </Box>
                  </Box>
                  <IconButton onClick={() => setDetailsDialogOpen(false)}>
                    <Close />
                  </IconButton>
                </Box>
              </DialogTitle>
              <DialogContent>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                  Job Description
                </Typography>
                <Typography variant="body1" paragraph>
                  {selectedJob.description}
                </Typography>

                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                  Requirements
                </Typography>
                <List>
                  {selectedJob.requirements.map((req, idx) => (
                    <ListItem key={idx}>
                      <ListItemIcon>
                        <CheckCircle sx={{ color: '#10B981' }} />
                      </ListItemIcon>
                      <ListItemText primary={req} />
                    </ListItem>
                  ))}
                </List>

                <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
                  Benefits
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {selectedJob.benefits.map((benefit, idx) => (
                    <Chip key={idx} label={benefit} sx={{ fontWeight: 600 }} />
                  ))}
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <Button onClick={() => setDetailsDialogOpen(false)}>Close</Button>
                <PremiumButton onClick={() => handleApplyNow(selectedJob)}>
                  Apply Now
                </PremiumButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Application Dialog */}
        <Dialog
          open={applicationDialogOpen}
          onClose={() => setApplicationDialogOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          <DialogTitle>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              Apply for Position
            </Typography>
          </DialogTitle>
          <DialogContent>
            <Stepper activeStep={0} orientation="vertical">
              <Step>
                <StepLabel>Select Documents</StepLabel>
                <StepContent>
                  <Typography variant="body2" paragraph>
                    Choose your resume and cover letter
                  </Typography>
                </StepContent>
              </Step>
              <Step>
                <StepLabel>Review Application</StepLabel>
                <StepContent>
                  <Typography variant="body2" paragraph>
                    Review your information before submitting
                  </Typography>
                </StepContent>
              </Step>
              <Step>
                <StepLabel>Submit</StepLabel>
                <StepContent>
                  <Typography variant="body2" paragraph>
                    Submit your application
                  </Typography>
                </StepContent>
              </Step>
            </Stepper>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setApplicationDialogOpen(false)}>Cancel</Button>
            <PremiumButton>Submit Application</PremiumButton>
          </DialogActions>
        </Dialog>

        {/* Compare Dialog */}
        <Dialog
          open={compareDialogOpen}
          onClose={() => setCompareDialogOpen(false)}
          maxWidth="lg"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          <DialogTitle>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              Compare Jobs
            </Typography>
          </DialogTitle>
          <DialogContent>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 800 }}>Feature</TableCell>
                    {selectedJobs.map(jobId => {
                      const job = savedJobs.find(j => j.id === jobId);
                      return (
                        <TableCell key={jobId} sx={{ fontWeight: 800 }}>
                          {job?.company}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Position</TableCell>
                    {selectedJobs.map(jobId => {
                      const job = savedJobs.find(j => j.id === jobId);
                      return <TableCell key={jobId}>{job?.position}</TableCell>;
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Salary</TableCell>
                    {selectedJobs.map(jobId => {
                      const job = savedJobs.find(j => j.id === jobId);
                      return <TableCell key={jobId}>{job?.salary}</TableCell>;
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Match Score</TableCell>
                    {selectedJobs.map(jobId => {
                      const job = savedJobs.find(j => j.id === jobId);
                      return <TableCell key={jobId}>{job?.matchScore}%</TableCell>;
                    })}
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700 }}>Location</TableCell>
                    {selectedJobs.map(jobId => {
                      const job = savedJobs.find(j => j.id === jobId);
                      return <TableCell key={jobId}>{job?.location}</TableCell>;
                    })}
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setCompareDialogOpen(false)}>Close</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </GradientBackground>
  );
}