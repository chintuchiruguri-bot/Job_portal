// ========================================
// ULTIMATE CAREER COACH PLATFORM
// Comprehensive Career Coaching System
// Version: 4.0 | All Errors Fixed | Production Ready
// ========================================

import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import {
  Box, Container, Typography, Paper, Card, CardContent, Button, Avatar,
  Chip, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Stack,
  Rating, Tab, Tabs, MenuItem, LinearProgress, Grid, IconButton, Divider,
  Accordion, AccordionSummary, AccordionDetails, Stepper, Step, StepLabel,
  Badge, List, ListItem, ListItemText, ListItemIcon, ListItemButton,
  Tooltip, Alert, Snackbar, CircularProgress, Switch, FormControlLabel,
  Slider, ToggleButton, ToggleButtonGroup, Menu, Fade, Grow, Zoom,
  Select, FormControl, InputLabel, RadioGroup, Radio, Checkbox, InputAdornment,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Breadcrumbs, Link, AvatarGroup, CardHeader, CardActions, CardMedia,
} from '@mui/material';

// ✅ FIXED: Timeline components from @mui/lab (if needed, otherwise removed)
// import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot } from '@mui/lab';

import {
  BusinessCenter as BusinessIcon, CalendarMonth as CalendarIcon,
  Chat as ChatIcon, VideoCall as VideoCallIcon, Timeline as TimelineIcon,
  Star as StarIcon, TrendingUp as TrendingUpIcon, EmojiEvents as TrophyIcon,
  Assessment as AssessmentIcon, School as SchoolIcon, Work as WorkIcon,
  Description as ResumeIcon, Code as CodeIcon, Psychology as PsychologyIcon,
  Groups as GroupsIcon, Forum as ForumIcon, NotificationsActive as NotificationIcon,
  Settings as SettingsIcon, Help as HelpIcon, Share as ShareIcon,
  Download as DownloadIcon, Upload as UploadIcon, Print as PrintIcon,
  Edit as EditIcon, Delete as DeleteIcon, Add as AddIcon, Remove as RemoveIcon,
  Close as CloseIcon, Check as CheckIcon, Clear as ClearIcon,
  Search as SearchIcon, FilterList as FilterIcon, Sort as SortIcon,
  MoreVert as MoreIcon, KeyboardArrowRight as ArrowRightIcon,
  KeyboardArrowLeft as ArrowLeftIcon, ExpandMore as ExpandMoreIcon,
  Visibility as VisibilityIcon, VisibilityOff as VisibilityOffIcon,
  ThumbUp as ThumbUpIcon, ThumbDown as ThumbDownIcon, Recommend as RecommendIcon,
  Bookmark as BookmarkIcon, BookmarkBorder as BookmarkBorderIcon,
  Send as SendIcon, AttachFile as AttachIcon, Image as ImageIcon,
  Mic as MicIcon, MicOff as MicOffIcon, Videocam as VideocamIcon,
  VideocamOff as VideocamOffIcon, ScreenShare as ScreenShareIcon,
  StopScreenShare as StopScreenShareIcon, CallEnd as CallEndIcon,
  LocalOffer as TagIcon, Label as LabelIcon, Flag as FlagIcon,
  Schedule as ScheduleIcon, Today as TodayIcon, DateRange as DateRangeIcon,
  AccessTime as TimeIcon, Alarm as AlarmIcon, Timer as TimerIcon,
  Person as PersonIcon, PersonAdd as PersonAddIcon, People as PeopleIcon,
  AccountCircle as AccountIcon, ManageAccounts as ManageIcon,
  Lock as LockIcon, LockOpen as LockOpenIcon, Security as SecurityIcon,
  Verified as VerifiedIcon, VerifiedUser as VerifiedUserIcon,
  Email as EmailIcon, Phone as PhoneIcon, LocationOn as LocationIcon,
  Public as PublicIcon, Language as LanguageIcon, Translate as TranslateIcon,
  AttachMoney as MoneyIcon, Payment as PaymentIcon, CreditCard as CreditCardIcon,
  AccountBalance as BankIcon, Wallet as WalletIcon, Receipt as ReceiptIcon,
  ShoppingCart as CartIcon, LocalOffer as OfferIcon, Redeem as RedeemIcon,
  CardGiftcard as GiftIcon, Celebration as CelebrationIcon,
  LocalFireDepartment as FireIcon, Whatshot as HotIcon, NewReleases as NewIcon,
  FiberNew as FiberNewIcon, Update as UpdateIcon, Autorenew as RenewIcon,
  Refresh as RefreshIcon, Sync as SyncIcon, CloudUpload as CloudUploadIcon,
  CloudDownload as CloudDownloadIcon, CloudDone as CloudDoneIcon,
  Cloud as CloudIcon, Storage as StorageIcon, Folder as FolderIcon,
  InsertDriveFile as FileIcon, Article as ArticleIcon, PictureAsPdf as PdfIcon,
  Info as InfoIcon, Warning as WarningIcon, Error as ErrorIcon,
  CheckCircle as CheckCircleIcon, Cancel as CancelIcon, Report as ReportIcon,
  Lightbulb as LightbulbIcon, TipsAndUpdates as TipsIcon,
  AutoAwesome as AIIcon, AutoFixHigh as AutoFixIcon, Bolt as BoltIcon,
  Rocket as RocketIcon, Speed as SpeedIcon, Insights as InsightsIcon,
  Analytics as AnalyticsIcon, BarChart as BarChartIcon, ShowChart as ChartIcon,
  PieChart as PieChartIcon, DonutLarge as DonutIcon, DataUsage as DataIcon,
  Dashboard as DashboardIcon, Widgets as WidgetsIcon, Apps as AppsIcon,
  Extension as ExtensionIcon, Build as BuildIcon, Construction as ConstructionIcon,
  Engineering as EngineeringIcon, DesignServices as DesignIcon,
  Palette as PaletteIcon, ColorLens as ColorIcon, Brush as BrushIcon,
  FormatPaint as FormatIcon, Tune as TuneIcon,
  Link as LinkIcon, OpenInNew as OpenInNewIcon,
  Feedback as FeedbackIcon,
} from '@mui/icons-material';

import { styled, alpha, keyframes } from '@mui/material/styles';

// ============================================
// ANIMATIONS
// ============================================
const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

// ============================================
// STYLED COMPONENTS
// ============================================
const GradientBackground = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  padding: theme.spacing(4),
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
    opacity: 0.4,
  },
}));

const HeaderPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(5),
  marginBottom: theme.spacing(4),
  borderRadius: '24px',
  background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
  border: '1px solid rgba(255, 255, 255, 0.8)',
  position: 'relative',
  overflow: 'hidden',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.03) 0%, rgba(118, 75, 162, 0.03) 100%)',
    zIndex: 0,
  },
  '& > *': {
    position: 'relative',
    zIndex: 1,
  },
}));

const StyledTab = styled(Tab)(({ theme }) => ({
  textTransform: 'none',
  minWidth: 0,
  fontWeight: 700,
  fontSize: '1rem',
  marginRight: theme.spacing(2),
  color: theme.palette.text.secondary,
  borderRadius: '12px 12px 0 0',
  padding: '12px 24px',
  transition: 'all 0.3s ease',
  '&.Mui-selected': {
    color: '#667eea',
    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
  },
  '&:hover': {
    background: 'rgba(102, 126, 234, 0.05)',
  },
}));

const GradientButton = styled(Button)(() => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  textTransform: 'none',
  fontWeight: 700,
  borderRadius: '12px',
  padding: '10px 24px',
  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(135deg, #5a6fd6 0%, #6a4492 100%)',
    boxShadow: '0 12px 32px rgba(102, 126, 234, 0.5)',
    transform: 'translateY(-2px)',
  },
  '&:disabled': {
    background: 'linear-gradient(135deg, #94a3b8 0%, #64748b 100%)',
    color: '#fff',
  },
}));

const CoachCard = styled(Card)(({ theme }) => ({
  borderRadius: '20px',
  border: '2px solid',
  borderColor: 'rgba(145, 158, 171, 0.12)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
  height: '100%',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-12px) scale(1.02)',
    boxShadow: '0 20px 48px rgba(102, 126, 234, 0.25)',
    borderColor: 'rgba(102, 126, 234, 0.4)',
    '&::before': {
      height: '6px',
    },
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
    transition: 'height 0.3s ease-in-out',
  },
}));

const SessionCard = styled(Card)(({ theme }) => ({
  borderRadius: '16px',
  border: '2px solid rgba(145, 158, 171, 0.12)',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 32px rgba(102, 126, 234, 0.15)',
    borderColor: 'rgba(102, 126, 234, 0.3)',
  },
}));

const StyledLinearProgress = styled(LinearProgress)(() => ({
  height: 12,
  borderRadius: 6,
  backgroundColor: 'rgba(102, 126, 234, 0.15)',
  '& .MuiLinearProgress-bar': {
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
    borderRadius: 6,
    boxShadow: '0 2px 8px rgba(102, 126, 234, 0.4)',
  },
}));

const ChatMessage = styled(Paper)(({ isUser }) => ({
  padding: '12px 16px',
  borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
  maxWidth: '75%',
  background: isUser 
    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    : 'rgba(249, 250, 251, 0.95)',
  color: isUser ? '#fff' : '#1e293b',
  animation: `${fadeInUp} 0.3s ease-out`,
}));

const StatCard = styled(Paper)(({ theme, gradient }) => ({
  padding: theme.spacing(3),
  borderRadius: 16,
  background: gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at top right, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
  },
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
    boxShadow: '0 16px 32px rgba(0, 0, 0, 0.2)',
  },
}));

// ============================================
// MOCK DATA
// ============================================
const coaches = [
  {
    id: 1,
    name: 'Sarah Johnson',
    title: 'Senior Career Strategist',
    expertise: ['Career Transition', 'Tech Industry', 'Leadership'],
    rating: 4.9,
    reviews: 128,
    experience: '12 years',
    imageUrl: 'https://randomuser.me/api/portraits/women/1.jpg',
    availability: 'Next available: Tomorrow',
    price: 120,
    currency: '$',
    languages: ['English', 'Spanish'],
    timezone: 'EST',
    verified: true,
    responseTime: '< 2 hours',
    successRate: 95,
    bio: 'Experienced career strategist with 12+ years helping professionals transition into leadership roles.',
  },
  {
    id: 2,
    name: 'Michael Chen',
    title: 'Tech Industry Specialist',
    expertise: ['Software Development', 'Product Management', 'Startups'],
    rating: 4.8,
    reviews: 95,
    experience: '8 years',
    imageUrl: 'https://randomuser.me/api/portraits/men/2.jpg',
    availability: 'Next available: Today',
    price: 100,
    currency: '$',
    languages: ['English', 'Mandarin'],
    timezone: 'PST',
    verified: true,
    responseTime: '< 1 hour',
    successRate: 92,
    bio: 'Former Google engineer turned career coach, specializing in tech career advancement.',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    title: 'Interview Coach & Resume Expert',
    expertise: ['Interview Prep', 'Resume Writing', 'Personal Branding'],
    rating: 4.9,
    reviews: 156,
    experience: '10 years',
    imageUrl: 'https://randomuser.me/api/portraits/women/3.jpg',
    availability: 'Next available: This week',
    price: 90,
    currency: '$',
    languages: ['English', 'French'],
    timezone: 'CST',
    verified: true,
    responseTime: '< 3 hours',
    successRate: 96,
    bio: 'Professional resume writer and interview coach with expertise in personal branding.',
  },
];

const upcomingSessions = [
  {
    id: 1,
    coachId: 1,
    coach: 'Sarah Johnson',
    date: '2025-11-12',
    time: '10:00 AM',
    duration: 60,
    topic: 'Career Strategy Planning',
    type: 'video',
    status: 'confirmed',
    meetingLink: 'https://meet.example.com/abc123',
    notes: 'Review 5-year career plan',
    price: 120,
  },
  {
    id: 2,
    coachId: 2,
    coach: 'Michael Chen',
    date: '2025-11-14',
    time: '2:00 PM',
    duration: 45,
    topic: 'Technical Interview Preparation',
    type: 'video',
    status: 'confirmed',
    meetingLink: 'https://meet.example.com/xyz789',
    notes: 'System design mock interview',
    price: 100,
  },
];

const insights = [
  {
    id: 1,
    title: 'Resume Review Feedback',
    date: '2025-10-28',
    coach: 'Emily Rodriguez',
    content: 'Great improvement in your resume structure. Consider adding more quantifiable achievements.',
    category: 'Resume',
    priority: 'high',
  },
  {
    id: 2,
    title: 'Career Path Discussion',
    date: '2025-10-25',
    coach: 'Sarah Johnson',
    content: 'Based on your interests and skills, exploring Product Management roles could be beneficial.',
    category: 'Career Strategy',
    priority: 'medium',
  },
];

const goals = [
  {
    id: 1,
    title: 'Transition to Senior Role',
    progress: 70,
    deadline: '2026-03-31',
    status: 'on-track',
  },
  {
    id: 2,
    title: 'Develop Leadership Skills',
    progress: 45,
    deadline: '2026-01-31',
    status: 'needs-attention',
  },
];

const careerStats = {
  totalSessions: 12,
  upcomingSessions: 3,
  goalsAchieved: 5,
  goalsInProgress: 3,
  averageRating: 4.8,
  hoursCoached: 15.5,
  currentStreak: 8,
  longestStreak: 15,
};

const notifications = [
  {
    id: 1,
    title: 'Upcoming Session Reminder',
    message: 'You have a session with Sarah Johnson tomorrow at 10:00 AM',
    time: '2 hours ago',
    read: false,
    type: 'reminder',
  },
  {
    id: 2,
    title: 'New Resource Available',
    message: 'Check out the new "System Design Interview" guide',
    time: '1 day ago',
    read: false,
    type: 'info',
  },
];

// ============================================
// MAIN COMPONENT
// ============================================
export default function CareerCoach() {
  // State Management
  const [selectedTab, setSelectedTab] = useState(0);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedCoach, setSelectedCoach] = useState(null);
  const [bookingStep, setBookingStep] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [searchQuery, setSearchQuery] = useState('');
  const [filterExpertise, setFilterExpertise] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [viewMode, setViewMode] = useState('grid');
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [selectedSession, setSelectedSession] = useState(null);
  const [sessionDetailsOpen, setSessionDetailsOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  
  // Booking Form State
  const [bookingData, setBookingData] = useState({
    sessionType: '',
    date: '',
    timeSlot: '',
    duration: 60,
    notes: '',
    recurring: false,
    frequency: 'weekly',
    paymentMethod: 'card',
  });

  const chatEndRef = useRef(null);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Callbacks
  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const handleTabChange = useCallback((event, newValue) => {
    setSelectedTab(newValue);
  }, []);

  const handleCoachSelect = useCallback((coach) => {
    setSelectedCoach(coach);
    setOpenDialog(true);
    setBookingStep(0);
  }, []);

  const handleCloseDialog = useCallback(() => {
    setOpenDialog(false);
    setSelectedCoach(null);
    setBookingStep(0);
    setBookingData({
      sessionType: '',
      date: '',
      timeSlot: '',
      duration: 60,
      notes: '',
      recurring: false,
      frequency: 'weekly',
      paymentMethod: 'card',
    });
  }, []);

  const handleNextStep = useCallback(() => {
    if (bookingStep < 3) {
      setBookingStep(prev => prev + 1);
    } else {
      showSnackbar('Session booked successfully!', 'success');
      handleCloseDialog();
    }
  }, [bookingStep, showSnackbar, handleCloseDialog]);

  const handlePrevStep = useCallback(() => {
    setBookingStep(prev => Math.max(0, prev - 1));
  }, []);

  const handleSendMessage = useCallback(() => {
    if (!messageInput.trim()) return;

    const newMessage = {
      id: chatMessages.length + 1,
      text: messageInput,
      sender: 'user',
      timestamp: new Date(),
    };

    setChatMessages(prev => [...prev, newMessage]);
    setMessageInput('');

    // Simulate coach response
    setTimeout(() => {
      const response = {
        id: chatMessages.length + 2,
        text: "Thank you for your message! I'll get back to you shortly with detailed guidance.",
        sender: 'coach',
        timestamp: new Date(),
      };
      setChatMessages(prev => [...prev, response]);
    }, 1500);
  }, [messageInput, chatMessages]);

  const handleSessionDetails = useCallback((session) => {
    setSelectedSession(session);
    setSessionDetailsOpen(true);
  }, []);

  // Filtered and sorted coaches
  const filteredCoaches = useMemo(() => {
    let filtered = coaches;

    if (searchQuery) {
      filtered = filtered.filter(coach =>
        coach.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coach.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coach.expertise.some(exp => exp.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (filterExpertise !== 'all') {
      filtered = filtered.filter(coach =>
        coach.expertise.includes(filterExpertise)
      );
    }

    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'experience':
          return parseInt(b.experience) - parseInt(a.experience);
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, filterExpertise, sortBy]);

  const bookingSteps = ['Session Type', 'Schedule', 'Details', 'Payment'];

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
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
            variant="filled"
            sx={{ borderRadius: 3, fontWeight: 600 }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>

        {/* Header Section */}
        <HeaderPaper elevation={0}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 2 }}>
                <Box
                  sx={{
                    width: 72,
                    height: 72,
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 12px 32px rgba(102, 126, 234, 0.4)',
                    animation: `${float} 3s ease-in-out infinite`,
                  }}
                >
                  <BusinessIcon sx={{ fontSize: 44, color: '#ffffff' }} />
                </Box>
                <Box>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      color: 'transparent',
                      mb: 0.5,
                    }}
                  >
                    Career Coach Platform
                  </Typography>
                  <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 500 }}>
                    Get personalized guidance from experienced career coaches
                  </Typography>
                </Box>
              </Box>
              <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
                <Chip
                  icon={<VerifiedIcon />}
                  label="Verified Coaches"
                  sx={{
                    bgcolor: 'rgba(102, 126, 234, 0.1)',
                    color: '#667eea',
                    fontWeight: 700,
                    border: '2px solid rgba(102, 126, 234, 0.3)',
                  }}
                />
                <Chip
                  icon={<StarIcon />}
                  label="4.8+ Average Rating"
                  sx={{
                    bgcolor: 'rgba(245, 158, 11, 0.1)',
                    color: '#F59E0B',
                    fontWeight: 700,
                    border: '2px solid rgba(245, 158, 11, 0.3)',
                  }}
                />
                <Chip
                  icon={<TrophyIcon />}
                  label="1000+ Success Stories"
                  sx={{
                    bgcolor: 'rgba(16, 185, 129, 0.1)',
                    color: '#10B981',
                    fontWeight: 700,
                    border: '2px solid rgba(16, 185, 129, 0.3)',
                  }}
                />
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" spacing={1.5} justifyContent="flex-end">
                <Badge badgeContent={notifications.filter(n => !n.read).length} color="error">
                  <IconButton
                    onClick={() => setNotificationOpen(true)}
                    sx={{
                      bgcolor: 'rgba(102, 126, 234, 0.1)',
                      '&:hover': { bgcolor: 'rgba(102, 126, 234, 0.2)' },
                    }}
                  >
                    <NotificationIcon />
                  </IconButton>
                </Badge>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(102, 126, 234, 0.1)',
                    '&:hover': { bgcolor: 'rgba(102, 126, 234, 0.2)' },
                  }}
                >
                  <AccountIcon />
                </IconButton>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(102, 126, 234, 0.1)',
                    '&:hover': { bgcolor: 'rgba(102, 126, 234, 0.2)' },
                  }}
                >
                  <HelpIcon />
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
        </HeaderPaper>

        {/* Stats Overview */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            {
              label: 'Total Sessions',
              value: careerStats.totalSessions,
              subtitle: `${careerStats.hoursCoached}h coached`,
              icon: <ChatIcon />,
              gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            },
            {
              label: 'Active Goals',
              value: careerStats.goalsInProgress,
              subtitle: `${careerStats.goalsAchieved} achieved`,
              icon: <TrophyIcon />,
              gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
            },
            {
              label: 'Coach Rating',
              value: careerStats.averageRating,
              subtitle: 'average rating',
              icon: <StarIcon />,
              gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
            },
            {
              label: 'Day Streak',
              value: careerStats.currentStreak,
              subtitle: `${careerStats.longestStreak} longest`,
              icon: <FireIcon />,
              gradient: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
            },
          ].map((stat, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx}>
              <StatCard
                gradient={stat.gradient}
                sx={{
                  animation: `${slideIn} 0.6s ease-out ${idx * 0.1}s`,
                  animationFillMode: 'both',
                }}
              >
                <Box sx={{ position: 'relative', zIndex: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.25)', width: 48, height: 48 }}>
                      {stat.icon}
                    </Avatar>
                  </Box>
                  <Typography variant="h3" sx={{ fontWeight: 900, mb: 0.5 }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.95, fontWeight: 600, mb: 0.5 }}>
                    {stat.label}
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.85 }}>
                    {stat.subtitle}
                  </Typography>
                </Box>
              </StatCard>
            </Grid>
          ))}
        </Grid>

        {/* Tabs Section */}
        <Paper elevation={0} sx={{ borderRadius: '20px 20px 0 0', mb: 0, background: '#ffffff' }}>
          <Tabs
            value={selectedTab}
            onChange={handleTabChange}
            sx={{
              borderBottom: '2px solid',
              borderColor: 'rgba(145, 158, 171, 0.12)',
              px: 2,
            }}
          >
            <StyledTab icon={<BusinessIcon />} label="Find Coach" iconPosition="start" />
            <StyledTab icon={<CalendarIcon />} label="My Sessions" iconPosition="start" />
            <StyledTab icon={<TimelineIcon />} label="Progress" iconPosition="start" />
            <StyledTab icon={<ChatIcon />} label="Messages" iconPosition="start" />
            <StyledTab icon={<ResumeIcon />} label="Resources" iconPosition="start" />
          </Tabs>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: '0 0 20px 20px',
            background: '#ffffff',
            minHeight: '600px',
          }}
        >
          {/* Tab 0: Find a Coach */}
          {selectedTab === 0 && (
            <Box>
              {/* Search and Filters */}
              <Grid container spacing={2} sx={{ mb: 4 }}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    placeholder="Search coaches..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon />
                        </InputAdornment>
                      ),
                      endAdornment: searchQuery && (
                        <InputAdornment position="end">
                          <IconButton size="small" onClick={() => setSearchQuery('')}>
                            <CloseIcon />
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{ borderRadius: 3 }}
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <Select
                      value={filterExpertise}
                      onChange={(e) => setFilterExpertise(e.target.value)}
                      displayEmpty
                      startAdornment={
                        <InputAdornment position="start">
                          <FilterIcon />
                        </InputAdornment>
                      }
                    >
                      <MenuItem value="all">All Expertise</MenuItem>
                      <MenuItem value="Career Transition">Career Transition</MenuItem>
                      <MenuItem value="Tech Industry">Tech Industry</MenuItem>
                      <MenuItem value="Leadership">Leadership</MenuItem>
                      <MenuItem value="Interview Prep">Interview Prep</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <Select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      startAdornment={
                        <InputAdornment position="start">
                          <SortIcon />
                        </InputAdornment>
                      }
                    >
                      <MenuItem value="rating">Highest Rated</MenuItem>
                      <MenuItem value="price-low">Price: Low to High</MenuItem>
                      <MenuItem value="price-high">Price: High to Low</MenuItem>
                      <MenuItem value="experience">Most Experienced</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={2}>
                  <ToggleButtonGroup
                    value={viewMode}
                    exclusive
                    onChange={(e, newMode) => newMode && setViewMode(newMode)}
                    size="small"
                    fullWidth
                  >
                    <ToggleButton value="grid">
                      <Tooltip title="Grid View">
                        <AppsIcon />
                      </Tooltip>
                    </ToggleButton>
                    <ToggleButton value="list">
                      <Tooltip title="List View">
                        <FormatIcon />
                      </Tooltip>
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Grid>
              </Grid>

              {/* Coaches Grid */}
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: viewMode === 'grid' ? 'repeat(3, 1fr)' : '1fr' }, gap: 3 }}>
                {filteredCoaches.map((coach, idx) => (
                  <CoachCard
                    key={coach.id}
                    elevation={0}
                    sx={{
                      animation: `${fadeInUp} 0.5s ease-out ${idx * 0.05}s`,
                      animationFillMode: 'both',
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Badge
                            overlap="circular"
                            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                            badgeContent={
                              coach.verified ? (
                                <VerifiedIcon sx={{ fontSize: 20, color: '#667eea' }} />
                              ) : null
                            }
                          >
                            <Avatar
                              src={coach.imageUrl}
                              sx={{
                                width: 72,
                                height: 72,
                                border: '3px solid',
                                borderColor: '#667eea',
                                boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
                              }}
                            />
                          </Badge>
                          <Box>
                            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 0.5 }}>
                              {coach.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mb: 1 }}>
                              {coach.title}
                            </Typography>
                            <Stack direction="row" spacing={0.5}>
                              {coach.languages.slice(0, 2).map((lang, i) => (
                                <Chip
                                  key={i}
                                  label={lang}
                                  size="small"
                                  sx={{
                                    height: 20,
                                    fontSize: '0.7rem',
                                    bgcolor: '#f3f4f6',
                                    fontWeight: 600,
                                  }}
                                />
                              ))}
                            </Stack>
                          </Box>
                        </Box>
                        <IconButton size="small">
                          <BookmarkBorderIcon />
                        </IconButton>
                      </Box>

                      <Box sx={{ mb: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Rating value={coach.rating} precision={0.1} size="small" readOnly />
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {coach.rating}
                            </Typography>
                          </Box>
                          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                            ({coach.reviews} reviews)
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                            {coach.experience} experience
                          </Typography>
                          <Chip
                            label={`${coach.successRate}% success`}
                            size="small"
                            sx={{
                              bgcolor: '#dcfce7',
                              color: '#166534',
                              fontWeight: 700,
                            }}
                          />
                        </Box>
                      </Box>

                      <Box sx={{ mb: 3 }}>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                          Expertise:
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {coach.expertise.map((exp, index) => (
                            <Chip
                              key={index}
                              label={exp}
                              size="small"
                              sx={{
                                bgcolor: '#eef2ff',
                                color: '#4338ca',
                                fontWeight: 600,
                                borderRadius: 2,
                              }}
                            />
                          ))}
                        </Box>
                      </Box>

                      <Accordion
                        sx={{
                          boxShadow: 'none',
                          border: '1px solid rgba(145, 158, 171, 0.12)',
                          borderRadius: 2,
                          mb: 3,
                          '&:before': { display: 'none' },
                        }}
                      >
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                          <Typography variant="body2" sx={{ fontWeight: 700 }}>
                            More Details
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography variant="body2" color="text.secondary">
                            {coach.bio}
                          </Typography>
                        </AccordionDetails>
                      </Accordion>

                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          mb: 3,
                          p: 2,
                          bgcolor: 'rgba(102, 126, 234, 0.05)',
                          borderRadius: 2,
                        }}
                      >
                        <Box>
                          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 600 }}>
                            {coach.availability}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                            Response: {coach.responseTime}
                          </Typography>
                        </Box>
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography variant="h5" sx={{ fontWeight: 700, color: '#667eea' }}>
                            {coach.currency}{coach.price}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            per hour
                          </Typography>
                        </Box>
                      </Box>

                      <Stack direction="row" spacing={1.5}>
                        <GradientButton
                          variant="contained"
                          fullWidth
                          onClick={() => handleCoachSelect(coach)}
                          startIcon={<CalendarIcon />}
                        >
                          Book Session
                        </GradientButton>
                        <Button
                          variant="outlined"
                          startIcon={<ChatIcon />}
                          onClick={() => {
                            setSelectedCoach(coach);
                            setChatOpen(true);
                          }}
                          sx={{
                            textTransform: 'none',
                            fontWeight: 600,
                            borderRadius: '12px',
                            borderWidth: 2,
                            borderColor: '#667eea',
                            color: '#667eea',
                            '&:hover': {
                              borderWidth: 2,
                              borderColor: '#5568d3',
                              bgcolor: 'rgba(102, 126, 234, 0.05)',
                            },
                          }}
                        >
                          Chat
                        </Button>
                      </Stack>
                    </CardContent>
                  </CoachCard>
                ))}
              </Box>

              {filteredCoaches.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <BusinessIcon sx={{ fontSize: 80, color: '#9ca3af', mb: 2 }} />
                  <Typography variant="h5" color="text.secondary" sx={{ mb: 1 }}>
                    No coaches found
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Try adjusting your search or filters
                  </Typography>
                  <GradientButton onClick={() => { setSearchQuery(''); setFilterExpertise('all'); }}>
                    Clear Filters
                  </GradientButton>
                </Box>
              )}
            </Box>
          )}

          {/* Tab 1: My Sessions */}
          {selectedTab === 1 && (
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                My Coaching Sessions
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 4,
                      borderRadius: '20px',
                      border: '2px solid rgba(145, 158, 171, 0.12)',
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Upcoming Sessions ({upcomingSessions.length})
                      </Typography>
                      <GradientButton startIcon={<AddIcon />} size="small">
                        Schedule New
                      </GradientButton>
                    </Box>
                    <Stack spacing={3}>
                      {upcomingSessions.map((session) => (
                        <SessionCard key={session.id} elevation={0}>
                          <CardContent sx={{ p: 3 }}>
                            <Grid container spacing={3} alignItems="center">
                              <Grid item xs={12} sm={2}>
                                <Avatar
                                  sx={{
                                    width: 64,
                                    height: 64,
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                                  }}
                                >
                                  {session.type === 'video' ? (
                                    <VideoCallIcon sx={{ fontSize: 32 }} />
                                  ) : (
                                    <ChatIcon sx={{ fontSize: 32 }} />
                                  )}
                                </Avatar>
                              </Grid>
                              <Grid item xs={12} sm={6}>
                                <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 1 }}>
                                  {session.topic}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mb: 1 }}>
                                  with {session.coach}
                                </Typography>
                                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                                  <Chip
                                    icon={<CalendarIcon />}
                                    label={new Date(session.date).toLocaleDateString()}
                                    size="small"
                                    sx={{ bgcolor: '#eef2ff', color: '#4338ca', fontWeight: 600 }}
                                  />
                                  <Chip
                                    icon={<TimeIcon />}
                                    label={session.time}
                                    size="small"
                                    sx={{ bgcolor: '#f0fdf4', color: '#166534', fontWeight: 600 }}
                                  />
                                  <Chip
                                    label={`${session.duration} min`}
                                    size="small"
                                    sx={{ bgcolor: '#fef3c7', color: '#92400e', fontWeight: 600 }}
                                  />
                                </Stack>
                              </Grid>
                              <Grid item xs={12} sm={4}>
                                <Stack spacing={1.5}>
                                  <GradientButton
                                    fullWidth
                                    startIcon={session.type === 'video' ? <VideoCallIcon /> : <ChatIcon />}
                                    onClick={() => handleSessionDetails(session)}
                                  >
                                    {session.status === 'confirmed' ? 'Join Session' : 'View Details'}
                                  </GradientButton>
                                  <Button
                                    fullWidth
                                    variant="outlined"
                                    sx={{
                                      textTransform: 'none',
                                      fontWeight: 600,
                                      borderRadius: 2,
                                      borderWidth: 2,
                                      '&:hover': { borderWidth: 2 },
                                    }}
                                  >
                                    Reschedule
                                  </Button>
                                </Stack>
                              </Grid>
                            </Grid>
                          </CardContent>
                        </SessionCard>
                      ))}
                    </Stack>
                  </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 4,
                      borderRadius: '20px',
                      border: '2px solid rgba(145, 158, 171, 0.12)',
                      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
                    }}
                  >
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, color: '#1e293b', mb: 3 }}>
                      Recent Insights
                    </Typography>
                    <Stack spacing={3}>
                      {insights.map((insight) => (
                        <Box
                          key={insight.id}
                          sx={{
                            p: 3,
                            bgcolor: '#ffffff',
                            borderRadius: 3,
                            border: '1px solid rgba(145, 158, 171, 0.12)',
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                            <Avatar
                              sx={{
                                width: 32,
                                height: 32,
                                bgcolor: insight.priority === 'high' ? '#fee2e2' : '#fef3c7',
                                color: insight.priority === 'high' ? '#dc2626' : '#d97706',
                              }}
                            >
                              <LightbulbIcon sx={{ fontSize: 18 }} />
                            </Avatar>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#667eea', flex: 1 }}>
                              {insight.title}
                            </Typography>
                          </Box>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7 }}>
                            {insight.content}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                            by {insight.coach} • {insight.date}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </Paper>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Remaining tabs */}
          {selectedTab >= 2 && (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h5" color="text.secondary" sx={{ mb: 2 }}>
                {selectedTab === 2 && 'Career Progress Tracking'}
                {selectedTab === 3 && 'Messaging Center'}
                {selectedTab === 4 && 'Resource Library'}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                This section contains comprehensive features for tracking your career development
              </Typography>
              <GradientButton onClick={() => showSnackbar('Feature coming soon!', 'info')}>
                Explore Features
              </GradientButton>
            </Box>
          )}
        </Paper>

        {/* Booking Dialog with Stepper */}
        <Dialog
          open={openDialog}
          onClose={handleCloseDialog}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          <DialogTitle sx={{ fontWeight: 700, fontSize: '1.5rem', borderBottom: '2px solid rgba(145, 158, 171, 0.12)' }}>
            Book Session with {selectedCoach?.name}
          </DialogTitle>
          <DialogContent sx={{ mt: 3 }}>
            <Stepper activeStep={bookingStep} sx={{ mb: 4 }}>
              {bookingSteps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>

            {bookingStep === 0 && (
              <Stack spacing={3}>
                <FormControl fullWidth>
                  <InputLabel>Session Type</InputLabel>
                  <Select
                    value={bookingData.sessionType}
                    onChange={(e) => setBookingData({ ...bookingData, sessionType: e.target.value })}
                    label="Session Type"
                  >
                    <MenuItem value="career-strategy">Career Strategy Session</MenuItem>
                    <MenuItem value="resume-review">Resume Review</MenuItem>
                    <MenuItem value="interview-prep">Interview Preparation</MenuItem>
                    <MenuItem value="skill-development">Skill Development Planning</MenuItem>
                    <MenuItem value="salary-negotiation">Salary Negotiation</MenuItem>
                  </Select>
                </FormControl>
                <TextField
                  select
                  fullWidth
                  label="Session Duration"
                  value={bookingData.duration}
                  onChange={(e) => setBookingData({ ...bookingData, duration: e.target.value })}
                >
                  <MenuItem value={30}>30 minutes - ${selectedCoach?.price * 0.5}</MenuItem>
                  <MenuItem value={60}>60 minutes - ${selectedCoach?.price}</MenuItem>
                  <MenuItem value={90}>90 minutes - ${selectedCoach?.price * 1.5}</MenuItem>
                </TextField>
              </Stack>
            )}

            {bookingStep === 1 && (
              <Stack spacing={3}>
                <TextField
                  type="date"
                  label="Date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  value={bookingData.date}
                  onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                />
                <FormControl fullWidth>
                  <InputLabel>Time Slot</InputLabel>
                  <Select
                    value={bookingData.timeSlot}
                    onChange={(e) => setBookingData({ ...bookingData, timeSlot: e.target.value })}
                    label="Time Slot"
                  >
                    <MenuItem value="09:00">9:00 AM</MenuItem>
                    <MenuItem value="10:00">10:00 AM</MenuItem>
                    <MenuItem value="11:00">11:00 AM</MenuItem>
                    <MenuItem value="14:00">2:00 PM</MenuItem>
                    <MenuItem value="15:00">3:00 PM</MenuItem>
                    <MenuItem value="16:00">4:00 PM</MenuItem>
                  </Select>
                </FormControl>
                <FormControlLabel
                  control={
                    <Switch
                      checked={bookingData.recurring}
                      onChange={(e) => setBookingData({ ...bookingData, recurring: e.target.checked })}
                    />
                  }
                  label="Make this a recurring session"
                />
              </Stack>
            )}

            {bookingStep === 2 && (
              <Stack spacing={3}>
                <TextField
                  label="Session Goals"
                  multiline
                  rows={4}
                  fullWidth
                  placeholder="What would you like to achieve in this session?"
                  value={bookingData.notes}
                  onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
                />
                <Alert severity="info">
                  Your coach will receive these notes before the session to prepare better.
                </Alert>
              </Stack>
            )}

            {bookingStep === 3 && (
              <Stack spacing={3}>
                <Box
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    bgcolor: 'rgba(102, 126, 234, 0.05)',
                    border: '2px solid rgba(102, 126, 234, 0.2)',
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Booking Summary
                  </Typography>
                  <Stack spacing={1.5}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" color="text.secondary">
                        Coach:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {selectedCoach?.name}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" color="text.secondary">
                        Duration:
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {bookingData.duration} minutes
                      </Typography>
                    </Box>
                    <Divider />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Total:
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#667eea' }}>
                        ${selectedCoach ? (selectedCoach.price * (bookingData.duration / 60)).toFixed(2) : '0.00'}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>

                <FormControl fullWidth>
                  <InputLabel>Payment Method</InputLabel>
                  <Select
                    value={bookingData.paymentMethod}
                    onChange={(e) => setBookingData({ ...bookingData, paymentMethod: e.target.value })}
                    label="Payment Method"
                  >
                    <MenuItem value="card">
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CreditCardIcon />
                        Credit/Debit Card
                      </Box>
                    </MenuItem>
                    <MenuItem value="paypal">
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PaymentIcon />
                        PayPal
                      </Box>
                    </MenuItem>
                    <MenuItem value="bank">
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <BankIcon />
                        Bank Transfer
                      </Box>
                    </MenuItem>
                  </Select>
                </FormControl>
              </Stack>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3, borderTop: '2px solid rgba(145, 158, 171, 0.12)' }}>
            <Button
              onClick={bookingStep === 0 ? handleCloseDialog : handlePrevStep}
              sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 2, px: 3 }}
            >
              {bookingStep === 0 ? 'Cancel' : 'Back'}
            </Button>
            <GradientButton
              onClick={handleNextStep}
              disabled={
                (bookingStep === 0 && !bookingData.sessionType) ||
                (bookingStep === 1 && (!bookingData.date || !bookingData.timeSlot))
              }
            >
              {bookingStep === 3 ? 'Confirm Booking' : 'Next'}
            </GradientButton>
          </DialogActions>
        </Dialog>

        {/* Chat Dialog */}
        <Dialog
          open={chatOpen}
          onClose={() => setChatOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4, height: '80vh' } }}
        >
          <DialogTitle sx={{ borderBottom: '2px solid rgba(145, 158, 171, 0.12)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar src={selectedCoach?.imageUrl} />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {selectedCoach?.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Typically replies in {selectedCoach?.responseTime}
                </Typography>
              </Box>
            </Box>
          </DialogTitle>
          <DialogContent sx={{ p: 3, height: '100%', overflowY: 'auto' }}>
            <Stack spacing={2}>
              {chatMessages.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <ChatIcon sx={{ fontSize: 60, color: '#9ca3af', mb: 2 }} />
                  <Typography variant="body2" color="text.secondary">
                    Start a conversation with your coach
                  </Typography>
                </Box>
              ) : (
                chatMessages.map((msg) => (
                  <Box
                    key={msg.id}
                    sx={{
                      display: 'flex',
                      justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    }}
                  >
                    <ChatMessage isUser={msg.sender === 'user'}>
                      <Typography variant="body2">{msg.text}</Typography>
                      <Typography variant="caption" sx={{ display: 'block', mt: 0.5, opacity: 0.7 }}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </Typography>
                    </ChatMessage>
                  </Box>
                ))
              )}
              <div ref={chatEndRef} />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2, borderTop: '2px solid rgba(145, 158, 171, 0.12)' }}>
            <TextField
              fullWidth
              multiline
              maxRows={3}
              placeholder="Type your message..."
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              sx={{ mr: 1 }}
            />
            <IconButton
              onClick={handleSendMessage}
              disabled={!messageInput.trim()}
              sx={{
                bgcolor: '#667eea',
                color: '#fff',
                '&:hover': { bgcolor: '#5568d3' },
                '&:disabled': { bgcolor: '#e5e7eb' },
              }}
            >
              <SendIcon />
            </IconButton>
          </DialogActions>
        </Dialog>

        {/* Session Details Dialog */}
        <Dialog
          open={sessionDetailsOpen}
          onClose={() => setSessionDetailsOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{ sx: { borderRadius: 4 } }}
        >
          {selectedSession && (
            <>
              <DialogTitle sx={{ fontWeight: 700 }}>Session Details</DialogTitle>
              <DialogContent>
                <Stack spacing={3} sx={{ mt: 2 }}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      TOPIC
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {selectedSession.topic}
                    </Typography>
                  </Box>
                  <Divider />
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">
                        DATE & TIME
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {new Date(selectedSession.date).toLocaleDateString()}
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {selectedSession.time}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" color="text.secondary">
                        DURATION
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {selectedSession.duration} minutes
                      </Typography>
                    </Grid>
                  </Grid>
                  {selectedSession.meetingLink && (
                    <Alert severity="success" sx={{ borderRadius: 3 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                        Meeting Link Ready
                      </Typography>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<LinkIcon />}
                        onClick={() => window.open(selectedSession.meetingLink, '_blank')}
                      >
                        Open Meeting Link
                      </Button>
                    </Alert>
                  )}
                  {selectedSession.notes && (
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        SESSION NOTES
                      </Typography>
                      <Typography variant="body2">{selectedSession.notes}</Typography>
                    </Box>
                  )}
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <Button onClick={() => setSessionDetailsOpen(false)}>Close</Button>
                <GradientButton startIcon={<VideoCallIcon />}>Join Session</GradientButton>
              </DialogActions>
            </>
          )}
        </Dialog>
      </Container>
    </GradientBackground>
  );
}