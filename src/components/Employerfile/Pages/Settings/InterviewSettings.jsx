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
  Chip,
  TextField,
  InputAdornment,
  Divider,
  Alert,
  AlertTitle,
  Tooltip,
  CircularProgress,
  Breadcrumbs,
  Link,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  CardActions,
  Switch,
  FormControlLabel,
  Slider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  AvatarGroup,
  Badge,
  Tab,
  Tabs,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  RadioGroup,
  Radio,
  Checkbox,
  FormGroup,
  Snackbar,
  Menu,
  ListItemButton,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Save,
  Edit,
  Delete,
  Add,
  Close,
  Schedule,
  Timer,
  Notifications,
  Email,
  VideoCall,
  Phone,
  Business,
  Person,
  Group,
  CheckCircle,
  Info,
  Warning,
  Refresh,
  Settings,
  Star,
  Assessment,
  RateReview,
  Event,
  AccessTime,
  CalendarToday,
  Alarm,
  PhoneAndroid,
  DesktopMac,
  PeopleAlt,
  Description,
  FormatListNumbered,
  Category,
  Code,
  Psychology,
  Work,
  School,
  AutoAwesome,
  CameraAlt,
  IntegrationInstructions,
  ContentCopy,
  Check,
  ExpandMore,
  TrendingUp,
  Speed,
  EmojiEvents,
  ThumbUp,
  Language,
  LocationOn,
  AttachMoney,
  LocalOffer,
  Timeline,
  DashboardCustomize,
  Verified,
  SecurityOutlined,
  NotificationsActive,
  DoneAll,
  FiberManualRecord,
  PlayArrow,
  Pause,
  Stop,
  SmartToy,
  Lightbulb,
  TipsAndUpdates,
  Celebration,
  MoreVert,
  ArrowForward,
  CompareArrows,
  QueryStats,
  Message,
  Visibility,
  Help,
} from '@mui/icons-material';

// ============================================================================
// ANIMATIONS
// ============================================================================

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

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const scaleIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
`;

// ============================================================================
// STYLED COMPONENTS
// ============================================================================

const PageContainer = styled(Box)(({ theme }) => ({
  background: '#f8f9fa',
  minHeight: '100vh',
  padding: theme.spacing(4, 0),
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: '20px',
  padding: theme.spacing(4),
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#fff',
  marginBottom: theme.spacing(4),
  animation: `${fadeIn} 0.6s ease-out`,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
    borderRadius: '50%',
    transform: 'translate(30%, -30%)',
  },
}));

const StyledCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  animation: `${fadeIn} 0.6s ease-out`,
  border: '1px solid #e5e7eb',
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
    transform: 'translateY(-2px)',
  },
}));

const TemplateCard = styled(Card)(({ theme, featured }) => ({
  borderRadius: '16px',
  border: '2px solid',
  borderColor: featured ? '#667eea' : '#e5e7eb',
  background: featured ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)' : '#fff',
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'visible',
  '&:hover': {
    transform: 'translateY(-6px)',
    boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
    borderColor: '#667eea',
  },
}));

const StatsCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(3),
  border: '1px solid #e5e7eb',
  background: '#fff',
  transition: 'all 0.3s ease',
  animation: `${scaleIn} 0.5s ease-out`,
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
    borderColor: '#667eea',
  },
}));

const IconBox = styled(Box)(({ bgcolor }) => ({
  width: 48,
  height: 48,
  borderRadius: '12px',
  background: bgcolor || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fff',
  boxShadow: `0 4px 12px ${alpha('#667eea', 0.25)}`,
  transition: 'all 0.3s ease',
}));

const PrimaryButton = styled(Button)(({ theme }) => ({
  borderRadius: '12px',
  padding: '12px 28px',
  fontWeight: 600,
  textTransform: 'none',
  fontSize: '0.95rem',
  background: '#667eea',
  color: '#fff',
  '&:hover': {
    background: '#5568d3',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
  },
}));

const TimeSlotChip = styled(Chip)(({ selected }) => ({
  borderRadius: '10px',
  fontWeight: 600,
  transition: 'all 0.3s ease',
  ...(selected && {
    background: '#667eea',
    color: '#fff',
    '& .MuiChip-deleteIcon': {
      color: '#fff',
    },
  }),
}));

const TabsContainer = styled(Box)(({ theme }) => ({
  borderBottom: '2px solid #e5e7eb',
  marginBottom: theme.spacing(3),
  '& .MuiTab-root': {
    fontWeight: 600,
    textTransform: 'none',
    fontSize: '0.95rem',
    minHeight: '56px',
    color: '#6b7280',
    '&.Mui-selected': {
      color: '#667eea',
    },
  },
  '& .MuiTabs-indicator': {
    height: '3px',
    borderRadius: '3px 3px 0 0',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
  },
}));

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const InterviewSettings = () => {
  // ============================================================================
  // STATE MANAGEMENT
  // ============================================================================

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [templateDialog, setTemplateDialog] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [anchorEl, setAnchorEl] = useState(null);

  // Interview Settings State
  const [settings, setSettings] = useState({
    // Scheduling Preferences
    scheduling: {
      workingHours: {
        start: '09:00',
        end: '18:00',
      },
      workingDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
      bufferTime: 15,
      advanceBooking: 48,
      cancellationNotice: 24,
      timezone: 'America/New_York',
      allowWeekendInterviews: false,
      maxInterviewsPerDay: 4,
      autoScheduling: true,
    },

    // Default Durations
    defaultDurations: {
      phone: 30,
      video: 60,
      onsite: 90,
      technical: 90,
      behavioral: 60,
      final: 45,
      panel: 120,
      coding: 90,
    },

    // Notifications
    notifications: {
      interviewerReminders: true,
      candidateReminders: true,
      reminderTiming: [24, 2, 0.5],
      emailNotifications: true,
      smsNotifications: true,
      calendarInvites: true,
      slackNotifications: false,
      reminderCustomization: {
        candidate24h: true,
        candidate2h: true,
        candidate30m: true,
        interviewer24h: true,
        interviewer1h: true,
      },
    },

    // Feedback Requirements
    feedback: {
      requiredAfterInterview: true,
      feedbackDeadline: 24,
      scoreRequired: true,
      notesRequired: true,
      minimumNoteLength: 100,
      anonymousFeedback: false,
      peerReview: true,
      videoRecordingReview: false,
      aiInsights: true,
    },

    // Video Interview Settings
    videoSettings: {
      platform: 'zoom',
      autoGenerateLinks: true,
      recordingEnabled: false,
      waitingRoomEnabled: true,
      requirePassword: true,
      coHostEnabled: false,
      allowScreenShare: true,
      allowChat: true,
      muteOnEntry: false,
      virtualBackgrounds: true,
    },

    // Scoring System
    scoring: {
      enabled: true,
      scale: 5,
      criteria: [
        { name: 'Technical Skills', weight: 30 },
        { name: 'Communication', weight: 20 },
        { name: 'Problem Solving', weight: 25 },
        { name: 'Cultural Fit', weight: 15 },
        { name: 'Experience', weight: 10 },
      ],
      passingScore: 3,
      weightedScoring: true,
      compareWithBenchmark: true,
    },

    // Advanced Features
    advanced: {
      aiScheduling: true,
      candidateExperienceTracking: true,
      interviewerLoadBalancing: true,
      biasDetection: true,
      diversityTracking: true,
      customEmailTemplates: false,
      integrations: {
        googleCalendar: true,
        outlook: false,
        slack: true,
        zoom: true,
        teams: false,
      },
    },
  });

  // Round Templates
  const [roundTemplates, setRoundTemplates] = useState([
    {
      id: 1,
      name: 'Phone Screening',
      type: 'phone',
      duration: 30,
      description: 'Initial phone screening to assess basic qualifications and cultural fit',
      icon: 'phone',
      interviewers: 1,
      scoreWeight: 15,
      color: '#3b82f6',
      isActive: true,
      competencies: ['Communication', 'Experience'],
      suggestedQuestions: 12,
    },
    {
      id: 2,
      name: 'Technical Assessment',
      type: 'technical',
      duration: 90,
      description: 'Deep technical evaluation with live coding and system design',
      icon: 'code',
      interviewers: 2,
      scoreWeight: 35,
      color: '#8b5cf6',
      isActive: true,
      competencies: ['Technical Skills', 'Problem Solving'],
      suggestedQuestions: 24,
    },
    {
      id: 3,
      name: 'Behavioral Interview',
      type: 'behavioral',
      duration: 60,
      description: 'STAR-method based assessment of soft skills and leadership',
      icon: 'psychology',
      interviewers: 1,
      scoreWeight: 25,
      color: '#10b981',
      isActive: true,
      competencies: ['Communication', 'Cultural Fit', 'Leadership'],
      suggestedQuestions: 18,
    },
    {
      id: 4,
      name: 'System Design',
      type: 'technical',
      duration: 60,
      description: 'Architecture and scalability discussion for senior roles',
      icon: 'work',
      interviewers: 2,
      scoreWeight: 20,
      color: '#f59e0b',
      isActive: true,
      competencies: ['Technical Skills', 'Problem Solving'],
      suggestedQuestions: 15,
    },
    {
      id: 5,
      name: 'Final Round',
      type: 'final',
      duration: 45,
      description: 'Executive interview focusing on vision and long-term fit',
      icon: 'star',
      interviewers: 2,
      scoreWeight: 25,
      color: '#ef4444',
      isActive: true,
      competencies: ['Cultural Fit', 'Experience', 'Vision'],
      suggestedQuestions: 10,
    },
    {
      id: 6,
      name: 'Panel Interview',
      type: 'panel',
      duration: 120,
      description: 'Group interview with multiple stakeholders',
      icon: 'group',
      interviewers: 4,
      scoreWeight: 30,
      color: '#6366f1',
      isActive: false,
      competencies: ['All Competencies'],
      suggestedQuestions: 20,
    },
  ]);

  // ============================================================================
  // CONSTANTS
  // ============================================================================

  const workingDays = [
    { value: 'monday', label: 'Mon', fullLabel: 'Monday' },
    { value: 'tuesday', label: 'Tue', fullLabel: 'Tuesday' },
    { value: 'wednesday', label: 'Wed', fullLabel: 'Wednesday' },
    { value: 'thursday', label: 'Thu', fullLabel: 'Thursday' },
    { value: 'friday', label: 'Fri', fullLabel: 'Friday' },
    { value: 'saturday', label: 'Sat', fullLabel: 'Saturday' },
    { value: 'sunday', label: 'Sun', fullLabel: 'Sunday' },
  ];

  const videoPlatforms = [
    { value: 'zoom', label: 'Zoom', icon: <VideoCall />, color: '#2d8cff' },
    { value: 'teams', label: 'Microsoft Teams', icon: <DesktopMac />, color: '#464eb8' },
    { value: 'meet', label: 'Google Meet', icon: <VideoCall />, color: '#00897b' },
    { value: 'webex', label: 'Cisco Webex', icon: <VideoCall />, color: '#00bceb' },
    { value: 'custom', label: 'Custom Link', icon: <IntegrationInstructions />, color: '#6b7280' },
  ];

  const timezones = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'Europe/London', label: 'London (GMT)' },
    { value: 'Asia/Kolkata', label: 'India (IST)' },
  ];

  const reminderOptions = [
    { value: 168, label: '1 week before' },
    { value: 72, label: '3 days before' },
    { value: 24, label: '24 hours before' },
    { value: 2, label: '2 hours before' },
    { value: 1, label: '1 hour before' },
    { value: 0.5, label: '30 minutes before' },
  ];

  // ============================================================================
  // EFFECTS
  // ============================================================================

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 800);
  }, []);

  // ============================================================================
  // HANDLERS
  // ============================================================================

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      showSnackbar('Interview settings saved successfully!', 'success');
    }, 1500);
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleMenuOpen = (event, template) => {
    setAnchorEl(event.currentTarget);
    setSelectedTemplate(template);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedTemplate(null);
  };

  const toggleWorkingDay = (day) => {
    const days = settings.scheduling.workingDays;
    if (days.includes(day)) {
      setSettings({
        ...settings,
        scheduling: {
          ...settings.scheduling,
          workingDays: days.filter(d => d !== day),
        },
      });
    } else {
      setSettings({
        ...settings,
        scheduling: {
          ...settings.scheduling,
          workingDays: [...days, day],
        },
      });
    }
  };

  const getInterviewIcon = (iconType) => {
    const icons = {
      phone: <Phone />,
      video: <VideoCall />,
      code: <Code />,
      psychology: <Psychology />,
      star: <Star />,
      business: <Business />,
      work: <Work />,
      group: <Group />,
    };
    return icons[iconType] || <Schedule />;
  };

  const toggleTemplateStatus = (id) => {
    setRoundTemplates(roundTemplates.map(t => 
      t.id === id ? { ...t, isActive: !t.isActive } : t
    ));
  };

  const duplicateTemplate = (template) => {
    const newTemplate = {
      ...template,
      id: Date.now(),
      name: `${template.name} (Copy)`,
    };
    setRoundTemplates([...roundTemplates, newTemplate]);
    showSnackbar('Template duplicated successfully!', 'success');
    handleMenuClose();
  };

  const deleteTemplate = (id) => {
    setRoundTemplates(roundTemplates.filter(t => t.id !== id));
    showSnackbar('Template deleted successfully!', 'success');
    handleMenuClose();
  };

  // ============================================================================
  // COMPUTED VALUES
  // ============================================================================

  const activeTemplatesCount = roundTemplates.filter(t => t.isActive).length;
  const totalInterviewTime = roundTemplates
    .filter(t => t.isActive)
    .reduce((sum, t) => sum + t.duration, 0);
  const averageScoreWeight = roundTemplates
    .filter(t => t.isActive)
    .reduce((sum, t) => sum + t.scoreWeight, 0) / activeTemplatesCount;

  // ============================================================================
  // RENDER: LOADING STATE
  // ============================================================================

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          background: '#f8f9fa',
        }}
      >
        <Stack spacing={3} alignItems="center">
          <Box sx={{ position: 'relative' }}>
            <CircularProgress size={60} thickness={4} sx={{ color: '#667eea' }} />
            <Box
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                fontSize: '24px',
              }}
            >
              ⚙️
            </Box>
          </Box>
          <Typography variant="h6" sx={{ color: '#374151', fontWeight: 600 }}>
            Loading Interview Settings...
          </Typography>
        </Stack>
      </Box>
    );
  }

  // ============================================================================
  // RENDER: MAIN COMPONENT
  // ============================================================================

  return (
    <PageContainer>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Box sx={{ mb: 3, animation: `${slideIn} 0.5s ease-out` }}>
          <Breadcrumbs sx={{ '& .MuiBreadcrumbs-separator': { color: '#9ca3af' } }}>
            <Link href="/dashboard" underline="hover" sx={{ color: '#6b7280', '&:hover': { color: '#667eea' } }}>
              Dashboard
            </Link>
            <Link href="/settings" underline="hover" sx={{ color: '#6b7280', '&:hover': { color: '#667eea' } }}>
              Settings
            </Link>
            <Typography sx={{ color: '#111827', fontWeight: 600 }}>
              Interview Settings
            </Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard elevation={0}>
          <Grid container spacing={3} alignItems="center" sx={{ position: 'relative', zIndex: 1 }}>
            <Grid item xs={12} md={8}>
              <Stack spacing={2.5}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <IconBox bgcolor="rgba(255,255,255,0.2)">
                    <Settings sx={{ fontSize: 28 }} />
                  </IconBox>
                  <Box>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: 0.5 }}>
                      Interview Settings
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.95 }}>
                      Configure scheduling, notifications, feedback, and interview preferences
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={1.5} flexWrap="wrap">
                  <Chip
                    icon={<CheckCircle sx={{ color: '#fff !important' }} />}
                    label={`${activeTemplatesCount} Active Templates`}
                    sx={{ background: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }}
                  />
                  <Chip
                    icon={<Timer sx={{ color: '#fff !important' }} />}
                    label={`${totalInterviewTime} min total`}
                    sx={{ background: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }}
                  />
                  <Chip
                    icon={<TrendingUp sx={{ color: '#fff !important' }} />}
                    label="AI Enabled"
                    sx={{ background: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }}
                  />
                </Stack>
              </Stack>
            </Grid>

            <Grid item xs={12} md={4}>
              <Stack spacing={2}>
                <PrimaryButton
                  fullWidth
                  size="large"
                  startIcon={saving ? <CircularProgress size={20} sx={{ color: '#fff' }} /> : <Save />}
                  onClick={handleSave}
                  disabled={saving}
                  sx={{
                    background: '#fff',
                    color: '#667eea',
                    '&:hover': {
                      background: 'rgba(255,255,255,0.95)',
                      color: '#667eea',
                    },
                  }}
                >
                  {saving ? 'Saving Changes...' : 'Save All Changes'}
                </PrimaryButton>
                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  startIcon={<Refresh />}
                  onClick={() => window.location.reload()}
                  sx={{
                    borderColor: 'rgba(255,255,255,0.4)',
                    color: '#fff',
                    borderRadius: '12px',
                    fontWeight: 600,
                    '&:hover': {
                      borderColor: '#fff',
                      background: 'rgba(255,255,255,0.1)',
                    },
                  }}
                >
                  Reset to Defaults
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </HeaderCard>

        {/* Stats Overview */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatsCard elevation={0}>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <IconBox bgcolor="linear-gradient(135deg, #10b981 0%, #059669 100%)">
                    <EmojiEvents />
                  </IconBox>
                  <Chip 
                    label="Active" 
                    size="small" 
                    sx={{ 
                      background: '#d1fae5',
                      color: '#065f46',
                      fontWeight: 600,
                    }} 
                  />
                </Stack>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 700, color: '#111827', mb: 0.5 }}>
                    {activeTemplatesCount}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Templates
                  </Typography>
                </Box>
              </Stack>
            </StatsCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatsCard elevation={0}>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <IconBox bgcolor="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)">
                    <Timer />
                  </IconBox>
                  <Chip 
                    label="Total" 
                    size="small" 
                    sx={{ 
                      background: '#dbeafe',
                      color: '#1e40af',
                      fontWeight: 600,
                    }} 
                  />
                </Stack>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 700, color: '#111827', mb: 0.5 }}>
                    {Math.round(totalInterviewTime / 60)}h
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Interview Time
                  </Typography>
                </Box>
              </Stack>
            </StatsCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatsCard elevation={0}>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <IconBox bgcolor="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)">
                    <QueryStats />
                  </IconBox>
                  <Chip 
                    label="Avg" 
                    size="small" 
                    sx={{ 
                      background: '#fef3c7',
                      color: '#92400e',
                      fontWeight: 600,
                    }} 
                  />
                </Stack>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 700, color: '#111827', mb: 0.5 }}>
                    {averageScoreWeight.toFixed(0)}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Score Weight
                  </Typography>
                </Box>
              </Stack>
            </StatsCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatsCard elevation={0}>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <IconBox bgcolor="linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)">
                    <SmartToy />
                  </IconBox>
                  <Chip 
                    label="AI" 
                    size="small" 
                    sx={{ 
                      background: '#ede9fe',
                      color: '#5b21b6',
                      fontWeight: 600,
                    }} 
                  />
                </Stack>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 700, color: '#111827', mb: 0.5 }}>
                    98%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Accuracy Rate
                  </Typography>
                </Box>
              </Stack>
            </StatsCard>
          </Grid>
        </Grid>

        {/* Tabs Navigation */}
        <TabsContainer>
          <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable" scrollButtons="auto">
            <Tab icon={<Schedule />} iconPosition="start" label="Scheduling" />
            <Tab icon={<NotificationsActive />} iconPosition="start" label="Notifications" />
            <Tab icon={<VideoCall />} iconPosition="start" label="Video Settings" />
            <Tab icon={<Assessment />} iconPosition="start" label="Scoring & Feedback" />
            <Tab icon={<FormatListNumbered />} iconPosition="start" label="Templates" />
            <Tab icon={<AutoAwesome />} iconPosition="start" label="Advanced" />
          </Tabs>
        </TabsContainer>

        {/* Tab Content */}
        <Box sx={{ mb: 4 }}>
          {/* Tab 0: Scheduling */}
          {activeTab === 0 && (
            <Grid container spacing={3}>
              <Grid item xs={12} lg={8}>
                {/* Working Hours */}
                <StyledCard>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                    <IconBox bgcolor="linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
                      <AccessTime />
                    </IconBox>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                        Working Hours
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Define your available interview time slots
                      </Typography>
                    </Box>
                  </Stack>

                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Start Time"
                        type="time"
                        value={settings.scheduling.workingHours.start}
                        onChange={(e) => setSettings({
                          ...settings,
                          scheduling: {
                            ...settings.scheduling,
                            workingHours: {
                              ...settings.scheduling.workingHours,
                              start: e.target.value,
                            },
                          },
                        })}
                        InputLabelProps={{ shrink: true }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <AccessTime sx={{ color: '#667eea' }} />
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '12px',
                            '&.Mui-focused fieldset': {
                              borderColor: '#667eea',
                              borderWidth: '2px',
                            },
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="End Time"
                        type="time"
                        value={settings.scheduling.workingHours.end}
                        onChange={(e) => setSettings({
                          ...settings,
                          scheduling: {
                            ...settings.scheduling,
                            workingHours: {
                              ...settings.scheduling.workingHours,
                              end: e.target.value,
                            },
                          },
                        })}
                        InputLabelProps={{ shrink: true }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <AccessTime sx={{ color: '#667eea' }} />
                            </InputAdornment>
                          ),
                        }}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '12px',
                            '&.Mui-focused fieldset': {
                              borderColor: '#667eea',
                              borderWidth: '2px',
                            },
                          },
                        }}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <FormControl fullWidth>
                        <InputLabel>Timezone</InputLabel>
                        <Select
                          value={settings.scheduling.timezone}
                          label="Timezone"
                          onChange={(e) => setSettings({
                            ...settings,
                            scheduling: { ...settings.scheduling, timezone: e.target.value },
                          })}
                          sx={{
                            borderRadius: '12px',
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#667eea',
                              borderWidth: '2px',
                            },
                          }}
                        >
                          {timezones.map((tz) => (
                            <MenuItem key={tz.value} value={tz.value}>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Language sx={{ fontSize: 20, color: '#667eea' }} />
                                <Typography>{tz.label}</Typography>
                              </Stack>
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </StyledCard>

                {/* Working Days */}
                <StyledCard>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                    <IconBox bgcolor="linear-gradient(135deg, #10b981 0%, #059669 100%)">
                      <CalendarToday />
                    </IconBox>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                        Working Days
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Select days available for interviews
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={1.5} flexWrap="wrap" gap={1.5}>
                    {workingDays.map((day) => (
                      <TimeSlotChip
                        key={day.value}
                        label={day.fullLabel}
                        selected={settings.scheduling.workingDays.includes(day.value)}
                        onClick={() => toggleWorkingDay(day.value)}
                        icon={settings.scheduling.workingDays.includes(day.value) ? <CheckCircle /> : undefined}
                        sx={{
                          minWidth: '120px',
                          height: '44px',
                          fontSize: '0.9rem',
                          cursor: 'pointer',
                          border: '2px solid',
                          borderColor: settings.scheduling.workingDays.includes(day.value) ? '#667eea' : '#e5e7eb',
                        }}
                      />
                    ))}
                  </Stack>

                  <Box sx={{ mt: 3 }}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.scheduling.allowWeekendInterviews}
                          onChange={(e) => setSettings({
                            ...settings,
                            scheduling: {
                              ...settings.scheduling,
                              allowWeekendInterviews: e.target.checked,
                            },
                          })}
                          sx={{
                            '& .MuiSwitch-switchBase.Mui-checked': { color: '#667eea' },
                            '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#667eea' },
                          }}
                        />
                      }
                      label={
                        <Typography sx={{ fontWeight: 500 }}>
                          Allow weekend interviews for urgent cases
                        </Typography>
                      }
                    />
                  </Box>
                </StyledCard>

                {/* Buffer and Limits */}
                <StyledCard>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                    <IconBox bgcolor="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)">
                      <Timer />
                    </IconBox>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                        Timing & Limits
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Configure buffer time and scheduling constraints
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack spacing={4}>
                    {/* Buffer Time */}
                    <Box>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#374151' }}>
                          Buffer Time Between Interviews
                        </Typography>
                        <Chip 
                          label={`${settings.scheduling.bufferTime} minutes`} 
                          sx={{ 
                            background: '#667eea',
                            color: '#fff',
                            fontWeight: 600,
                          }}
                        />
                      </Stack>
                      <Slider
                        value={settings.scheduling.bufferTime}
                        onChange={(e, value) => setSettings({
                          ...settings,
                          scheduling: { ...settings.scheduling, bufferTime: value },
                        })}
                        min={0}
                        max={90}
                        step={5}
                        marks={[
                          { value: 0, label: '0m' },
                          { value: 15, label: '15m' },
                          { value: 30, label: '30m' },
                          { value: 45, label: '45m' },
                          { value: 60, label: '60m' },
                          { value: 70, label: '70m' },
                          { value: 80, label: '80m' },
                        ]}
                        valueLabelDisplay="auto"
                        sx={{
                          color: '#667eea',
                          '& .MuiSlider-thumb': {
                            width: 20,
                            height: 20,
                            '&:hover': {
                              boxShadow: '0 0 0 8px rgba(102, 126, 234, 0.16)',
                            },
                          },
                          '& .MuiSlider-track': {
                            height: 6,
                          },
                          '& .MuiSlider-rail': {
                            height: 6,
                            opacity: 0.3,
                          },
                        }}
                      />
                    </Box>

                    {/* Max Interviews Per Day */}
                    <Box>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#374151' }}>
                          Maximum Interviews Per Day
                        </Typography>
                        <Chip 
                          label={`${settings.scheduling.maxInterviewsPerDay} interviews`} 
                          sx={{ 
                            background: '#10b981',
                            color: '#fff',
                            fontWeight: 600,
                          }}
                        />
                      </Stack>
                      <Slider
                        value={settings.scheduling.maxInterviewsPerDay}
                        onChange={(e, value) => setSettings({
                          ...settings,
                          scheduling: { ...settings.scheduling, maxInterviewsPerDay: value },
                        })}
                        min={1}
                        max={30}
                        step={1}
                        marks
                        valueLabelDisplay="auto"
                        sx={{
                          color: '#10b981',
                          '& .MuiSlider-thumb': {
                            width: 20,
                            height: 20,
                          },
                          '& .MuiSlider-track': {
                            height: 6,
                          },
                          '& .MuiSlider-rail': {
                            height: 6,
                            opacity: 0.3,
                          },
                        }}
                      />
                    </Box>

                    {/* Advance Booking & Cancellation */}
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Advance Booking Required"
                          type="number"
                          value={settings.scheduling.advanceBooking}
                          onChange={(e) => setSettings({
                            ...settings,
                            scheduling: {
                              ...settings.scheduling,
                              advanceBooking: parseInt(e.target.value),
                            },
                          })}
                          InputProps={{
                            endAdornment: <InputAdornment position="end">hours</InputAdornment>,
                            startAdornment: (
                              <InputAdornment position="start">
                                <Event sx={{ color: '#667eea' }} />
                              </InputAdornment>
                            ),
                          }}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '12px',
                              '&.Mui-focused fieldset': {
                                borderColor: '#667eea',
                                borderWidth: '2px',
                              },
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Cancellation Notice"
                          type="number"
                          value={settings.scheduling.cancellationNotice}
                          onChange={(e) => setSettings({
                            ...settings,
                            scheduling: {
                              ...settings.scheduling,
                              cancellationNotice: parseInt(e.target.value),
                            },
                          })}
                          InputProps={{
                            endAdornment: <InputAdornment position="end">hours</InputAdornment>,
                            startAdornment: (
                              <InputAdornment position="start">
                                <Alarm sx={{ color: '#ef4444' }} />
                              </InputAdornment>
                            ),
                          }}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '12px',
                              '&.Mui-focused fieldset': {
                                borderColor: '#667eea',
                                borderWidth: '2px',
                              },
                            },
                          }}
                        />
                      </Grid>
                    </Grid>

                    {/* Auto Scheduling */}
                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
                        border: '1px solid rgba(102, 126, 234, 0.2)',
                      }}
                    >
                      <Stack direction="row" spacing={2} alignItems="center">
                        <SmartToy sx={{ color: '#667eea', fontSize: 28 }} />
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                            AI-Powered Auto Scheduling
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Let AI automatically schedule interviews based on availability and preferences
                          </Typography>
                        </Box>
                        <Switch
                          checked={settings.scheduling.autoScheduling}
                          onChange={(e) => setSettings({
                            ...settings,
                            scheduling: {
                              ...settings.scheduling,
                              autoScheduling: e.target.checked,
                            },
                          })}
                          sx={{
                            '& .MuiSwitch-switchBase.Mui-checked': { color: '#667eea' },
                            '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#667eea' },
                          }}
                        />
                      </Stack>
                    </Box>
                  </Stack>
                </StyledCard>
              </Grid>

              {/* Right Sidebar */}
              <Grid item xs={12} lg={4}>
                {/* Quick Stats */}
                <StyledCard>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <IconBox bgcolor="linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)">
                      <QueryStats />
                    </IconBox>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Scheduling Stats
                    </Typography>
                  </Stack>

                  <Stack spacing={2}>
                    <Box sx={{ p: 2, borderRadius: '12px', background: '#f9fafb', border: '1px solid #e5e7eb' }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="body2" color="text.secondary">
                          Available Days
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#667eea' }}>
                          {settings.scheduling.workingDays.length}
                        </Typography>
                      </Stack>
                    </Box>

                    <Box sx={{ p: 2, borderRadius: '12px', background: '#f9fafb', border: '1px solid #e5e7eb' }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="body2" color="text.secondary">
                          Weekly Hours
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#10b981' }}>
                          {settings.scheduling.workingDays.length * 9}h
                        </Typography>
                      </Stack>
                    </Box>

                    <Box sx={{ p: 2, borderRadius: '12px', background: '#f9fafb', border: '1px solid #e5e7eb' }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="body2" color="text.secondary">
                          Max Daily Capacity
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#f59e0b' }}>
                          {settings.scheduling.maxInterviewsPerDay}
                        </Typography>
                      </Stack>
                    </Box>
                  </Stack>
                </StyledCard>

                {/* Tips */}
                <Alert 
                  severity="info" 
                  icon={<Lightbulb />}
                  sx={{ 
                    borderRadius: '12px',
                    border: '1px solid #dbeafe',
                    background: '#eff6ff',
                  }}
                >
                  <AlertTitle sx={{ fontWeight: 700 }}>Pro Tip</AlertTitle>
                  Enable AI scheduling to automatically find the best time slots based on candidate and interviewer availability.
                </Alert>
              </Grid>
            </Grid>
          )}

          {/* Tab 1: Notifications */}
          {activeTab === 1 && (
            <Grid container spacing={3}>
              <Grid item xs={12} lg={8}>
                {/* Email & SMS */}
                <StyledCard>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                    <IconBox bgcolor="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)">
                      <NotificationsActive />
                    </IconBox>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                        Notification Channels
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Configure how participants receive notifications
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack spacing={2}>
                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: '12px',
                        background: settings.notifications.emailNotifications ? 'rgba(59, 130, 246, 0.05)' : '#f9fafb',
                        border: '1px solid',
                        borderColor: settings.notifications.emailNotifications ? '#3b82f6' : '#e5e7eb',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.notifications.emailNotifications}
                            onChange={(e) => setSettings({
                              ...settings,
                              notifications: {
                                ...settings.notifications,
                                emailNotifications: e.target.checked,
                              },
                            })}
                            sx={{
                              '& .MuiSwitch-switchBase.Mui-checked': { color: '#3b82f6' },
                              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#3b82f6' },
                            }}
                          />
                        }
                        label={
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Email sx={{ color: '#3b82f6' }} />
                            <Box>
                              <Typography sx={{ fontWeight: 600 }}>Email Notifications</Typography>
                              <Typography variant="caption" color="text.secondary">
                                Send interview updates via email
                              </Typography>
                            </Box>
                          </Stack>
                        }
                      />
                    </Box>

                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: '12px',
                        background: settings.notifications.smsNotifications ? 'rgba(16, 185, 129, 0.05)' : '#f9fafb',
                        border: '1px solid',
                        borderColor: settings.notifications.smsNotifications ? '#10b981' : '#e5e7eb',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.notifications.smsNotifications}
                            onChange={(e) => setSettings({
                              ...settings,
                              notifications: {
                                ...settings.notifications,
                                smsNotifications: e.target.checked,
                              },
                            })}
                            sx={{
                              '& .MuiSwitch-switchBase.Mui-checked': { color: '#10b981' },
                              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#10b981' },
                            }}
                          />
                        }
                        label={
                          <Stack direction="row" spacing={2} alignItems="center">
                            <PhoneAndroid sx={{ color: '#10b981' }} />
                            <Box>
                              <Typography sx={{ fontWeight: 600 }}>SMS Notifications</Typography>
                              <Typography variant="caption" color="text.secondary">
                                Send text message reminders
                              </Typography>
                            </Box>
                          </Stack>
                        }
                      />
                    </Box>

                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: '12px',
                        background: settings.notifications.calendarInvites ? 'rgba(139, 92, 246, 0.05)' : '#f9fafb',
                        border: '1px solid',
                        borderColor: settings.notifications.calendarInvites ? '#8b5cf6' : '#e5e7eb',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.notifications.calendarInvites}
                            onChange={(e) => setSettings({
                              ...settings,
                              notifications: {
                                ...settings.notifications,
                                calendarInvites: e.target.checked,
                              },
                            })}
                            sx={{
                              '& .MuiSwitch-switchBase.Mui-checked': { color: '#8b5cf6' },
                              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#8b5cf6' },
                            }}
                          />
                        }
                        label={
                          <Stack direction="row" spacing={2} alignItems="center">
                            <CalendarToday sx={{ color: '#8b5cf6' }} />
                            <Box>
                              <Typography sx={{ fontWeight: 600 }}>Calendar Invites</Typography>
                              <Typography variant="caption" color="text.secondary">
                                Send calendar invitations (.ics files)
                              </Typography>
                            </Box>
                          </Stack>
                        }
                      />
                    </Box>

                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: '12px',
                        background: settings.notifications.slackNotifications ? 'rgba(245, 158, 11, 0.05)' : '#f9fafb',
                        border: '1px solid',
                        borderColor: settings.notifications.slackNotifications ? '#f59e0b' : '#e5e7eb',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.notifications.slackNotifications}
                            onChange={(e) => setSettings({
                              ...settings,
                              notifications: {
                                ...settings.notifications,
                                slackNotifications: e.target.checked,
                              },
                            })}
                            sx={{
                              '& .MuiSwitch-switchBase.Mui-checked': { color: '#f59e0b' },
                              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#f59e0b' },
                            }}
                          />
                        }
                        label={
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Message sx={{ color: '#f59e0b' }} />
                            <Box>
                              <Typography sx={{ fontWeight: 600 }}>Slack Notifications</Typography>
                              <Typography variant="caption" color="text.secondary">
                                Post updates to Slack channels
                              </Typography>
                            </Box>
                          </Stack>
                        }
                      />
                    </Box>
                  </Stack>
                </StyledCard>

                {/* Reminder Timing */}
                <StyledCard>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                    <IconBox bgcolor="linear-gradient(135deg, #ef4444 0%, #dc2626 100%)">
                      <Alarm />
                    </IconBox>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                        Reminder Schedule
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Configure when reminders are sent
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack spacing={3}>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 2, color: '#374151' }}>
                        Candidate Reminders
                      </Typography>
                      <Stack spacing={2}>
                        {[
                          { key: 'candidate24h', label: '24 hours before', icon: <Schedule /> },
                          { key: 'candidate2h', label: '2 hours before', icon: <Timer /> },
                          { key: 'candidate30m', label: '30 minutes before', icon: <Alarm /> },
                        ].map((reminder) => (
                          <FormControlLabel
                            key={reminder.key}
                            control={
                              <Checkbox
                                checked={settings.notifications.reminderCustomization[reminder.key]}
                                onChange={(e) => setSettings({
                                  ...settings,
                                  notifications: {
                                    ...settings.notifications,
                                    reminderCustomization: {
                                      ...settings.notifications.reminderCustomization,
                                      [reminder.key]: e.target.checked,
                                    },
                                  },
                                })}
                                sx={{
                                  color: '#667eea',
                                  '&.Mui-checked': { color: '#667eea' },
                                }}
                              />
                            }
                            label={
                              <Stack direction="row" spacing={1} alignItems="center">
                                {reminder.icon}
                                <Typography>{reminder.label}</Typography>
                              </Stack>
                            }
                          />
                        ))}
                      </Stack>
                    </Box>

                    <Divider />

                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 2, color: '#374151' }}>
                        Interviewer Reminders
                      </Typography>
                      <Stack spacing={2}>
                        {[
                          { key: 'interviewer24h', label: '24 hours before', icon: <Schedule /> },
                          { key: 'interviewer1h', label: '1 hour before', icon: <Timer /> },
                        ].map((reminder) => (
                          <FormControlLabel
                            key={reminder.key}
                            control={
                              <Checkbox
                                checked={settings.notifications.reminderCustomization[reminder.key]}
                                onChange={(e) => setSettings({
                                  ...settings,
                                  notifications: {
                                    ...settings.notifications,
                                    reminderCustomization: {
                                      ...settings.notifications.reminderCustomization,
                                      [reminder.key]: e.target.checked,
                                    },
                                  },
                                })}
                                sx={{
                                  color: '#667eea',
                                  '&.Mui-checked': { color: '#667eea' },
                                }}
                              />
                            }
                            label={
                              <Stack direction="row" spacing={1} alignItems="center">
                                {reminder.icon}
                                <Typography>{reminder.label}</Typography>
                              </Stack>
                            }
                          />
                        ))}
                      </Stack>
                    </Box>
                  </Stack>
                </StyledCard>
              </Grid>

              {/* Right Sidebar */}
              <Grid item xs={12} lg={4}>
                {/* Preview */}
                <StyledCard>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <IconBox bgcolor="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)">
                      <Visibility />
                    </IconBox>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Notification Preview
                    </Typography>
                  </Stack>

                  <Box
                    sx={{
                      p: 2.5,
                      borderRadius: '12px',
                      background: '#f9fafb',
                      border: '1px solid #e5e7eb',
                    }}
                  >
                    <Stack spacing={2}>
                      <Box sx={{ p: 2, borderRadius: '8px', background: '#fff', border: '1px solid #e5e7eb' }}>
                        <Stack direction="row" spacing={1.5} alignItems="flex-start">
                          <Email sx={{ color: '#3b82f6', mt: 0.5 }} />
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="caption" sx={{ fontWeight: 600, color: '#374151' }}>
                              Email Reminder
                            </Typography>
                            <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 0.5 }}>
                              "Your interview with TechCorp is scheduled for tomorrow at 2:00 PM"
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>

                      <Box sx={{ p: 2, borderRadius: '8px', background: '#fff', border: '1px solid #e5e7eb' }}>
                        <Stack direction="row" spacing={1.5} alignItems="flex-start">
                          <PhoneAndroid sx={{ color: '#10b981', mt: 0.5 }} />
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="caption" sx={{ fontWeight: 600, color: '#374151' }}>
                              SMS Reminder
                            </Typography>
                            <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 0.5 }}>
                              "Interview in 30 mins. Join: meet.google.com/abc-defg"
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>

                      <Box sx={{ p: 2, borderRadius: '8px', background: '#fff', border: '1px solid #e5e7eb' }}>
                        <Stack direction="row" spacing={1.5} alignItems="flex-start">
                          <CalendarToday sx={{ color: '#8b5cf6', mt: 0.5 }} />
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="caption" sx={{ fontWeight: 600, color: '#374151' }}>
                              Calendar Invite
                            </Typography>
                            <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 0.5 }}>
                              "Interview_TechCorp.ics added to your calendar"
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                    </Stack>
                  </Box>
                </StyledCard>

                {/* Active Reminders */}
                <StyledCard>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Active Reminders
                  </Typography>
                  <Stack spacing={1.5}>
                    {Object.entries(settings.notifications.reminderCustomization)
                      .filter(([, enabled]) => enabled)
                      .map(([key], index) => (
                        <Box
                          key={key}
                          sx={{
                            p: 1.5,
                            borderRadius: '8px',
                            background: '#f9fafb',
                            border: '1px solid #e5e7eb',
                          }}
                        >
                          <Stack direction="row" spacing={1} alignItems="center">
                            <CheckCircle sx={{ fontSize: 18, color: '#10b981' }} />
                            <Typography variant="caption" sx={{ fontWeight: 500 }}>
                              {key.replace(/([A-Z])/g, ' $1').replace(/(\d+)/g, ' $1 ')}
                            </Typography>
                          </Stack>
                        </Box>
                      ))}
                  </Stack>
                </StyledCard>
              </Grid>
            </Grid>
          )}

          {/* Tab 2: Video Settings - Continuing similar pattern */}
          {activeTab === 2 && (
            <Grid container spacing={3}>
              <Grid item xs={12} lg={8}>
                <StyledCard>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                    <IconBox bgcolor="linear-gradient(135deg, #2d8cff 0%, #0066cc 100%)">
                      <VideoCall />
                    </IconBox>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                        Video Platform Configuration
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Choose your preferred video conferencing platform
                      </Typography>
                    </Box>
                  </Stack>

                  <Grid container spacing={2}>
                    {videoPlatforms.map((platform) => (
                      <Grid item xs={12} sm={6} key={platform.value}>
                        <Box
                          onClick={() => setSettings({
                            ...settings,
                            videoSettings: { ...settings.videoSettings, platform: platform.value },
                          })}
                          sx={{
                            p: 2.5,
                            borderRadius: '12px',
                            border: '2px solid',
                            borderColor: settings.videoSettings.platform === platform.value ? platform.color : '#e5e7eb',
                            background: settings.videoSettings.platform === platform.value 
                              ? `${alpha(platform.color, 0.05)}` 
                              : '#fff',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: 'translateY(-4px)',
                              boxShadow: '0 8px 16px rgba(0,0,0,0.08)',
                              borderColor: platform.color,
                            },
                          }}
                        >
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Box
                              sx={{
                                width: 48,
                                height: 48,
                                borderRadius: '10px',
                                background: `linear-gradient(135deg, ${platform.color} 0%, ${alpha(platform.color, 0.8)} 100%)`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#fff',
                              }}
                            >
                              {platform.icon}
                            </Box>
                            <Box sx={{ flex: 1 }}>
                              <Typography sx={{ fontWeight: 600 }}>{platform.label}</Typography>
                              {settings.videoSettings.platform === platform.value && (
                                <Chip 
                                  label="Selected" 
                                  size="small" 
                                  sx={{ 
                                    mt: 0.5,
                                    height: '20px',
                                    background: platform.color,
                                    color: '#fff',
                                    fontSize: '0.7rem',
                                  }}
                                />
                              )}
                            </Box>
                            {settings.videoSettings.platform === platform.value && (
                              <CheckCircle sx={{ color: platform.color }} />
                            )}
                          </Stack>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>

                  <Divider sx={{ my: 4 }} />

                  {/* Video Settings */}
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 2, color: '#374151' }}>
                    Meeting Configuration
                  </Typography>
                  
                  <Stack spacing={2}>
                    {[
                      {
                        key: 'autoGenerateLinks',
                        label: 'Auto-generate meeting links',
                        description: 'Automatically create unique links for each interview',
                        icon: <AutoAwesome />,
                      },
                      {
                        key: 'recordingEnabled',
                        label: 'Enable recording',
                        description: 'Record interviews for review and compliance',
                        icon: <CameraAlt />,
                      },
                      {
                        key: 'waitingRoomEnabled',
                        label: 'Enable waiting room',
                        description: 'Hold candidates in waiting room before interview starts',
                        icon: <Schedule />,
                      },
                      {
                        key: 'requirePassword',
                        label: 'Require meeting password',
                        description: 'Add an extra layer of security',
                        icon: <SecurityOutlined />,
                      },
                      {
                        key: 'allowScreenShare',
                        label: 'Allow screen sharing',
                        description: 'Enable participants to share their screens',
                        icon: <DesktopMac />,
                      },
                      {
                        key: 'allowChat',
                        label: 'Enable chat',
                        description: 'Allow text chat during the interview',
                        icon: <Message />,
                      },
                      {
                        key: 'muteOnEntry',
                        label: 'Mute participants on entry',
                        description: 'Automatically mute when joining',
                        icon: <Pause />,
                      },
                      {
                        key: 'virtualBackgrounds',
                        label: 'Allow virtual backgrounds',
                        description: 'Let participants use virtual backgrounds',
                        icon: <Lightbulb />,
                      },
                    ].map((setting) => (
                      <Box
                        key={setting.key}
                        sx={{
                          p: 2,
                          borderRadius: '12px',
                          background: settings.videoSettings[setting.key] ? 'rgba(102, 126, 234, 0.05)' : '#f9fafb',
                          border: '1px solid',
                          borderColor: settings.videoSettings[setting.key] ? '#667eea' : '#e5e7eb',
                          transition: 'all 0.3s ease',
                        }}
                      >
                        <FormControlLabel
                          control={
                            <Switch
                              checked={settings.videoSettings[setting.key]}
                              onChange={(e) => setSettings({
                                ...settings,
                                videoSettings: {
                                  ...settings.videoSettings,
                                  [setting.key]: e.target.checked,
                                },
                              })}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': { color: '#667eea' },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#667eea' },
                              }}
                            />
                          }
                          label={
                            <Stack direction="row" spacing={2} alignItems="center" sx={{ width: '100%' }}>
                              <Box sx={{ color: settings.videoSettings[setting.key] ? '#667eea' : '#9ca3af' }}>
                                {setting.icon}
                              </Box>
                              <Box sx={{ flex: 1 }}>
                                <Typography sx={{ fontWeight: 600 }}>{setting.label}</Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {setting.description}
                                </Typography>
                              </Box>
                            </Stack>
                          }
                          sx={{ width: '100%', m: 0 }}
                        />
                      </Box>
                    ))}
                  </Stack>
                </StyledCard>
              </Grid>

              {/* Right Sidebar */}
              <Grid item xs={12} lg={4}>
                <Alert 
                  severity="success" 
                  icon={<CheckCircle />}
                  sx={{ 
                    borderRadius: '12px',
                    mb: 3,
                    border: '1px solid #d1fae5',
                    background: '#ecfdf5',
                  }}
                >
                  <AlertTitle sx={{ fontWeight: 700 }}>Platform Connected</AlertTitle>
                  Your {videoPlatforms.find(p => p.value === settings.videoSettings.platform)?.label} account is connected and ready to use.
                </Alert>

                <StyledCard>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Quick Actions
                  </Typography>
                  <Stack spacing={2}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Settings />}
                      sx={{
                        borderRadius: '10px',
                        justifyContent: 'flex-start',
                        borderColor: '#e5e7eb',
                        color: '#374151',
                        '&:hover': {
                          borderColor: '#667eea',
                          background: 'rgba(102, 126, 234, 0.05)',
                        },
                      }}
                    >
                      Platform Settings
                    </Button>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Assessment />}
                      sx={{
                        borderRadius: '10px',
                        justifyContent: 'flex-start',
                        borderColor: '#e5e7eb',
                        color: '#374151',
                        '&:hover': {
                          borderColor: '#667eea',
                          background: 'rgba(102, 126, 234, 0.05)',
                        },
                      }}
                    >
                      Usage Analytics
                    </Button>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Help />}
                      sx={{
                        borderRadius: '10px',
                        justifyContent: 'flex-start',
                        borderColor: '#e5e7eb',
                        color: '#374151',
                        '&:hover': {
                          borderColor: '#667eea',
                          background: 'rgba(102, 126, 234, 0.05)',
                        },
                      }}
                    >
                      Documentation
                    </Button>
                  </Stack>
                </StyledCard>
              </Grid>
            </Grid>
          )}

          {/* Tab 3: Scoring & Feedback */}
          {activeTab === 3 && (
            <Grid container spacing={3}>
              {/* Content for Scoring & Feedback tab */}
              <Grid item xs={12}>
                <Alert severity="info">
                  <AlertTitle>Scoring & Feedback Configuration</AlertTitle>
                  Configure scoring criteria, feedback requirements, and evaluation standards.
                </Alert>
              </Grid>
            </Grid>
          )}

          {/* Tab 4: Templates */}
          {activeTab === 4 && (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#111827', mb: 0.5 }}>
                      Interview Round Templates
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Manage your interview process templates
                    </Typography>
                  </Box>
                  <PrimaryButton
                    startIcon={<Add />}
                    onClick={() => setTemplateDialog(true)}
                  >
                    Create Template
                  </PrimaryButton>
                </Stack>

                <Grid container spacing={3}>
                  {roundTemplates.map((template) => (
                    <Grid item xs={12} sm={6} md={4} key={template.id}>
                      <TemplateCard featured={template.isActive} elevation={0}>
                        {template.isActive && (
                          <Chip
                            label="Active"
                            size="small"
                            sx={{
                              position: 'absolute',
                              top: 16,
                              right: 16,
                              background: '#10b981',
                              color: '#fff',
                              fontWeight: 600,
                              zIndex: 1,
                            }}
                          />
                        )}
                        
                        <CardContent sx={{ p: 3 }}>
                          <Stack spacing={2.5}>
                            {/* Icon and Name */}
                            <Stack direction="row" spacing={2} alignItems="flex-start">
                              <Box
                                sx={{
                                  width: 64,
                                  height: 64,
                                  borderRadius: '14px',
                                  background: `linear-gradient(135deg, ${template.color} 0%, ${alpha(template.color, 0.8)} 100%)`,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: '#fff',
                                  fontSize: '28px',
                                  boxShadow: `0 4px 12px ${alpha(template.color, 0.3)}`,
                                }}
                              >
                                {getInterviewIcon(template.icon)}
                              </Box>
                              <Box sx={{ flex: 1 }}>
                                <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                                  {template.name}
                                </Typography>
                                <Stack direction="row" spacing={1}>
                                  <Chip 
                                    label={`${template.duration} min`}
                                    size="small"
                                    icon={<Timer sx={{ fontSize: 16 }} />}
                                    sx={{ height: '24px', fontSize: '0.75rem' }}
                                  />
                                  <Chip 
                                    label={`${template.scoreWeight}%`}
                                    size="small"
                                    icon={<Star sx={{ fontSize: 16 }} />}
                                    sx={{ height: '24px', fontSize: '0.75rem' }}
                                  />
                                </Stack>
                              </Box>
                              <IconButton 
                                size="small"
                                onClick={(e) => handleMenuOpen(e, template)}
                              >
                                <MoreVert />
                              </IconButton>
                            </Stack>

                            {/* Description */}
                            <Typography 
                              variant="body2" 
                              color="text.secondary"
                              sx={{
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                minHeight: '40px',
                              }}
                            >
                              {template.description}
                            </Typography>

                            {/* Competencies */}
                            <Box>
                              <Typography variant="caption" sx={{ fontWeight: 700, mb: 1, display: 'block', color: '#374151' }}>
                                Competencies
                              </Typography>
                              <Stack direction="row" spacing={0.5} flexWrap="wrap" gap={0.5}>
                                {template.competencies.map((comp, index) => (
                                  <Chip
                                    key={index}
                                    label={comp}
                                    size="small"
                                    sx={{
                                      height: '24px',
                                      fontSize: '0.7rem',
                                      background: alpha(template.color, 0.1),
                                      color: template.color,
                                      fontWeight: 600,
                                    }}
                                  />
                                ))}
                              </Stack>
                            </Box>

                            {/* Stats */}
                            <Box
                              sx={{
                                p: 2,
                                borderRadius: '12px',
                                background: '#f9fafb',
                                border: '1px solid #e5e7eb',
                              }}
                            >
                              <Grid container spacing={2}>
                                <Grid item xs={6}>
                                  <Stack spacing={0.5}>
                                    <Typography variant="caption" color="text.secondary">
                                      Interviewers
                                    </Typography>
                                    <Stack direction="row" spacing={0.5} alignItems="center">
                                      <Person sx={{ fontSize: 16, color: template.color }} />
                                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                        {template.interviewers}
                                      </Typography>
                                    </Stack>
                                  </Stack>
                                </Grid>
                                <Grid item xs={6}>
                                  <Stack spacing={0.5}>
                                    <Typography variant="caption" color="text.secondary">
                                      Questions
                                    </Typography>
                                    <Stack direction="row" spacing={0.5} alignItems="center">
                                      <Description sx={{ fontSize: 16, color: template.color }} />
                                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                        {template.suggestedQuestions}
                                      </Typography>
                                    </Stack>
                                  </Stack>
                                </Grid>
                              </Grid>
                            </Box>
                          </Stack>
                        </CardContent>

                        <CardActions sx={{ p: 2, pt: 0 }}>
                          <Button
                            fullWidth
                            variant={template.isActive ? "outlined" : "contained"}
                            onClick={() => toggleTemplateStatus(template.id)}
                            sx={{
                              borderRadius: '10px',
                              fontWeight: 600,
                              ...(template.isActive ? {
                                borderColor: template.color,
                                color: template.color,
                              } : {
                                background: template.color,
                                color: '#fff',
                                '&:hover': {
                                  background: alpha(template.color, 0.9),
                                },
                              }),
                            }}
                          >
                            {template.isActive ? 'Deactivate' : 'Activate'}
                          </Button>
                        </CardActions>
                      </TemplateCard>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          )}

          {/* Tab 5: Advanced */}
          {activeTab === 5 && (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Alert severity="warning">
                  <AlertTitle>Advanced Settings</AlertTitle>
                  These settings require technical knowledge. Please proceed with caution.
                </Alert>
              </Grid>
            </Grid>
          )}
        </Box>

        {/* Template Context Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          PaperProps={{
            sx: {
              borderRadius: '12px',
              minWidth: 200,
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            },
          }}
        >
          <ListItemButton
            onClick={() => {
              // Edit logic
              handleMenuClose();
            }}
          >
            <ListItemIcon>
              <Edit fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Edit Template" />
          </ListItemButton>
          <ListItemButton
            onClick={() => {
              if (selectedTemplate) {
                duplicateTemplate(selectedTemplate);
              }
            }}
          >
            <ListItemIcon>
              <ContentCopy fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Duplicate" />
          </ListItemButton>
          <Divider />
          <ListItemButton
            onClick={() => {
              if (selectedTemplate) {
                deleteTemplate(selectedTemplate.id);
              }
            }}
            sx={{ color: 'error.main' }}
          >
            <ListItemIcon>
              <Delete fontSize="small" sx={{ color: 'error.main' }} />
            </ListItemIcon>
            <ListItemText primary="Delete" />
          </ListItemButton>
        </Menu>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbar.severity}
            variant="filled"
            sx={{ borderRadius: '12px' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </PageContainer>
  );
};

export default InterviewSettings;