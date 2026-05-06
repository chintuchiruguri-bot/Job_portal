import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Switch,
  FormControlLabel,
  Button,
  Grid,
  Chip,
  Divider,
  IconButton,
  TextField,
  InputAdornment,
  Card,
  CardContent,
  Avatar,
  Badge,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Stack,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  FormGroup,
  Slider,
  Radio,
  RadioGroup,
  Alert,
  AlertTitle,
  LinearProgress,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  ToggleButton,
  ToggleButtonGroup,
  Snackbar,
  Menu,
  Drawer,
  AppBar,
  Toolbar,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  AvatarGroup,
  Rating,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  Notifications as NotificationsIcon,
  LocationOn as LocationIcon,
  Business as BusinessIcon,
  AttachMoney as SalaryIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Edit,
  Add as AddIcon,
  Search as SearchIcon,
  NotificationsActive as AlertIcon,
  Settings as SettingsIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  AccessTime as AccessTimeIcon,
  Refresh as RefreshIcon,
  NotificationsNone as BellIcon,
  TrendingUp as TrendingUpIcon,
  Schedule as ScheduleIcon,
  Work as WorkIcon,
  Close,
  ExpandMore,
  FilterList,
  Download,
  Share,
  Print,
  MoreVert,
  Star,
  StarBorder,
  Visibility,
  VisibilityOff,
  Email,
  Sms,
  PhoneAndroid,
  DesktopWindows,
  Bookmark,
  BookmarkBorder,
  ThumbUp,
  ThumbDown,
  Favorite,
  FavoriteBorder,
  CompareArrows,
  Assessment,
  Timeline,
  PieChart,
  BarChart,
  ShowChart,
  CalendarToday,
  Event,
  People,
  PersonAdd,
  Group,
  Category,
  LocalOffer,
  Verified,
  Security,
  Speed,
  AutoAwesome,
  Lightbulb,
  Psychology,
  School,
  Code,
  Language,
  CloudUpload,
  SaveAlt,
  Send,
  Link as LinkIcon,
  OpenInNew,
  Info,
  Warning,
  Error,
  CheckCircleOutline,
  HelpOutline,
  Explore,
  Map,
  Place,
  Public,
  Room,
  Apartment,
  Domain,
  Store,
  Factory,
  Engineering,
  HealthAndSafety,
  MedicalServices,
  Science,
  Biotech,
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
  0%, 100% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.3); }
  50% { box-shadow: 0 0 40px rgba(102, 126, 234, 0.6); }
`;

// Styled Components
const GradientBackground = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #F0F9FF 0%, #E0E7FF 50%, #FEF3C7 100%)',
  backgroundSize: '400% 400%',
  animation: `${shimmer} 15s ease infinite`,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 30% 50%, rgba(102, 126, 234, 0.1) 0%, transparent 50%)',
    animation: `${float} 20s ease-in-out infinite`,
  },
}));

const GlassCard = styled(Card)(({ theme }) => ({
  borderRadius: 24,
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.5)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 48px rgba(0, 0, 0, 0.15)',
  },
}));

const AlertCard = styled(Card)(({ theme, selected }) => ({
  borderRadius: 20,
  border: selected ? '3px solid #667eea' : '1px solid rgba(0, 0, 0, 0.08)',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',
  background: selected ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)' : '#fff',
  '&:hover': {
    transform: 'translateY(-6px)',
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
    borderColor: '#667eea',
  },
  '&::before': selected ? {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
    animation: `${shimmer} 2s linear infinite`,
    backgroundSize: '200% 100%',
  } : {},
}));

const PremiumButton = styled(Button)(({ variant: buttonVariant = 'primary' }) => {
  const variants = {
    primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    success: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    warning: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    danger: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
    info: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
  };

  return {
    background: variants[buttonVariant] || variants.primary,
    color: '#ffffff',
    fontWeight: 700,
    borderRadius: 12,
    textTransform: 'none',
    padding: '12px 32px',
    boxShadow: '0 4px 14px rgba(102, 126, 234, 0.4)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 24px rgba(102, 126, 234, 0.5)',
    },
  };
});

const StatCard = styled(Paper)(({ gradient }) => ({
  borderRadius: 20,
  background: gradient,
  color: '#fff',
  padding: '24px',
  position: 'relative',
  overflow: 'hidden',
  transition: 'transform 0.3s ease',
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: -20,
    right: -20,
    width: 140,
    height: 140,
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.1)',
  },
}));

// Mock Data
const mockAlerts = [
  {
    id: 1,
    title: 'Senior React Developer',
    company: 'TechCorp Inc',
    keywords: ['React', 'TypeScript', 'Node.js', 'AWS', 'GraphQL'],
    locations: ['San Francisco, CA', 'Remote'],
    salary: { min: 120000, max: 180000 },
    frequency: 'instant',
    active: true,
    matches: 12,
    lastAlert: '2 hours ago',
    created: '2025-10-15',
    jobType: ['Full-time', 'Remote'],
    experience: 'Senior',
    industry: 'Technology',
    companySize: '500-1000',
    benefits: ['Health Insurance', '401K', 'Stock Options'],
    priority: 'high',
    saved: true,
  },
  {
    id: 2,
    title: 'Full Stack Engineer',
    company: 'StartupHub',
    keywords: ['JavaScript', 'Python', 'AWS', 'Docker', 'Kubernetes'],
    locations: ['New York, NY', 'Hybrid'],
    salary: { min: 130000, max: 190000 },
    frequency: 'daily',
    active: true,
    matches: 8,
    lastAlert: '1 day ago',
    created: '2025-10-10',
    jobType: ['Full-time', 'Hybrid'],
    experience: 'Mid-Senior',
    industry: 'Technology',
    companySize: '100-500',
    benefits: ['Health Insurance', 'Remote Work', 'Learning Budget'],
    priority: 'high',
    saved: true,
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    company: 'Design Studio Pro',
    keywords: ['Figma', 'Adobe XD', 'User Research', 'Prototyping'],
    locations: ['Austin, TX', 'Remote'],
    salary: { min: 90000, max: 140000 },
    frequency: 'weekly',
    active: true,
    matches: 5,
    lastAlert: '5 hours ago',
    created: '2025-10-12',
    jobType: ['Full-time', 'Remote'],
    experience: 'Mid-Level',
    industry: 'Design',
    companySize: '50-100',
    benefits: ['Flexible Hours', 'Remote Work', 'Creative Freedom'],
    priority: 'medium',
    saved: false,
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    company: 'CloudScale Systems',
    keywords: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD', 'Docker'],
    locations: ['Seattle, WA', 'Boston, MA'],
    salary: { min: 110000, max: 160000 },
    frequency: 'daily',
    active: true,
    matches: 15,
    lastAlert: '3 hours ago',
    created: '2025-10-08',
    jobType: ['Full-time', 'Hybrid'],
    experience: 'Senior',
    industry: 'Cloud Computing',
    companySize: '1000+',
    benefits: ['Health Insurance', '401K', 'Stock Options', 'Gym Membership'],
    priority: 'high',
    saved: true,
  },
  {
    id: 5,
    title: 'Data Scientist',
    company: 'AI Innovations Lab',
    keywords: ['Python', 'Machine Learning', 'TensorFlow', 'SQL', 'Statistics'],
    locations: ['San Francisco, CA', 'Remote'],
    salary: { min: 140000, max: 200000 },
    frequency: 'instant',
    active: false,
    matches: 20,
    lastAlert: '6 hours ago',
    created: '2025-10-05',
    jobType: ['Full-time', 'Remote'],
    experience: 'Senior',
    industry: 'AI/ML',
    companySize: '100-500',
    benefits: ['Health Insurance', 'Research Budget', 'Conference Attendance'],
    priority: 'high',
    saved: false,
  },
];

const mockRecommendations = [
  {
    id: 101,
    title: 'Frontend Developer',
    company: 'WebTech Solutions',
    location: 'Remote',
    salary: '$100K - $150K',
    matchScore: 95,
    postedDate: '2 days ago',
    applicants: 45,
    tags: ['React', 'TypeScript', 'CSS'],
    logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968705.png',
  },
  {
    id: 102,
    title: 'React Native Developer',
    company: 'Mobile Apps Inc',
    location: 'Austin, TX',
    salary: '$110K - $160K',
    matchScore: 92,
    postedDate: '1 day ago',
    applicants: 32,
    tags: ['React Native', 'iOS', 'Android'],
    logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968267.png',
  },
  {
    id: 103,
    title: 'Software Architect',
    company: 'Enterprise Tech',
    location: 'New York, NY',
    salary: '$180K - $250K',
    matchScore: 88,
    postedDate: '3 days ago',
    applicants: 78,
    tags: ['Architecture', 'Leadership', 'Cloud'],
    logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968819.png',
  },
];

// Main Component
export default function UltimateJobAlerts() {
  const [alerts, setAlerts] = useState(mockAlerts);
  const [selectedTab, setSelectedTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationDrawer, setNotificationDrawer] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  // Settings State
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [desktopNotifications, setDesktopNotifications] = useState(true);
  const [instantAlerts, setInstantAlerts] = useState(true);
  const [dailyDigest, setDailyDigest] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(true);

  // Create Alert State
  const [newAlert, setNewAlert] = useState({
    title: '',
    keywords: [],
    locations: [],
    salaryMin: 0,
    salaryMax: 0,
    frequency: 'daily',
    jobType: [],
    experience: '',
    industry: '',
  });

  const filteredAlerts = useMemo(() => {
    return alerts.filter(alert => {
      const statusMatch = filterStatus === 'all' || 
        (filterStatus === 'active' && alert.active) ||
        (filterStatus === 'paused' && !alert.active);
      
      const searchMatch = 
        alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alert.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alert.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return statusMatch && searchMatch;
    });
  }, [alerts, filterStatus, searchQuery]);

  const statistics = useMemo(() => {
    const active = alerts.filter(a => a.active).length;
    const totalMatches = alerts.reduce((sum, a) => sum + a.matches, 0);
    const avgMatches = alerts.length > 0 ? (totalMatches / alerts.length).toFixed(1) : 0;
    const highPriority = alerts.filter(a => a.priority === 'high').length;
    
    return { active, totalMatches, avgMatches, highPriority, total: alerts.length };
  }, [alerts]);

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const handleToggleAlert = useCallback((alertId) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, active: !alert.active } : alert
    ));
    showSnackbar('Alert status updated', 'success');
  }, [showSnackbar]);

  const handleSaveAlert = useCallback((alertId) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, saved: !alert.saved } : alert
    ));
    showSnackbar(alerts.find(a => a.id === alertId)?.saved ? 'Removed from saved' : 'Added to saved', 'success');
  }, [alerts, showSnackbar]);

  const handleDeleteAlert = useCallback((alertId) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
    showSnackbar('Alert deleted successfully', 'success');
  }, [showSnackbar]);

  const formatSalary = (salary) => {
    return `$${(salary.min / 1000).toFixed(0)}K - $${(salary.max / 1000).toFixed(0)}K`;
  };

  return (
    <GradientBackground>
      <Container maxWidth="xl" sx={{ py: 4 }}>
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

        {/* Hero Header */}
        <GlassCard sx={{ mb: 4, animation: `${fadeInUp} 0.6s ease-out`, overflow: 'visible' }}>
          <CardContent sx={{ p: 5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar
                  sx={{
                    width: 88,
                    height: 88,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    animation: `${pulse} 3s ease-in-out infinite`,
                    boxShadow: '0 8px 32px rgba(102, 126, 234, 0.4)',
                  }}
                >
                  <BellIcon sx={{ fontSize: 48 }} />
                </Avatar>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 900, color: '#1E293B', mb: 1 }}>
                    Smart Job Alerts
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600 }}>
                    IRS-powered job matching • Real-time notifications • Personalized recommendations
                  </Typography>
                </Box>
              </Box>

              <Stack direction="row" spacing={2}>
                <Tooltip title="Notification Settings">
                  <IconButton
                    onClick={() => setSettingsDialogOpen(true)}
                    sx={{
                      bgcolor: 'rgba(102, 126, 234, 0.1)',
                      '&:hover': { bgcolor: 'rgba(102, 126, 234, 0.2)' },
                    }}
                  >
                    <Badge badgeContent={3} color="error">
                      <SettingsIcon />
                    </Badge>
                  </IconButton>
                </Tooltip>
                <Tooltip title="View Notifications">
                  <IconButton
                    onClick={() => setNotificationDrawer(true)}
                    sx={{
                      bgcolor: 'rgba(16, 185, 129, 0.1)',
                      '&:hover': { bgcolor: 'rgba(16, 185, 129, 0.2)' },
                    }}
                  >
                    <Badge badgeContent={statistics.totalMatches} color="error">
                      <NotificationsIcon />
                    </Badge>
                  </IconButton>
                </Tooltip>
                <PremiumButton
                  variant="primary"
                  startIcon={<AddIcon />}
                  onClick={() => setCreateDialogOpen(true)}
                >
                  Create Alert
                </PremiumButton>
              </Stack>
            </Box>
          </CardContent>
        </GlassCard>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { 
              label: 'Active Alerts', 
              value: statistics.active, 
              icon: <AlertIcon />, 
              gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              trend: '+3',
            },
            { 
              label: 'New Matches', 
              value: statistics.totalMatches, 
              icon: <TrendingUpIcon />, 
              gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              trend: '+12',
            },
            { 
              label: 'This Week', 
              value: 47, 
              icon: <ScheduleIcon />, 
              gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
              trend: '+8',
            },
            { 
              label: 'High Priority', 
              value: statistics.highPriority, 
              icon: <Star />, 
              gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
              trend: '+2',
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
                <Box sx={{ position: 'relative', zIndex: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}>
                      {stat.icon}
                    </Avatar>
                    <Chip
                      label={stat.trend}
                      size="small"
                      sx={{
                        bgcolor: 'rgba(255,255,255,0.2)',
                        color: '#fff',
                        fontWeight: 700,
                      }}
                    />
                  </Box>
                  <Typography variant="h2" sx={{ fontWeight: 900, mb: 0.5 }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.95, fontWeight: 500 }}>
                    {stat.label}
                  </Typography>
                </Box>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* Search & Filter Bar */}
        <GlassCard sx={{ mb: 4 }}>
          <CardContent sx={{ p: 3 }}>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center">
              <TextField
                fullWidth
                placeholder="Search alerts, companies, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                    bgcolor: 'rgba(255, 255, 255, 0.8)',
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#667eea' }} />
                    </InputAdornment>
                  ),
                }}
              />

              <Stack direction="row" spacing={1}>
                <Button
                  variant="outlined"
                  startIcon={<FilterList />}
                  sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600, whiteSpace: 'nowrap' }}
                >
                  Filters
                </Button>

                <ToggleButtonGroup
                  value={viewMode}
                  exclusive
                  onChange={(e, newMode) => newMode && setViewMode(newMode)}
                  size="small"
                >
                  <ToggleButton value="grid">Grid</ToggleButton>
                  <ToggleButton value="list">List</ToggleButton>
                </ToggleButtonGroup>
              </Stack>
            </Stack>

            {/* Filter Chips */}
            <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: 'wrap', gap: 1 }}>
              {['all', 'active', 'paused'].map((status) => (
                <Chip
                  key={status}
                  label={status.charAt(0).toUpperCase() + status.slice(1)}
                  onClick={() => setFilterStatus(status)}
                  color={filterStatus === status ? 'primary' : 'default'}
                  sx={{ textTransform: 'capitalize', fontWeight: 600 }}
                />
              ))}
            </Stack>
          </CardContent>
        </GlassCard>

        {/* Tabs */}
        <GlassCard sx={{ mb: 4 }}>
          <Tabs
            value={selectedTab}
            onChange={(e, newValue) => setSelectedTab(newValue)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              px: 2,
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 700,
                fontSize: '1rem',
              },
            }}
          >
            <Tab label={`My Alerts (${statistics.active})`} />
            <Tab label={`Matches (${statistics.totalMatches})`} />
            <Tab label="Recommendations" />
            <Tab label="Saved Jobs" />
          </Tabs>
        </GlassCard>

        {/* Alert Content */}
        {selectedTab === 0 && (
          <Grid container spacing={3}>
            {filteredAlerts.length === 0 ? (
              <Grid item xs={12}>
                <Paper
                  sx={{
                    p: 8,
                    textAlign: 'center',
                    borderRadius: 3,
                    border: '2px dashed #E5E7EB',
                    bgcolor: '#fff',
                  }}
                >
                  <Avatar
                    sx={{
                      width: 100,
                      height: 100,
                      mx: 'auto',
                      mb: 2,
                      bgcolor: 'rgba(102, 126, 234, 0.1)',
                    }}
                  >
                    <BellIcon sx={{ fontSize: 48, color: '#667eea' }} />
                  </Avatar>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                    No Alerts Found
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Create your first job alert to start receiving notifications
                  </Typography>
                  <PremiumButton startIcon={<AddIcon />} onClick={() => setCreateDialogOpen(true)}>
                    Create Your First Alert
                  </PremiumButton>
                </Paper>
              </Grid>
            ) : (
              filteredAlerts.map((alert, index) => (
                <Grid item xs={12} lg={6} key={alert.id}>
                  <AlertCard
                    selected={selectedAlert?.id === alert.id}
                    onClick={() => setSelectedAlert(alert)}
                    sx={{
                      animation: `${fadeInUp} 0.6s ease-out ${index * 0.1}s`,
                      animationFillMode: 'both',
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      {/* Header */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 3 }}>
                        <Box sx={{ display: 'flex', gap: 2, flex: 1 }}>
                          <Avatar
                            sx={{
                              width: 72,
                              height: 72,
                              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              fontSize: '2rem',
                              fontWeight: 900,
                              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                            }}
                          >
                            {alert.company.charAt(0)}
                          </Avatar>
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1E293B', mb: 0.5 }}>
                              {alert.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mb: 1 }}>
                              {alert.company}
                            </Typography>
                            <Stack direction="row" spacing={1}>
                              <Chip
                                label={alert.active ? 'Active' : 'Paused'}
                                size="small"
                                color={alert.active ? 'success' : 'default'}
                                sx={{ fontWeight: 700 }}
                              />
                              {alert.priority === 'high' && (
                                <Chip
                                  icon={<Star sx={{ fontSize: 16 }} />}
                                  label="High Priority"
                                  size="small"
                                  sx={{
                                    bgcolor: '#FEF3C7',
                                    color: '#92400E',
                                    fontWeight: 700,
                                  }}
                                />
                              )}
                            </Stack>
                          </Box>
                        </Box>

                        <Stack direction="row" spacing={0.5}>
                          <Tooltip title={alert.saved ? 'Remove from saved' : 'Save alert'}>
                            <IconButton
                              size="small"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSaveAlert(alert.id);
                              }}
                              sx={{ color: alert.saved ? '#F59E0B' : 'text.secondary' }}
                            >
                              {alert.saved ? <Bookmark /> : <BookmarkBorder />}
                            </IconButton>
                          </Tooltip>
                          <IconButton
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              setAnchorEl(e.currentTarget);
                              setSelectedAlert(alert);
                            }}
                          >
                            <MoreVert />
                          </IconButton>
                        </Stack>
                      </Box>

                      {/* Details */}
                      <Stack spacing={2} sx={{ mb: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LocationIcon sx={{ fontSize: 18, color: '#667eea' }} />
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#64748B' }}>
                            {alert.locations.join(', ')}
                          </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <SalaryIcon sx={{ fontSize: 18, color: '#10B981' }} />
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#64748B' }}>
                            {formatSalary(alert.salary)}
                          </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <NotificationsIcon sx={{ fontSize: 18, color: '#F59E0B' }} />
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#64748B', textTransform: 'capitalize' }}>
                            {alert.frequency} notifications
                          </Typography>
                        </Box>
                      </Stack>

                      {/* Keywords */}
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: '#64748B', mb: 1, display: 'block' }}>
                          KEYWORDS
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                          {alert.keywords.map((keyword, idx) => (
                            <Chip
                              key={idx}
                              label={keyword}
                              size="small"
                              sx={{
                                bgcolor: '#EEF2FF',
                                color: '#667eea',
                                fontWeight: 600,
                                fontSize: '0.75rem',
                                border: '1px solid #C7D2FE',
                              }}
                            />
                          ))}
                        </Box>
                      </Box>

                      <Divider sx={{ mb: 3 }} />

                      {/* Footer */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Paper
                          sx={{
                            px: 3,
                            py: 1.5,
                            borderRadius: 2,
                            bgcolor: alert.matches > 10 ? '#DCFCE7' : '#FEF3C7',
                            border: `2px solid ${alert.matches > 10 ? '#86EFAC' : '#FDE68A'}`,
                          }}
                        >
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: 900,
                              color: alert.matches > 10 ? '#166534' : '#92400E',
                            }}
                          >
                            {alert.matches}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              fontWeight: 600,
                              color: alert.matches > 10 ? '#166534' : '#92400E',
                            }}
                          >
                            New Matches
                          </Typography>
                        </Paper>

                        <Stack direction="row" spacing={1}>
                          <PremiumButton
                            variant={alert.active ? 'warning' : 'success'}
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleAlert(alert.id);
                            }}
                            sx={{ px: 3, py: 1 }}
                          >
                            {alert.active ? 'Pause' : 'Activate'}
                          </PremiumButton>
                          <Button
                            variant="outlined"
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDetailsDialogOpen(true);
                            }}
                            sx={{
                              borderRadius: 2,
                              textTransform: 'none',
                              fontWeight: 600,
                            }}
                          >
                            View Matches
                          </Button>
                        </Stack>
                      </Box>

                      {/* Last Alert Time */}
                      <Typography
                        variant="caption"
                        sx={{
                          display: 'block',
                          textAlign: 'right',
                          color: '#9CA3AF',
                          mt: 2,
                        }}
                      >
                        Last alert: {alert.lastAlert}
                      </Typography>
                    </CardContent>
                  </AlertCard>
                </Grid>
              ))
            )}
          </Grid>
        )}

        {/* Recommendations Tab */}
        {selectedTab === 2 && (
          <Box>
            <Paper sx={{ p: 3, mb: 3, borderRadius: 3, bgcolor: '#fff' }}>
              <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                <Avatar sx={{ bgcolor: '#667eea', width: 56, height: 56 }}>
                  <AutoAwesome />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>
                    IRS-Powered Recommendations
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Jobs matched to your profile and preferences
                  </Typography>
                </Box>
              </Stack>
            </Paper>

            <Grid container spacing={3}>
              {mockRecommendations.map((job, index) => (
                <Grid item xs={12} md={6} lg={4} key={job.id}>
                  <GlassCard
                    sx={{
                      animation: `${fadeInUp} 0.6s ease-out ${index * 0.1}s`,
                      animationFillMode: 'both',
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Avatar src={job.logo} sx={{ width: 64, height: 64 }} />
                        <Paper
                          sx={{
                            px: 2,
                            py: 1,
                            borderRadius: 2,
                            bgcolor: '#DCFCE7',
                            border: '2px solid #86EFAC',
                          }}
                        >
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 900, color: '#166534' }}
                          >
                            {job.matchScore}%
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ fontWeight: 600, color: '#166534' }}
                          >
                            Match
                          </Typography>
                        </Paper>
                      </Box>

                      <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
                        {job.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {job.company}
                      </Typography>

                      <Stack spacing={1} sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LocationIcon sx={{ fontSize: 16, color: '#667eea' }} />
                          <Typography variant="body2">{job.location}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <SalaryIcon sx={{ fontSize: 16, color: '#10B981' }} />
                          <Typography variant="body2">{job.salary}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CalendarToday sx={{ fontSize: 16, color: '#F59E0B' }} />
                          <Typography variant="body2">Posted {job.postedDate}</Typography>
                        </Box>
                      </Stack>

                      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 2 }}>
                        {job.tags.map((tag, idx) => (
                          <Chip key={idx} label={tag} size="small" />
                        ))}
                      </Box>

                      <Divider sx={{ my: 2 }} />

                      <Stack direction="row" spacing={1}>
                        <PremiumButton variant="primary" fullWidth size="small">
                          Apply Now
                        </PremiumButton>
                        <IconButton
                          sx={{
                            border: '1px solid #E5E7EB',
                            borderRadius: 2,
                          }}
                        >
                          <BookmarkBorder />
                        </IconButton>
                      </Stack>
                    </CardContent>
                  </GlassCard>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Settings Dialog */}
        <Dialog
          open={settingsDialogOpen}
          onClose={() => setSettingsDialogOpen(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          <DialogTitle>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: '#667eea' }}>
                  <SettingsIcon />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    Notification Settings
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manage your alert preferences
                  </Typography>
                </Box>
              </Box>
              <IconButton onClick={() => setSettingsDialogOpen(false)}>
                <Close />
              </IconButton>
            </Box>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 2 }}>
              {/* Notification Channels */}
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2 }}>
                  Notification Channels
                </Typography>
                <Grid container spacing={2}>
                  {[
                    { label: 'Email Notifications', state: emailNotifications, setState: setEmailNotifications, icon: <Email />, color: '#3B82F6' },
                    { label: 'Push Notifications', state: pushNotifications, setState: setPushNotifications, icon: <PhoneAndroid />, color: '#10B981' },
                    { label: 'SMS Alerts', state: smsNotifications, setState: setSmsNotifications, icon: <Sms />, color: '#F59E0B' },
                    { label: 'Desktop Notifications', state: desktopNotifications, setState: setDesktopNotifications, icon: <DesktopWindows />, color: '#8B5CF6' },
                  ].map((item, idx) => (
                    <Grid item xs={12} md={6} key={idx}>
                      <Paper
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          border: '1px solid #E5E7EB',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            borderColor: item.color,
                            boxShadow: `0 4px 12px ${item.color}20`,
                          },
                        }}
                      >
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Avatar sx={{ bgcolor: `${item.color}20`, color: item.color }}>
                            {item.icon}
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <FormControlLabel
                              control={
                                <Switch
                                  checked={item.state}
                                  onChange={(e) => item.setState(e.target.checked)}
                                  sx={{
                                    '& .MuiSwitch-switchBase.Mui-checked': {
                                      color: item.color,
                                    },
                                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                                      backgroundColor: item.color,
                                    },
                                  }}
                                />
                              }
                              label={
                                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                  {item.label}
                                </Typography>
                              }
                            />
                          </Box>
                        </Stack>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* Frequency Settings */}
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2 }}>
                  Alert Frequency
                </Typography>
                <FormGroup>
                  {[
                    { label: 'Instant Alerts', state: instantAlerts, setState: setInstantAlerts, desc: 'Get notified immediately when new jobs match' },
                    { label: 'Daily Digest', state: dailyDigest, setState: setDailyDigest, desc: 'Receive a summary email once per day' },
                    { label: 'Weekly Report', state: weeklyReport, setState: setWeeklyReport, desc: 'Get a comprehensive weekly overview' },
                  ].map((item, idx) => (
                    <Paper
                      key={idx}
                      sx={{
                        p: 2,
                        mb: 1.5,
                        borderRadius: 2,
                        border: '1px solid #E5E7EB',
                      }}
                    >
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={item.state}
                            onChange={(e) => item.setState(e.target.checked)}
                          />
                        }
                        label={
                          <Box>
                            <Typography variant="body1" sx={{ fontWeight: 700 }}>
                              {item.label}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {item.desc}
                            </Typography>
                          </Box>
                        }
                      />
                    </Paper>
                  ))}
                </FormGroup>
              </Box>
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setSettingsDialogOpen(false)}>Cancel</Button>
            <PremiumButton onClick={() => {
              showSnackbar('Settings saved successfully', 'success');
              setSettingsDialogOpen(false);
            }}>
              Save Settings
            </PremiumButton>
          </DialogActions>
        </Dialog>

        {/* Action Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          PaperProps={{
            sx: { borderRadius: 2, minWidth: 200 },
          }}
        >
          <MenuItem onClick={() => {
            setDetailsDialogOpen(true);
            setAnchorEl(null);
          }}>
            <ListItemIcon><Visibility /></ListItemIcon>
            <ListItemText>View Details</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => {
            setCreateDialogOpen(true);
            setAnchorEl(null);
          }}>
            <ListItemIcon><Edit /></ListItemIcon>
            <ListItemText>Edit Alert</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => {
            if (selectedAlert) handleDeleteAlert(selectedAlert.id);
            setAnchorEl(null);
          }}>
            <ListItemIcon><DeleteIcon color="error" /></ListItemIcon>
            <ListItemText sx={{ color: 'error.main' }}>Delete Alert</ListItemText>
          </MenuItem>
        </Menu>

        {/* Speed Dial */}
        <SpeedDial
          ariaLabel="Quick Actions"
          sx={{ position: 'fixed', bottom: 24, right: 24 }}
          icon={<SpeedDialIcon />}
        >
          <SpeedDialAction
            icon={<AddIcon />}
            tooltipTitle="Create Alert"
            onClick={() => setCreateDialogOpen(true)}
          />
          <SpeedDialAction
            icon={<SettingsIcon />}
            tooltipTitle="Settings"
            onClick={() => setSettingsDialogOpen(true)}
          />
          <SpeedDialAction
            icon={<Download />}
            tooltipTitle="Export"
            onClick={() => showSnackbar('Exporting data...', 'info')}
          />
        </SpeedDial>
      </Container>
    </GradientBackground>
  );
}