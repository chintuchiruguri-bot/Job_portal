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
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  RadioGroup,
  Radio,
  FormGroup,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Badge,
  Avatar,
  ToggleButton,
  ToggleButtonGroup,
  Slider,
  LinearProgress,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  Save,
  Notifications,
  NotificationsActive,
  NotificationsOff,
  Email,
  Sms,
  PhoneAndroid,
  DesktopMac,
  Alarm,
  Schedule,
  VolumeOff,
  CheckCircle,
  Info,
  Warning,
  Refresh,
  Settings,
  Event,
  Person,
  Work,
  Assessment,
  Message,
  Description,
  Group,
  Star,
  TrendingUp,
  Campaign,
  EventNote,
  PostAdd,
  RateReview,
  InsertComment,
  MailOutline,
  SmsOutlined,
  NotificationImportant,
  AccessTime,
  CalendarToday,
  Today,
  Weekend,
  DoneAll,
  Close,
  ExpandMore,
  Lightbulb,
  Security,
  Language,
  Smartphone,
  Laptop,
  Tablet,
  Watch,
  VolumeUp,
  VibrationOutlined,
  FlashOn,
  MusicNote,
  PriorityHigh,
  ExpandLess,
  Check,
  Clear,
  FilterList,
  Search,
  MoreVert,
  Preview,
  Code,
  PlayArrow,
  Pause,
  Stop,
  Edit,
  Delete,
  ContentCopy,
  Share,
  Download,
  Upload,
  CloudDone,
  Visibility,
  VisibilityOff,
  Lock,
  LockOpen,
  Shield,
  VerifiedUser,
  BugReport,
  Feedback,
  Help,
  HelpOutline,
  InfoOutlined,
  ReportProblem,
  ErrorOutline,
  WarningAmber,
  CheckCircleOutline,
  RadioButtonUnchecked,
  RadioButtonChecked,
  IndeterminateCheckBox,
  Autorenew,
  Update,
  NewReleases,
  Announcement,
  TipsAndUpdates,
  SmartToy,
  Psychology,
  AutoAwesome,
  Celebration,
  EmojiEvents,
  LocalOffer,
  Loyalty,
  Redeem,
  CardGiftcard,
  Store,
  ShoppingCart,
  Payment,
  AttachMoney,
  MonetizationOn,
  AccountBalance,
  CreditCard,
  Receipt,
  RequestQuote,
  PriceCheck,
  Sell,
  Inventory,
  Category,
  Label,
  Bookmark,
  BookmarkBorder,
  Flag,
  LocationOn,
  LocationOff,
  MyLocation,
  NearMe,
  Explore,
  Map,
  Place,
  PinDrop,
  Room,
  Summarize,
  Article,
  MenuBook,
  LibraryBooks,
  Collections,
  PermMedia,
  Photo,
  Image,
  Wallpaper,
  Panorama,
  BrokenImage,
  MusicVideo,
  VideoLibrary,
  OndemandVideo,
  VideoCall,
  Duo,
  Subscriptions,
  LiveTv,
  Theaters,
  Movie,
  LocalMovies,
  Slideshow,
  Speed,
  TrendingFlat,
  CompareArrows,
  SwapHoriz,
  SwapVert,
  Timeline,
  ShowChart,
  MultilineChart,
  StackedLineChart,
  Insights,
  QueryStats,
  PieChart,
  DonutLarge,
  BarChart,
  BubbleChart,
  ScatterPlot,
  FunctionsOutlined,
  DataUsage,
  DataObject,
  Dashboard,
  DashboardCustomize,
  SpaceDashboard,
  ViewModule,
  ViewQuilt,
  ViewComfy,
  ViewCompact,
  ViewStream,
  ViewList,
  ViewWeek,
  ViewDay,
  ViewAgenda,
  TableChart,
  TableRows,
  GridView,
  GridOn,
  WindowOutlined,
  Tab,
  WebAsset,
  Api,
  Terminal,
  DataArray,
  Extension,
  Power,
  PowerOff,
  PowerSettingsNew,
  Brightness4,
  Brightness7,
  DarkMode,
  LightMode,
  Contrast,
  Palette,
  ColorLens,
  FormatPaint,
  Gradient,
  Looks,
  Style,
  TextFields,
  FontDownload,
  FormatSize,
  FormatColorText,
  FormatColorFill,
  BorderColor,
  Title,
  Subject,
  Notes,
  StickyNote2,
  Note,
  NoteAdd,
  AddComment,
  ModeComment,
  ChatBubble,
  Chat,
  Forum,
  QuestionAnswer,
  Textsms,
  Comment,
  QuickreplyOutlined,
  Send,
  Forward,
  Reply,
  ReplyAll,
  Unarchive,
  Archive,
  Inbox,
  Outbox,
  Drafts,
  Markunread,
  MarkEmailUnread,
  MarkEmailRead,
  MarkChatRead,
  MarkChatUnread,
  MoveToInbox,
  DoneOutline,
  RemoveDone,
  Report,
  ReportOff,
  Block,
  NotInterested,
  DoNotDisturb,
  DoDisturbOff,
  Cancel,
  Highlight,
  HighlightOff,
  RemoveCircle,
  RemoveCircleOutline,
  AddCircle,
  AddCircleOutline,
  ControlPoint,
  PlusOne,
  Exposure,
  WbSunny,
  NightsStay,
  Bedtime,
  WbTwilight,
  WbCloudy,
  Cloud,
  CloudQueue,
  CloudOff,
  CloudUpload,
  CloudDownload,
  CloudCircle,
  Backup,
  BackupTable,
  Storage,
  Dns,
  CloudSync,
  SyncAlt,
  Sync,
  SyncDisabled,
  SyncProblem,
  SyncLock,
  Loop,
  AllInclusive,
  Timer,
  TimerOff,
  Timer3,
  Timer10,
  HourglassEmpty,
  HourglassTop,
  HourglassFull,
  HourglassBottom,
  MoreTime,
  History,
  HistoryToggleOff,
  Restore,
  RestorePage,
  Cached,
  AlarmAdd,
  AlarmOn,
  AlarmOff,
  AddAlarm,
  SnoozeOutlined,
  NotificationsNone,
  NotificationsPaused,
  NotificationsActiveOutlined,
  PhoneInTalk,
  CallEnd,
  Call,
  PhoneMissed,
  PhoneForwarded,
  PhoneCallback,
  PhonePaused,
  PhonelinkRing,
  RingVolume,
  Dialpad,
  Voicemail,
  RecordVoiceOver,
  VoiceChat,
  Hearing,
  HearingDisabled,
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

const slideInLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const scaleIn = keyframes`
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

const bellRing = keyframes`
  0%, 100% {
    transform: rotate(0deg);
  }
  10%, 30% {
    transform: rotate(-10deg);
  }
  20%, 40% {
    transform: rotate(10deg);
  }
  50% {
    transform: rotate(0deg);
  }
`;

const glow = keyframes`
  0%, 100% {
    box-shadow: 0 0 5px rgba(102, 126, 234, 0.5);
  }
  50% {
    box-shadow: 0 0 20px rgba(102, 126, 234, 0.8), 0 0 30px rgba(118, 75, 162, 0.6);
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
    top: '-50%',
    right: '-10%',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: '-30%',
    left: '-5%',
    width: '400px',
    height: '400px',
    background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
    borderRadius: '50%',
  },
}));

const StyledCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  animation: `${fadeIn} 0.6s ease-out`,
  border: '1px solid #e5e7eb',
  transition: 'all 0.3s ease',
  background: '#fff',
  '&:hover': {
    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
    transform: 'translateY(-2px)',
  },
}));

const CategoryCard = styled(Card)(({ theme, active }) => ({
  borderRadius: '16px',
  border: '2px solid',
  borderColor: active ? '#667eea' : '#e5e7eb',
  background: active ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.03) 0%, rgba(118, 75, 162, 0.03) 100%)' : '#fff',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 32px rgba(0,0,0,0.1)',
    borderColor: '#667eea',
  },
}));

const IconBox = styled(Box)(({ bgcolor, size = 48 }) => ({
  width: size,
  height: size,
  borderRadius: '12px',
  background: bgcolor || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fff',
  boxShadow: `0 4px 12px ${alpha('#667eea', 0.25)}`,
  transition: 'all 0.3s ease',
}));

const ChannelButton = styled(Button)(({ theme, active }) => ({
  borderRadius: '12px',
  padding: '12px 20px',
  fontWeight: 600,
  textTransform: 'none',
  border: '2px solid',
  borderColor: active ? '#667eea' : '#e5e7eb',
  background: active ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)' : '#fff',
  color: active ? '#667eea' : '#6b7280',
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: '#667eea',
    background: active 
      ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%)'
      : 'rgba(102, 126, 234, 0.05)',
    transform: 'translateY(-2px)',
  },
}));

const NotificationRow = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: '12px',
  border: '1px solid #e5e7eb',
  marginBottom: theme.spacing(1.5),
  transition: 'all 0.3s ease',
  background: '#fff',
  '&:hover': {
    background: '#f9fafb',
    borderColor: '#667eea',
    transform: 'translateX(4px)',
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

const PrimaryButton = styled(Button)(({ theme }) => ({
  borderRadius: '12px',
  padding: '12px 32px',
  fontWeight: 600,
  textTransform: 'none',
  fontSize: '0.95rem',
  background: '#667eea',
  color: '#fff',
  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
  '&:hover': {
    background: '#5568d3',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
  },
}));

const AnimatedBell = styled(Box)(({ animate }) => ({
  display: 'inline-flex',
  animation: animate ? `${bellRing} 1s ease-in-out` : 'none',
}));

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const NotificationSettings = () => {
  // ============================================================================
  // STATE MANAGEMENT
  // ============================================================================

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [testDialog, setTestDialog] = useState(false);
  const [previewDialog, setPreviewDialog] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [bellAnimate, setBellAnimate] = useState(false);

  // Notification Settings
  const [settings, setSettings] = useState({
    // Master Controls
    master: {
      allNotifications: true,
      emailNotifications: true,
      smsNotifications: true,
      pushNotifications: true,
      inAppNotifications: true,
    },

    // Notification Categories
    categories: {
      applications: {
        enabled: true,
        priority: 'high',
        email: true,
        sms: false,
        push: true,
        inApp: true,
        sound: true,
        vibration: true,
        badge: true,
        events: {
          newApplication: { enabled: true, priority: 'high' },
          applicationUpdate: { enabled: true, priority: 'medium' },
          applicationWithdrawn: { enabled: true, priority: 'low' },
          applicationShortlisted: { enabled: true, priority: 'high' },
          applicationRejected: { enabled: false, priority: 'low' },
        },
      },
      interviews: {
        enabled: true,
        priority: 'high',
        email: true,
        sms: true,
        push: true,
        inApp: true,
        sound: true,
        vibration: true,
        badge: true,
        events: {
          interviewScheduled: { enabled: true, priority: 'high' },
          interviewReminder24h: { enabled: true, priority: 'high' },
          interviewReminder2h: { enabled: true, priority: 'high' },
          interviewReminder30m: { enabled: true, priority: 'critical' },
          interviewCancelled: { enabled: true, priority: 'high' },
          interviewRescheduled: { enabled: true, priority: 'high' },
          feedbackRequired: { enabled: true, priority: 'medium' },
          feedbackReceived: { enabled: true, priority: 'low' },
        },
      },
      candidates: {
        enabled: true,
        priority: 'medium',
        email: true,
        sms: false,
        push: true,
        inApp: true,
        sound: true,
        vibration: false,
        badge: true,
        events: {
          newMessage: { enabled: true, priority: 'medium' },
          profileUpdate: { enabled: false, priority: 'low' },
          documentUploaded: { enabled: true, priority: 'medium' },
          candidateAccepted: { enabled: true, priority: 'high' },
          candidateDeclined: { enabled: true, priority: 'medium' },
          candidateWithdrew: { enabled: true, priority: 'medium' },
        },
      },
      jobs: {
        enabled: true,
        priority: 'medium',
        email: true,
        sms: false,
        push: true,
        inApp: true,
        sound: false,
        vibration: false,
        badge: true,
        events: {
          jobPublished: { enabled: true, priority: 'medium' },
          jobExpiring: { enabled: true, priority: 'high' },
          jobExpired: { enabled: true, priority: 'medium' },
          jobClosed: { enabled: true, priority: 'low' },
          jobPaused: { enabled: false, priority: 'low' },
          jobApplicationReceived: { enabled: true, priority: 'medium' },
        },
      },
      team: {
        enabled: true,
        priority: 'medium',
        email: true,
        sms: false,
        push: true,
        inApp: true,
        sound: true,
        vibration: false,
        badge: true,
        events: {
          newTeamMember: { enabled: true, priority: 'medium' },
          taskAssigned: { enabled: true, priority: 'high' },
          taskCompleted: { enabled: true, priority: 'low' },
          mentionInComment: { enabled: true, priority: 'high' },
          commentReply: { enabled: true, priority: 'medium' },
          fileShared: { enabled: true, priority: 'low' },
        },
      },
      system: {
        enabled: true,
        priority: 'low',
        email: true,
        sms: false,
        push: false,
        inApp: true,
        sound: false,
        vibration: false,
        badge: false,
        events: {
          systemUpdates: { enabled: false, priority: 'low' },
          maintenanceAlerts: { enabled: true, priority: 'high' },
          securityAlerts: { enabled: true, priority: 'critical' },
          accountActivity: { enabled: true, priority: 'medium' },
          billingUpdates: { enabled: true, priority: 'high' },
          apiLimitWarning: { enabled: true, priority: 'high' },
        },
      },
      marketing: {
        enabled: false,
        priority: 'low',
        email: true,
        sms: false,
        push: false,
        inApp: false,
        sound: false,
        vibration: false,
        badge: false,
        events: {
          productUpdates: { enabled: true, priority: 'low' },
          newsletter: { enabled: false, priority: 'low' },
          promotions: { enabled: false, priority: 'low' },
          webinars: { enabled: true, priority: 'low' },
          surveys: { enabled: false, priority: 'low' },
        },
      },
    },

    // Frequency Settings
    frequency: {
      digestMode: false,
      digestFrequency: 'daily',
      digestTime: '09:00',
      maxPerHour: 10,
      batchSimilar: true,
      instantCritical: true,
    },

    // Quiet Hours
    quietHours: {
      enabled: true,
      start: '22:00',
      end: '08:00',
      includeWeekends: true,
      allowCritical: true,
      timezone: 'America/New_York',
    },

    // Device Preferences
    devices: {
      desktop: { enabled: true, sound: true, badge: true },
      mobile: { enabled: true, sound: true, vibration: true, badge: true },
      tablet: { enabled: true, sound: false, badge: true },
      watch: { enabled: false, vibration: true },
    },

    // Email Preferences
    emailPreferences: {
      format: 'html',
      includeUnsubscribeLink: true,
      logoEnabled: true,
      colorScheme: 'light',
      language: 'en',
      replyTo: 'noreply@company.com',
    },

    // Sound & Alerts
    soundSettings: {
      enabled: true,
      volume: 70,
      soundTheme: 'modern',
      customSounds: false,
      differentSoundsPerCategory: true,
    },

    // Advanced
    advanced: {
      smartPrioritization: true,
      aiFiltering: true,
      duplicateDetection: true,
      threadGrouping: true,
      readReceipts: true,
      deliveryReports: false,
      encryption: true,
    },
  });

  // ============================================================================
  // CONSTANTS
  // ============================================================================

  const categoryIcons = {
    applications: { icon: <Description />, color: '#3b82f6' },
    interviews: { icon: <Event />, color: '#8b5cf6' },
    candidates: { icon: <Person />, color: '#10b981' },
    jobs: { icon: <Work />, color: '#f59e0b' },
    team: { icon: <Group />, color: '#ef4444' },
    system: { icon: <Settings />, color: '#6b7280' },
    marketing: { icon: <Campaign />, color: '#ec4899' },
  };

  const categoryLabels = {
    applications: 'Applications',
    interviews: 'Interviews',
    candidates: 'Candidates',
    jobs: 'Job Posts',
    team: 'Team & Collaboration',
    system: 'System',
    marketing: 'Marketing & Updates',
  };

  const priorityColors = {
    critical: '#ef4444',
    high: '#f59e0b',
    medium: '#3b82f6',
    low: '#6b7280',
  };

  const soundThemes = [
    { value: 'modern', label: 'Modern', icon: '🔔' },
    { value: 'classic', label: 'Classic', icon: '🔊' },
    { value: 'minimal', label: 'Minimal', icon: '🔇' },
    { value: 'chime', label: 'Chime', icon: '🎵' },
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
      showSnackbar('Notification settings saved successfully!', 'success');
      triggerBellAnimation();
    }, 1500);
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const triggerBellAnimation = () => {
    setBellAnimate(true);
    setTimeout(() => setBellAnimate(false), 1000);
  };

  const handleMasterToggle = (key) => {
    setSettings({
      ...settings,
      master: {
        ...settings.master,
        [key]: !settings.master[key],
      },
    });
  };

  const handleCategoryToggle = (category, key) => {
    setSettings({
      ...settings,
      categories: {
        ...settings.categories,
        [category]: {
          ...settings.categories[category],
          [key]: !settings.categories[category][key],
        },
      },
    });
  };

  const handleEventToggle = (category, event, key) => {
    setSettings({
      ...settings,
      categories: {
        ...settings.categories,
        [category]: {
          ...settings.categories[category],
          events: {
            ...settings.categories[category].events,
            [event]: {
              ...settings.categories[category].events[event],
              [key]: typeof key === 'string' 
                ? !settings.categories[category].events[event][key]
                : key,
            },
          },
        },
      },
    });
  };

  const testNotification = () => {
    setTestDialog(true);
    setTimeout(() => {
      setTestDialog(false);
      showSnackbar('Test notification sent!', 'success');
    }, 2000);
  };

  const enableAll = () => {
    const updatedCategories = {};
    Object.keys(settings.categories).forEach(category => {
      updatedCategories[category] = {
        ...settings.categories[category],
        enabled: true,
        email: true,
        push: true,
      };
    });
    setSettings({
      ...settings,
      master: {
        ...settings.master,
        allNotifications: true,
        emailNotifications: true,
        pushNotifications: true,
      },
      categories: updatedCategories,
    });
    showSnackbar('All notifications enabled!', 'success');
  };

  const disableAll = () => {
    setSettings({
      ...settings,
      master: {
        ...settings.master,
        allNotifications: false,
      },
    });
    showSnackbar('All notifications disabled!', 'warning');
  };

  // ============================================================================
  // COMPUTED VALUES
  // ============================================================================

  const enabledCategoriesCount = Object.values(settings.categories).filter(c => c.enabled).length;
  const totalNotificationTypes = Object.values(settings.categories).reduce(
    (sum, cat) => sum + Object.keys(cat.events).length,
    0
  );
  const enabledNotificationTypes = Object.values(settings.categories).reduce(
    (sum, cat) => sum + Object.values(cat.events).filter(e => e.enabled).length,
    0
  );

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
              🔔
            </Box>
          </Box>
          <Typography variant="h6" sx={{ color: '#374151', fontWeight: 600 }}>
            Loading Notification Settings...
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
        <Box sx={{ mb: 3, animation: `${slideInLeft} 0.5s ease-out` }}>
          <Breadcrumbs sx={{ '& .MuiBreadcrumbs-separator': { color: '#9ca3af' } }}>
            <Link href="/dashboard" underline="hover" sx={{ color: '#6b7280', '&:hover': { color: '#667eea' } }}>
              Dashboard
            </Link>
            <Link href="/settings" underline="hover" sx={{ color: '#6b7280', '&:hover': { color: '#667eea' } }}>
              Settings
            </Link>
            <Typography sx={{ color: '#111827', fontWeight: 600 }}>
              Notification Settings
            </Typography>
          </Breadcrumbs>
        </Box>

        {/* Header */}
        <HeaderCard elevation={0}>
          <Grid container spacing={3} alignItems="center" sx={{ position: 'relative', zIndex: 1 }}>
            <Grid item xs={12} md={8}>
              <Stack spacing={2.5}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <IconBox bgcolor="rgba(255,255,255,0.2)" size={56}>
                    <AnimatedBell animate={bellAnimate}>
                      <NotificationsActive sx={{ fontSize: 32 }} />
                    </AnimatedBell>
                  </IconBox>
                  <Box>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: 0.5 }}>
                      Notification Settings
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.95 }}>
                      Customize how and when you receive notifications across all channels
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={1.5} flexWrap="wrap">
                  <Chip
                    icon={<CheckCircle sx={{ color: '#fff !important' }} />}
                    label={`${enabledCategoriesCount}/${Object.keys(settings.categories).length} Categories Active`}
                    sx={{ background: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }}
                  />
                  <Chip
                    icon={<NotificationImportant sx={{ color: '#fff !important' }} />}
                    label={`${enabledNotificationTypes} Events Enabled`}
                    sx={{ background: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }}
                  />
                  {settings.quietHours.enabled && (
                    <Chip
                      icon={<VolumeOff sx={{ color: '#fff !important' }} />}
                      label="Quiet Hours Active"
                      sx={{ background: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }}
                    />
                  )}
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
                <Grid container spacing={1}>
                  <Grid item xs={6}>
                    <Button
                      fullWidth
                      variant="outlined"
                      size="large"
                      startIcon={<Notifications />}
                      onClick={testNotification}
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
                      Test
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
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
                      Reset
                    </Button>
                  </Grid>
                </Grid>
              </Stack>
            </Grid>
          </Grid>
        </HeaderCard>

        {/* Quick Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatsCard elevation={0}>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <IconBox bgcolor="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)">
                    <Email />
                  </IconBox>
                  <Switch
                    checked={settings.master.emailNotifications}
                    onChange={() => handleMasterToggle('emailNotifications')}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': { color: '#3b82f6' },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#3b82f6' },
                    }}
                  />
                </Stack>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', mb: 0.5 }}>
                    Email
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {settings.master.emailNotifications ? 'Enabled' : 'Disabled'}
                  </Typography>
                </Box>
              </Stack>
            </StatsCard>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatsCard elevation={0}>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <IconBox bgcolor="linear-gradient(135deg, #10b981 0%, #059669 100%)">
                    <Sms />
                  </IconBox>
                  <Switch
                    checked={settings.master.smsNotifications}
                    onChange={() => handleMasterToggle('smsNotifications')}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': { color: '#10b981' },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#10b981' },
                    }}
                  />
                </Stack>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', mb: 0.5 }}>
                    SMS
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {settings.master.smsNotifications ? 'Enabled' : 'Disabled'}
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
                    <PhoneAndroid />
                  </IconBox>
                  <Switch
                    checked={settings.master.pushNotifications}
                    onChange={() => handleMasterToggle('pushNotifications')}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': { color: '#8b5cf6' },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#8b5cf6' },
                    }}
                  />
                </Stack>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', mb: 0.5 }}>
                    Push
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {settings.master.pushNotifications ? 'Enabled' : 'Disabled'}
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
                    <DesktopMac />
                  </IconBox>
                  <Switch
                    checked={settings.master.inAppNotifications}
                    onChange={() => handleMasterToggle('inAppNotifications')}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': { color: '#f59e0b' },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#f59e0b' },
                    }}
                  />
                </Stack>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827', mb: 0.5 }}>
                    In-App
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {settings.master.inAppNotifications ? 'Enabled' : 'Disabled'}
                  </Typography>
                </Box>
              </Stack>
            </StatsCard>
          </Grid>
        </Grid>

        {/* Quick Actions */}
        <Box sx={{ mb: 4 }}>
          <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, color: '#111827', mb: 0.5 }}>
                Notification Categories
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Configure notification preferences for each category
              </Typography>
            </Box>
            <Stack direction="row" spacing={2}>
              <Button
                variant="outlined"
                startIcon={<CheckCircle />}
                onClick={enableAll}
                sx={{
                  borderRadius: '12px',
                  borderColor: '#10b981',
                  color: '#10b981',
                  '&:hover': {
                    borderColor: '#059669',
                    background: 'rgba(16, 185, 129, 0.05)',
                  },
                }}
              >
                Enable All
              </Button>
              <Button
                variant="outlined"
                startIcon={<NotificationsOff />}
                onClick={disableAll}
                sx={{
                  borderRadius: '12px',
                  borderColor: '#ef4444',
                  color: '#ef4444',
                  '&:hover': {
                    borderColor: '#dc2626',
                    background: 'rgba(239, 68, 68, 0.05)',
                  },
                }}
              >
                Disable All
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Grid container spacing={3}>
          {/* Main Content */}
          <Grid item xs={12} lg={8}>
            <Stack spacing={3}>
              {Object.entries(settings.categories).map(([category, categorySettings]) => {
                const categoryInfo = categoryIcons[category];
                
                return (
                  <StyledCard key={category} elevation={0}>
                    <Accordion
                      defaultExpanded={category === 'interviews' || category === 'applications'}
                      sx={{
                        boxShadow: 'none',
                        '&:before': { display: 'none' },
                        background: 'transparent',
                      }}
                    >
                      <AccordionSummary
                        expandIcon={<ExpandMore />}
                        sx={{
                          padding: 0,
                          minHeight: 'auto',
                          '& .MuiAccordionSummary-content': {
                            margin: '0',
                          },
                        }}
                      >
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ width: '100%', pr: 2 }}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <IconBox bgcolor={`linear-gradient(135deg, ${categoryInfo.color} 0%, ${alpha(categoryInfo.color, 0.8)} 100%)`}>
                              {categoryInfo.icon}
                            </IconBox>
                            <Box>
                              <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                                {categoryLabels[category]}
                              </Typography>
                              <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                                <Chip
                                  label={categorySettings.priority.toUpperCase()}
                                  size="small"
                                  sx={{
                                    height: '20px',
                                    fontSize: '0.7rem',
                                    background: alpha(priorityColors[categorySettings.priority], 0.1),
                                    color: priorityColors[categorySettings.priority],
                                    fontWeight: 600,
                                  }}
                                />
                                <Typography variant="caption" color="text.secondary">
                                  {Object.values(categorySettings.events).filter(e => e.enabled).length}/{Object.keys(categorySettings.events).length} events enabled
                                </Typography>
                              </Stack>
                            </Box>
                          </Stack>
                          <Switch
                            checked={categorySettings.enabled}
                            onChange={(e) => {
                              e.stopPropagation();
                              handleCategoryToggle(category, 'enabled');
                            }}
                            onClick={(e) => e.stopPropagation()}
                            sx={{
                              '& .MuiSwitch-switchBase.Mui-checked': { color: categoryInfo.color },
                              '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: categoryInfo.color },
                            }}
                          />
                        </Stack>
                      </AccordionSummary>

                      <AccordionDetails sx={{ padding: '24px 0 0 0' }}>
                        <Stack spacing={3}>
                          {categorySettings.enabled && (
                            <>
                              {/* Channel Preferences */}
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: 700, mb: 2, color: '#374151' }}>
                                  Notification Channels
                                </Typography>
                                <Grid container spacing={1.5}>
                                  <Grid item xs={6} sm={3}>
                                    <ChannelButton
                                      fullWidth
                                      active={categorySettings.email}
                                      startIcon={<Email sx={{ fontSize: 20 }} />}
                                      onClick={() => handleCategoryToggle(category, 'email')}
                                      disabled={!settings.master.emailNotifications}
                                    >
                                      Email
                                    </ChannelButton>
                                  </Grid>
                                  <Grid item xs={6} sm={3}>
                                    <ChannelButton
                                      fullWidth
                                      active={categorySettings.sms}
                                      startIcon={<Sms sx={{ fontSize: 20 }} />}
                                      onClick={() => handleCategoryToggle(category, 'sms')}
                                      disabled={!settings.master.smsNotifications}
                                    >
                                      SMS
                                    </ChannelButton>
                                  </Grid>
                                  <Grid item xs={6} sm={3}>
                                    <ChannelButton
                                      fullWidth
                                      active={categorySettings.push}
                                      startIcon={<PhoneAndroid sx={{ fontSize: 20 }} />}
                                      onClick={() => handleCategoryToggle(category, 'push')}
                                      disabled={!settings.master.pushNotifications}
                                    >
                                      Push
                                    </ChannelButton>
                                  </Grid>
                                  <Grid item xs={6} sm={3}>
                                    <ChannelButton
                                      fullWidth
                                      active={categorySettings.inApp}
                                      startIcon={<DesktopMac sx={{ fontSize: 20 }} />}
                                      onClick={() => handleCategoryToggle(category, 'inApp')}
                                      disabled={!settings.master.inAppNotifications}
                                    >
                                      In-App
                                    </ChannelButton>
                                  </Grid>
                                </Grid>
                              </Box>

                              {/* Alert Options */}
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: 700, mb: 2, color: '#374151' }}>
                                  Alert Options
                                </Typography>
                                <Grid container spacing={2}>
                                  <Grid item xs={6} sm={3}>
                                    <Box
                                      sx={{
                                        p: 2,
                                        borderRadius: '12px',
                                        border: '2px solid',
                                        borderColor: categorySettings.sound ? categoryInfo.color : '#e5e7eb',
                                        background: categorySettings.sound ? alpha(categoryInfo.color, 0.05) : '#fff',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                          borderColor: categoryInfo.color,
                                          transform: 'translateY(-2px)',
                                        },
                                      }}
                                      onClick={() => handleCategoryToggle(category, 'sound')}
                                    >
                                      <Stack spacing={1} alignItems="center">
                                        <VolumeUp sx={{ fontSize: 28, color: categorySettings.sound ? categoryInfo.color : '#9ca3af' }} />
                                        <Typography variant="caption" sx={{ fontWeight: 600, textAlign: 'center' }}>
                                          Sound
                                        </Typography>
                                      </Stack>
                                    </Box>
                                  </Grid>
                                  <Grid item xs={6} sm={3}>
                                    <Box
                                      sx={{
                                        p: 2,
                                        borderRadius: '12px',
                                        border: '2px solid',
                                        borderColor: categorySettings.vibration ? categoryInfo.color : '#e5e7eb',
                                        background: categorySettings.vibration ? alpha(categoryInfo.color, 0.05) : '#fff',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                          borderColor: categoryInfo.color,
                                          transform: 'translateY(-2px)',
                                        },
                                      }}
                                      onClick={() => handleCategoryToggle(category, 'vibration')}
                                    >
                                      <Stack spacing={1} alignItems="center">
                                        <VibrationOutlined sx={{ fontSize: 28, color: categorySettings.vibration ? categoryInfo.color : '#9ca3af' }} />
                                        <Typography variant="caption" sx={{ fontWeight: 600, textAlign: 'center' }}>
                                          Vibration
                                        </Typography>
                                      </Stack>
                                    </Box>
                                  </Grid>
                                  <Grid item xs={6} sm={3}>
                                    <Box
                                      sx={{
                                        p: 2,
                                        borderRadius: '12px',
                                        border: '2px solid',
                                        borderColor: categorySettings.badge ? categoryInfo.color : '#e5e7eb',
                                        background: categorySettings.badge ? alpha(categoryInfo.color, 0.05) : '#fff',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                          borderColor: categoryInfo.color,
                                          transform: 'translateY(-2px)',
                                        },
                                      }}
                                      onClick={() => handleCategoryToggle(category, 'badge')}
                                    >
                                      <Stack spacing={1} alignItems="center">
                                        <Badge badgeContent={3} color="error">
                                          <Notifications sx={{ fontSize: 28, color: categorySettings.badge ? categoryInfo.color : '#9ca3af' }} />
                                        </Badge>
                                        <Typography variant="caption" sx={{ fontWeight: 600, textAlign: 'center' }}>
                                          Badge
                                        </Typography>
                                      </Stack>
                                    </Box>
                                  </Grid>
                                  <Grid item xs={6} sm={3}>
                                    <FormControl fullWidth>
                                      <Select
                                        value={categorySettings.priority}
                                        onChange={(e) => handleCategoryToggle(category, 'priority', e.target.value)}
                                        size="small"
                                        sx={{
                                          borderRadius: '12px',
                                          '& .MuiOutlinedInput-notchedOutline': {
                                            borderWidth: '2px',
                                            borderColor: priorityColors[categorySettings.priority],
                                          },
                                          '&:hover .MuiOutlinedInput-notchedOutline': {
                                            borderColor: priorityColors[categorySettings.priority],
                                          },
                                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                            borderColor: priorityColors[categorySettings.priority],
                                          },
                                        }}
                                      >
                                        <MenuItem value="critical">🔴 Critical</MenuItem>
                                        <MenuItem value="high">🟠 High</MenuItem>
                                        <MenuItem value="medium">🔵 Medium</MenuItem>
                                        <MenuItem value="low">⚪ Low</MenuItem>
                                      </Select>
                                    </FormControl>
                                  </Grid>
                                </Grid>
                              </Box>

                              <Divider />

                              {/* Event Types */}
                              <Box>
                                <Typography variant="body2" sx={{ fontWeight: 700, mb: 2, color: '#374151' }}>
                                  Event Types
                                </Typography>
                                <Stack spacing={1}>
                                  {Object.entries(categorySettings.events).map(([event, eventSettings]) => (
                                    <NotificationRow key={event}>
                                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                                        <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1 }}>
                                          <Box
                                            sx={{
                                              width: 8,
                                              height: 8,
                                              borderRadius: '50%',
                                              background: eventSettings.enabled ? categoryInfo.color : '#e5e7eb',
                                              transition: 'all 0.3s ease',
                                            }}
                                          />
                                          <Box sx={{ flex: 1 }}>
                                            <Typography variant="body2" sx={{ fontWeight: 600, color: '#374151' }}>
                                              {event.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                            </Typography>
                                          </Box>
                                          <Chip
                                            label={eventSettings.priority}
                                            size="small"
                                            sx={{
                                              height: '24px',
                                              fontSize: '0.7rem',
                                              background: alpha(priorityColors[eventSettings.priority], 0.1),
                                              color: priorityColors[eventSettings.priority],
                                              fontWeight: 600,
                                              minWidth: '70px',
                                            }}
                                          />
                                        </Stack>
                                        <Switch
                                          checked={eventSettings.enabled}
                                          onChange={() => handleEventToggle(category, event, 'enabled')}
                                          size="small"
                                          sx={{
                                            '& .MuiSwitch-switchBase.Mui-checked': { color: categoryInfo.color },
                                            '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: categoryInfo.color },
                                          }}
                                        />
                                      </Stack>
                                    </NotificationRow>
                                  ))}
                                </Stack>
                              </Box>
                            </>
                          )}
                        </Stack>
                      </AccordionDetails>
                    </Accordion>
                  </StyledCard>
                );
              })}
            </Stack>
          </Grid>

          {/* Right Sidebar */}
          <Grid item xs={12} lg={4}>
            <Stack spacing={3}>
              {/* Quiet Hours */}
              <StyledCard elevation={0}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                  <IconBox bgcolor="linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)">
                    <VolumeOff />
                  </IconBox>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                      Quiet Hours
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Pause non-urgent notifications
                    </Typography>
                  </Box>
                  <Switch
                    checked={settings.quietHours.enabled}
                    onChange={(e) => setSettings({
                      ...settings,
                      quietHours: { ...settings.quietHours, enabled: e.target.checked },
                    })}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': { color: '#6366f1' },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#6366f1' },
                    }}
                  />
                </Stack>

                {settings.quietHours.enabled && (
                  <Stack spacing={2.5}>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <TextField
                          fullWidth
                          label="Start Time"
                          type="time"
                          value={settings.quietHours.start}
                          onChange={(e) => setSettings({
                            ...settings,
                            quietHours: { ...settings.quietHours, start: e.target.value },
                          })}
                          InputLabelProps={{ shrink: true }}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <NightsStay sx={{ fontSize: 20, color: '#6366f1' }} />
                              </InputAdornment>
                            ),
                          }}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '12px',
                              '&.Mui-focused fieldset': {
                                borderColor: '#6366f1',
                                borderWidth: '2px',
                              },
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <TextField
                          fullWidth
                          label="End Time"
                          type="time"
                          value={settings.quietHours.end}
                          onChange={(e) => setSettings({
                            ...settings,
                            quietHours: { ...settings.quietHours, end: e.target.value },
                          })}
                          InputLabelProps={{ shrink: true }}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <WbSunny sx={{ fontSize: 20, color: '#f59e0b' }} />
                              </InputAdornment>
                            ),
                          }}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '12px',
                              '&.Mui-focused fieldset': {
                                borderColor: '#6366f1',
                                borderWidth: '2px',
                              },
                            },
                          }}
                        />
                      </Grid>
                    </Grid>

                    <Box
                      sx={{
                        p: 2,
                        borderRadius: '12px',
                        background: '#f9fafb',
                        border: '1px solid #e5e7eb',
                      }}
                    >
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={settings.quietHours.includeWeekends}
                            onChange={(e) => setSettings({
                              ...settings,
                              quietHours: { ...settings.quietHours, includeWeekends: e.target.checked },
                            })}
                            sx={{
                              color: '#6366f1',
                              '&.Mui-checked': { color: '#6366f1' },
                            }}
                          />
                        }
                        label={
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Weekend sx={{ fontSize: 18, color: '#6b7280' }} />
                            <Typography variant="body2">Apply to weekends</Typography>
                          </Stack>
                        }
                      />
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={settings.quietHours.allowCritical}
                            onChange={(e) => setSettings({
                              ...settings,
                              quietHours: { ...settings.quietHours, allowCritical: e.target.checked },
                            })}
                            sx={{
                              color: '#ef4444',
                              '&.Mui-checked': { color: '#ef4444' },
                            }}
                          />
                        }
                        label={
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Warning sx={{ fontSize: 18, color: '#ef4444' }} />
                            <Typography variant="body2">Allow critical alerts</Typography>
                          </Stack>
                        }
                      />
                    </Box>
                  </Stack>
                )}
              </StyledCard>

              {/* Digest Mode */}
              <StyledCard elevation={0}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                  <IconBox bgcolor="linear-gradient(135deg, #ec4899 0%, #db2777 100%)">
                    <MailOutline />
                  </IconBox>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                      Digest Mode
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Group notifications into digests
                    </Typography>
                  </Box>
                  <Switch
                    checked={settings.frequency.digestMode}
                    onChange={(e) => setSettings({
                      ...settings,
                      frequency: { ...settings.frequency, digestMode: e.target.checked },
                    })}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': { color: '#ec4899' },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#ec4899' },
                    }}
                  />
                </Stack>

                {settings.frequency.digestMode && (
                  <Stack spacing={2}>
                    <FormControl fullWidth>
                      <InputLabel>Frequency</InputLabel>
                      <Select
                        value={settings.frequency.digestFrequency}
                        label="Frequency"
                        onChange={(e) => setSettings({
                          ...settings,
                          frequency: { ...settings.frequency, digestFrequency: e.target.value },
                        })}
                        sx={{
                          borderRadius: '12px',
                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#ec4899',
                            borderWidth: '2px',
                          },
                        }}
                      >
                        <MenuItem value="daily">📅 Daily</MenuItem>
                        <MenuItem value="weekly">📆 Weekly</MenuItem>
                      </Select>
                    </FormControl>

                    <TextField
                      fullWidth
                      label="Delivery Time"
                      type="time"
                      value={settings.frequency.digestTime}
                      onChange={(e) => setSettings({
                        ...settings,
                        frequency: { ...settings.frequency, digestTime: e.target.value },
                      })}
                      InputLabelProps={{ shrink: true }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Schedule sx={{ color: '#ec4899' }} />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '12px',
                          '&.Mui-focused fieldset': {
                            borderColor: '#ec4899',
                            borderWidth: '2px',
                          },
                        },
                      }}
                    />

                    <Box
                      sx={{
                        p: 2,
                        borderRadius: '12px',
                        background: alpha('#ec4899', 0.05),
                        border: '1px solid',
                        borderColor: alpha('#ec4899', 0.2),
                      }}
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Info sx={{ fontSize: 18, color: '#ec4899' }} />
                        <Typography variant="caption" color="text.secondary">
                          Urgent notifications will still be sent immediately
                        </Typography>
                      </Stack>
                    </Box>
                  </Stack>
                )}
              </StyledCard>

              {/* Sound Settings */}
              <StyledCard elevation={0}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                  <IconBox bgcolor="linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)">
                    <VolumeUp />
                  </IconBox>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#111827' }}>
                      Sound & Alerts
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Customize notification sounds
                    </Typography>
                  </Box>
                  <Switch
                    checked={settings.soundSettings.enabled}
                    onChange={(e) => setSettings({
                      ...settings,
                      soundSettings: { ...settings.soundSettings, enabled: e.target.checked },
                    })}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': { color: '#14b8a6' },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { background: '#14b8a6' },
                    }}
                  />
                </Stack>

                {settings.soundSettings.enabled && (
                  <Stack spacing={3}>
                    <Box>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#374151' }}>
                          Volume
                        </Typography>
                        <Chip
                          label={`${settings.soundSettings.volume}%`}
                          size="small"
                          sx={{
                            background: '#14b8a6',
                            color: '#fff',
                            fontWeight: 600,
                          }}
                        />
                      </Stack>
                      <Slider
                        value={settings.soundSettings.volume}
                        onChange={(e, value) => setSettings({
                          ...settings,
                          soundSettings: { ...settings.soundSettings, volume: value },
                        })}
                        min={0}
                        max={100}
                        step={10}
                        marks={[
                          { value: 0, label: '🔇' },
                          { value: 50, label: '🔉' },
                          { value: 100, label: '🔊' },
                        ]}
                        valueLabelDisplay="auto"
                        sx={{
                          color: '#14b8a6',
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

                    <FormControl fullWidth>
                      <InputLabel>Sound Theme</InputLabel>
                      <Select
                        value={settings.soundSettings.soundTheme}
                        label="Sound Theme"
                        onChange={(e) => setSettings({
                          ...settings,
                          soundSettings: { ...settings.soundSettings, soundTheme: e.target.value },
                        })}
                        sx={{
                          borderRadius: '12px',
                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#14b8a6',
                            borderWidth: '2px',
                          },
                        }}
                      >
                        {soundThemes.map((theme) => (
                          <MenuItem key={theme.value} value={theme.value}>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography>{theme.icon}</Typography>
                              <Typography>{theme.label}</Typography>
                            </Stack>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Stack>
                )}
              </StyledCard>

              {/* Current Settings Summary */}
              <StyledCard elevation={0}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#111827' }}>
                  Settings Summary
                </Typography>
                <Stack spacing={1.5}>
                  {[
                    { label: 'Email', value: settings.master.emailNotifications, color: '#3b82f6' },
                    { label: 'SMS', value: settings.master.smsNotifications, color: '#10b981' },
                    { label: 'Push', value: settings.master.pushNotifications, color: '#8b5cf6' },
                    { label: 'In-App', value: settings.master.inAppNotifications, color: '#f59e0b' },
                    { label: 'Digest Mode', value: settings.frequency.digestMode, color: '#ec4899' },
                    { label: 'Quiet Hours', value: settings.quietHours.enabled, color: '#6366f1' },
                    { label: 'Sound', value: settings.soundSettings.enabled, color: '#14b8a6' },
                  ].map((item, index) => (
                    <Box
                      key={index}
                      sx={{
                        p: 1.5,
                        borderRadius: '10px',
                        background: '#f9fafb',
                        border: '1px solid #e5e7eb',
                      }}
                    >
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="body2" sx={{ fontWeight: 500, color: '#374151' }}>
                          {item.label}
                        </Typography>
                        <Chip
                          label={item.value ? 'ON' : 'OFF'}
                          size="small"
                          sx={{
                            height: '24px',
                            fontSize: '0.7rem',
                            background: item.value ? item.color : '#e5e7eb',
                            color: item.value ? '#fff' : '#6b7280',
                            fontWeight: 600,
                            minWidth: '50px',
                          }}
                        />
                      </Stack>
                    </Box>
                  ))}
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
                Enable quiet hours and digest mode to reduce notification fatigue while staying informed.
              </Alert>
            </Stack>
          </Grid>
        </Grid>

        {/* Test Notification Dialog */}
        <Dialog
          open={testDialog}
          onClose={() => setTestDialog(false)}
          PaperProps={{
            sx: {
              borderRadius: '16px',
              minWidth: '400px',
            },
          }}
        >
          <DialogTitle>
            <Stack direction="row" spacing={2} alignItems="center">
              <IconBox bgcolor="linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
                <Notifications />
              </IconBox>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Sending Test Notification
              </Typography>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Box sx={{ textAlign: 'center', py: 3 }}>
              <CircularProgress size={60} sx={{ color: '#667eea' }} />
              <Typography variant="body1" sx={{ mt: 2, color: '#6b7280' }}>
                Please check your devices...
              </Typography>
            </Box>
          </DialogContent>
        </Dialog>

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

export default NotificationSettings;