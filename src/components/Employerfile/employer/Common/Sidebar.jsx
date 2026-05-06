import React, { useState, useEffect, useMemo, useCallback, useContext } from 'react';
import PropTypes from 'prop-types';
import { styled, useTheme, alpha, keyframes } from '@mui/material/styles';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  TextField,
  InputAdornment,
  Tooltip,
  Chip,
  Stack,
  Paper,
  Collapse,
  Switch,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  Breadcrumbs,
  Link,
  useMediaQuery,
  Fab,
  Zoom,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  Alert,
  Snackbar,
  ListItemAvatar,
  CircularProgress,
  Tabs,
  Tab,
  FormControlLabel,
} from '@mui/material';
import {
  // Navigation & Layout
  Dashboard as DashboardIcon,
  Menu as MenuIcon,
  ChevronLeft,
  ChevronRight,
  Home,
  NavigateNext,
  ExpandLess,
  ExpandMore,
  Close as CloseIcon,
  KeyboardArrowUp,
  Fullscreen,
  FullscreenExit,
  
  // Employer Core Features
  Work as WorkIcon,
  PostAdd as PostAddIcon,
  Description as DescriptionIcon,
  Assignment as AssignmentIcon,
  AssignmentTurnedIn as AssignmentTurnedInIcon,
  AssignmentLate as AssignmentLateIcon,
  Drafts as DraftsIcon,
  Archive as ArchiveIcon,
  
  // Candidates & Hiring
  People as PeopleIcon,
  PersonSearch as PersonSearchIcon,
  HowToReg as HowToRegIcon,
  PersonOff as PersonOffIcon,
  GroupAdd as GroupAddIcon,
  Diversity3 as Diversity3Icon,
  
  // Interviews & Scheduling
  Event as EventIcon,
  Schedule as ScheduleIcon,
  VideoCall as VideoCallIcon,
  CalendarMonth as CalendarMonthIcon,
  EventAvailable as EventAvailableIcon,
  EventBusy as EventBusyIcon,
  
  // Analytics & Reports
  Analytics as AnalyticsIcon,
  Assessment as AssessmentIcon,
  TrendingUp as TrendingUpIcon,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  Insights as InsightsIcon,
  Leaderboard as LeaderboardIcon,
  
  // Communication
  Message as MessageIcon,
  Mail as MailIcon,
  Email as EmailIcon,
  Send as SendIcon,
  Forum as ForumIcon,
  Campaign as CampaignIcon,
  Notifications as NotificationsIcon,
  NotificationsActive as NotificationsActiveIcon,
  
  // Company & Branding
  Business as BusinessIcon,
  BusinessCenter as BusinessCenterIcon,
  CorporateFare as CorporateFareIcon,
  Apartment as ApartmentIcon,
  Domain as DomainIcon,
  Verified as VerifiedIcon,
  
  // Finance & Billing
  CreditCard as CreditCardIcon,
  Payment as PaymentIcon,
  Receipt as ReceiptIcon,
  AccountBalance as AccountBalanceIcon,
  Savings as SavingsIcon,
  
  // Settings & Account
  Settings as SettingsIcon,
  Security as SecurityIcon,
  ManageAccounts as ManageAccountsIcon,
  AccountCircle as AccountCircleIcon,
  AdminPanelSettings as AdminPanelSettingsIcon,
  Tune as TuneIcon,
  
  // Support & Help
  Help as HelpIcon,
  HelpOutline as HelpOutlineIcon,
  Support as SupportIcon,
  QuestionAnswer as QuestionAnswerIcon,
  Feedback as FeedbackIcon,
  ContactSupport as ContactSupportIcon,
  
  // Actions
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Sort as SortIcon,
  Refresh as RefreshIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Print as PrintIcon,
  Share as ShareIcon,
  MoreVert as MoreVertIcon,
  
  // Status & Indicators
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  PriorityHigh as PriorityHighIcon,
  FiberNew as FiberNewIcon,
  Bolt as BoltIcon,
  
  // Theme
  Brightness4 as Brightness4Icon,
  Brightness7 as Brightness7Icon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  
  // Misc
  Logout as LogoutIcon,
  Login as LoginIcon,
  Language as LanguageIcon,
  Public as PublicIcon,
  Speed as SpeedIcon,
  Rocket as RocketIcon,
  AutoAwesome as AutoAwesomeIcon,
  Psychology as PsychologyIcon,
  SmartToy as SmartToyIcon,
  EmojiEvents as EmojiEventsIcon,
  CardMembership as CardMembershipIcon,
  Workspace as WorkspaceIcon,
  HandshakeOutlined as HandshakeIcon,
  Timeline as TimelineIcon,
} from '@mui/icons-material';

// ==================== ANIMATIONS ====================
const pulseAnimation = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
`;

const shimmerAnimation = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const glowAnimation = keyframes`
  0%, 100% { box-shadow: 0 0 5px rgba(102, 126, 234, 0.4); }
  50% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.8); }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(20px); }
  to { opacity: 1; transform: translateX(0); }
`;

const slideInLeft = keyframes`
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: translateX(0); }
`;

const rippleAnimation = keyframes`
  0% { transform: scale(0.8); opacity: 1; }
  100% { transform: scale(2.4); opacity: 0; }
`;

// ==================== CONSTANTS ====================
const drawerWidth = 290;
const drawerCollapsedWidth = 76;

// ==================== STYLED COMPONENTS ====================
const Main = styled('main', {
  shouldForwardProp: (prop) => prop !== 'open' && prop !== 'collapsed',
})(({ theme, open, collapsed }) => {
  const getMargin = () => {
    if (!open) return 0;
    if (collapsed) return drawerCollapsedWidth;
    return drawerWidth;
  };

  return {
    flexGrow: 1,
    padding: 0,
    margin: 0,
    paddingTop: 70,
    transition: theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.easeInOut,
      duration: theme.transitions.duration.standard,
    }),
    marginLeft: getMargin(),
    width: `calc(100% - ${getMargin()}px)`,
    minHeight: '100vh',
    overflowY: 'auto',
    overflowX: 'hidden',
    boxSizing: 'border-box',
    background: theme.palette.mode === 'dark'
      ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
      : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
    
    // Custom Scrollbar
    '&::-webkit-scrollbar': {
      width: 10,
    },
    '&::-webkit-scrollbar-track': {
      background: theme.palette.mode === 'dark'
        ? 'rgba(102, 126, 234, 0.1)'
        : 'rgba(102, 126, 234, 0.05)',
    },
    '&::-webkit-scrollbar-thumb': {
      background: theme.palette.mode === 'dark'
        ? 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)'
        : 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
      borderRadius: 5,
      border: '2px solid transparent',
      backgroundClip: 'padding-box',
      '&:hover': {
        background: 'linear-gradient(180deg, #764ba2 0%, #667eea 100%)',
      },
    },
    
    [theme.breakpoints.down('md')]: {
      marginLeft: 0,
      width: '100%',
      paddingTop: 64,
    },
  };
});

const AppBarStyled = styled(AppBar, {
  shouldForwardProp: (prop) => prop !== 'open' && prop !== 'collapsed',
})(({ theme, open, collapsed }) => {
  const getWidth = () => {
    if (!open) return '100%';
    if (collapsed) return `calc(100% - ${drawerCollapsedWidth}px)`;
    return `calc(100% - ${drawerWidth}px)`;
  };

  const getMarginLeft = () => {
    if (!open) return 0;
    if (collapsed) return drawerCollapsedWidth;
    return drawerWidth;
  };

  return {
    transition: theme.transitions.create(['margin', 'width'], {
      // easing: theme.transitions.easing.easeInOut,
      duration: theme.transitions.duration.standard,
    }),
    width: getWidth(),
    marginLeft: getMarginLeft(),
    height: 70,
    background: theme.palette.mode === 'dark'
      ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.95) 100%)'
      : 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 0.98) 100%)',
    backdropFilter: 'blur(20px)',
    boxShadow: theme.palette.mode === 'dark'
      ? '0 4px 30px rgba(0, 0, 0, 0.3)'
      : '0 4px 30px rgba(0, 0, 0, 0.08)',
    borderBottom: `1px solid ${theme.palette.mode === 'dark' 
      ? 'rgba(255, 255, 255, 0.08)' 
      : 'rgba(0, 0, 0, 0.06)'}`,
    boxSizing: 'border-box',
    [theme.breakpoints.down('md')]: {
      width: '100%',
      marginLeft: 0,
      height: 64,
    },
  };
});

const DrawerStyled = styled(Drawer)(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: drawerWidth,
    boxSizing: 'border-box',
    borderRight: 'none',
    background: theme.palette.mode === 'dark'
      ? 'linear-gradient(180deg, #1e1b4b 0%, #312e81 50%, #4c1d95 100%)'
      : 'linear-gradient(180deg, #667eea 0%, #764ba2 50%, #9333ea 100%)',
    color: 'white',
    position: 'fixed',
    top: 0,
    left: 0,
    height: '100vh',
    overflowX: 'hidden',
    overflowY: 'auto',
    transition: theme.transitions.create('width', {
      // easing: theme.transitions.easing.easeInOut,
      duration: theme.transitions.duration.standard,
    }),
    zIndex: theme.zIndex.drawer,
    boxShadow: '4px 0 30px rgba(0, 0, 0, 0.15)',
    '&::-webkit-scrollbar': {
      width: 8,
    },
    '&::-webkit-scrollbar-track': {
      background: 'rgba(0, 0, 0, 0.1)',
    },
    '&::-webkit-scrollbar-thumb': {
      background: 'rgba(255, 255, 255, 0.3)',
      borderRadius: 4,
      '&:hover': {
        background: 'rgba(255, 255, 255, 0.5)',
      },
    },
  },
}));

const DrawerCollapsedStyled = styled(Drawer)(({ theme }) => ({
  width: drawerCollapsedWidth,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: drawerCollapsedWidth,
    boxSizing: 'border-box',
    borderRight: 'none',
    background: theme.palette.mode === 'dark'
      ? 'linear-gradient(180deg, #1e1b4b 0%, #312e81 50%, #4c1d95 100%)'
      : 'linear-gradient(180deg, #667eea 0%, #764ba2 50%, #9333ea 100%)',
    color: 'white',
    position: 'fixed',
    top: 0,
    left: 0,
    height: '100vh',
    overflowX: 'hidden',
    overflowY: 'auto',
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.easeInOut,
      duration: theme.transitions.duration.standard,
    }),
    zIndex: theme.zIndex.drawer,
    boxShadow: '4px 0 30px rgba(0, 0, 0, 0.15)',
    '&::-webkit-scrollbar': {
      width: 6,
    },
    '&::-webkit-scrollbar-track': {
      background: 'rgba(0, 0, 0, 0.1)',
    },
    '&::-webkit-scrollbar-thumb': {
      background: 'rgba(255, 255, 255, 0.3)',
      borderRadius: 3,
      '&:hover': {
        background: 'rgba(255, 255, 255, 0.5)',
      },
    },
  },
}));

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(2, 2.5),
  minHeight: 70,
  height: 70,
  justifyContent: 'space-between',
  background: 'rgba(0, 0, 0, 0.15)',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(10px)',
}));

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: '#22c55e',
    color: '#22c55e',
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      animation: `${rippleAnimation} 1.2s infinite ease-in-out`,
      border: '1px solid currentColor',
      content: '""',
    },
  },
}));

const SearchTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    backgroundColor: theme.palette.mode === 'dark'
      ? alpha(theme.palette.common.white, 0.05)
      : alpha(theme.palette.common.black, 0.02),
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: theme.palette.mode === 'dark'
        ? alpha(theme.palette.common.white, 0.08)
        : alpha(theme.palette.common.black, 0.04),
    },
    '&.Mui-focused': {
      backgroundColor: theme.palette.background.paper,
      boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.2)}`,
    },
  },
}));

const SidebarSearchField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    color: 'white',
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    transition: 'all 0.3s ease',
    '& fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.15)',
    },
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.12)',
      '& fieldset': {
        borderColor: 'rgba(255, 255, 255, 0.25)',
      },
    },
    '&.Mui-focused': {
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      '& fieldset': {
        borderColor: 'rgba(255, 255, 255, 0.4)',
      },
    },
  },
  '& input::placeholder': {
    color: 'rgba(255, 255, 255, 0.5)',
  },
}));

const ScrollToTopFab = styled(Fab)(({ theme }) => ({
  position: 'fixed',
  bottom: theme.spacing(3),
  right: theme.spacing(3),
  zIndex: 1000,
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  '&:hover': {
    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
  },
}));

const GradientText = styled(Typography)(({ theme }) => ({
  fontWeight: 800,
  background: 'linear-gradient(135deg, #fff 0%, #e0e7ff 50%, #c7d2fe 100%)',
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundSize: '200% auto',
}));

const NotificationPanel = styled(Paper)(({ theme }) => ({
  width: 400,
  maxHeight: 520,
  borderRadius: 20,
  overflow: 'hidden',
  backgroundColor: theme.palette.mode === 'dark' ? '#1e1b4b' : '#ffffff',
  boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
  animation: `${fadeInUp} 0.3s ease`,
}));

const QuickStatCard = styled(Box)(({ theme, color }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '10px 16px',
  borderRadius: 12,
  backgroundColor: theme.palette.mode === 'dark'
    ? alpha(color || '#667eea', 0.15)
    : alpha(color || '#667eea', 0.08),
  border: `1px solid ${alpha(color || '#667eea', 0.2)}`,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: `0 4px 15px ${alpha(color || '#667eea', 0.25)}`,
    backgroundColor: alpha(color || '#667eea', 0.2),
  },
}));

const CategoryHeader = styled(ListItemButton)(({ theme }) => ({
  padding: '8px 20px',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.05)',
  },
}));

const MenuItemStyled = styled(ListItemButton)(({ theme, active }) => ({
  minHeight: 46,
  paddingLeft: 48,
  paddingRight: 16,
  marginLeft: 8,
  marginRight: 8,
  marginBottom: 4,
  borderRadius: 12,
  backgroundColor: active ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
  borderLeft: active ? '4px solid #fff' : '4px solid transparent',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.1)',
    transform: 'translateX(4px)',
  },
}));

const UpgradeCard = styled(Card)(({ theme }) => ({
  margin: 16,
  padding: 20,
  borderRadius: 16,
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.15)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
}));

// ==================== MENU CONFIGURATION ====================
const getEmployerMenuItems = (stats = {}) => [
  // Dashboard
  {
    text: 'Dashboard',
    icon: <DashboardIcon />,
    path: '/employer/dashboard',
    badge: null,
    color: '#3b82f6',
    category: 'main',
  },
  {
    text: 'Company Profile',
    icon: <BusinessIcon />,
    path: '/employer/company-profile',
    badge: null,
    color: '#8b5cf6',
    category: 'main',
  },
  
  // Jobs Management
  {
    text: 'Post New Job',
    icon: <PostAddIcon />,
    path: '/employer/jobs/new',
    badge: null,
    color: '#22c55e',
    category: 'jobs',
  },
  {
    text: 'Active Jobs',
    icon: <WorkIcon />,
    path: '/employer/jobs/active',
    badge: stats.activeJobs || 12,
    color: '#3b82f6',
    category: 'jobs',
  },
  {
    text: 'Draft Jobs',
    icon: <DraftsIcon />,
    path: '/employer/jobs/drafts',
    badge: stats.draftJobs || 3,
    color: '#f59e0b',
    category: 'jobs',
  },
  {
    text: 'Closed Jobs',
    icon: <ArchiveIcon />,
    path: '/employer/jobs/closed',
    badge: null,
    color: '#6b7280',
    category: 'jobs',
  },
  {
    text: 'Job Templates',
    icon: <DescriptionIcon />,
    path: '/employer/jobs/templates',
    badge: 'New',
    color: '#ec4899',
    category: 'jobs',
  },
  
  // Candidates
  {
    text: 'All Candidates',
    icon: <PeopleIcon />,
    path: '/employer/candidates',
    badge: stats.totalCandidates || 248,
    color: '#3b82f6',
    category: 'candidates',
  },
  {
    text: 'Talent Search',
    icon: <PersonSearchIcon />,
    path: '/employer/candidates/search',
    badge: 'AI',
    color: '#8b5cf6',
    category: 'candidates',
  },
  {
    text: 'Shortlisted',
    icon: <HowToRegIcon />,
    path: '/employer/candidates/shortlisted',
    badge: stats.shortlisted || 45,
    color: '#22c55e',
    category: 'candidates',
  },
  {
    text: 'Rejected',
    icon: <PersonOffIcon />,
    path: '/employer/candidates/rejected',
    badge: null,
    color: '#ef4444',
    category: 'candidates',
  },
  {
    text: 'Talent Pool',
    icon: <Diversity3Icon />,
    path: '/employer/candidates/talent-pool',
    badge: null,
    color: '#06b6d4',
    category: 'candidates',
  },
  
  // Interviews
  {
    text: 'Schedule Interview',
    icon: <EventIcon />,
    path: '/employer/interviews/schedule',
    badge: null,
    color: '#22c55e',
    category: 'interviews',
  },
  {
    text: 'Upcoming',
    icon: <EventAvailableIcon />,
    path: '/employer/interviews/upcoming',
    badge: stats.upcomingInterviews || 8,
    color: '#3b82f6',
    category: 'interviews',
  },
  {
    text: 'Interview Calendar',
    icon: <CalendarMonthIcon />,
    path: '/employer/interviews/calendar',
    badge: null,
    color: '#f59e0b',
    category: 'interviews',
  },
  {
    text: 'Video Interviews',
    icon: <VideoCallIcon />,
    path: '/employer/interviews/video',
    badge: 'Live',
    color: '#ef4444',
    category: 'interviews',
  },
  {
    text: 'Interview Feedback',
    icon: <AssessmentIcon />,
    path: '/employer/interviews/feedback',
    badge: null,
    color: '#8b5cf6',
    category: 'interviews',
  },
  
  // Analytics
  {
    text: 'Overview Analytics',
    icon: <AnalyticsIcon />,
    path: '/employer/analytics',
    badge: null,
    color: '#3b82f6',
    category: 'analytics',
  },
  {
    text: 'Hiring Pipeline',
    icon: <TimelineIcon />,
    path: '/employer/analytics/pipeline',
    badge: null,
    color: '#22c55e',
    category: 'analytics',
  },
  {
    text: 'Source Analysis',
    icon: <PieChartIcon />,
    path: '/employer/analytics/sources',
    badge: null,
    color: '#f59e0b',
    category: 'analytics',
  },
  {
    text: 'Team Performance',
    icon: <LeaderboardIcon />,
    path: '/employer/analytics/team',
    badge: null,
    color: '#8b5cf6',
    category: 'analytics',
  },
  {
    text: 'AI Insights',
    icon: <InsightsIcon />,
    path: '/employer/analytics/insights',
    badge: 'AI',
    color: '#ec4899',
    category: 'analytics',
  },
  
  // Communication
  {
    text: 'Messages',
    icon: <MessageIcon />,
    path: '/employer/messages',
    badge: stats.unreadMessages || 5,
    color: '#3b82f6',
    category: 'communication',
  },
  {
    text: 'Email Templates',
    icon: <EmailIcon />,
    path: '/employer/emails/templates',
    badge: null,
    color: '#8b5cf6',
    category: 'communication',
  },
  {
    text: 'Bulk Messaging',
    icon: <CampaignIcon />,
    path: '/employer/messages/bulk',
    badge: null,
    color: '#f59e0b',
    category: 'communication',
  },
  {
    text: 'Notifications',
    icon: <NotificationsActiveIcon />,
    path: '/employer/notifications',
    badge: stats.notifications || 3,
    color: '#ef4444',
    category: 'communication',
  },
  
  // Team & Collaboration
  {
    text: 'Team Members',
    icon: <GroupAddIcon />,
    path: '/employer/team',
    badge: null,
    color: '#3b82f6',
    category: 'team',
  },
  {
    text: 'Roles & Permissions',
    icon: <AdminPanelSettingsIcon />,
    path: '/employer/team/roles',
    badge: null,
    color: '#8b5cf6',
    category: 'team',
  },
  {
    text: 'Activity Log',
    icon: <DescriptionIcon />,
    path: '/employer/team/activity',
    badge: null,
    color: '#6b7280',
    category: 'team',
  },
  
  // Billing & Subscription
  {
    text: 'Subscription',
    icon: <CardMembershipIcon />,
    path: '/employer/subscription',
    badge: 'Pro',
    color: '#f59e0b',
    category: 'billing',
  },
  {
    text: 'Billing History',
    icon: <ReceiptIcon />,
    path: '/employer/billing',
    badge: null,
    color: '#3b82f6',
    category: 'billing',
  },
  {
    text: 'Payment Methods',
    icon: <CreditCardIcon />,
    path: '/employer/payment-methods',
    badge: null,
    color: '#22c55e',
    category: 'billing',
  },
  
  // Settings
  {
    text: 'Account Settings',
    icon: <SettingsIcon />,
    path: '/employer/settings',
    badge: null,
    color: '#6b7280',
    category: 'settings',
  },
  {
    text: 'Security',
    icon: <SecurityIcon />,
    path: '/employer/settings/security',
    badge: null,
    color: '#ef4444',
    category: 'settings',
  },
  {
    text: 'Integrations',
    icon: <TuneIcon />,
    path: '/employer/settings/integrations',
    badge: 'New',
    color: '#8b5cf6',
    category: 'settings',
  },
  {
    text: 'Help Center',
    icon: <HelpIcon />,
    path: '/employer/help',
    badge: null,
    color: '#3b82f6',
    category: 'settings',
  },
];

const menuCategories = [
  { id: 'main', label: 'Main', icon: <DashboardIcon /> },
  { id: 'jobs', label: 'Jobs Management', icon: <WorkIcon /> },
  { id: 'candidates', label: 'Candidates', icon: <PeopleIcon /> },
  { id: 'interviews', label: 'Interviews', icon: <EventIcon /> },
  { id: 'analytics', label: 'Analytics & Reports', icon: <AnalyticsIcon /> },
  { id: 'communication', label: 'Communication', icon: <MessageIcon /> },
  { id: 'team', label: 'Team & Collaboration', icon: <GroupAddIcon /> },
  { id: 'billing', label: 'Billing & Plans', icon: <CreditCardIcon /> },
  { id: 'settings', label: 'Settings', icon: <SettingsIcon /> },
];

// Mock Data
const mockNotifications = [
  {
    id: 1,
    title: 'New Application Received',
    message: 'John Smith applied for Senior Developer position',
    time: '2 min ago',
    read: false,
    type: 'application',
    icon: <PeopleIcon />,
    color: '#3b82f6',
  },
  {
    id: 2,
    title: 'Interview Scheduled',
    message: 'Interview with Sarah Johnson tomorrow at 2 PM',
    time: '15 min ago',
    read: false,
    type: 'interview',
    icon: <EventIcon />,
    color: '#22c55e',
  },
  {
    id: 3,
    title: 'Job Posting Expiring',
    message: 'Your "UX Designer" posting expires in 3 days',
    time: '1 hour ago',
    read: false,
    type: 'warning',
    icon: <WarningIcon />,
    color: '#f59e0b',
  },
  {
    id: 4,
    title: 'Weekly Report Ready',
    message: 'Your recruitment analytics report is ready',
    time: '3 hours ago',
    read: true,
    type: 'report',
    icon: <AssessmentIcon />,
    color: '#8b5cf6',
  },
  {
    id: 5,
    title: 'New Team Member Added',
    message: 'Mike Wilson joined your hiring team',
    time: 'Yesterday',
    read: true,
    type: 'team',
    icon: <GroupAddIcon />,
    color: '#06b6d4',
  },
];

const mockQuickStats = [
  { label: 'Active Jobs', value: 12, icon: WorkIcon, color: '#3b82f6', trend: '+2' },
  { label: 'Applicants', value: 248, icon: PeopleIcon, color: '#22c55e', trend: '+18' },
  { label: 'Interviews', value: 8, icon: EventIcon, color: '#f59e0b', trend: '+3' },
  { label: 'Pending', value: 37, icon: AssessmentIcon, color: '#ef4444', trend: '-5' },
];

// ==================== MAIN COMPONENT ====================
export default function EmployerDashboardLayout({
  companyName = 'TechCorp Inc.',
  companyLogo = null,
  userName = 'Employer Admin',
  userRole = 'HR Manager',
  userInitials = 'EA',
}) {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));

  // State
  const [open, setOpen] = useState(!isMobile);
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(theme.palette.mode === 'dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [anchorElNotifications, setAnchorElNotifications] = useState(null);
  const [expandedCategories, setExpandedCategories] = useState(['main', 'jobs', 'candidates']);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [pinnedItems, setPinnedItems] = useState(['/employer/dashboard', '/employer/jobs/active', '/employer/candidates']);
  const [notificationTab, setNotificationTab] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [userStatus, setUserStatus] = useState('online');

  // Effects
  useEffect(() => {
    if (isMobile) {
      setOpen(false);
      setCollapsed(false);
    }
  }, [isMobile]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.pageYOffset > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Computed Values
  const menuItems = useMemo(() => getEmployerMenuItems(), []);
  
  const groupedMenuItems = useMemo(() => {
    const grouped = {};
    menuCategories.forEach(category => {
      grouped[category.id] = menuItems.filter(item => item.category === category.id);
    });
    return grouped;
  }, [menuItems]);

  const filteredMenuItems = useMemo(() => {
    if (!searchQuery) return menuItems;
    return menuItems.filter(item =>
      item.text.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [menuItems, searchQuery]);

  const unreadNotifications = useMemo(() =>
    notifications.filter(n => !n.read).length,
    [notifications]
  );

  const breadcrumbs = useMemo(() => {
    const paths = location.pathname.split('/').filter(Boolean);
    return paths.map((path, index) => ({
      label: path.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      path: '/' + paths.slice(0, index + 1).join('/'),
    }));
  }, [location.pathname]);

  // Handlers
  const handleDrawerToggle = useCallback(() => {
    if (isMobile) {
      setOpen(!open);
    } else {
      if (!open) {
        setOpen(true);
        setCollapsed(false);
      } else {
        setCollapsed(!collapsed);
      }
    }
  }, [open, collapsed, isMobile]);

  const handleNavigation = useCallback((path) => {
    navigate(path);
    if (isMobile) {
      setOpen(false);
    }
  }, [navigate, isMobile]);

  const handleCategoryToggle = useCallback((categoryId) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  }, []);

  const handleUserMenuOpen = (event) => setAnchorElUser(event.currentTarget);
  const handleNotificationsOpen = (event) => setAnchorElNotifications(event.currentTarget);
  const handleMenuClose = () => {
    setAnchorElUser(null);
    setAnchorElNotifications(null);
  };

  const handleMarkAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showSnackbar('All notifications marked as read', 'success');
  }, []);

  const handleNotificationClick = useCallback((notification) => {
    setNotifications(prev =>
      prev.map(n => n.id === notification.id ? { ...n, read: true } : n)
    );
    handleMenuClose();
  }, []);

  const showSnackbar = useCallback((message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePinItem = useCallback((itemPath) => {
    setPinnedItems(prev =>
      prev.includes(itemPath)
        ? prev.filter(p => p !== itemPath)
        : [...prev, itemPath]
    );
  }, []);

  const handleThemeToggle = () => setDarkMode(!darkMode);

  const handleFullscreenToggle = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
    } catch (err) {}
    handleMenuClose();
    navigate('/');
  };

  // Quick Actions
  const quickActions = [
    { icon: <PostAddIcon />, name: 'Post New Job', onClick: () => navigate('/employer/jobs/new') },
    { icon: <EventIcon />, name: 'Schedule Interview', onClick: () => navigate('/employer/interviews/schedule') },
    { icon: <PersonSearchIcon />, name: 'Search Candidates', onClick: () => navigate('/employer/candidates/search') },
    { icon: <MessageIcon />, name: 'Send Message', onClick: () => navigate('/employer/messages') },
    { icon: <AnalyticsIcon />, name: 'View Analytics', onClick: () => navigate('/employer/analytics') },
  ];

  // Get Badge Color
  const getBadgeColor = (badge) => {
    if (badge === 'Pro') return '#f59e0b';
    if (badge === 'AI') return '#8b5cf6';
    if (badge === 'New' || badge === 'Live') return '#22c55e';
    return '#ef4444';
  };

  // Render Sidebar Content
  const renderSidebarContent = () => (
    <>
      {/* Header */}
      <DrawerHeader>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          {companyLogo ? (
            <Avatar src={companyLogo} sx={{ width: 44, height: 44 }} />
          ) : (
            <Avatar
              sx={{
                width: 44,
                height: 44,
                background: 'linear-gradient(135deg, #fff 0%, #e0e7ff 100%)',
                color: '#667eea',
                fontWeight: 900,
              }}
            >
              <BusinessIcon />
            </Avatar>
          )}
          <Box>
            <GradientText variant="subtitle1" sx={{ fontSize: '1rem', lineHeight: 1.2 }}>
              {companyName}
            </GradientText>
            <Typography variant="caption" sx={{ opacity: 0.7, fontSize: '0.7rem' }}>
              Employer Portal
            </Typography>
          </Box>
        </Box>
        {!isMobile && (
          <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
            <ChevronLeft />
          </IconButton>
        )}
      </DrawerHeader>

      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

      {/* Search */}
      <Box sx={{ p: 2 }}>
        <SidebarSearchField
          fullWidth
          size="small"
          placeholder="Search menu..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'rgba(255, 255, 255, 0.5)' }} />
              </InputAdornment>
            ),
            endAdornment: searchQuery && (
              <InputAdornment position="end">
                <IconButton size="small" onClick={() => setSearchQuery('')} sx={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                  <CloseIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Menu Items */}
      <List sx={{ py: 1, overflowY: 'auto', flex: 1 }}>
        {searchQuery ? (
          // Flat filtered list when searching
          filteredMenuItems.length > 0 ? (
            filteredMenuItems.map((item) => (
              <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                <MenuItemStyled
                  active={location.pathname === item.path}
                  onClick={() => handleNavigation(item.path)}
                  sx={{ pl: 2.5 }}
                >
                  <ListItemIcon sx={{ color: item.color, minWidth: 40 }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    sx={{ opacity: 0.95, '& .MuiTypography-root': { fontSize: '0.875rem' } }}
                  />
                  {item.badge && (
                    <Chip
                      label={item.badge}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: '0.65rem',
                        fontWeight: 800,
                        bgcolor: getBadgeColor(item.badge),
                        color: '#fff',
                      }}
                    />
                  )}
                </MenuItemStyled>
              </ListItem>
            ))
          ) : (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <SearchIcon sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
              <Typography variant="body2" sx={{ opacity: 0.6 }}>
                No results found for "{searchQuery}"
              </Typography>
            </Box>
          )
        ) : (
          // Grouped by category
          menuCategories.map((category) => (
            groupedMenuItems[category.id]?.length > 0 && (
              <Box key={category.id}>
                <CategoryHeader onClick={() => handleCategoryToggle(category.id)}>
                  <ListItemIcon sx={{ color: 'white', minWidth: 40, opacity: 0.8 }}>
                    {category.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={category.label}
                    sx={{
                      '& .MuiTypography-root': {
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.8px',
                        opacity: 0.7,
                      },
                    }}
                  />
                  {expandedCategories.includes(category.id) ? (
                    <ExpandLess sx={{ opacity: 0.7 }} />
                  ) : (
                    <ExpandMore sx={{ opacity: 0.7 }} />
                  )}
                </CategoryHeader>
                <Collapse in={expandedCategories.includes(category.id)} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {groupedMenuItems[category.id].map((item) => (
                      <ListItem key={item.text} disablePadding>
                        <MenuItemStyled
                          active={location.pathname === item.path}
                          onClick={() => handleNavigation(item.path)}
                        >
                          <ListItemIcon sx={{ color: item.color, minWidth: 36 }}>
                            {item.icon}
                          </ListItemIcon>
                          <ListItemText
                            primary={item.text}
                            sx={{
                              opacity: 0.95,
                              '& .MuiTypography-root': { fontSize: '0.85rem' },
                            }}
                          />
                          {item.badge && (
                            <Chip
                              label={item.badge}
                              size="small"
                              sx={{
                                height: 20,
                                fontSize: '0.65rem',
                                fontWeight: 800,
                                bgcolor: getBadgeColor(item.badge),
                                color: '#fff',
                              }}
                            />
                          )}
                          <IconButton
                            size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePinItem(item.path);
                            }}
                            sx={{
                              color: 'white',
                              opacity: pinnedItems.includes(item.path) ? 1 : 0.3,
                              '&:hover': { opacity: 1 },
                            }}
                          >
                            {pinnedItems.includes(item.path) ? (
                              <StarIcon fontSize="small" />
                            ) : (
                              <StarBorderIcon fontSize="small" />
                            )}
                          </IconButton>
                        </MenuItemStyled>
                      </ListItem>
                    ))}
                  </List>
                </Collapse>
                <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.06)', my: 1 }} />
              </Box>
            )
          ))
        )}
      </List>

      {/* Upgrade Card */}
      <UpgradeCard>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.5 }}>
          <RocketIcon sx={{ color: '#f59e0b' }} />
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#f59e0b' }}>
            Upgrade to Enterprise
          </Typography>
        </Stack>
        <Typography variant="caption" sx={{ opacity: 0.8, display: 'block', mb: 2 }}>
          Get unlimited job posts, advanced analytics, and priority support.
        </Typography>
        <Button
          fullWidth
          variant="contained"
          size="small"
          sx={{
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            fontWeight: 700,
            borderRadius: 2,
            '&:hover': {
              background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
            },
          }}
        >
          Upgrade Now
        </Button>
      </UpgradeCard>

      {/* Logout */}
      <ListItem disablePadding>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            minHeight: 52,
            px: 2.5,
            mx: 1,
            mb: 1,
            borderRadius: 2,
            '&:hover': {
              background: 'rgba(239, 68, 68, 0.15)',
            },
          }}
        >
          <ListItemIcon sx={{ color: '#ef4444', minWidth: 40 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            sx={{ opacity: 0.95, '& .MuiTypography-root': { fontWeight: 700 } }}
          />
        </ListItemButton>
      </ListItem>
    </>
  );

  // Render Collapsed Sidebar
  const renderCollapsedSidebar = () => (
    <>
      <DrawerHeader sx={{ justifyContent: 'center', px: 1 }}>
        <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
          <ChevronRight />
        </IconButton>
      </DrawerHeader>
      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
      <List sx={{ py: 1 }}>
        {menuItems.slice(0, 15).map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
            <Tooltip title={item.text} placement="right" arrow>
              <ListItemButton
                onClick={() => handleNavigation(item.path)}
                sx={{
                  minHeight: 48,
                  justifyContent: 'center',
                  px: 1.5,
                  mx: 0.5,
                  borderRadius: 2,
                  backgroundColor: location.pathname === item.path
                    ? 'rgba(255, 255, 255, 0.15)'
                    : 'transparent',
                  '&:hover': { background: 'rgba(255, 255, 255, 0.1)' },
                  borderLeft: location.pathname === item.path ? '3px solid #fff' : '3px solid transparent',
                }}
              >
                <Badge
                  badgeContent={item.badge}
                  color="error"
                  sx={{
                    '& .MuiBadge-badge': {
                      fontSize: '0.55rem',
                      height: 16,
                      minWidth: 16,
                      bgcolor: getBadgeColor(item.badge),
                    },
                  }}
                >
                  <ListItemIcon sx={{ color: item.color, minWidth: 'auto' }}>
                    {item.icon}
                  </ListItemIcon>
                </Badge>
              </ListItemButton>
            </Tooltip>
          </ListItem>
        ))}
      </List>
    </>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', overflow: 'hidden' }}>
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
          sx={{ borderRadius: 2 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      {/* AppBar */}
      <AppBarStyled position="fixed" open={open} collapsed={collapsed}>
        <Toolbar sx={{ justifyContent: 'space-between', height: '100%', px: { xs: 1, md: 3 } }}>
          {/* Left Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              onClick={handleDrawerToggle}
              sx={{
                color: theme.palette.mode === 'dark' ? '#fff' : '#334155',
                '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.1) },
              }}
            >
              {open && !collapsed ? <ChevronLeft /> : <MenuIcon />}
            </IconButton>

            {/* Logo for Mobile or Collapsed */}
            {(!open || collapsed || isMobile) && (
              <Box
                sx={{ display: 'flex', alignItems: 'center', gap: 1.5, cursor: 'pointer' }}
                onClick={() => navigate('/employer/dashboard')}
              >
                <Avatar
                  sx={{
                    width: 40,
                    height: 40,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    fontWeight: 900,
                  }}
                >
                  <BusinessIcon />
                </Avatar>
                {!isMobile && (
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {companyName}
                  </Typography>
                )}
              </Box>
            )}

            {/* Breadcrumbs */}
            {!isMobile && !isTablet && (
              <Breadcrumbs
                separator={<NavigateNext fontSize="small" />}
                sx={{ ml: 2, display: { xs: 'none', lg: 'flex' } }}
              >
                <Link
                  underline="hover"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    color: theme.palette.mode === 'dark' ? '#94a3b8' : '#64748b',
                    cursor: 'pointer',
                  }}
                  onClick={() => navigate('/employer/dashboard')}
                >
                  <Home sx={{ mr: 0.5, fontSize: 20 }} />
                  Home
                </Link>
                {breadcrumbs.slice(1).map((crumb, index, arr) => (
                  <Typography
                    key={index}
                    color={index === arr.length - 1 ? 'text.primary' : 'inherit'}
                    sx={{ fontWeight: index === arr.length - 1 ? 700 : 400 }}
                  >
                    {crumb.label}
                  </Typography>
                ))}
              </Breadcrumbs>
            )}
          </Box>

          {/* Quick Stats (Desktop Only) */}
          {!isTablet && (
            <Stack direction="row" spacing={2} sx={{ display: { xs: 'none', lg: 'flex' } }}>
              {mockQuickStats.slice(0, 3).map((stat, idx) => (
                <QuickStatCard key={idx} color={stat.color}>
                  <stat.icon sx={{ fontSize: 20, color: stat.color }} />
                  <Typography variant="body2" sx={{ fontWeight: 700, color: theme.palette.mode === 'dark' ? '#fff' : '#334155' }}>
                    {stat.value}
                  </Typography>
                  {stat.trend !== '0' && (
                    <Chip
                      size="small"
                      label={stat.trend}
                      sx={{
                        height: 18,
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        bgcolor: stat.trend.startsWith('+') ? alpha('#22c55e', 0.15) : alpha('#ef4444', 0.15),
                        color: stat.trend.startsWith('+') ? '#22c55e' : '#ef4444',
                      }}
                    />
                  )}
                </QuickStatCard>
              ))}
            </Stack>
          )}

          {/* Right Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, md: 1.5 } }}>
            {/* Search (Desktop) */}
            {!isMobile && (
              <SearchTextField
                size="small"
                placeholder="Search..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ width: 200, display: { xs: 'none', md: 'block' } }}
              />
            )}

            {/* Theme Toggle */}
            <Tooltip title={darkMode ? 'Light Mode' : 'Dark Mode'}>
              <IconButton
                onClick={handleThemeToggle}
                sx={{ color: theme.palette.mode === 'dark' ? '#fff' : '#334155' }}
              >
                {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
            </Tooltip>

            {/* Fullscreen */}
            {!isMobile && (
              <Tooltip title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}>
                <IconButton
                  onClick={handleFullscreenToggle}
                  sx={{ color: theme.palette.mode === 'dark' ? '#fff' : '#334155' }}
                >
                  {isFullscreen ? <FullscreenExit /> : <Fullscreen />}
                </IconButton>
              </Tooltip>
            )}

            {/* Notifications */}
            <Tooltip title="Notifications">
              <IconButton
                onClick={handleNotificationsOpen}
                sx={{ color: theme.palette.mode === 'dark' ? '#fff' : '#334155' }}
              >
                <Badge badgeContent={unreadNotifications} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Messages */}
            <Tooltip title="Messages">
              <IconButton
                onClick={() => navigate('/employer/messages')}
                sx={{ color: theme.palette.mode === 'dark' ? '#fff' : '#334155' }}
              >
                <Badge badgeContent={5} color="primary">
                  <MessageIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* User Menu */}
            <Tooltip title="Account">
              <IconButton onClick={handleUserMenuOpen} sx={{ p: 0, ml: 1 }}>
                <StyledBadge
                  overlap="circular"
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  variant="dot"
                >
                  <Avatar
                    sx={{
                      width: 42,
                      height: 42,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      fontWeight: 700,
                      border: '2px solid',
                      borderColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)',
                    }}
                  >
                    {userInitials}
                  </Avatar>
                </StyledBadge>
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBarStyled>

      {/* Sidebar Drawer */}
      {collapsed ? (
        <DrawerCollapsedStyled
          variant={isMobile ? 'temporary' : 'persistent'}
          open={open}
          onClose={() => setOpen(false)}
        >
          {renderCollapsedSidebar()}
        </DrawerCollapsedStyled>
      ) : (
        <DrawerStyled
          variant={isMobile ? 'temporary' : 'persistent'}
          open={open}
          onClose={() => setOpen(false)}
        >
          {renderSidebarContent()}
        </DrawerStyled>
      )}

      {/* Main Content */}
      <Main open={open} collapsed={collapsed}>
        <Outlet />
      </Main>

      {/* Notifications Menu */}
      <Menu
        anchorEl={anchorElNotifications}
        open={Boolean(anchorElNotifications)}
        onClose={handleMenuClose}
        PaperProps={{
          component: NotificationPanel,
          sx: { mt: 1 },
        }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        {/* Header */}
        <Box
          sx={{
            p: 2,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: '#fff',
          }}
        >
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Box>
              <Typography variant="h6" fontWeight={700}>
                Notifications
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.9 }}>
                {unreadNotifications} unread notifications
              </Typography>
            </Box>
            <Stack direction="row" spacing={0.5}>
              <Tooltip title="Mark all as read">
                <IconButton size="small" sx={{ color: '#fff' }} onClick={handleMarkAllRead}>
                  <CheckCircleIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Settings">
                <IconButton size="small" sx={{ color: '#fff' }}>
                  <SettingsIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
        </Box>

        {/* Tabs */}
        <Tabs
          value={notificationTab}
          onChange={(e, v) => setNotificationTab(v)}
          variant="fullWidth"
          sx={{
            borderBottom: `1px solid ${alpha('#000', 0.1)}`,
            '& .MuiTab-root': { fontWeight: 600, textTransform: 'none' },
          }}
        >
          <Tab label="All" />
          <Tab label={`Unread (${unreadNotifications})`} />
        </Tabs>

        {/* Notification List */}
        <List sx={{ maxHeight: 350, overflowY: 'auto', p: 0 }}>
          {(notificationTab === 0 ? notifications : notifications.filter(n => !n.read))
            .map((notification, idx) => (
              <ListItem
                key={notification.id}
                button
                onClick={() => handleNotificationClick(notification)}
                sx={{
                  bgcolor: notification.read ? 'transparent' : alpha('#667eea', 0.05),
                  '&:hover': { bgcolor: alpha('#667eea', 0.1) },
                  borderLeft: notification.read ? 'none' : '4px solid #667eea',
                  animation: `${slideInRight} 0.3s ease ${idx * 0.05}s both`,
                }}
              >
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: alpha(notification.color, 0.15), color: notification.color }}>
                    {notification.icon}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography variant="subtitle2" fontWeight={notification.read ? 500 : 700}>
                      {notification.title}
                    </Typography>
                  }
                  secondary={
                    <>
                      <Typography variant="body2" color="text.secondary">
                        {notification.message}
                      </Typography>
                      <Typography variant="caption" color="primary" fontWeight={600}>
                        {notification.time}
                      </Typography>
                    </>
                  }
                />
              </ListItem>
            ))}
        </List>

        {/* Footer */}
        <Box sx={{ p: 2, borderTop: `1px solid ${alpha('#000', 0.1)}`, textAlign: 'center' }}>
          <Button
            fullWidth
            variant="text"
            onClick={() => {
              handleMenuClose();
              navigate('/employer/notifications');
            }}
            sx={{ textTransform: 'none', fontWeight: 600 }}
          >
            View All Notifications
          </Button>
        </Box>
      </Menu>

      {/* User Menu */}
      <Menu
        anchorEl={anchorElUser}
        open={Boolean(anchorElUser)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            width: 300,
            borderRadius: 3,
            mt: 1,
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
          },
        }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        {/* User Info */}
        <Box
          sx={{
            p: 3,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: '#fff',
            textAlign: 'center',
          }}
        >
          <Avatar
            sx={{
              width: 64,
              height: 64,
              mx: 'auto',
              mb: 1.5,
              background: 'rgba(255,255,255,0.2)',
              border: '3px solid rgba(255,255,255,0.4)',
              fontWeight: 700,
              fontSize: '1.3rem',
            }}
          >
            {userInitials}
          </Avatar>
          <Typography variant="subtitle1" fontWeight={700}>
            {userName}
          </Typography>
          <Stack direction="row" alignItems="center" justifyContent="center" spacing={0.5} sx={{ mt: 0.5 }}>
            <Typography variant="caption" sx={{ opacity: 0.9 }}>
              {userRole}
            </Typography>
            <VerifiedIcon sx={{ fontSize: 14 }} />
          </Stack>
          <Typography variant="caption" sx={{ opacity: 0.7, display: 'block', mt: 0.5 }}>
            {companyName}
          </Typography>
          <Chip
            label="Pro Member"
            size="small"
            sx={{ mt: 1.5, bgcolor: '#f59e0b', color: '#fff', fontWeight: 700 }}
          />
        </Box>

        <Divider />

        {/* Menu Items */}
        <Box sx={{ py: 1 }}>
          {[
            { icon: <AccountCircleIcon />, label: 'My Profile', path: '/employer/profile' },
            { icon: <BusinessIcon />, label: 'Company Profile', path: '/employer/company-profile' },
            { icon: <SettingsIcon />, label: 'Settings', path: '/employer/settings' },
            { icon: <CardMembershipIcon />, label: 'Subscription', path: '/employer/subscription' },
            { icon: <HelpIcon />, label: 'Help Center', path: '/employer/help' },
          ].map(({ icon, label, path }, idx) => (
            <MenuItem
              key={idx}
              onClick={() => {
                handleMenuClose();
                navigate(path);
              }}
              sx={{ py: 1.5, px: 2.5 }}
            >
              <ListItemIcon>{icon}</ListItemIcon>
              <ListItemText>{label}</ListItemText>
            </MenuItem>
          ))}
        </Box>

        <Divider />

        {/* Logout */}
        <Box sx={{ p: 2 }}>
          <Button
            fullWidth
            variant="contained"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            sx={{
              textTransform: 'none',
              borderRadius: 2,
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
              },
            }}
          >
            Sign Out
          </Button>
        </Box>
      </Menu>

      {/* Scroll to Top Button */}
      <Zoom in={showScrollTop}>
        <ScrollToTopFab color="primary" size="medium" onClick={handleScrollTop}>
          <KeyboardArrowUp />
        </ScrollToTopFab>
      </Zoom>

      {/* Speed Dial for Quick Actions */}
      {!isMobile && (
        <SpeedDial
          ariaLabel="Quick Actions"
          sx={{
            position: 'fixed',
            bottom: 90,
            right: 24,
            '& .MuiFab-primary': {
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
              },
            },
          }}
          icon={<SpeedDialIcon />}
        >
          {quickActions.map((action) => (
            <SpeedDialAction
              key={action.name}
              icon={action.icon}
              tooltipTitle={action.name}
              onClick={action.onClick}
              sx={{
                '& .MuiFab-primary': {
                  bgcolor: '#667eea',
                  '&:hover': { bgcolor: '#764ba2' },
                },
              }}
            />
          ))}
        </SpeedDial>
      )}
    </Box>
  );
}

EmployerDashboardLayout.propTypes = {
  companyName: PropTypes.string,
  companyLogo: PropTypes.string,
  userName: PropTypes.string,
  userRole: PropTypes.string,
  userInitials: PropTypes.string,
};