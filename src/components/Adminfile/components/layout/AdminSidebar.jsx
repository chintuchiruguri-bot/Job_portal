// src/admin/components/layout/AdminSidebar.jsx

import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Box,
  Typography,
  Badge,
  alpha,
  Tooltip,
  Menu,
  MenuItem,
  Divider,
} from '@mui/material';
import { ExpandLess, ExpandMore, ChevronRight } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { adminTheme } from '../../constants/adminTheme';
import { adminMenuConfig } from '../../constants/adminMenuConfig';

const AdminSidebar = ({ open, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);
  const [hoveredMenu, setHoveredMenu] = useState(null);

  const handleMenuClick = (menuId) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menuId]: !prev[menuId],
    }));
  };

  const handleNavigate = (path) => {
    navigate(path);
    handleCloseSubmenu();
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const isParentActive = (submenu) => {
    return submenu?.some((item) => location.pathname === item.path);
  };

  // Handle submenu popup for collapsed sidebar
  const handleOpenSubmenu = (event, menuItem) => {
    if (!open && menuItem.submenu && menuItem.submenu.length > 0) {
      setAnchorEl(event.currentTarget);
      setHoveredMenu(menuItem);
    }
  };

  const handleCloseSubmenu = () => {
    setAnchorEl(null);
    setHoveredMenu(null);
  };

  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        background: adminTheme.sidebar.backgroundGradient,
        borderRight: `1px solid ${alpha(adminTheme.text.primary, 0.1)}`,
        overflowY: 'auto',
        overflowX: 'hidden',
        '&::-webkit-scrollbar': {
          width: '6px',
        },
        '&::-webkit-scrollbar-track': {
          background: 'transparent',
        },
        '&::-webkit-scrollbar-thumb': {
          background: alpha(adminTheme.primary.main, 0.3),
          borderRadius: '10px',
          '&:hover': {
            background: alpha(adminTheme.primary.main, 0.5),
          },
        },
      }}
    >
      {/* Sidebar Header */}
      <Box
        sx={{
          height: adminTheme.header.height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: 2,
          borderBottom: `1px solid ${alpha(adminTheme.text.primary, 0.1)}`,
        }}
      >
        <Box
          sx={{
            width: 45,
            height: 45,
            borderRadius: '14px',
            background: adminTheme.primary.gradient,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 4px 16px ${alpha(adminTheme.primary.main, 0.4)}`,
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: '#fff',
            }}
          >
            A
          </Typography>
        </Box>
        {open && (
          <Box sx={{ ml: 2 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                fontSize: '1.1rem',
                color: adminTheme.text.primary,
              }}
            >
              Admin
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: adminTheme.text.secondary,
                fontSize: '0.7rem',
              }}
            >
              Control Panel
            </Typography>
          </Box>
        )}
      </Box>

      {/* Menu Items */}
      <List sx={{ px: 1.5, py: 2 }}>
        {adminMenuConfig.map((menuItem) => {
          const hasSubmenu = menuItem.submenu && menuItem.submenu.length > 0;
          const isExpanded = expandedMenus[menuItem.id];
          const isMenuActive = hasSubmenu
            ? isParentActive(menuItem.submenu)
            : isActive(menuItem.path);

          return (
            <React.Fragment key={menuItem.id}>
              {/* Main Menu Item */}
              <Tooltip
                title={!open ? menuItem.label : ''}
                placement="right"
                arrow
              >
                <ListItem
                  disablePadding
                  sx={{ mb: 0.5 }}
                >
                  <ListItemButton
                    onClick={() => {
                      if (hasSubmenu) {
                        if (open) {
                          handleMenuClick(menuItem.id);
                        }
                      } else {
                        handleNavigate(menuItem.path);
                      }
                    }}
                    onMouseEnter={(e) => handleOpenSubmenu(e, menuItem)}
                    onMouseLeave={() => {
                      // Small delay to allow moving to submenu
                      setTimeout(() => {
                        if (!document.querySelector('.submenu-popup:hover')) {
                          handleCloseSubmenu();
                        }
                      }, 100);
                    }}
                    sx={{
                      borderRadius: '12px',
                      mb: 0.5,
                      py: 1.2,
                      px: 2,
                      justifyContent: open ? 'initial' : 'center',
                      background: isMenuActive
                        ? alpha(menuItem.color || adminTheme.primary.main, 0.15)
                        : 'transparent',
                      borderLeft: isMenuActive
                        ? `3px solid ${menuItem.color || adminTheme.primary.main}`
                        : '3px solid transparent',
                      '&:hover': {
                        background: alpha(menuItem.color || adminTheme.primary.main, 0.1),
                      },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: open ? 40 : 0,
                        mr: open ? 0 : 'auto',
                        justifyContent: 'center',
                        color: isMenuActive
                          ? menuItem.color || adminTheme.primary.main
                          : adminTheme.text.secondary,
                      }}
                    >
                      <menuItem.icon />
                    </ListItemIcon>
                    {open && (
                      <>
                        <ListItemText
                          primary={menuItem.label}
                          primaryTypographyProps={{
                            fontSize: '0.9rem',
                            fontWeight: isMenuActive ? 600 : 500,
                            color: isMenuActive
                              ? adminTheme.text.primary
                              : adminTheme.text.secondary,
                          }}
                        />
                        {hasSubmenu && (
                          isExpanded ? (
                            <ExpandLess
                              sx={{
                                color: adminTheme.text.secondary,
                              }}
                            />
                          ) : (
                            <ExpandMore
                              sx={{
                                color: adminTheme.text.secondary,
                              }}
                            />
                          )
                        )}
                      </>
                    )}
                  </ListItemButton>
                </ListItem>
              </Tooltip>

              {/* Submenu Items - Only shown when sidebar is open */}
              {hasSubmenu && open && (
                <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {menuItem.submenu.map((subItem) => {
                      const isSubActive = isActive(subItem.path);
                      return (
                        <ListItem
                          key={subItem.id}
                          disablePadding
                          sx={{ pl: 2 }}
                        >
                          <ListItemButton
                            onClick={() => handleNavigate(subItem.path)}
                            sx={{
                              borderRadius: '10px',
                              py: 1,
                              px: 2,
                              mb: 0.5,
                              background: isSubActive
                                ? alpha(menuItem.color || adminTheme.primary.main, 0.1)
                                : 'transparent',
                              borderLeft: isSubActive
                                ? `2px solid ${menuItem.color || adminTheme.primary.main}`
                                : '2px solid transparent',
                              '&:hover': {
                                background: alpha(menuItem.color || adminTheme.primary.main, 0.08),
                              },
                            }}
                          >
                            <ListItemIcon
                              sx={{
                                minWidth: 36,
                                color: isSubActive
                                  ? menuItem.color || adminTheme.primary.main
                                  : adminTheme.text.secondary,
                              }}
                            >
                              <subItem.icon sx={{ fontSize: '1.2rem' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={subItem.label}
                              primaryTypographyProps={{
                                fontSize: '0.85rem',
                                fontWeight: isSubActive ? 600 : 400,
                                color: isSubActive
                                  ? adminTheme.text.primary
                                  : adminTheme.text.secondary,
                              }}
                            />
                            {subItem.badge && (
                              <Badge
                                badgeContent={subItem.badge}
                                sx={{
                                  '& .MuiBadge-badge': {
                                    background: menuItem.color || adminTheme.primary.main,
                                    color: '#fff',
                                    fontSize: '0.7rem',
                                    height: 18,
                                    minWidth: 18,
                                    borderRadius: '9px',
                                  },
                                }}
                              />
                            )}
                          </ListItemButton>
                        </ListItem>
                      );
                    })}
                  </List>
                </Collapse>
              )}
            </React.Fragment>
          );
        })}
      </List>
    </Box>
  );

  return (
    <>
      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        open={open}
        sx={{
          display: { xs: 'none', md: 'block' },
          width: open ? adminTheme.sidebar.width : adminTheme.sidebar.collapsedWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: open ? adminTheme.sidebar.width : adminTheme.sidebar.collapsedWidth,
            boxSizing: 'border-box',
            border: 'none',
            transition: 'width 0.3s ease',
            overflowX: 'hidden',
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={open}
        onClose={onClose}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: adminTheme.sidebar.width,
            boxSizing: 'border-box',
            border: 'none',
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Submenu Popup for Collapsed Sidebar */}
      {!open && hoveredMenu && hoveredMenu.submenu && (
        <Menu
          className="submenu-popup"
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleCloseSubmenu}
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left',
          }}
          sx={{
            '& .MuiPaper-root': {
              ml: 1,
              minWidth: 200,
              borderRadius: 2,
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
              border: `1px solid ${alpha(adminTheme.primary.main, 0.1)}`,
              background: adminTheme.sidebar.background,
            },
          }}
          MenuListProps={{
            onMouseLeave: handleCloseSubmenu,
          }}
        >
          <Box sx={{ px: 2, py: 1.5, borderBottom: `1px solid ${alpha(adminTheme.text.primary, 0.1)}` }}>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 700,
                color: adminTheme.text.primary,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <hoveredMenu.icon sx={{ fontSize: '1.2rem', color: hoveredMenu.color || adminTheme.primary.main }} />
              {hoveredMenu.label}
            </Typography>
          </Box>
          {hoveredMenu.submenu.map((subItem, index) => {
            const isSubActive = isActive(subItem.path);
            return (
              <MenuItem
                key={subItem.id}
                onClick={() => handleNavigate(subItem.path)}
                sx={{
                  py: 1.2,
                  px: 2,
                  mx: 1,
                  my: 0.5,
                  borderRadius: 1,
                  background: isSubActive
                    ? alpha(hoveredMenu.color || adminTheme.primary.main, 0.15)
                    : 'transparent',
                  '&:hover': {
                    background: alpha(hoveredMenu.color || adminTheme.primary.main, 0.1),
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 36,
                    color: isSubActive
                      ? hoveredMenu.color || adminTheme.primary.main
                      : adminTheme.text.secondary,
                  }}
                >
                  <subItem.icon sx={{ fontSize: '1.2rem' }} />
                </ListItemIcon>
                <ListItemText
                  primary={subItem.label}
                  primaryTypographyProps={{
                    fontSize: '0.875rem',
                    fontWeight: isSubActive ? 600 : 400,
                    color: isSubActive
                      ? adminTheme.text.primary
                      : adminTheme.text.secondary,
                  }}
                />
                {subItem.badge && (
                  <Badge
                    badgeContent={subItem.badge}
                    sx={{
                      ml: 1,
                      '& .MuiBadge-badge': {
                        background: hoveredMenu.color || adminTheme.primary.main,
                        color: '#fff',
                        fontSize: '0.7rem',
                        height: 18,
                        minWidth: 18,
                        borderRadius: '9px',
                      },
                    }}
                  />
                )}
              </MenuItem>
            );
          })}
        </Menu>
      )}
    </>
  );
};

export default AdminSidebar;