// ================================================================
// HEADER COMPONENT
// Employer Dashboard - Top Navigation Bar
// Features: Menu toggle, Search, Notifications, Profile, Settings
// ================================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Badge,
  Avatar,
  Box,
  Menu,
  MenuItem,
  Divider,
  ListItemIcon,
  ListItemText,
  InputBase,
  Tooltip,
  Chip,
  alpha,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  Menu as MenuIcon,
  Notifications as NotificationsIcon,
  AccountCircle,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  Search as SearchIcon,
  Message as MessageIcon,
  Help as HelpIcon,
  Dashboard as DashboardIcon,
  Work as WorkIcon,
  People as PeopleIcon,
  VideoCall as VideoCallIcon,
} from '@mui/icons-material';
import { useAuth } from '@hooks/useAuth';
import { useNotifications } from '@hooks/useNotifications';

// ============================================
// STYLED COMPONENTS
// ============================================

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: '#fff',
  color: theme.palette.text.primary,
  boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
  zIndex: theme.zIndex.drawer + 1,
}));

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: 12,
  backgroundColor: alpha(theme.palette.common.black, 0.05),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.black, 0.08),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.text.secondary,
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '30ch',
      '&:focus': {
        width: '40ch',
      },
    },
  },
}));

const NotificationItem = styled(MenuItem)(({ theme }) => ({
  padding: theme.spacing(2),
  borderBottom: `1px solid ${theme.palette.divider}`,
  '&:last-child': {
    borderBottom: 'none',
  },
  '&.unread': {
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
  },
}));

// ============================================
// MAIN COMPONENT
// ============================================

const Header = ({ onMenuClick }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const { user, logout } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  // State for menus
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);
  const [notificationAnchorEl, setNotificationAnchorEl] = useState(null);
  const [searchValue, setSearchValue] = useState('');

  const profileOpen = Boolean(profileAnchorEl);
  const notificationOpen = Boolean(notificationAnchorEl);

  // Handlers
  const handleProfileMenuOpen = (event) => {
    setProfileAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setProfileAnchorEl(null);
  };

  const handleNotificationMenuOpen = (event) => {
    setNotificationAnchorEl(event.currentTarget);
  };

  const handleNotificationMenuClose = () => {
    setNotificationAnchorEl(null);
  };

  const handleLogout = () => {
    handleProfileMenuClose();
    logout();
    navigate('/login');
  };

  const handleNotificationClick = (notification) => {
    markAsRead(notification.id);
    handleNotificationMenuClose();
    
    // Navigate based on notification type
    if (notification.link) {
      navigate(notification.link);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchValue)}`);
      setSearchValue('');
    }
  };

  // Get user initials
  const getUserInitials = () => {
    if (!user?.name) return 'A';
    return user.name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Mock notifications (replace with real data)
  const mockNotifications = notifications.length > 0 ? notifications : [
    {
      id: 1,
      title: 'New Application Received',
      message: 'John Doe applied for Software Engineer position',
      time: '5 minutes ago',
      read: false,
      type: 'application',
      link: '/candidates/all',
    },
    {
      id: 2,
      title: 'Interview Completed',
      message: 'Sarah Smith completed Round 1 interview',
      time: '2 hours ago',
      read: false,
      type: 'interview',
      link: '/interviews/completed',
    },
    {
      id: 3,
      title: 'Job Post Expiring Soon',
      message: 'Frontend Developer position expires in 3 days',
      time: '1 day ago',
      read: true,
      type: 'job',
      link: '/jobs/active',
    },
  ];

  return (
    <StyledAppBar position="sticky" elevation={0}>
      <Toolbar sx={{ minHeight: { xs: 64, md: 70 } }}>
        {/* Menu Icon */}
        <IconButton
          edge="start"
          color="inherit"
          aria-label="menu"
          onClick={onMenuClick}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        {/* Logo/Brand */}
        {!isMobile && (
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
            <BusinessIcon sx={{ fontSize: 32, color: 'primary.main', mr: 1 }} />
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                Employer Portal
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {user?.companyName || 'Company Name'}
              </Typography>
            </Box>
          </Box>
        )}

        {/* Search Bar */}
        {!isMobile && (
          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <form onSubmit={handleSearch}>
              <StyledInputBase
                placeholder="Search jobs, candidates..."
                inputProps={{ 'aria-label': 'search' }}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </form>
          </Search>
        )}

        {/* Spacer */}
        <Box sx={{ flexGrow: 1 }} />

        {/* Quick Action Buttons (Desktop) */}
        {!isMobile && (
          <Box sx={{ display: 'flex', gap: 1, mr: 2 }}>
            <Tooltip title="Dashboard" arrow>
              <IconButton onClick={() => navigate('/dashboard')}>
                <DashboardIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Jobs" arrow>
              <IconButton onClick={() => navigate('/jobs/active')}>
                <WorkIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Candidates" arrow>
              <IconButton onClick={() => navigate('/candidates/all')}>
                <PeopleIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Interviews" arrow>
              <IconButton onClick={() => navigate('/interviews/active')}>
                <VideoCallIcon />
              </IconButton>
            </Tooltip>
          </Box>
        )}

        {/* Messages Icon */}
        <Tooltip title="Messages" arrow>
          <IconButton
            color="inherit"
            onClick={() => navigate('/messages')}
            sx={{ mr: 1 }}
          >
            <Badge badgeContent={2} color="error">
              <MessageIcon />
            </Badge>
          </IconButton>
        </Tooltip>

        {/* Notifications Icon */}
        <Tooltip title="Notifications" arrow>
          <IconButton
            color="inherit"
            onClick={handleNotificationMenuOpen}
            sx={{ mr: 1 }}
          >
            <Badge badgeContent={unreadCount || mockNotifications.filter(n => !n.read).length} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
        </Tooltip>

        {/* Help Icon */}
        <Tooltip title="Help & Support" arrow>
          <IconButton
            color="inherit"
            onClick={() => navigate('/help')}
            sx={{ mr: 1 }}
          >
            <HelpIcon />
          </IconButton>
        </Tooltip>

        {/* Profile Avatar */}
        <Tooltip title="Account" arrow>
          <IconButton
            onClick={handleProfileMenuOpen}
            sx={{ ml: 1 }}
          >
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: 'primary.main',
                fontWeight: 700,
              }}
            >
              {getUserInitials()}
            </Avatar>
          </IconButton>
        </Tooltip>
      </Toolbar>

      {/* Notification Menu */}
      <Menu
        anchorEl={notificationAnchorEl}
        open={notificationOpen}
        onClose={handleNotificationMenuClose}
        PaperProps={{
          sx: {
            width: 400,
            maxWidth: '100%',
            maxHeight: 480,
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {/* Header */}
        <Box sx={{ p: 2, pb: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Notifications
            </Typography>
            {unreadCount > 0 && (
              <Chip
                label={`${unreadCount} new`}
                size="small"
                color="primary"
                sx={{ fontWeight: 700 }}
              />
            )}
          </Box>
          {mockNotifications.some(n => !n.read) && (
            <Box sx={{ mt: 1 }}>
              <Typography
                variant="caption"
                sx={{ 
                  color: 'primary.main', 
                  cursor: 'pointer',
                  fontWeight: 600,
                  '&:hover': { textDecoration: 'underline' }
                }}
                onClick={markAllAsRead}
              >
                Mark all as read
              </Typography>
            </Box>
          )}
        </Box>

        <Divider />

        {/* Notification List */}
        {mockNotifications.length === 0 ? (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <NotificationsIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
            <Typography color="text.secondary">
              No notifications
            </Typography>
          </Box>
        ) : (
          mockNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              onClick={() => handleNotificationClick(notification)}
              className={!notification.read ? 'unread' : ''}
            >
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      {notification.title}
                      {!notification.read && (
                        <Box
                          component="span"
                          sx={{
                            display: 'inline-block',
                            width: 8,
                            height: 8,
                            bgcolor: 'primary.main',
                            borderRadius: '50%',
                            ml: 1,
                          }}
                        />
                      )}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                      {notification.message}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                      {notification.time}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </NotificationItem>
          ))
        )}

        {mockNotifications.length > 0 && (
          <>
            <Divider />
            <MenuItem
              onClick={() => {
                handleNotificationMenuClose();
                navigate('/notifications');
              }}
              sx={{ justifyContent: 'center', py: 1.5 }}
            >
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>
                View All Notifications
              </Typography>
            </MenuItem>
          </>
        )}
      </Menu>

      {/* Profile Menu */}
      <Menu
        anchorEl={profileAnchorEl}
        open={profileOpen}
        onClose={handleProfileMenuClose}
        PaperProps={{
          sx: {
            width: 280,
            mt: 1.5,
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {/* User Info */}
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar
              sx={{
                width: 56,
                height: 56,
                bgcolor: 'primary.main',
                fontSize: '1.5rem',
                fontWeight: 700,
              }}
            >
              {getUserInitials()}
            </Avatar>
            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }} noWrap>
                {user?.name || 'Admin User'}
              </Typography>
              <Typography variant="body2" color="text.secondary" noWrap>
                {user?.email || 'admin@company.com'}
              </Typography>
              <Chip
                label={user?.role || 'Employer'}
                size="small"
                sx={{ mt: 0.5, height: 20, fontSize: '0.7rem', fontWeight: 700 }}
              />
            </Box>
          </Box>
        </Box>

        <Divider />

        {/* Menu Items */}
        <MenuItem
          onClick={() => {
            handleProfileMenuClose();
            navigate('/dashboard');
          }}
        >
          <ListItemIcon>
            <DashboardIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Dashboard</ListItemText>
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleProfileMenuClose();
            navigate('/settings/company');
          }}
        >
          <ListItemIcon>
            <BusinessIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Company Profile</ListItemText>
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleProfileMenuClose();
            navigate('/profile');
          }}
        >
          <ListItemIcon>
            <PersonIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>My Account</ListItemText>
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleProfileMenuClose();
            navigate('/settings/company');
          }}
        >
          <ListItemIcon>
            <SettingsIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Settings</ListItemText>
        </MenuItem>

        <Divider />

        <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Logout</ListItemText>
        </MenuItem>
      </Menu>
    </StyledAppBar>
  );
};

export default Header;