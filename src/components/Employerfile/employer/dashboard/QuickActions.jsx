// ================================================================
// QUICK ACTIONS COMPONENT
// Employer Dashboard - Quick Action Buttons
// Features: Multiple layouts, Icons, Tooltips, Animations, Customizable
// ================================================================

import React from 'react';
import {
  Box,
  Card,
  CardContent,
  CardActionArea,
  Button,
  IconButton,
  Typography,
  Grid,
  Stack,
  Paper,
  Tooltip,
  Badge,
  Chip,
  alpha,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  Add as AddIcon,
  Work as WorkIcon,
  People as PeopleIcon,
  VideoCall as VideoCallIcon,
  Message as MessageIcon,
  Description as DescriptionIcon,
  Assessment as AssessmentIcon,
  Schedule as ScheduleIcon,
  Send as SendIcon,
  Edit as EditIcon,
  Upload as UploadIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  TrendingUp as TrendingUpIcon,
  Person as PersonIcon,
  Event as EventIcon,
  Link as LinkIcon,
  ArrowForward as ArrowForwardIcon,
} from '@mui/icons-material';

// ============================================
// ANIMATIONS
// ============================================

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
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
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`;

const shine = keyframes`
  0% {
    background-position: -200% center;
  }
  100% {
    background-position: 200% center;
  }
`;

// ============================================
// STYLED COMPONENTS
// ============================================

const ActionCard = styled(Card)(({ theme, variant }) => ({
  height: '100%',
  borderRadius: 16,
  transition: 'all 0.3s ease',
  animation: `${fadeInUp} 0.5s ease-out`,
  border: `1px solid ${theme.palette.divider}`,
  ...(variant === 'gradient' && {
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
    color: theme.palette.common.white,
    border: 'none',
  }),
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[8],
    borderColor: theme.palette.primary.main,
  },
}));

const ActionButton = styled(Button)(({ theme, variant }) => ({
  height: '100%',
  minHeight: 100,
  borderRadius: 16,
  padding: theme.spacing(2),
  textAlign: 'center',
  transition: 'all 0.3s ease',
  animation: `${scaleIn} 0.5s ease-out`,
  ...(variant === 'gradient' && {
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
    color: theme.palette.common.white,
    '&:hover': {
      background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
    },
  }),
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[8],
  },
}));

const IconContainer = styled(Box)(({ theme, color, size }) => {
  const sizeMap = {
    small: 48,
    medium: 56,
    large: 64,
  };

  return {
    width: sizeMap[size] || sizeMap.medium,
    height: sizeMap[size] || sizeMap.medium,
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: alpha(theme.palette[color]?.main || theme.palette.primary.main, 0.1),
    color: theme.palette[color]?.main || theme.palette.primary.main,
    margin: '0 auto',
    marginBottom: theme.spacing(1.5),
    transition: 'all 0.3s ease',
  };
});

const ShineButton = styled(Button)(({ theme }) => ({
  background: `linear-gradient(90deg, 
    ${theme.palette.primary.main} 0%, 
    ${theme.palette.primary.light} 50%, 
    ${theme.palette.primary.main} 100%)`,
  backgroundSize: '200% auto',
  color: theme.palette.common.white,
  borderRadius: 12,
  padding: theme.spacing(2, 3),
  fontWeight: 700,
  animation: `${shine} 3s linear infinite`,
  '&:hover': {
    background: theme.palette.primary.dark,
    animation: 'none',
  },
}));

// ============================================
// MAIN COMPONENT
// ============================================

const QuickActions = ({
  actions = [],
  layout = 'grid', // grid, list, compact, featured
  columns = { xs: 2, sm: 3, md: 4, lg: 4 },
  variant = 'default', // default, gradient, outlined, minimal
  size = 'medium', // small, medium, large
  showBadges = true,
  showDescriptions = true,
  animate = true,
  title = 'Quick Actions',
  showTitle = true,
  ...props
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Default actions if none provided
  const defaultActions = [
    {
      title: 'Post New Job',
      description: 'Create a new job posting',
      icon: <AddIcon />,
      color: 'primary',
      badge: null,
      onClick: () => console.log('Post New Job'),
      featured: true,
    },
    {
      title: 'View Applications',
      description: 'Review candidate applications',
      icon: <PeopleIcon />,
      color: 'info',
      badge: 234,
      onClick: () => console.log('View Applications'),
    },
    {
      title: 'Schedule Interview',
      description: 'Setup AI interview sessions',
      icon: <VideoCallIcon />,
      color: 'success',
      badge: 18,
      onClick: () => console.log('Schedule Interview'),
    },
    {
      title: 'Messages',
      description: 'Chat with candidates',
      icon: <MessageIcon />,
      color: 'warning',
      badge: 5,
      onClick: () => console.log('Messages'),
    },
    {
      title: 'Reports',
      description: 'View hiring analytics',
      icon: <AssessmentIcon />,
      color: 'secondary',
      badge: null,
      onClick: () => console.log('Reports'),
    },
    {
      title: 'Settings',
      description: 'Configure your account',
      icon: <SettingsIcon />,
      color: 'default',
      badge: null,
      onClick: () => console.log('Settings'),
    },
  ];

  const actionItems = actions.length > 0 ? actions : defaultActions;

  // Render action card
  const renderActionCard = (action, index) => {
    return (
      <Grid
        item
        xs={columns.xs}
        sm={columns.sm}
        md={columns.md}
        lg={columns.lg}
        key={index}
        sx={{
          animationDelay: animate ? `${index * 0.1}s` : '0s',
        }}
      >
        <ActionCard variant={action.featured ? 'gradient' : variant}>
          <CardActionArea
            onClick={action.onClick}
            sx={{ height: '100%' }}
          >
            <CardContent sx={{ textAlign: 'center', p: size === 'large' ? 3 : 2 }}>
              <Badge
                badgeContent={showBadges ? action.badge : null}
                color="error"
                max={99}
              >
                <IconContainer color={action.color} size={size}>
                  {action.icon}
                </IconContainer>
              </Badge>

              <Typography
                variant={size === 'large' ? 'h6' : size === 'small' ? 'body2' : 'subtitle1'}
                sx={{
                  fontWeight: 700,
                  mb: showDescriptions ? 0.5 : 0,
                }}
              >
                {action.title}
              </Typography>

              {showDescriptions && action.description && (
                <Typography
                  variant="caption"
                  sx={{
                    color: action.featured ? 'inherit' : 'text.secondary',
                    opacity: action.featured ? 0.9 : 1,
                  }}
                >
                  {action.description}
                </Typography>
              )}

              {action.chip && (
                <Chip
                  label={action.chip}
                  size="small"
                  sx={{ mt: 1 }}
                  color="primary"
                />
              )}
            </CardContent>
          </CardActionArea>
        </ActionCard>
      </Grid>
    );
  };

  // Render list item
  const renderListItem = (action, index) => {
    return (
      <Paper
        key={index}
        sx={{
          mb: 2,
          borderRadius: 2,
          overflow: 'hidden',
          animation: `${fadeInUp} 0.5s ease-out`,
          animationDelay: animate ? `${index * 0.1}s` : '0s',
          animationFillMode: 'both',
        }}
      >
        <CardActionArea onClick={action.onClick}>
          <Box sx={{ display: 'flex', alignItems: 'center', p: 2, gap: 2 }}>
            <Badge
              badgeContent={showBadges ? action.badge : null}
              color="error"
              max={99}
            >
              <IconContainer color={action.color} size="small">
                {action.icon}
              </IconContainer>
            </Badge>

            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                {action.title}
              </Typography>
              {showDescriptions && action.description && (
                <Typography variant="caption" color="text.secondary">
                  {action.description}
                </Typography>
              )}
            </Box>

            <ArrowForwardIcon sx={{ color: 'text.secondary' }} />
          </Box>
        </CardActionArea>
      </Paper>
    );
  };

  // Render compact button
  const renderCompactButton = (action, index) => {
    return (
      <Tooltip title={action.description || action.title} key={index} arrow>
        <Badge
          badgeContent={showBadges ? action.badge : null}
          color="error"
          max={99}
        >
          <IconButton
            onClick={action.onClick}
            sx={{
              width: 64,
              height: 64,
              borderRadius: 2,
              backgroundColor: alpha(
                theme.palette[action.color]?.main || theme.palette.primary.main,
                0.1
              ),
              color: theme.palette[action.color]?.main || theme.palette.primary.main,
              transition: 'all 0.3s ease',
              animation: `${scaleIn} 0.5s ease-out`,
              animationDelay: animate ? `${index * 0.1}s` : '0s',
              animationFillMode: 'both',
              '&:hover': {
                backgroundColor: theme.palette[action.color]?.main || theme.palette.primary.main,
                color: 'white',
                transform: 'translateY(-4px)',
              },
            }}
          >
            {action.icon}
          </IconButton>
        </Badge>
      </Tooltip>
    );
  };

  // Render featured layout
  const renderFeaturedLayout = () => {
    const featuredAction = actionItems.find(a => a.featured) || actionItems[0];
    const otherActions = actionItems.filter(a => a !== featuredAction);

    return (
      <Grid container spacing={3}>
        {/* Featured Action */}
        <Grid item xs={12} md={6}>
          <ActionCard variant="gradient" sx={{ height: '100%', minHeight: 250 }}>
            <CardActionArea
              onClick={featuredAction.onClick}
              sx={{ height: '100%' }}
            >
              <CardContent
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  textAlign: 'center',
                  p: 4,
                }}
              >
                <IconContainer
                  color={featuredAction.color}
                  size="large"
                  sx={{
                    backgroundColor: alpha('#fff', 0.2),
                    color: '#fff',
                    width: 80,
                    height: 80,
                  }}
                >
                  {featuredAction.icon}
                </IconContainer>

                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: 'inherit' }}>
                  {featuredAction.title}
                </Typography>

                <Typography variant="body1" sx={{ opacity: 0.9, mb: 2 }}>
                  {featuredAction.description}
                </Typography>

                <ShineButton
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  onClick={(e) => {
                    e.stopPropagation();
                    featuredAction.onClick();
                  }}
                >
                  Get Started
                </ShineButton>
              </CardContent>
            </CardActionArea>
          </ActionCard>
        </Grid>

        {/* Other Actions */}
        <Grid item xs={12} md={6}>
          <Grid container spacing={2}>
            {otherActions.slice(0, 4).map((action, index) => (
              <Grid item xs={6} key={index}>
                <ActionCard>
                  <CardActionArea onClick={action.onClick}>
                    <CardContent sx={{ textAlign: 'center', p: 2 }}>
                      <Badge
                        badgeContent={showBadges ? action.badge : null}
                        color="error"
                      >
                        <IconContainer color={action.color} size="small">
                          {action.icon}
                        </IconContainer>
                      </Badge>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        {action.title}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </ActionCard>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    );
  };

  return (
    <Box {...props}>
      {/* Title */}
      {showTitle && (
        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
            mb: 3,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          {title}
          <Chip
            label={actionItems.length}
            size="small"
            color="primary"
            sx={{ fontWeight: 700 }}
          />
        </Typography>
      )}

      {/* Layouts */}
      {layout === 'grid' && (
        <Grid container spacing={3}>
          {actionItems.map((action, index) => renderActionCard(action, index))}
        </Grid>
      )}

      {layout === 'list' && (
        <Box>
          {actionItems.map((action, index) => renderListItem(action, index))}
        </Box>
      )}

      {layout === 'compact' && (
        <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
          {actionItems.map((action, index) => renderCompactButton(action, index))}
        </Stack>
      )}

      {layout === 'featured' && renderFeaturedLayout()}
    </Box>
  );
};

// ============================================
// PRESET VARIANTS
// ============================================

// Dashboard Quick Actions
export const DashboardQuickActions = ({ onPostJob, onViewApplications, onScheduleInterview, ...props }) => {
  const actions = [
    {
      title: 'Post New Job',
      description: 'Create a new job posting',
      icon: <AddIcon />,
      color: 'primary',
      onClick: onPostJob,
      featured: true,
    },
    {
      title: 'View Applications',
      description: 'Review candidate applications',
      icon: <PeopleIcon />,
      color: 'info',
      badge: 234,
      onClick: onViewApplications,
    },
    {
      title: 'Schedule Interview',
      description: 'Setup AI interview',
      icon: <VideoCallIcon />,
      color: 'success',
      badge: 18,
      onClick: onScheduleInterview,
    },
    {
      title: 'Analytics',
      description: 'View hiring metrics',
      icon: <AssessmentIcon />,
      color: 'secondary',
      onClick: () => console.log('Analytics'),
    },
  ];

  return (
    <QuickActions
      actions={actions}
      title="Quick Actions"
      {...props}
    />
  );
};

// Job Management Actions
export const JobManagementActions = ({ ...props }) => {
  const actions = [
    {
      title: 'Post Job',
      icon: <AddIcon />,
      color: 'primary',
      onClick: () => console.log('Post Job'),
    },
    {
      title: 'Edit Job',
      icon: <EditIcon />,
      color: 'warning',
      onClick: () => console.log('Edit Job'),
    },
    {
      title: 'Share Job',
      icon: <ShareIcon />,
      color: 'success',
      onClick: () => console.log('Share Job'),
    },
    {
      title: 'Close Job',
      icon: <SettingsIcon />,
      color: 'error',
      onClick: () => console.log('Close Job'),
    },
  ];

  return (
    <QuickActions
      actions={actions}
      layout="compact"
      showTitle={false}
      {...props}
    />
  );
};

// Candidate Actions
export const CandidateActions = ({ ...props }) => {
  const actions = [
    {
      title: 'Filter',
      icon: <FilterIcon />,
      color: 'primary',
      onClick: () => console.log('Filter'),
    },
    {
      title: 'Export',
      icon: <DownloadIcon />,
      color: 'success',
      onClick: () => console.log('Export'),
    },
    {
      title: 'Import',
      icon: <UploadIcon />,
      color: 'info',
      onClick: () => console.log('Import'),
    },
    {
      title: 'Message All',
      icon: <MessageIcon />,
      color: 'warning',
      badge: 5,
      onClick: () => console.log('Message All'),
    },
  ];

  return (
    <QuickActions
      actions={actions}
      layout="compact"
      showTitle={false}
      {...props}
    />
  );
};

export default QuickActions;