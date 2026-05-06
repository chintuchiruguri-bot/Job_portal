// ================================================================
// BREADCRUMBS COMPONENT
// Employer Dashboard - Navigation Breadcrumbs
// Features: Dynamic path, Icons, Click navigation, Auto-generate
// ================================================================

import React, { useMemo } from 'react';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import {
  Breadcrumbs as MuiBreadcrumbs,
  Link,
  Typography,
  Box,
  Chip,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Home as HomeIcon,
  NavigateNext as NavigateNextIcon,
  Dashboard as DashboardIcon,
  Work as WorkIcon,
  People as PeopleIcon,
  VideoCall as VideoCallIcon,
  Assessment as AssessmentIcon,
  Message as MessageIcon,
  Settings as SettingsIcon,
  FolderOpen as ActiveJobsIcon,
  Drafts as DraftsIcon,
  Archive as ClosedJobsIcon,
  Add as AddIcon,
  GroupWork as AllApplicationsIcon,
  Queue as QueueIcon,
  CheckCircle as SelectedIcon,
  HourglassEmpty as PendingIcon,
  Cancel as RejectedIcon,
  PlayCircle as ActiveInterviewsIcon,
  CheckCircleOutline as CompletedIcon,
  ContentCopy as TemplatesIcon,
  TrendingUp as MetricsIcon,
  Description as ReportsIcon,
  Speed as AnalyticsIcon,
  Schedule as TimeIcon,
  Business as BusinessIcon,
  Group as UsersIcon,
  NotificationsActive as NotificationIcon,
  IntegrationInstructions as IntegrationIcon,
  Help as HelpIcon,
  Info as InfoIcon,
} from '@mui/icons-material';

// ============================================
// ROUTE CONFIGURATION
// ============================================

const routeConfig = {
  dashboard: {
    label: 'Dashboard',
    icon: <DashboardIcon fontSize="small" />,
  },
  jobs: {
    label: 'Jobs',
    icon: <WorkIcon fontSize="small" />,
    children: {
      active: {
        label: 'Active Jobs',
        icon: <ActiveJobsIcon fontSize="small" />,
      },
      draft: {
        label: 'Draft Jobs',
        icon: <DraftsIcon fontSize="small" />,
      },
      closed: {
        label: 'Closed Jobs',
        icon: <ClosedJobsIcon fontSize="small" />,
      },
      'post-new': {
        label: 'Post New Job',
        icon: <AddIcon fontSize="small" />,
      },
    },
  },
  candidates: {
    label: 'Candidates',
    icon: <PeopleIcon fontSize="small" />,
    children: {
      all: {
        label: 'All Applications',
        icon: <AllApplicationsIcon fontSize="small" />,
      },
      queue: {
        label: 'Interview Queue',
        icon: <QueueIcon fontSize="small" />,
      },
      selected: {
        label: 'Selected',
        icon: <SelectedIcon fontSize="small" />,
      },
      pending: {
        label: 'Pending',
        icon: <PendingIcon fontSize="small" />,
      },
      rejected: {
        label: 'Rejected',
        icon: <RejectedIcon fontSize="small" />,
      },
    },
  },
  interviews: {
    label: 'Interviews',
    icon: <VideoCallIcon fontSize="small" />,
    children: {
      active: {
        label: 'Active Interviews',
        icon: <ActiveInterviewsIcon fontSize="small" />,
      },
      completed: {
        label: 'Completed Interviews',
        icon: <CompletedIcon fontSize="small" />,
      },
      templates: {
        label: 'Interview Templates',
        icon: <TemplatesIcon fontSize="small" />,
      },
      create: {
        label: 'Create Interview',
        icon: <AddIcon fontSize="small" />,
      },
      live: {
        label: 'Live Interview',
        icon: <VideoCallIcon fontSize="small" />,
      },
      report: {
        label: 'Interview Report',
        icon: <ReportsIcon fontSize="small" />,
      },
      rounds: {
        label: 'Round Management',
        icon: <InfoIcon fontSize="small" />,
      },
    },
  },
  analytics: {
    label: 'Analytics',
    icon: <AssessmentIcon fontSize="small" />,
    children: {
      metrics: {
        label: 'Hiring Metrics',
        icon: <MetricsIcon fontSize="small" />,
      },
      applications: {
        label: 'Application Reports',
        icon: <ReportsIcon fontSize="small" />,
      },
      interviews: {
        label: 'Interview Analytics',
        icon: <AnalyticsIcon fontSize="small" />,
      },
      'time-to-hire': {
        label: 'Time-to-Hire',
        icon: <TimeIcon fontSize="small" />,
      },
    },
  },
  messages: {
    label: 'Messages',
    icon: <MessageIcon fontSize="small" />,
    children: {
      compose: {
        label: 'Compose Message',
        icon: <AddIcon fontSize="small" />,
      },
      templates: {
        label: 'Message Templates',
        icon: <TemplatesIcon fontSize="small" />,
      },
    },
  },
  settings: {
    label: 'Settings',
    icon: <SettingsIcon fontSize="small" />,
    children: {
      company: {
        label: 'Company Profile',
        icon: <BusinessIcon fontSize="small" />,
      },
      users: {
        label: 'User Management',
        icon: <UsersIcon fontSize="small" />,
      },
      interviews: {
        label: 'Interview Settings',
        icon: <VideoCallIcon fontSize="small" />,
      },
      notifications: {
        label: 'Notifications',
        icon: <NotificationIcon fontSize="small" />,
      },
      integrations: {
        label: 'Integrations',
        icon: <IntegrationIcon fontSize="small" />,
      },
    },
  },
  help: {
    label: 'Help & Support',
    icon: <HelpIcon fontSize="small" />,
  },
  notifications: {
    label: 'Notifications',
    icon: <NotificationIcon fontSize="small" />,
  },
  profile: {
    label: 'My Profile',
    icon: <PeopleIcon fontSize="small" />,
  },
};

// ============================================
// HELPER FUNCTIONS
// ============================================

// Generate breadcrumb items from pathname
const generateBreadcrumbs = (pathname) => {
  const paths = pathname.split('/').filter(Boolean);
  const breadcrumbs = [
    {
      label: 'Home',
      path: '/',
      icon: <HomeIcon fontSize="small" />,
    },
  ];

  let currentPath = '';

  paths.forEach((segment, index) => {
    currentPath += `/${segment}`;
    
    // Get parent route config
    const parentSegment = paths[index - 1];
    const parentConfig = routeConfig[parentSegment];
    
    // Get current segment config
    let config;
    
    if (parentConfig?.children && parentConfig.children[segment]) {
      // This is a child route
      config = parentConfig.children[segment];
    } else if (routeConfig[segment]) {
      // This is a top-level route
      config = routeConfig[segment];
    } else {
      // Dynamic route (e.g., /jobs/:jobId)
      // Try to generate a meaningful label
      config = {
        label: segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' '),
        icon: <InfoIcon fontSize="small" />,
      };
    }

    breadcrumbs.push({
      label: config.label,
      path: currentPath,
      icon: config.icon,
    });
  });

  return breadcrumbs;
};

// ============================================
// MAIN COMPONENT
// ============================================

const Breadcrumbs = ({ 
  customBreadcrumbs = null,
  showIcons = true,
  showHome = true,
  maxItems = 8,
  sx = {},
}) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  // Generate breadcrumbs
  const breadcrumbs = useMemo(() => {
    if (customBreadcrumbs) {
      return customBreadcrumbs;
    }
    return generateBreadcrumbs(location.pathname);
  }, [location.pathname, customBreadcrumbs]);

  // Filter home if not needed
  const filteredBreadcrumbs = showHome 
    ? breadcrumbs 
    : breadcrumbs.filter((_, index) => index !== 0);

  // Handle click
  const handleClick = (event, path) => {
    event.preventDefault();
    navigate(path);
  };

  // Don't show breadcrumbs on home/dashboard
  if (location.pathname === '/' || location.pathname === '/dashboard') {
    return null;
  }

  return (
    <Box
      sx={{
        py: 2,
        px: 0,
        display: 'flex',
        alignItems: 'center',
        ...sx,
      }}
    >
      <MuiBreadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        maxItems={maxItems}
        aria-label="breadcrumb"
        sx={{
          '& .MuiBreadcrumbs-separator': {
            color: 'text.secondary',
            mx: 0.5,
          },
        }}
      >
        {filteredBreadcrumbs.map((crumb, index) => {
          const isLast = index === filteredBreadcrumbs.length - 1;

          // Last breadcrumb (current page)
          if (isLast) {
            return (
              <Box
                key={crumb.path}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.75,
                }}
              >
                {showIcons && crumb.icon && (
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      color: 'primary.main',
                    }}
                  >
                    {crumb.icon}
                  </Box>
                )}
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 700,
                    color: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  {crumb.label}
                </Typography>
              </Box>
            );
          }

          // Clickable breadcrumbs
          return (
            <Link
              key={crumb.path}
              component={RouterLink}
              to={crumb.path}
              onClick={(e) => handleClick(e, crumb.path)}
              underline="hover"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.75,
                color: 'text.secondary',
                textDecoration: 'none',
                transition: 'all 0.2s',
                '&:hover': {
                  color: 'primary.main',
                  '& .breadcrumb-icon': {
                    color: 'primary.main',
                  },
                },
              }}
            >
              {showIcons && crumb.icon && (
                <Box
                  className="breadcrumb-icon"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    color: 'text.secondary',
                    transition: 'color 0.2s',
                  }}
                >
                  {crumb.icon}
                </Box>
              )}
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  fontSize: '0.875rem',
                }}
              >
                {crumb.label}
              </Typography>
            </Link>
          );
        })}
      </MuiBreadcrumbs>
    </Box>
  );
};

// ============================================
// ENHANCED BREADCRUMBS WITH ACTIONS
// ============================================

export const BreadcrumbsWithActions = ({ 
  actions = null,
  customBreadcrumbs = null,
  showIcons = true,
  ...props 
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        py: 2,
        gap: 2,
        flexWrap: 'wrap',
      }}
    >
      <Breadcrumbs
        customBreadcrumbs={customBreadcrumbs}
        showIcons={showIcons}
        sx={{ py: 0 }}
        {...props}
      />
      
      {actions && (
        <Box sx={{ display: 'flex', gap: 1 }}>
          {actions}
        </Box>
      )}
    </Box>
  );
};

// ============================================
// BREADCRUMBS WITH STATUS
// ============================================

export const BreadcrumbsWithStatus = ({ 
  status = null,
  customBreadcrumbs = null,
  ...props 
}) => {
  const getStatusColor = (status) => {
    const statusColors = {
      active: 'success',
      draft: 'warning',
      closed: 'default',
      pending: 'warning',
      selected: 'success',
      rejected: 'error',
      completed: 'success',
      'in-progress': 'info',
    };
    return statusColors[status] || 'default';
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 2 }}>
      <Breadcrumbs
        customBreadcrumbs={customBreadcrumbs}
        sx={{ py: 0 }}
        {...props}
      />
      
      {status && (
        <Chip
          label={status}
          size="small"
          color={getStatusColor(status)}
          sx={{
            fontWeight: 700,
            textTransform: 'capitalize',
          }}
        />
      )}
    </Box>
  );
};

export default Breadcrumbs;