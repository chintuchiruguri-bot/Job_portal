// src/admin/components/layout/AdminHeader.jsx

import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Badge,
  InputBase,
  Divider,
  Tooltip,
  alpha,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Search as SearchIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  AccountCircle as AccountCircleIcon,
  Help as HelpIcon,
  DarkMode as DarkModeIcon,
  Language as LanguageIcon,
} from '@mui/icons-material';
import { adminTheme, glassmorphismStyles } from '../../constants/adminTheme';

const AdminHeader = ({ onMenuToggle, sidebarOpen }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNotificationOpen = (event) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleNotificationClose = () => {
    setNotificationAnchor(null);
  };

  const handleLogout = () => {
    // Logout logic
    console.log('Logging out...');
    handleProfileMenuClose();
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        background: adminTheme.header.background,
        backdropFilter: adminTheme.header.backdropFilter,
        borderBottom: adminTheme.header.border,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
      }}
    >
      <Toolbar
        sx={{
          height: adminTheme.header.height,
          px: 3,
        }}
      >
        {/* Menu Toggle Button */}
        <IconButton
          edge="start"
          onClick={onMenuToggle}
          sx={{
            mr: 2,
            color: adminTheme.text.primary,
            background: adminTheme.background.hover,
            '&:hover': {
              background: alpha(adminTheme.primary.main, 0.2),
            },
          }}
        >
          <MenuIcon />
        </IconButton>

        {/* Logo & Title */}
        <Box sx={{ display: 'flex', alignItems: 'center', mr: 4 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '12px',
              background: adminTheme.primary.gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mr: 1.5,
              boxShadow: `0 4px 12px ${alpha(adminTheme.primary.main, 0.3)}`,
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: '#fff',
                fontSize: '1.2rem',
              }}
            >
              A
            </Typography>
          </Box>
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                fontSize: '1.1rem',
                background: adminTheme.primary.gradient,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Admin Portal
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: adminTheme.text.secondary,
                fontSize: '0.7rem',
                display: 'block',
                mt: -0.5,
              }}
            >
              Management Dashboard
            </Typography>
          </Box>
        </Box>

        {/* Search Bar */}
        <Box
          sx={{
            flex: 1,
            maxWidth: 500,
            display: { xs: 'none', md: 'block' },
          }}
        >
          <Box
            sx={{
              position: 'relative',
              borderRadius: '12px',
              background: alpha(adminTheme.primary.main, 0.1),
              border: `1px solid ${alpha(adminTheme.primary.main, 0.2)}`,
              '&:hover': {
                background: alpha(adminTheme.primary.main, 0.15),
                border: `1px solid ${alpha(adminTheme.primary.main, 0.3)}`,
              },
              transition: 'all 0.3s ease',
            }}
          >
            <Box
              sx={{
                padding: '0 14px',
                height: '100%',
                position: 'absolute',
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SearchIcon sx={{ color: adminTheme.text.secondary }} />
            </Box>
            <InputBase
              placeholder="Search users, jobs, tickets..."
              sx={{
                color: adminTheme.text.primary,
                width: '100%',
                '& .MuiInputBase-input': {
                  padding: '10px 12px 10px 48px',
                  fontSize: '0.9rem',
                },
              }}
            />
          </Box>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {/* Right Side Icons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Language Selector */}
          <Tooltip title="Language">
            <IconButton
              sx={{
                color: adminTheme.text.primary,
                '&:hover': {
                  background: adminTheme.background.hover,
                },
              }}
            >
              <LanguageIcon />
            </IconButton>
          </Tooltip>

          {/* Theme Toggle */}
          <Tooltip title="Theme">
            <IconButton
              sx={{
                color: adminTheme.text.primary,
                '&:hover': {
                  background: adminTheme.background.hover,
                },
              }}
            >
              <DarkModeIcon />
            </IconButton>
          </Tooltip>

          {/* Help */}
          <Tooltip title="Help & Support">
            <IconButton
              sx={{
                color: adminTheme.text.primary,
                '&:hover': {
                  background: adminTheme.background.hover,
                },
              }}
            >
              <HelpIcon />
            </IconButton>
          </Tooltip>

          {/* Notifications */}
          <Tooltip title="Notifications">
            <IconButton
              onClick={handleNotificationOpen}
              sx={{
                color: adminTheme.text.primary,
                '&:hover': {
                  background: adminTheme.background.hover,
                },
              }}
            >
              <Badge badgeContent={12} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          <Divider
            orientation="vertical"
            flexItem
            sx={{
              mx: 1,
              borderColor: alpha(adminTheme.text.primary, 0.1),
            }}
          />

          {/* Profile Menu */}
          <Box
            onClick={handleProfileMenuOpen}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              cursor: 'pointer',
              padding: '6px 12px',
              borderRadius: '12px',
              '&:hover': {
                background: adminTheme.background.hover,
              },
              transition: 'all 0.3s ease',
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                background: adminTheme.primary.gradient,
                border: `2px solid ${alpha(adminTheme.primary.main, 0.3)}`,
              }}
            >
              AS
            </Avatar>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  color: adminTheme.text.primary,
                  fontSize: '0.875rem',
                }}
              >
                Admin Smith
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: adminTheme.text.secondary,
                  fontSize: '0.75rem',
                }}
              >
                Regional Manager
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Profile Menu Dropdown */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleProfileMenuClose}
          PaperProps={{
            sx: {
              mt: 1.5,
              minWidth: 220,
              ...glassmorphismStyles.glassDark,
              overflow: 'visible',
              '&:before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                background: adminTheme.background.paper,
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            },
          }}
        >
          <MenuItem
            onClick={handleProfileMenuClose}
            sx={{
              py: 1.5,
              px: 2,
              '&:hover': {
                background: adminTheme.background.hover,
              },
            }}
          >
            <AccountCircleIcon sx={{ mr: 2, color: adminTheme.accents.blue }} />
            <Typography variant="body2">My Profile</Typography>
          </MenuItem>
          <MenuItem
            onClick={handleProfileMenuClose}
            sx={{
              py: 1.5,
              px: 2,
              '&:hover': {
                background: adminTheme.background.hover,
              },
            }}
          >
            <SettingsIcon sx={{ mr: 2, color: adminTheme.accents.purple }} />
            <Typography variant="body2">Settings</Typography>
          </MenuItem>
          <Divider sx={{ my: 1, borderColor: alpha(adminTheme.text.primary, 0.1) }} />
          <MenuItem
            onClick={handleLogout}
            sx={{
              py: 1.5,
              px: 2,
              color: adminTheme.accents.red,
              '&:hover': {
                background: alpha(adminTheme.accents.red, 0.1),
              },
            }}
          >
            <LogoutIcon sx={{ mr: 2 }} />
            <Typography variant="body2">Logout</Typography>
          </MenuItem>
        </Menu>

        {/* Notifications Menu */}
        <Menu
          anchorEl={notificationAnchor}
          open={Boolean(notificationAnchor)}
          onClose={handleNotificationClose}
          PaperProps={{
            sx: {
              mt: 1.5,
              width: 360,
              maxHeight: 400,
              ...glassmorphismStyles.glassDark,
            },
          }}
        >
          <Box sx={{ p: 2, borderBottom: `1px solid ${alpha(adminTheme.text.primary, 0.1)}` }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Notifications
            </Typography>
            <Typography variant="caption" sx={{ color: adminTheme.text.secondary }}>
              You have 12 unread notifications
            </Typography>
          </Box>
          {[1, 2, 3].map((item) => (
            <MenuItem
              key={item}
              onClick={handleNotificationClose}
              sx={{
                py: 1.5,
                px: 2,
                borderBottom: `1px solid ${alpha(adminTheme.text.primary, 0.05)}`,
                '&:hover': {
                  background: adminTheme.background.hover,
                },
              }}
            >
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  New support ticket #{1000 + item}
                </Typography>
                <Typography variant="caption" sx={{ color: adminTheme.text.secondary }}>
                  2 minutes ago
                </Typography>
              </Box>
            </MenuItem>
          ))}
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default AdminHeader;