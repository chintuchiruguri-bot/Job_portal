import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Paper, Badge, Menu, InputBase } from '@mui/material';
import { Notifications as NotificationsIcon, Person as PersonIcon, Settings as SettingsIcon, Logout as LogoutIcon, AccountCircle as AccountCircleIcon, Mail as MailIcon, Work as WorkIcon, TrendingUp as TrendingUpIcon, CardMembership as MembershipIcon } from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';
import { useUser } from '../contexts/UserContext';
import { useNavigate } from 'react-router-dom';

const SearchBox = styled(Paper)(({ theme }) => ({
  position: 'relative',
  borderRadius: 12,
  backgroundColor: alpha(theme.palette.common.white, 0.95),
  border: '1px solid #e2e8f0',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    backgroundColor: theme.palette.common.white,
    borderColor: '#667eea',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.15)',
  },
  '&:focus-within': {
    backgroundColor: theme.palette.common.white,
    borderColor: '#667eea',
    boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)',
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
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: '#1e293b',
  fontWeight: 500,
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1.5, 1.5, 1.5, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '45ch',
    },
    '&::placeholder': {
      color: '#94a3b8',
      opacity: 1,
    },
  },
}));

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: '#ef4444',
    color: '#fff',
    fontWeight: 700,
    fontSize: '0.7rem',
    height: 20,
    minWidth: 20,
    borderRadius: 10,
    border: `2px solid ${theme.palette.background.paper}`,
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
}));

const StyledMenu = styled(Menu)(({ theme }) => ({
  '& .MuiPaper-root': {
    borderRadius: 12,
    marginTop: theme.spacing(1),
    minWidth: 280,
    border: '1px solid #e2e8f0',
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
    '& .MuiMenuItem-root': {
      padding: '12px 16px',
      borderRadius: 8,
      margin: '4px 8px',
      transition: 'all 0.2s ease-in-out',
      '&:hover': {
        backgroundColor: alpha('#667eea', 0.08),
      },
    },
  },
}));

const ProfileSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: '16px',
  marginBottom: '8px',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  borderRadius: '8px',
  margin: '8px',
  color: 'white',
}));

const NotificationDot = styled(Box)({
  width: 8,
  height: 8,
  borderRadius: '50%',
  backgroundColor: '#10b981',
  position: 'absolute',
  bottom: 2,
  right: 2,
  border: '2px solid white',
});

const Header = ({ onMenuClick }) => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNotificationOpen = (event) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNotificationClose = () => {
    setNotificationAnchor(null);
  };

  const notifications = [
    { id: 1, title: 'New job match', message: 'Senior Developer at Google', time: '5m ago', type: 'job', unread: true },
    { id: 2, title: 'Interview scheduled', message: 'Microsoft - Tomorrow at 2 PM', time: '1h ago', type: 'interview', unread: true },
    { id: 3, title: 'Application viewed', message: 'Amazon viewed your profile', time: '3h ago', type: 'view', unread: false },
    { id: 4, title: 'Skill assessment', message: 'Complete your React assessment', time: '1d ago', type: 'task', unread: true },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <>
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 2, 
            flexGrow: 1,
            px: { xs: 1, md: 3 },
            py: 1,
          }}
        >
          {/* Menu toggle button */}
          <IconButton
            onClick={onMenuClick}
            aria-label="open drawer"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 44,
              height: 44,
              borderRadius: 1.5,
              border: '1px solid transparent',
              color: '#64748b',
              mr: { xs: 0.5, md: 1.5 },
              '&:hover': {
                backgroundColor: alpha('#667eea', 0.06),
                color: '#667eea',
                transform: 'translateY(-2px)'
              }
            }}
          >
            <MenuIcon />
          </IconButton>
        {/* Search Box */}
        <SearchBox elevation={0}>
          <SearchIconWrapper>
            <SearchIcon sx={{ color: '#667eea', fontSize: 22 }} />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Search jobs, companies, skills..."
            inputProps={{ 'aria-label': 'search' }}
          />
        </SearchBox>

        <Box sx={{ flexGrow: 1 }} />

        {/* Action Icons */}
        <Stack direction="row" spacing={1.5} alignItems="center">
          {/* Notifications */}
          <Tooltip title="Notifications" arrow>
            <IconButton
              onClick={handleNotificationOpen}
              sx={{
                color: '#64748b',
                width: 44,
                height: 44,
                border: '1px solid #e2e8f0',
                borderRadius: 2,
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  backgroundColor: alpha('#667eea', 0.08),
                  borderColor: '#667eea',
                  color: '#667eea',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.2)'
                }
              }}
            >
              <StyledBadge badgeContent={unreadCount} color="error">
                <NotificationsIcon sx={{ fontSize: 22 }} />
              </StyledBadge>
            </IconButton>
          </Tooltip>

          {/* Profile Section */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              pl: 2,
              borderLeft: '1px solid #e2e8f0'
            }}
          >
            <Box sx={{ display: { xs: 'none', md: 'block' }, textAlign: 'right' }}>
              <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e293b', lineHeight: 1.2 }}>
                {user.name}
              </Typography>
              <Stack direction="row" spacing={0.5} alignItems="center" justifyContent="flex-end" sx={{ mt: 0.5 }}>
                <Chip
                  label={user.membership}
                  size="small"
                  sx={{
                    height: 20,
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    border: 'none',
                    '& .MuiChip-label': {
                      px: 1
                    }
                  }}
                />
              </Stack>
            </Box>

            <Tooltip title="Account settings" arrow>
              <IconButton
                edge="end"
                onClick={handleProfileMenuOpen}
                sx={{
                  p: 0.5,
                  border: '2px solid',
                  borderColor: 'transparent',
                  background: 'linear-gradient(white, white) padding-box, linear-gradient(135deg, #667eea 0%, #764ba2 100%) border-box',
                  borderRadius: 2,
                  position: 'relative',
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 16px rgba(102, 126, 234, 0.3)'
                  }
                }}
              >
                <Avatar
                  alt={user.name}
                  src={user.avatar}
                  sx={{ 
                    width: 40, 
                    height: 40,
                    border: '2px solid white'
                  }}
                />
                <NotificationDot />
              </IconButton>
            </Tooltip>
          </Box>
        </Stack>
      </Box>

      {/* Notifications Menu */}
      <StyledMenu
        anchorEl={notificationAnchor}
        open={Boolean(notificationAnchor)}
        onClose={handleNotificationClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid #e2e8f0' }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>
              Notifications
            </Typography>
            <Chip
              label={`${unreadCount} New`}
              size="small"
              sx={{
                height: 24,
                fontSize: '0.75rem',
                fontWeight: 600,
                bgcolor: '#eff6ff',
                color: '#2563eb'
              }}
            />
          </Stack>
        </Box>

        <Box sx={{ maxHeight: 400, overflowY: 'auto', py: 1 }}>
          {notifications.map((notification) => (
            <MenuItem
              key={notification.id}
              onClick={handleNotificationClose}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start !important',
                gap: 0.5,
                bgcolor: notification.unread ? alpha('#667eea', 0.04) : 'transparent',
                borderLeft: notification.unread ? '3px solid #667eea' : '3px solid transparent',
              }}
            >
              <Stack direction="row" justifyContent="space-between" width="100%" alignItems="center">
                <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1e293b' }}>
                  {notification.title}
                </Typography>
                {notification.unread && (
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: '#667eea'
                    }}
                  />
                )}
              </Stack>
              <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.85rem' }}>
                {notification.message}
              </Typography>
              <Typography variant="caption" sx={{ color: '#94a3b8', fontSize: '0.75rem' }}>
                {notification.time}
              </Typography>
            </MenuItem>
          ))}
        </Box>

        <Divider />
        <MenuItem
          onClick={handleNotificationClose}
          sx={{
            justifyContent: 'center',
            color: '#667eea',
            fontWeight: 600,
            fontSize: '0.875rem',
            py: 1.5
          }}
        >
          View all notifications
        </MenuItem>
      </StyledMenu>

      {/* Profile Menu */}
      <StyledMenu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        {/* Profile Header */}
        <ProfileSection>
          <Avatar
            alt={user.name}
            src={user.avatar}
            sx={{
              width: 56,
              height: 56,
              border: '3px solid rgba(255,255,255,0.3)',
              mr: 2
            }}
          />
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
              {user.name}
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Chip
                icon={<MembershipIcon sx={{ fontSize: 14 }} />}
                label={user.membership}
                size="small"
                sx={{
                  height: 24,
                  bgcolor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  backdropFilter: 'blur(10px)',
                  '& .MuiChip-icon': {
                    color: 'white'
                  }
                }}
              />
            </Stack>
          </Box>
        </ProfileSection>

        {/* Menu Items */}
        <MenuItem onClick={() => {
            handleMenuClose();
            navigate('/app/profile');
          }}>
          <ListItemIcon>
            <PersonIcon sx={{ fontSize: 22, color: '#667eea' }} />
          </ListItemIcon>
          <ListItemText 
            primary="My Profile" 
            primaryTypographyProps={{
              fontSize: '0.95rem',
              fontWeight: 600,
              color: '#1e293b'
            }}
          />
        </MenuItem>

        <MenuItem onClick={() => {
            handleMenuClose();
            navigate('/app/account-settings');
          }}>
          <ListItemIcon>
            <AccountCircleIcon sx={{ fontSize: 22, color: '#667eea' }} />
          </ListItemIcon>
          <ListItemText 
            primary="Account Settings" 
            primaryTypographyProps={{
              fontSize: '0.95rem',
              fontWeight: 600,
              color: '#1e293b'
            }}
          />
        </MenuItem>

        <MenuItem onClick={() => {
            handleMenuClose();
            navigate('/app/application-tracker');
          }}>
          <ListItemIcon>
            <WorkIcon sx={{ fontSize: 22, color: '#667eea' }} />
          </ListItemIcon>
          <ListItemText 
            primary="My Applications" 
            primaryTypographyProps={{
              fontSize: '0.95rem',
              fontWeight: 600,
              color: '#1e293b'
            }}
          />
        </MenuItem>

        <MenuItem onClick={() => {
            handleMenuClose();
            navigate('/app/career-insights');
          }}>
          <ListItemIcon>
            <TrendingUpIcon sx={{ fontSize: 22, color: '#667eea' }} />
          </ListItemIcon>
          <ListItemText 
            primary="Career Progress" 
            primaryTypographyProps={{
              fontSize: '0.95rem',
              fontWeight: 600,
              color: '#1e293b'
            }}
          />
        </MenuItem>

        <Divider sx={{ my: 1 }} />

        <MenuItem onClick={() => {
            handleMenuClose();
            navigate('/app/settings');
          }}>
          <ListItemIcon>
            <SettingsIcon sx={{ fontSize: 22, color: '#64748b' }} />
          </ListItemIcon>
          <ListItemText 
            primary="Settings" 
            primaryTypographyProps={{
              fontSize: '0.95rem',
              fontWeight: 600,
              color: '#1e293b'
            }}
          />
        </MenuItem>

        <MenuItem 
          onClick={() => {
            handleMenuClose();
            navigate('/');
          }}
          sx={{
            color: '#ef4444',
            '&:hover': {
              backgroundColor: alpha('#ef4444', 0.08),
            }
          }}
        >
          <ListItemIcon>
            <LogoutIcon sx={{ fontSize: 22, color: '#ef4444' }} />
          </ListItemIcon>
          <ListItemText 
            primary="Logout" 
            primaryTypographyProps={{
              fontSize: '0.95rem',
              fontWeight: 600
            }}
          />
        </MenuItem>
      </StyledMenu>
    </>
  );
};

Header.propTypes = {
  onMenuClick: PropTypes.func.isRequired,
};

export default Header;