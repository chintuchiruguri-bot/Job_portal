import React, { useState, useEffect, useMemo, useCallback } from 'react';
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
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Tooltip,
  Chip,
  Stack,
  Collapse,
  useMediaQuery,
  Button,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Menu as MenuIcon,
  ChevronLeft,
  ChevronRight,
  ExpandLess,
  ExpandMore,
  Work as WorkIcon,
  PostAdd as PostAddIcon,
  People as PeopleIcon,
  Event as EventIcon,
  Message as MessageIcon,
  Analytics as AnalyticsIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  AccountCircle as AccountCircleIcon,
  Business as BusinessIcon,
  Logout as LogoutIcon,
  Search as SearchIcon,
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  ListAlt,
  Inbox,
  StarBorder,
  Assignment,
  Help as HelpIcon,
  Description as InvoiceIcon,
  Subscriptions as SubscriptionIcon,
  TrendingUp as UpgradeIcon,
  History as HistoryIcon,
  Payment as PaymentIcon,
  Archive,
  IntegrationInstructions as IntegrationInstructionsIcon,
  Group as GroupIcon,
  AccountBalanceWallet as WalletIcon,
} from '@mui/icons-material';

// ==================== DESIGN SYSTEM CONSTANTS ====================
const DESIGN_TOKENS = {
  header: {
    height: 68,
    zIndex: 1201,
  },
  drawer: {
    width: 290,
    collapsedWidth: 72,
    zIndex: 1200,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    xs: 6,
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
  },
  shadows: {
    xs: '0 1px 3px rgba(0, 0, 0, 0.06)',
    sm: '0 2px 8px rgba(0, 0, 0, 0.08)',
    md: '0 4px 16px rgba(0, 0, 0, 0.12)',
    lg: '0 8px 32px rgba(0, 0, 0, 0.16)',
    xl: '0 12px 48px rgba(0, 0, 0, 0.20)',
  },
  colors: {
    primary: {
      main: '#2563eb',
      light: '#60a5fa',
      dark: '#1e40af',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 50%, #1e40af 100%)',
    },
    secondary: {
      main: '#8b5cf6',
      light: '#a78bfa',
      dark: '#7c3aed',
    },
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#06b6d4',
  },
};

// ==================== STYLED COMPONENTS ====================
const StyledAppBar = styled(AppBar, {
  shouldForwardProp: (prop) => prop !== 'open' && prop !== 'collapsed',
})(({ theme, open, collapsed }) => {
  const getDrawerWidth = () => {
    if (!open) return 0;
    return collapsed ? DESIGN_TOKENS.drawer.collapsedWidth : DESIGN_TOKENS.drawer.width;
  };

  return {
    height: DESIGN_TOKENS.header.height,
    zIndex: DESIGN_TOKENS.header.zIndex,
    width: `calc(100% - ${getDrawerWidth()}px)`,
    boxSizing: 'border-box',
    transition: theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.easeInOut,
      duration: theme.transitions.duration.standard,
    }),
    background: theme.palette.mode === 'dark' 
      ? 'linear-gradient(135deg, rgba(15, 23, 42, 0.98) 0%, rgba(30, 41, 59, 0.95) 100%)'
      : 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 0.95) 100%)',
    backdropFilter: 'blur(24px) saturate(180%)',
    boxShadow: 'none',
    borderBottom: `1px solid ${theme.palette.mode === 'dark' 
      ? 'rgba(255, 255, 255, 0.08)' 
      : 'rgba(0, 0, 0, 0.06)'}`,
    [theme.breakpoints.down('md')]: {
      marginLeft: 0,
      width: '100%',
    },
  };
});

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  width: DESIGN_TOKENS.drawer.width,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: DESIGN_TOKENS.drawer.width,
    boxSizing: 'border-box',
    borderRight: 'none',
    background: theme.palette.mode === 'dark' 
      ? 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)'
      : 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
    boxShadow: 'none',
    zIndex: DESIGN_TOKENS.drawer.zIndex,
    willChange: 'width',
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.easeInOut,
      duration: theme.transitions.duration.standard,
    }),
  },
}));

const StyledCollapsedDrawer = styled(Drawer)(({ theme }) => ({
  width: DESIGN_TOKENS.drawer.collapsedWidth,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: DESIGN_TOKENS.drawer.collapsedWidth,
    boxSizing: 'border-box',
    borderRight: 'none',
    background: theme.palette.mode === 'dark' 
      ? 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)'
      : 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
    boxShadow: 'none',
    zIndex: DESIGN_TOKENS.drawer.zIndex,
    willChange: 'width',
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.easeInOut,
      duration: theme.transitions.duration.standard,
    }),
    overflowX: 'hidden',
    overflowY: 'auto',
    '&::-webkit-scrollbar': {
      width: '6px',
    },
    '&::-webkit-scrollbar-track': {
      background: 'transparent',
    },
    '&::-webkit-scrollbar-thumb': {
      background: theme.palette.mode === 'dark' 
        ? 'rgba(255, 255, 255, 0.2)' 
        : 'rgba(0, 0, 0, 0.2)',
      borderRadius: '3px',
      '&:hover': {
        background: theme.palette.mode === 'dark' 
          ? 'rgba(255, 255, 255, 0.3)' 
          : 'rgba(0, 0, 0, 0.3)',
      },
    },
  },
}));

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(2, 2.5),
  minHeight: DESIGN_TOKENS.header.height,
  height: DESIGN_TOKENS.header.height,
  borderBottom: `1px solid ${theme.palette.mode === 'dark' 
    ? 'rgba(255, 255, 255, 0.08)' 
    : 'rgba(0, 0, 0, 0.06)'}`,
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(30, 64, 175, 0.04) 100%)'
    : 'linear-gradient(135deg, rgba(37, 99, 235, 0.04) 0%, rgba(96, 165, 250, 0.02) 100%)',
}));

const MainContent = styled('main', {
  shouldForwardProp: (prop) => prop !== 'open' && prop !== 'collapsed',
})(({ theme, open, collapsed }) => {
  const getDrawerWidth = () => {
    if (!open) return 0;
    return collapsed ? DESIGN_TOKENS.drawer.collapsedWidth : DESIGN_TOKENS.drawer.width;
  };

  return {
    flexGrow: 1,
    width: `calc(100% - ${getDrawerWidth()}px)`,
    marginTop: DESIGN_TOKENS.header.height,
    padding: 0,
    minHeight: `calc(100vh - ${DESIGN_TOKENS.header.height}px)`,
    background: theme.palette.mode === 'dark' 
      ? 'linear-gradient(135deg, #0a0f1e 0%, #0f172a 50%, #1e293b 100%)'
      : 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)',
    boxSizing: 'border-box',
    overflowX: 'hidden',
    overflowY: 'auto',
    transition: theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.easeInOut,
      duration: theme.transitions.duration.standard,
    }),
    [theme.breakpoints.down('md')]: {
      width: '100%',
    },
  };
});

const StyledMenuItem = styled(ListItemButton)(({ theme, active }) => ({
  margin: theme.spacing(0.5, 1.5),
  padding: theme.spacing(1.5, 2),
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  background: active 
    ? theme.palette.mode === 'dark'
      ? 'linear-gradient(135deg, rgba(37, 99, 235, 0.16) 0%, rgba(30, 64, 175, 0.12) 100%)'
      : 'linear-gradient(135deg, rgba(37, 99, 235, 0.12) 0%, rgba(96, 165, 250, 0.08) 100%)'
    : 'transparent',
  borderLeft: active 
    ? `3px solid ${DESIGN_TOKENS.colors.primary.main}`
    : '3px solid transparent',
  boxShadow: active 
    ? theme.palette.mode === 'dark'
      ? '0 4px 12px rgba(37, 99, 235, 0.2)'
      : '0 4px 12px rgba(37, 99, 235, 0.15)'
    : 'none',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: DESIGN_TOKENS.colors.primary.gradient,
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  '&:hover': {
    background: theme.palette.mode === 'dark'
      ? 'linear-gradient(135deg, rgba(37, 99, 235, 0.12) 0%, rgba(30, 64, 175, 0.08) 100%)'
      : 'linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(96, 165, 250, 0.04) 100%)',
    transform: 'translateX(6px)',
    boxShadow: theme.palette.mode === 'dark'
      ? '0 6px 16px rgba(37, 99, 235, 0.25)'
      : '0 6px 16px rgba(37, 99, 235, 0.2)',
    '&::before': {
      opacity: active ? 0 : 0.03,
    },
  },
  '&:active': {
    transform: 'translateX(4px) scale(0.98)',
  },
  '& .MuiListItemIcon-root': {
    color: active ? DESIGN_TOKENS.colors.primary.main : theme.palette.text.secondary,
    minWidth: 44,
    zIndex: 1,
    transition: 'all 0.3s ease',
  },
  '& .MuiListItemText-primary': {
    fontWeight: active ? 700 : 500,
    fontSize: '0.9375rem',
    color: active ? DESIGN_TOKENS.colors.primary.main : theme.palette.text.primary,
    zIndex: 1,
    transition: 'all 0.3s ease',
  },
}));

const StyledSubMenuItem = styled(ListItemButton)(({ theme, active }) => ({
  margin: theme.spacing(0.25, 1.5),
  padding: theme.spacing(1, 1.75),
  borderRadius: DESIGN_TOKENS.borderRadius.sm,
  background: active 
    ? theme.palette.mode === 'dark'
      ? 'rgba(37, 99, 235, 0.12)'
      : 'rgba(37, 99, 235, 0.08)'
    : 'transparent',
  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    left: -20,
    top: '50%',
    transform: 'translateY(-50%)',
    width: 12,
    height: 2,
    background: active 
      ? DESIGN_TOKENS.colors.primary.main 
      : theme.palette.divider,
    borderRadius: 2,
    transition: 'all 0.25s ease',
  },
  '&:hover': {
    background: theme.palette.mode === 'dark'
      ? 'rgba(37, 99, 235, 0.08)'
      : 'rgba(37, 99, 235, 0.05)',
    transform: 'translateX(4px)',
    '&::before': {
      width: 16,
      background: DESIGN_TOKENS.colors.primary.main,
    },
  },
  '& .MuiListItemIcon-root': {
    color: active ? DESIGN_TOKENS.colors.primary.main : theme.palette.text.secondary,
    minWidth: 38,
    transition: 'all 0.25s ease',
  },
  '& .MuiListItemText-primary': {
    fontWeight: active ? 600 : 500,
    fontSize: '0.875rem',
    color: active ? DESIGN_TOKENS.colors.primary.main : theme.palette.text.primary,
    transition: 'all 0.25s ease',
  },
}));

const SectionLabel = styled(Typography)(({ theme }) => ({
  padding: theme.spacing(2.5, 2.5, 1, 2.5),
  fontSize: '0.6875rem',
  fontWeight: 800,
  textTransform: 'uppercase',
  letterSpacing: '1px',
  color: theme.palette.text.secondary,
  opacity: 0.7,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  '&::after': {
    content: '""',
    flex: 1,
    height: 1,
    background: theme.palette.mode === 'dark'
      ? 'linear-gradient(90deg, rgba(255,255,255,0.1) 0%, transparent 100%)'
      : 'linear-gradient(90deg, rgba(0,0,0,0.06) 0%, transparent 100%)',
  },
}));

const LogoContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  padding: theme.spacing(0.5),
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  transition: 'all 0.3s ease',
  '&:hover': {
    background: theme.palette.mode === 'dark'
      ? 'rgba(255, 255, 255, 0.04)'
      : 'rgba(0, 0, 0, 0.02)',
  },
}));

const CollapsedMenuItem = styled(ListItemButton)(({ theme, active }) => ({
  justifyContent: 'center',
  padding: theme.spacing(1.5, 0),
  margin: theme.spacing(0.5, 1.5),
  borderRadius: DESIGN_TOKENS.borderRadius.md,
  backgroundColor: active 
    ? alpha(DESIGN_TOKENS.colors.primary.main, 0.16)
    : 'transparent',
  boxShadow: active ? DESIGN_TOKENS.shadows.sm : 'none',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  '&:hover': {
    backgroundColor: alpha(DESIGN_TOKENS.colors.primary.main, 0.12),
    transform: 'scale(1.08)',
    boxShadow: DESIGN_TOKENS.shadows.sm,
  },
  '&:active': {
    transform: 'scale(0.95)',
  },
  '& .MuiListItemIcon-root': {
    minWidth: 'auto',
    color: active 
      ? DESIGN_TOKENS.colors.primary.main 
      : theme.palette.text.secondary,
    transition: 'all 0.3s ease',
  },
}));

const CollapsedDivider = styled(Divider)(({ theme }) => ({
  margin: theme.spacing(1.5, 2),
  opacity: 0.3,
}));

// ==================== MENU CONFIGURATION ====================
const getMenuConfig = () => [
  {
    section: 'Main Menu',
    items: [
      { 
        label: 'Dashboard', 
        icon: <DashboardIcon />, 
        path: '/employer-dashboard',
      },
      {
        label: 'Job Postings',
        icon: <WorkIcon />,
        badge: '3',
        badgeColor: 'warning',
        submenu: [
          { label: 'All Jobs', icon: <ListAlt />, path: '/employer-dashboard/jobs' },
          { label: 'Create New Job', icon: <PostAddIcon />, path: '/employer-dashboard/create-job' },
          { label: 'Active Jobs', icon: <WorkIcon />, path: '/employer-dashboard/active-jobs', badge: '15', badgeColor: 'success' },
          { label: 'Draft Jobs', icon: <Assignment />, path: '/employer-dashboard/drafts', badge: '3', badgeColor: 'info' },
          { label: 'Closed Jobs', icon: <Archive />, path: '/employer-dashboard/closedjobs', badge: '8', badgeColor: 'default' },
        ],
      },
      {
        label: 'Candidates',
        icon: <PeopleIcon />,
        badge: '12',
        badgeColor: 'error',
        submenu: [
          { label: 'All Applicants', icon: <Inbox />, path: '/employer-dashboard/applicants', badge: '45' },
          { label: 'Shortlisted', icon: <StarBorder />, path: '/employer-dashboard/shortlisted', badge: '12' },
        ],
      },
      { 
        label: 'Interviews', 
        icon: <EventIcon />, 
        path: '/employer-dashboard/interviews',
        badge: '5',
        badgeColor: 'info',
      },
      { 
        label: 'Messages', 
        icon: <MessageIcon />, 
        path: '/employer-dashboard/messages',
        badge: '8',
        badgeColor: 'error',
      },
      { 
        label: 'Analytics', 
        icon: <AnalyticsIcon />, 
        path: '/employer-dashboard/analytics',
      },
    ],
  },
  {
    section: 'Billing & Plans',
    items: [
      {
        label: 'Billing & Plans',
        icon: <PaymentIcon />,
        submenu: [
          { 
            label: 'Billing History', 
            icon: <HistoryIcon />, 
            path: '/employer-dashboard/billing-history' 
          },
          { 
            label: 'Invoices', 
            icon: <InvoiceIcon />, 
            path: '/employer-dashboard/invoices' 
          },
          { 
            label: 'Subscription Plans', 
            icon: <SubscriptionIcon />, 
            path: '/employer-dashboard/subscription-plans' 
          },
          { 
            label: 'Wallet', 
            icon: <WalletIcon />, 
            path: '/employer-dashboard/wallet',
            badge: 'New',
            badgeColor: 'success',
          },
        ],
      },
    ],
  },
  {
    section: 'Settings',
    items: [
      {
        label: 'Settings',
        icon: <SettingsIcon />,
        // badge: '2',
        badgeColor: 'warning',
        submenu: [
          { 
            label: 'Company Profile', 
            icon: <BusinessIcon />, 
            path: '/employer-dashboard/settings/company-profile',
          },
          { 
            label: 'Integration Settings', 
            icon: <IntegrationInstructionsIcon />, 
            path: '/employer-dashboard/settings/integrations',
          },
          { 
            label: 'Interview Settings', 
            icon: <EventIcon />, 
            path: '/employer-dashboard/settings/interviews',
          },
          { 
            label: 'Notification Settings', 
            icon: <NotificationsIcon />, 
            path: '/employer-dashboard/settings/notifications',
          },
          { 
            label: 'User Management', 
            icon: <GroupIcon />, 
            path: '/employer-dashboard/settings/users',
            badge: '6',
            badgeColor: 'info',
          },
        ],
      },
      { 
        label: 'Help Center', 
        icon: <HelpIcon />, 
        path: '/employer-dashboard/help',
      },
    ],
  },
];

// ==================== MAIN COMPONENT ====================
export default function ProfessionalEmployerLayout({
  companyName = 'Lanciere Tech',
  userName = 'Ranga Kumar Chiruguri',
  userInitials = 'RK',
}) {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const menuConfig = useMemo(() => getMenuConfig(), []);

  const [drawerOpen, setDrawerOpen] = useState(!isMobile);
  const [collapsed, setCollapsed] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({});
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [anchorElNotifications, setAnchorElNotifications] = useState(null);

  const getAllMenuItems = useMemo(() => {
    const allItems = [];
    menuConfig.forEach((section) => {
      section.items.forEach((item) => {
        if (item.submenu) {
          item.submenu.forEach((subItem) => {
            allItems.push({ ...subItem, section: section.section });
          });
        } else {
          allItems.push({ ...item, section: section.section });
        }
      });
    });
    return allItems;
  }, [menuConfig]);

  useEffect(() => {
    const currentPath = location.pathname;
    const newExpandedMenus = {};
    
    menuConfig.forEach(section => {
      section.items.forEach(item => {
        if (item.submenu) {
          const hasActiveChild = item.submenu.some(
            subItem => currentPath === subItem.path || currentPath.startsWith(subItem.path + '/')
          );
          if (hasActiveChild) {
            newExpandedMenus[item.label] = true;
          }
        }
      });
    });
    
    setExpandedMenus(prev => ({ ...prev, ...newExpandedMenus }));
  }, [location.pathname, menuConfig]);

  useEffect(() => {
    if (isMobile) {
      setDrawerOpen(false);
      setCollapsed(false);
    }
  }, [isMobile]);

  const handleDrawerToggle = useCallback(() => {
    if (isMobile) {
      setDrawerOpen(!drawerOpen);
    } else {
      if (!drawerOpen) {
        setDrawerOpen(true);
        setCollapsed(false);
      } else {
        setCollapsed(!collapsed);
      }
    }
  }, [drawerOpen, collapsed, isMobile]);

  const handleNavigation = useCallback((path) => {
    navigate(path);
    if (isMobile) setDrawerOpen(false);
  }, [navigate, isMobile]);

  const toggleSubmenu = useCallback((label) => {
    setExpandedMenus(prev => ({ ...prev, [label]: !prev[label] }));
  }, []);

  const isActive = useCallback((path) => {
    if (!path) return false;
    if (path === '/employer-dashboard') {
      return location.pathname === path;
    }
    return location.pathname === path || location.pathname.startsWith(path + '/');
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  const renderMenuItem = (item, isSubmenu = false) => {
    const MenuComponent = isSubmenu ? StyledSubMenuItem : StyledMenuItem;
    const active = isActive(item.path);

    if (item.submenu) {
      const parentActive = item.submenu.some(si => isActive(si.path));
      const isExpanded = expandedMenus[item.label];
      
      return (
        <React.Fragment key={item.label}>
          <StyledMenuItem
            onClick={() => toggleSubmenu(item.label)}
            active={parentActive}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
            {item.badge && (
              <Chip 
                label={item.badge} 
                size="small"
                color={item.badgeColor || 'error'}
                sx={{ 
                  height: 22, 
                  fontSize: '0.7rem', 
                  fontWeight: 700, 
                  mr: 1,
                  boxShadow: DESIGN_TOKENS.shadows.xs,
                }}
              />
            )}
            {isExpanded ? <ExpandLess /> : <ExpandMore />}
          </StyledMenuItem>
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.submenu.map(subItem => renderMenuItem(subItem, true))}
            </List>
          </Collapse>
        </React.Fragment>
      );
    }

    return (
      <MenuComponent
        key={item.label}
        active={active}
        onClick={() => handleNavigation(item.path)}
      >
        <ListItemIcon>{item.icon}</ListItemIcon>
        <ListItemText primary={item.label} />
        {item.badge && (
          <Chip 
            label={item.badge}
            size="small"
            color={active ? "primary" : (item.badgeColor || "default")}
            variant={active ? "filled" : "outlined"}
            sx={{ 
              height: 22, 
              fontSize: '0.7rem', 
              fontWeight: 700,
              boxShadow: active ? DESIGN_TOKENS.shadows.xs : 'none',
            }}
          />
        )}
      </MenuComponent>
    );
  };

  const renderDrawerContent = () => (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <DrawerHeader>
        <LogoContainer>
          <Avatar
            sx={{
              width: 40,
              height: 40,
              background: DESIGN_TOKENS.colors.primary.gradient,
              fontSize: '1.1rem',
              fontWeight: 800,
              boxShadow: DESIGN_TOKENS.shadows.md,
            }}
          >
            <BusinessIcon fontSize="small" />
          </Avatar>
          <Box>
            <Typography 
              variant="subtitle1" 
              sx={{ 
                fontWeight: 800, 
                lineHeight: 1.2,
                background: DESIGN_TOKENS.colors.primary.gradient,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {companyName}
            </Typography>
            <Typography 
              variant="caption" 
              sx={{ 
                fontSize: '0.7rem',
                color: 'text.secondary',
                fontWeight: 600,
              }}
            >
              Employer Portal
            </Typography>
          </Box>
        </LogoContainer>
        {!isMobile && (
          <IconButton 
            size="small" 
            onClick={handleDrawerToggle}
            sx={{ 
              color: 'text.secondary',
              background: theme.palette.mode === 'dark'
                ? 'rgba(255, 255, 255, 0.05)'
                : 'rgba(0, 0, 0, 0.03)',
              '&:hover': { 
                background: alpha(DESIGN_TOKENS.colors.primary.main, 0.1),
                color: DESIGN_TOKENS.colors.primary.main,
              },
              transition: 'all 0.3s ease',
            }}
          >
            {collapsed ? <ChevronRight /> : <ChevronLeft />}
          </IconButton>
        )}
      </DrawerHeader>

      <List sx={{ flex: 1, overflowY: 'auto', py: 2 }}>
        {menuConfig.map((section, idx) => (
          <Box key={idx}>
            <SectionLabel>{section.section}</SectionLabel>
            {section.items.map(item => renderMenuItem(item))}
            {idx < menuConfig.length - 1 && (
              <Divider sx={{ my: 2.5, mx: 2.5, opacity: 0.5 }} />
            )}
          </Box>
        ))}
      </List>

      <Box sx={{ p: 2.5, pt: 0 }}>
        <Divider sx={{ mb: 2.5, opacity: 0.5 }} />
        <Button
          fullWidth
          variant="outlined"
          color="error"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{
            borderRadius: DESIGN_TOKENS.borderRadius.md,
            textTransform: 'none',
            fontWeight: 700,
            py: 1.5,
            borderWidth: 2,
            '&:hover': {
              borderWidth: 2,
              background: alpha(theme.palette.error.main, 0.08),
              transform: 'translateY(-2px)',
              boxShadow: DESIGN_TOKENS.shadows.md,
            },
            transition: 'all 0.3s ease',
          }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );

  const renderCollapsedDrawer = () => {
    let lastSection = null;
    
    return (
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <DrawerHeader sx={{ justifyContent: 'center' }}>
          <IconButton 
            onClick={handleDrawerToggle}
            sx={{
              background: theme.palette.mode === 'dark'
                ? 'rgba(255, 255, 255, 0.05)'
                : 'rgba(0, 0, 0, 0.03)',
              '&:hover': {
                background: alpha(DESIGN_TOKENS.colors.primary.main, 0.1),
                color: DESIGN_TOKENS.colors.primary.main,
              },
              transition: 'all 0.3s ease',
            }}
          >
            <ChevronRight />
          </IconButton>
        </DrawerHeader>
        
        <List 
          sx={{ 
            flex: 1, 
            py: 2,
            overflowY: 'auto',
            overflowX: 'hidden',
            '&::-webkit-scrollbar': {
              width: '6px',
            },
            '&::-webkit-scrollbar-track': {
              background: 'transparent',
            },
            '&::-webkit-scrollbar-thumb': {
              background: theme.palette.mode === 'dark' 
                ? 'rgba(255, 255, 255, 0.2)' 
                : 'rgba(0, 0, 0, 0.2)',
              borderRadius: '3px',
              '&:hover': {
                background: theme.palette.mode === 'dark' 
                  ? 'rgba(255, 255, 255, 0.3)' 
                  : 'rgba(0, 0, 0, 0.3)',
              },
            },
          }}
        >
          {getAllMenuItems.map((item, idx) => {
            const showDivider = lastSection !== null && lastSection !== item.section;
            lastSection = item.section;
            
            return (
              <React.Fragment key={`${item.path}-${idx}`}>
                {showDivider && <CollapsedDivider />}
                <Tooltip title={item.label} placement="right" arrow>
                  <CollapsedMenuItem
                    onClick={() => handleNavigation(item.path)}
                    active={isActive(item.path)}
                  >
                    <Badge 
                      badgeContent={item.badge} 
                      color={item.badgeColor || 'error'}
                      sx={{
                        '& .MuiBadge-badge': {
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          minWidth: 18,
                          height: 18,
                        },
                      }}
                    >
                      <ListItemIcon>
                        {item.icon}
                      </ListItemIcon>
                    </Badge>
                  </CollapsedMenuItem>
                </Tooltip>
              </React.Fragment>
            );
          })}
        </List>
      </Box>
    );
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      minHeight: '100vh',
      overflow: 'hidden',
      position: 'relative',
      width: '100%',
    }}>
      <StyledAppBar position="fixed" open={drawerOpen} collapsed={collapsed}>
        <Toolbar sx={{ minHeight: `${DESIGN_TOKENS.header.height}px !important`, px: 3 }}>
          <IconButton
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ 
              mr: 2,
              background: theme.palette.mode === 'dark'
                ? 'rgba(255, 255, 255, 0.05)'
                : 'rgba(0, 0, 0, 0.03)',
              '&:hover': {
                background: alpha(DESIGN_TOKENS.colors.primary.main, 0.1),
                color: DESIGN_TOKENS.colors.primary.main,
              },
              transition: 'all 0.3s ease',
            }}
          >
            {drawerOpen && !collapsed ? <ChevronLeft /> : <MenuIcon />}
          </IconButton>

          {(!drawerOpen || isMobile) && (
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  background: DESIGN_TOKENS.colors.primary.gradient,
                  boxShadow: DESIGN_TOKENS.shadows.sm,
                }}
              >
                <BusinessIcon fontSize="small" />
              </Avatar>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 800,
                  background: DESIGN_TOKENS.colors.primary.gradient,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {companyName}
              </Typography>
            </Stack>
          )}

          <Box sx={{ flexGrow: 1 }} />

          <Stack direction="row" spacing={1} alignItems="center">
            <Tooltip title="Search">
              <IconButton 
                sx={{ 
                  color: 'text.secondary',
                  '&:hover': {
                    background: alpha(DESIGN_TOKENS.colors.primary.main, 0.08),
                    color: DESIGN_TOKENS.colors.primary.main,
                  },
                }}
              >
                <SearchIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Theme">
              <IconButton 
                sx={{ 
                  color: 'text.secondary',
                  '&:hover': {
                    background: alpha(DESIGN_TOKENS.colors.primary.main, 0.08),
                    color: DESIGN_TOKENS.colors.primary.main,
                  },
                }}
              >
                {theme.palette.mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
            </Tooltip>

            <Tooltip title="Notifications">
              <IconButton 
                sx={{ 
                  color: 'text.secondary',
                  '&:hover': {
                    background: alpha(DESIGN_TOKENS.colors.primary.main, 0.08),
                    color: DESIGN_TOKENS.colors.primary.main,
                  },
                }}
                onClick={(e) => setAnchorElNotifications(e.currentTarget)}
              >
                <Badge 
                  badgeContent={5} 
                  color="error"
                  sx={{
                    '& .MuiBadge-badge': {
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      boxShadow: DESIGN_TOKENS.shadows.sm,
                    },
                  }}
                >
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            <Divider orientation="vertical" flexItem sx={{ mx: 1, opacity: 0.3 }} />

            <Tooltip title="Account">
              <IconButton 
                onClick={(e) => setAnchorElUser(e.currentTarget)}
                sx={{ 
                  ml: 0.5,
                  '&:hover': {
                    transform: 'scale(1.05)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <Avatar
                  sx={{
                    width: 40,
                    height: 40,
                    background: DESIGN_TOKENS.colors.primary.gradient,
                    fontSize: '0.875rem',
                    fontWeight: 800,
                    boxShadow: DESIGN_TOKENS.shadows.md,
                    border: `2px solid ${alpha(DESIGN_TOKENS.colors.primary.main, 0.2)}`,
                  }}
                >
                  {userInitials}
                </Avatar>
              </IconButton>
            </Tooltip>
          </Stack>
        </Toolbar>
      </StyledAppBar>

      {collapsed ? (
        <StyledCollapsedDrawer
          variant={isMobile ? 'temporary' : 'permanent'}
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          ModalProps={{
            keepMounted: true,
          }}
        >
          {renderCollapsedDrawer()}
        </StyledCollapsedDrawer>
      ) : (
        <StyledDrawer
          variant={isMobile ? 'temporary' : 'permanent'}
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          ModalProps={{
            keepMounted: true,
          }}
        >
          {renderDrawerContent()}
        </StyledDrawer>
      )}

      <MainContent open={drawerOpen} collapsed={collapsed}>
        <Box sx={{ p: 3 }}>
          <Outlet />
        </Box>
      </MainContent>

      <Menu
        anchorEl={anchorElUser}
        open={Boolean(anchorElUser)}
        onClose={() => setAnchorElUser(null)}
        PaperProps={{
          elevation: 0,
          sx: {
            mt: 1.5,
            minWidth: 240,
            borderRadius: DESIGN_TOKENS.borderRadius.lg,
            boxShadow: DESIGN_TOKENS.shadows.xl,
            background: theme.palette.mode === 'dark'
              ? 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
              : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
            border: `1px solid ${theme.palette.mode === 'dark' 
              ? 'rgba(255, 255, 255, 0.08)' 
              : 'rgba(0, 0, 0, 0.06)'}`,
            overflow: 'visible',
            '&::before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: theme.palette.mode === 'dark' ? '#1e293b' : '#ffffff',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
              borderTop: `1px solid ${theme.palette.mode === 'dark' 
                ? 'rgba(255, 255, 255, 0.08)' 
                : 'rgba(0, 0, 0, 0.06)'}`,
              borderLeft: `1px solid ${theme.palette.mode === 'dark' 
                ? 'rgba(255, 255, 255, 0.08)' 
                : 'rgba(0, 0, 0, 0.06)'}`,
            },
          }
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <Box sx={{ px: 2.5, py: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar
              sx={{
                width: 44,
                height: 44,
                background: DESIGN_TOKENS.colors.primary.gradient,
                fontWeight: 800,
                boxShadow: DESIGN_TOKENS.shadows.sm,
              }}
            >
              {userInitials}
            </Avatar>
            <Box>
              <Typography variant="subtitle2" fontWeight={700}>{userName}</Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                {companyName}
              </Typography>
            </Box>
          </Stack>
        </Box>
        <MenuItem 
          onClick={() => { setAnchorElUser(null); navigate('/employer/profile'); }}
          sx={{
            mx: 1,
            my: 0.5,
            borderRadius: DESIGN_TOKENS.borderRadius.sm,
            '&:hover': {
              background: alpha(DESIGN_TOKENS.colors.primary.main, 0.08),
            },
          }}
        >
          <ListItemIcon><AccountCircleIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Profile</ListItemText>
        </MenuItem>
        <MenuItem 
          onClick={() => { setAnchorElUser(null); navigate('/employer/settings'); }}
          sx={{
            mx: 1,
            my: 0.5,
            borderRadius: DESIGN_TOKENS.borderRadius.sm,
            '&:hover': {
              background: alpha(DESIGN_TOKENS.colors.primary.main, 0.08),
            },
          }}
        >
          <ListItemIcon><SettingsIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Settings</ListItemText>
        </MenuItem>
        <Divider sx={{ my: 1 }} />
        <MenuItem 
          onClick={handleLogout}
          sx={{
            mx: 1,
            my: 0.5,
            borderRadius: DESIGN_TOKENS.borderRadius.sm,
            '&:hover': {
              background: alpha(theme.palette.error.main, 0.08),
            },
          }}
        >
          <ListItemIcon><LogoutIcon fontSize="small" color="error" /></ListItemIcon>
          <ListItemText sx={{ color: 'error.main' }}>Logout</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
}

ProfessionalEmployerLayout.propTypes = {
  companyName: PropTypes.string,
  userName: PropTypes.string,
  userInitials: PropTypes.string,
};