import React, { useState, useContext, useMemo, useCallback, useEffect } from 'react';
import PropTypes from 'prop-types';
import { styled, useTheme, alpha } from '@mui/material/styles';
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
} from '@mui/material';
import {
  Dashboard,
  VerifiedUser,
  Event,
  Assessment,
  Description,
  WorkHistory,
  CardMembership,
  Analytics,
  SmartToy,
  NotificationsActive,
  Bookmark,
  Timeline,
  Message,
  DocumentScanner,
  VideoCall,
  Collections,
  EmojiEvents,
  Settings,
  Help,
  Logout,
  Menu as MenuIcon,
  ChevronLeft,
  ChevronRight,
  Search,
  Notifications,
  AccountCircle,
  Brightness4,
  Brightness7,
  ExpandLess,
  ExpandMore,
  Add,
  Close,
  KeyboardArrowUp,
  FilterList,
  Sort,
  Star,
  StarBorder,
  Edit,
  DeleteOutline,
  Share,
  Download,
  Upload,
  Print,
  Refresh,
  MoreVert,
  Home,
  NavigateNext,
  Language,
  Colorize,
  ViewModule,
  ViewList,
  Fullscreen,
  FullscreenExit,
  PersonAdd,
  Email,
  Phone,
  BusinessCenter,
  School,
  Work,
  LocalLibrary,
  Psychology,
  TrendingUp,
  Whatshot,
  NewReleases,
  FiberNew,
  AutoAwesome,
  Bolt,
  Rocket,
  Speed as SpeedIcon,
  Assistant,
  // Billing & Plans Icons
  Payment,
  Receipt,
  ReceiptLong,
  CreditCard,
  AccountBalanceWallet as WalletIcon,
} from '@mui/icons-material';
import Header from './Header';
import { useUser } from '../contexts/UserContext';
import { InterviewContext } from '../contexts/InterviewContext';

const drawerWidth = 280;
const drawerCollapsedWidth = 72;

// Animations
const slideIn = {
  '@keyframes slideIn': {
    from: { opacity: 0, transform: 'translateX(-20px)' },
    to: { opacity: 1, transform: 'translateX(0)' },
  },
};

const fadeIn = {
  '@keyframes fadeIn': {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
};

const pulse = {
  '@keyframes pulse': {
    '0%, 100%': { opacity: 1 },
    '50%': { opacity: 0.7 },
  },
};

// ============================================
// STYLED COMPONENTS - COMPLETE & FIXED
// ============================================

const Main = styled('main', { 
  shouldForwardProp: (prop) => prop !== 'open' && prop !== 'collapsed' 
})(({ theme, open, collapsed }) => {
  // Calculate proper margin with NO gaps
  const getMargin = () => {
    if (!open) return 0;
  };

  const margin = getMargin();

  return {
    flexGrow: 1,
    padding: 0,
    margin: 0,
    paddingTop: 64, // AppBar height
    transition: theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.easeInOut,
      duration: theme.transitions.duration.standard,
    }),
    marginLeft: margin,
    width: `calc(100% - ${margin}px)`,
    minHeight: '100vh',
    overflowY: 'auto',
    overflowX: 'hidden',
    boxSizing: 'border-box',
    background: theme?.palette?.mode === 'dark' 
      ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
      : 'linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%)',
    
    // ✅ CUSTOM SCROLLBAR - MATCHING SIDEBAR BLUE GRADIENT
    '&::-webkit-scrollbar': {
      width: '10px',
    },
    '&::-webkit-scrollbar-track': {
      background: theme?.palette?.mode === 'dark' 
        ? 'rgba(26, 35, 126, 0.2)'
        : 'rgba(30, 58, 138, 0.1)',
    },
    '&::-webkit-scrollbar-thumb': {
      background: theme?.palette?.mode === 'dark'
        ? 'linear-gradient(180deg, #1a237e 0%, #0d47a1 100%)'
        : 'linear-gradient(180deg, #1e3a8a 0%, #1e40af 100%)',
      borderRadius: '5px',
      border: '2px solid transparent',
      backgroundClip: 'padding-box',
      '&:hover': {
        background: theme?.palette?.mode === 'dark'
          ? 'linear-gradient(180deg, #0d47a1 0%, #1565c0 100%)'
          : 'linear-gradient(180deg, #1e40af 0%, #2563eb 100%)',
        boxShadow: '0 0 10px rgba(21, 101, 192, 0.5)',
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
  shouldForwardProp: (prop) => prop !== 'open' && prop !== 'collapsed' 
})(({ theme, open, collapsed }) => {
  // Calculate proper width with NO gaps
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
      easing: theme.transitions.easing.easeInOut,
      duration: theme.transitions.duration.standard,
    }),
    width: getWidth(),
    marginLeft: getMarginLeft(),
    background: theme?.palette?.mode === 'dark'
      ? 'rgba(26, 26, 46, 0.95)'
      : 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    boxShadow: theme?.palette?.mode === 'dark'
      ? '0 4px 20px rgba(0, 0, 0, 0.5)'
      : '0 4px 20px rgba(0, 0, 0, 0.08)',
    borderBottom: `1px solid ${theme?.palette?.divider || 'rgba(0, 0, 0, 0.12)'}`,
    boxSizing: 'border-box',
    [theme.breakpoints.down('md')]: {
      width: '100%',
      marginLeft: 0,
    },
  };
});

const DrawerStyled = styled(Drawer)(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: drawerWidth,
    boxSizing: 'border-box',
    borderRight: `1px solid ${theme?.palette?.divider || 'rgba(0, 0, 0, 0.12)'}`,
    background: theme?.palette?.mode === 'dark'
      ? 'linear-gradient(180deg, #1a237e 0%, #0d47a1 100%)'
      : 'linear-gradient(180deg, #1e3a8a 0%, #1e40af 100%)',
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
    '&::-webkit-scrollbar': {
      width: '10px',
    },
    '&::-webkit-scrollbar-track': {
      background: 'rgba(0, 0, 0, 0.1)',
    },
    '&::-webkit-scrollbar-thumb': {
      background: 'rgba(255, 255, 255, 0.3)',
      borderRadius: '4px',
      '&:hover': {
        background: 'rgba(255, 255, 255, 0.4)',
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
    borderRight: `1px solid ${theme?.palette?.divider || 'rgba(0, 0, 0, 0.12)'}`,
    background: theme?.palette?.mode === 'dark'
      ? 'linear-gradient(180deg, #1a237e 0%, #0d47a1 100%)'
      : 'linear-gradient(180deg, #1e3a8a 0%, #1e40af 100%)',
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
    '&::-webkit-scrollbar': {
      width: '8px',
    },
    '&::-webkit-scrollbar-track': {
      background: 'rgba(0, 0, 0, 0.1)',
    },
    '&::-webkit-scrollbar-thumb': {
      background: 'rgba(255, 255, 255, 0.3)',
      borderRadius: '4px',
      '&:hover': {
        background: 'rgba(255, 255, 255, 0.4)',
      },
    },
  },
}));

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(2),
  minHeight: 64,
  height: 64,
  justifyContent: 'space-between',
  background: 'rgba(0, 0, 0, 0.2)',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
}));

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: '#44b700',
    color: '#44b700',
    boxShadow: `0 0 0 2px ${theme?.palette?.background?.paper || '#ffffff'}`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      animation: 'ripple 1.2s infinite ease-in-out',
      border: '1px solid currentColor',
      content: '""',
    },
  },
  '@keyframes ripple': {
    '0%': {
      transform: 'scale(.8)',
      opacity: 1,
    },
    '100%': {
      transform: 'scale(2.4)',
      opacity: 0,
    },
  },
}));

const SearchTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: 12,
    backgroundColor: theme?.palette?.mode === 'dark' 
      ? alpha(theme?.palette?.common?.white || '#ffffff', 0.05)
      : alpha(theme?.palette?.common?.black || '#000000', 0.02),
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: theme?.palette?.mode === 'dark'
        ? alpha(theme?.palette?.common?.white || '#ffffff', 0.08)
        : alpha(theme?.palette?.common?.black || '#000000', 0.04),
    },
    '&.Mui-focused': {
      backgroundColor: theme?.palette?.background?.paper || '#ffffff',
      boxShadow: `0 0 0 2px ${alpha(theme?.palette?.primary?.main || '#1976d2', 0.2)}`,
    },
  },
}));

const ScrollToTopFab = styled(Fab)(({ theme }) => ({
  position: 'fixed',
  bottom: theme.spacing(3),
  right: theme.spacing(3),
  zIndex: 1000,
}));

// Menu Items Configuration - UPDATED WITH BILLING & PLANS
const getMenuItems = (notifications = [], savedJobs = []) => [
  { 
    text: 'Overview', 
    icon: <Dashboard />, 
    path: '/app/dashboard',
    badge: null,
    color: '#3B82F6',
    category: 'main'
  },
  { 
    text: 'Candidate Verification', 
    icon: <VerifiedUser />, 
    path: '/app/verification',
    badge: null,
    color: '#8B5CF6',
    category: 'main'
  },
  { 
    text: 'Your Performance', 
    icon: <Assessment />, 
    path: '/app/career-insights',
    badge: null,
    color: '#10B981',
    category: 'main'
  },
  { 
    text: 'Interview Schedule', 
    icon: <Event />, 
    path: '/app/interview-schedule',
    badge: null,
    color: '#F59E0B',
    category: 'interviews'
  },
  { 
    text: 'Interview Status', 
    icon: <WorkHistory />, 
    path: '/app/interviews',
    badge: notifications?.length > 0 ? notifications.length : null,
    color: '#EF4444',
    category: 'interviews'
  },
  { 
    text: 'Mock Interview', 
    icon: <VideoCall />, 
    path: '/app/mock-interview',
    badge: 'New',
    color: '#EC4899',
    category: 'interviews'
  },
  { 
    text: 'Resume Build', 
    icon: <Description />, 
    path: '/app/resume',
    badge: null,
    color: '#06B6D4',
    category: 'tools'
  },
  { 
    text: 'Resume Scanner', 
    icon: <DocumentScanner />, 
    path: '/app/resume-scan',
    badge: 'AI',
    color: '#8B5CF6',
    category: 'tools'
  },
  { 
    text: 'Portfolio', 
    icon: <Collections />, 
    path: '/app/portfolio',
    badge: null,
    color: '#F59E0B',
    category: 'tools'
  },
  { 
    text: 'Skill Analysis', 
    icon: <Analytics />, 
    path: '/app/skill-analysis',
    badge: null,
    color: '#10B981',
    category: 'career'
  },
  { 
    text: 'Career Coach', 
    icon: <SmartToy />, 
    path: '/app/career-coach',
    badge: 'AI',
    color: '#8B5CF6',
    category: 'career'
  },
  { 
    text: 'Application Tracker', 
    icon: <Timeline />, 
    path: '/app/application-tracker',
    badge: null,
    color: '#3B82F6',
    category: 'career'
  },
  { 
    text: 'Job Alerts', 
    icon: <NotificationsActive />, 
    path: '/app/alerts',
    badge: '5',
    color: '#EF4444',
    category: 'jobs'
  },
  { 
    text: 'Saved Jobs', 
    icon: <Bookmark />, 
    path: '/app/saved-jobs',
    badge: savedJobs?.length || null,
    color: '#F59E0B',
    category: 'jobs'
  },
  { 
    text: 'Messages', 
    icon: <Message />, 
    path: '/app/messages',
    badge: '3',
    color: '#06B6D4',
    category: 'communication'
  },
  // ============================================
  // NEW: BILLING & PLANS MENU ITEMS
  // ============================================
  { 
    text: 'Billing History', 
    icon: <Receipt />, 
    path: '/app/billing-history',
    badge: null,
    color: '#10B981',
    category: 'billing'
  },
  { 
    text: 'Invoices', 
    icon: <ReceiptLong />, 
    path: '/app/invoices',
    badge: '2',
    color: '#3B82F6',
    category: 'billing'
  },
  { 
    text: 'Wallet', 
    icon: <WalletIcon/>, 
    path: '/app/wallet',
    badge: 'New',
    color: '#FBBF24',
    category: 'billing'
  },
  // ============================================
  { 
    text: 'Subscription Plan', 
    icon: <CardMembership />, 
    path: '/app/subscription',
    badge: 'Pro',
    color: '#FBBF24',
    category: 'account'
  },
  { 
    text: 'Achievements', 
    icon: <EmojiEvents />, 
    path: '/app/achievements',
    badge: null,
    color: '#F59E0B',
    category: 'account'
  },
  { 
    text: 'Settings', 
    icon: <Settings />, 
    path: '/app/settings',
    badge: null,
    color: '#6B7280',
    category: 'system'
  },
  { 
    text: 'Help Center', 
    icon: <Help />, 
    path: '/app/help',
    badge: null,
    color: '#3B82F6',
    category: 'system'
  }
];

// Menu Categories Configuration - UPDATED WITH BILLING & PLANS
const menuCategories = [
  { id: 'main', label: 'Main', icon: <Dashboard /> },
  { id: 'interviews', label: 'Interviews', icon: <VideoCall /> },
  { id: 'tools', label: 'Tools', icon: <Description /> },
  { id: 'career', label: 'Career', icon: <TrendingUp /> },
  { id: 'jobs', label: 'Jobs', icon: <Work /> },
  { id: 'communication', label: 'Communication', icon: <Message /> },
  // NEW: Billing & Plans Category
  { id: 'billing', label: 'Billing & Plans', icon: <Payment /> },
  { id: 'account', label: 'Account', icon: <AccountCircle /> },
  { id: 'system', label: 'System', icon: <Settings /> },
];

// Mock notifications data
const mockNotifications = [
  {
    id: 1,
    title: 'New Interview Scheduled',
    message: 'You have an interview with Google tomorrow at 10 AM',
    time: '5 min ago',
    read: false,
    type: 'interview',
    icon: <Event />,
    color: '#F59E0B',
  },
  {
    id: 2,
    title: 'Application Update',
    message: 'Your application for Software Engineer at Microsoft is under review',
    time: '1 hour ago',
    read: false,
    type: 'application',
    icon: <Assessment />,
    color: '#3B82F6',
  },
  {
    id: 3,
    title: 'New Job Match',
    message: '5 new jobs match your profile',
    time: '2 hours ago',
    read: true,
    type: 'job',
    icon: <Work />,
    color: '#10B981',
  },
];

export default function UltimateDashboardLayout() {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { savedJobs } = useUser();
  const context = useContext(InterviewContext);
  const interviewNotifications = context ? context.interviewNotifications : [];

  // State Management
  const [open, setOpen] = useState(!isMobile);
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(theme?.palette?.mode === 'dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [anchorElNotifications, setAnchorElNotifications] = useState(null);
  const [anchorElMore, setAnchorElMore] = useState(null);
  const [expandedCategories, setExpandedCategories] = useState(['main', 'interviews']);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [pinnedItems, setPinnedItems] = useState(['dashboard', 'interviews', 'saved-jobs']);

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

  const handleUserMenuOpen = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleNotificationsOpen = (event) => {
    setAnchorElNotifications(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorElUser(null);
    setAnchorElNotifications(null);
    setAnchorElMore(null);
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

  // Memoized Values
  const menuItems = useMemo(() => getMenuItems(interviewNotifications, savedJobs), [interviewNotifications, savedJobs]);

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

  // Quick Actions
  const quickActions = [
    { icon: <Add />, name: 'New Application', onClick: () => navigate('/app/application-tracker') },
    { icon: <Upload />, name: 'Upload Resume', onClick: () => navigate('/app/resume') },
    { icon: <VideoCall />, name: 'Start Interview', onClick: () => navigate('/app/mock-interview') },
    { icon: <Message />, name: 'Send Message', onClick: () => navigate('/app/messages') },
  ];

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', overflow: 'hidden' }}>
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

      {/* AppBar */}
      <AppBarStyled position="fixed" open={open} collapsed={collapsed}>
        <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
          {/* Left Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              color="inherit"
              aria-label="toggle drawer"
              onClick={handleDrawerToggle}
              edge="start"
              sx={{
                color: theme?.palette?.mode === 'dark' ? '#fff' : '#1e293b',
                '&:hover': { bgcolor: alpha(theme?.palette?.primary?.main || '#1976d2', 0.1) },
              }}
            >
              {open && !collapsed ? <ChevronLeft /> : <MenuIcon />}
            </IconButton>

            {/* Logo */}
            {(!open || collapsed || isMobile) && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Avatar
                  sx={{
                    width: 40,
                    height: 40,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    fontWeight: 900,
                  }}
                >
                  JS
                </Avatar>
                {isMobile && (
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 900,
                      color: theme?.palette?.mode === 'dark' ? '#fff' : '#1e293b',
                    }}
                  >
                    JobSeeker Pro
                  </Typography>
                )}
              </Box>
            )}

            {/* Breadcrumbs */}
            {!isMobile && (
              <Breadcrumbs
                separator={<NavigateNext fontSize="small" />}
                sx={{ ml: 2, display: { xs: 'none', md: 'flex' } }}
              >
                <Link
                  underline="hover"
                  color="inherit"
                  href="/app/dashboard"
                  sx={{ display: 'flex', alignItems: 'center', color: theme?.palette?.mode === 'dark' ? '#94a3b8' : '#64748b' }}
                >
                  <Home sx={{ mr: 0.5, fontSize: 20 }} />
                  Home
                </Link>
                {breadcrumbs.map((crumb, index) => (
                  <Typography
                    key={index}
                    color={index === breadcrumbs.length - 1 ? 'text.primary' : 'inherit'}
                    sx={{ fontWeight: index === breadcrumbs.length - 1 ? 700 : 400 }}
                  >
                    {crumb.label}
                  </Typography>
                ))}
              </Breadcrumbs>
            )}
          </Box>

          {/* Right Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2 } }}>
            {/* Search */}
            {!isMobile && (
              <SearchTextField
                size="small"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ width: 250 }}
              />
            )}

            {/* Theme Toggle */}
            <Tooltip title={darkMode ? 'Light Mode' : 'Dark Mode'}>
              <IconButton
                onClick={() => setDarkMode(!darkMode)}
                sx={{ color: theme?.palette?.mode === 'dark' ? '#fff' : '#1e293b' }}
              >
                {darkMode ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
            </Tooltip>

            {/* Notifications */}
            <Tooltip title="Notifications">
              <IconButton
                onClick={handleNotificationsOpen}
                sx={{ color: theme?.palette?.mode === 'dark' ? '#fff' : '#1e293b' }}
              >
                <Badge badgeContent={unreadNotifications} color="error">
                  <Notifications />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* User Menu */}
            <Tooltip title="Account">
              <IconButton onClick={handleUserMenuOpen} sx={{ p: 0 }}>
                <StyledBadge
                  overlap="circular"
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  variant="dot"
                >
                  <Avatar
                    sx={{
                      width: 40,
                      height: 40,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      fontWeight: 700,
                    }}
                  >
                    RK
                  </Avatar>
                </StyledBadge>
              </IconButton>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBarStyled>

      {/* Sidebar Drawer */}
      {collapsed ? (
        <DrawerCollapsedStyled variant={isMobile ? 'temporary' : 'persistent'} open={open} onClose={() => setOpen(false)}>
          <DrawerHeader>
            <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
              <ChevronRight />
            </IconButton>
          </DrawerHeader>
          <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.12)' }} />
          <List sx={{ py: 1 }}>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                <Tooltip title={item.text} placement="right">
                  <ListItemButton
                    onClick={() => handleNavigation(item.path)}
                    sx={{
                      minHeight: 48,
                      justifyContent: 'center',
                      px: 2,
                      backgroundColor: location.pathname === item.path
                        ? 'rgba(255, 255, 255, 0.15)'
                        : 'transparent',
                      '&:hover': { background: 'rgba(255, 255, 255, 0.1)' },
                      borderLeft: location.pathname === item.path ? '4px solid #fff' : '4px solid transparent',
                    }}
                  >
                    <Badge
                      badgeContent={item.badge}
                      color={item.badge === 'Pro' ? 'warning' : 'error'}
                      sx={{ '& .MuiBadge-badge': { fontSize: '0.6rem', height: 16, minWidth: 16 } }}
                    >
                      <ListItemIcon sx={{ color: 'white', minWidth: 'auto' }}>
                        {item.icon}
                      </ListItemIcon>
                    </Badge>
                  </ListItemButton>
                </Tooltip>
              </ListItem>
            ))}
          </List>
        </DrawerCollapsedStyled>
      ) : (
        <DrawerStyled variant={isMobile ? 'temporary' : 'persistent'} open={open} onClose={() => setOpen(false)}>
          <DrawerHeader>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar
                sx={{
                  width: 44,
                  height: 44,
                  background: 'linear-gradient(135deg, #60a5fa 0%, #93c5fd 100%)',
                  fontWeight: 900,
                }}
              >
                JS
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 900, fontSize: '1.1rem' }}>
                  Jobseeker Pro
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.8, fontSize: '0.7rem' }}>
                  Build your dream career
                </Typography>
              </Box>
            </Box>
            {!isMobile && (
              <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
                <ChevronLeft />
              </IconButton>
            )}
          </DrawerHeader>

          <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.12)' }} />

          {/* Search in Sidebar */}
          <Box sx={{ p: 2 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: 'rgba(255, 255, 255, 0.5)' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: 'white',
                  borderRadius: 2,
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
                  '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.3)' },
                  '&.Mui-focused fieldset': { borderColor: 'rgba(255, 255, 255, 0.4)' },
                },
                '& input::placeholder': { color: 'rgba(255, 255, 255, 0.5)' },
              }}
            />
          </Box>

          {/* Menu Items */}
          <List sx={{ py: 1, overflowY: 'auto', flex: 1 }}>
            {searchQuery ? (
              // Flat filtered list when searching
              filteredMenuItems.map((item) => (
                <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                  <ListItemButton
                    onClick={() => handleNavigation(item.path)}
                    sx={{
                      minHeight: 48,
                      px: 2.5,
                      mx: 1,
                      borderRadius: 2,
                      backgroundColor: location.pathname === item.path
                        ? 'rgba(255, 255, 255, 0.15)'
                        : 'transparent',
                      '&:hover': { background: 'rgba(255, 255, 255, 0.1)' },
                      borderLeft: location.pathname === item.path ? '4px solid #fff' : 'none',
                    }}
                  >
                    <ListItemIcon sx={{ color: item.color, minWidth: 40 }}>
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText primary={item.text} sx={{ opacity: 0.9 }} />
                    {item.badge && (
                      <Chip
                        label={item.badge}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.65rem',
                          fontWeight: 800,
                          bgcolor: item.badge === 'Pro' ? '#FBBF24' :
                                  item.badge === 'AI' ? '#8B5CF6' :
                                  item.badge === 'New' ? '#10B981' : '#EF4444',
                          color: '#fff',
                        }}
                      />
                    )}
                  </ListItemButton>
                </ListItem>
              ))
            ) : (
              // Grouped by category
              menuCategories.map((category) => (
                groupedMenuItems[category.id]?.length > 0 && (
                  <Box key={category.id}>
                    <ListItemButton
                      onClick={() => handleCategoryToggle(category.id)}
                      sx={{
                        px: 2.5,
                        py: 1,
                        '&:hover': { background: 'rgba(255, 255, 255, 0.05)' },
                      }}
                    >
                      <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                        {category.icon}
                      </ListItemIcon>
                      <ListItemText
                        primary={category.label}
                        sx={{
                          '& .MuiTypography-root': {
                            fontSize: '0.75rem',
                            fontWeight: 800,
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            opacity: 0.7,
                          },
                        }}
                      />
                      {expandedCategories.includes(category.id) ? <ExpandLess /> : <ExpandMore />}
                    </ListItemButton>
                    <Collapse in={expandedCategories.includes(category.id)} timeout="auto" unmountOnExit>
                      <List component="div" disablePadding>
                        {groupedMenuItems[category.id].map((item) => (
                          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                            <ListItemButton
                              onClick={() => handleNavigation(item.path)}
                              sx={{
                                minHeight: 44,
                                pl: 5,
                                pr: 2,
                                mx: 1,
                                borderRadius: 2,
                                backgroundColor: location.pathname === item.path
                                  ? 'rgba(255, 255, 255, 0.15)'
                                  : 'transparent',
                                '&:hover': { background: 'rgba(255, 255, 255, 0.1)' },
                                borderLeft: location.pathname === item.path ? '4px solid #fff' : 'none',
                              }}
                            >
                              <ListItemIcon sx={{ color: item.color, minWidth: 36 }}>
                                {item.icon}
                              </ListItemIcon>
                              <ListItemText
                                primary={item.text}
                                sx={{
                                  opacity: 0.9,
                                  '& .MuiTypography-root': { fontSize: '0.875rem' },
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
                                    bgcolor: item.badge === 'Pro' ? '#FBBF24' :
                                            item.badge === 'AI' ? '#8B5CF6' :
                                            item.badge === 'New' ? '#10B981' : '#EF4444',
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
                                sx={{ color: 'white', opacity: 0.5, '&:hover': { opacity: 1 } }}
                              >
                                {pinnedItems.includes(item.path) ? <Star fontSize="small" /> : <StarBorder fontSize="small" />}
                              </IconButton>
                            </ListItemButton>
                          </ListItem>
                        ))}
                      </List>
                    </Collapse>
                    <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', my: 1 }} />
                  </Box>
                )
              ))
            )}
          </List>

          {/* Bottom Section */}
          <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.12)' }} />
          <Box sx={{ p: 2 }}>
            <Card
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(10px)',
                borderRadius: 2,
                p: 2,
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1, color: '#FBBF24' }}>
                Upgrade to Pro
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.8, mb: 2, display: 'block' }}>
                Unlock all premium features
              </Typography>
              <Button
                fullWidth
                variant="contained"
                size="small"
                sx={{
                  background: 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)',
                  fontWeight: 700,
                  '&:hover': {
                    background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                  },
                }}
              >
                Upgrade Now
              </Button>
            </Card>
          </Box>

          <ListItem disablePadding>
            <ListItemButton
              onClick={() => navigate('/')}
              sx={{
                minHeight: 52,
                px: 2.5,
                '&:hover': { background: 'rgba(255, 0, 0, 0.1)' },
              }}
            >
              <ListItemIcon sx={{ color: '#EF4444', minWidth: 40 }}>
                <Logout />
              </ListItemIcon>
              <ListItemText primary="Logout" sx={{ opacity: 0.9, '& .MuiTypography-root': { fontWeight: 700 } }} />
            </ListItemButton>
          </ListItem>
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
          sx: {
            width: 380,
            maxHeight: 500,
            borderRadius: 2,
            mt: 1,
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            Notifications
          </Typography>
          <Button size="small" onClick={handleMarkAllRead}>
            Mark all read
          </Button>
        </Box>
        <Divider />
        <List sx={{ p: 0 }}>
          {notifications.map((notification) => (
            <ListItem
              key={notification.id}
              button
              onClick={() => handleNotificationClick(notification)}
              sx={{
                bgcolor: notification.read ? 'transparent' : alpha('#3B82F6', 0.05),
                '&:hover': { bgcolor: alpha('#3B82F6', 0.1) },
                borderLeft: notification.read ? 'none' : '4px solid #3B82F6',
              }}
            >
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: notification.color }}>
                  {notification.icon}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                    {notification.title}
                  </Typography>
                }
                secondary={
                  <>
                    <Typography variant="body2" color="text.secondary">
                      {notification.message}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {notification.time}
                    </Typography>
                  </>
                }
              />
            </ListItem>
          ))}
        </List>
      </Menu>

      {/* User Menu */}
      <Menu
        anchorEl={anchorElUser}
        open={Boolean(anchorElUser)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            width: 280,
            borderRadius: 2,
            mt: 1,
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Avatar
              sx={{
                width: 56,
                height: 56,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              }}
            >
              RK
            </Avatar>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                Ranga Kumar
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ranga.kumar@gmail.com
              </Typography>
            </Box>
          </Box>
          <Chip
            label="Pro Member"
            size="small"
            sx={{
              bgcolor: '#FBBF24',
              color: '#fff',
              fontWeight: 800,
            }}
          />
        </Box>
        <Divider />
        <MenuItem onClick={() => { handleMenuClose(); setProfileDialogOpen(true); }}>
          <ListItemIcon><AccountCircle /></ListItemIcon>
          <ListItemText>My Profile</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => { handleMenuClose(); navigate('/app/subscription'); }}>
          <ListItemIcon><CardMembership /></ListItemIcon>
          <ListItemText>Subscription</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => { handleMenuClose(); navigate('/app/settings'); }}>
          <ListItemIcon><Settings /></ListItemIcon>
          <ListItemText>Settings</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => { handleMenuClose(); navigate('/'); }}>
          <ListItemIcon><Logout /></ListItemIcon>
          <ListItemText>Logout</ListItemText>
        </MenuItem>
      </Menu>

      {/* Scroll to Top Button */}
      <Zoom in={showScrollTop}>
        <ScrollToTopFab
          color="primary"
          size="medium"
          onClick={handleScrollTop}
        >
          <KeyboardArrowUp />
        </ScrollToTopFab>
      </Zoom>

      {/* Speed Dial for Quick Actions */}
      {!isMobile && (
        <SpeedDial
          ariaLabel="Quick Actions"
          sx={{ position: 'fixed', bottom: 80, right: 24 }}
          icon={<SpeedDialIcon />}
        >
          {quickActions.map((action) => (
            <SpeedDialAction
              key={action.name}
              icon={action.icon}
              tooltipTitle={action.name}
              onClick={action.onClick}
            />
          ))}
        </SpeedDial>
      )}
    </Box>
  );
}

UltimateDashboardLayout.propTypes = {};