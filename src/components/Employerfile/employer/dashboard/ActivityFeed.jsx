// ================================================================
// ACTIVITY FEED COMPONENT
// Employer Dashboard - Activity Timeline & Notifications
// Features: Timeline, Filters, Real-time updates, Avatars, Actions
// ================================================================

import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Stack,
  Chip,
  IconButton,
  Button,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Menu,
  MenuItem,
  Badge,
  Tooltip,
  alpha,
  useTheme,
  Skeleton,
  Paper,
  Tab,
  Tabs,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import {
  MoreVert as MoreVertIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  TrendingUp as TrendingUpIcon,
  Person as PersonIcon,
  Work as WorkIcon,
  VideoCall as VideoCallIcon,
  Message as MessageIcon,
  Description as DescriptionIcon,
  Schedule as ScheduleIcon,
  Notifications as NotificationsIcon,
  Send as SendIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Archive as ArchiveIcon,
  Star as StarIcon,
  FiberManualRecord as DotIcon,
  AccessTime as TimeIcon,
  FilterList as FilterListIcon,
  Circle as CircleIcon,
  PriorityHigh as PriorityHighIcon,
} from '@mui/icons-material';

// ============================================
// ANIMATIONS
// ============================================

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

// ============================================
// STYLED COMPONENTS
// ============================================

const ActivityCard = styled(Card)(({ theme }) => ({
  borderRadius: 16,
  boxShadow: theme.shadows[2],
}));

const TimelineConnector = styled(Box)(({ theme }) => ({
  position: 'absolute',
  left: 20,
  top: 48,
  bottom: -24,
  width: 2,
  backgroundColor: theme.palette.divider,
}));

const ActivityItem = styled(ListItem)(({ theme, isNew }) => ({
  position: 'relative',
  padding: theme.spacing(2),
  animation: `${slideIn} 0.5s ease-out`,
  borderRadius: 12,
  marginBottom: theme.spacing(1),
  transition: 'all 0.3s ease',
  backgroundColor: isNew ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
  '&:hover': {
    backgroundColor: alpha(theme.palette.action.hover, 0.08),
  },
}));

const ActivityAvatar = styled(Avatar)(({ theme, type }) => {
  const getColor = () => {
    switch (type) {
      case 'success':
        return theme.palette.success.main;
      case 'error':
        return theme.palette.error.main;
      case 'warning':
        return theme.palette.warning.main;
      case 'info':
        return theme.palette.info.main;
      default:
        return theme.palette.primary.main;
    }
  };

  return {
    backgroundColor: alpha(getColor(), 0.1),
    color: getColor(),
    width: 40,
    height: 40,
  };
});

const NewBadge = styled(DotIcon)(({ theme }) => ({
  position: 'absolute',
  top: 8,
  right: 8,
  fontSize: 12,
  color: theme.palette.primary.main,
  animation: `${pulse} 2s ease-in-out infinite`,
}));

// ============================================
// HELPER FUNCTIONS
// ============================================

const getActivityIcon = (type) => {
  const iconMap = {
    application: <PersonIcon />,
    job: <WorkIcon />,
    interview: <VideoCallIcon />,
    message: <MessageIcon />,
    document: <DescriptionIcon />,
    schedule: <ScheduleIcon />,
    notification: <NotificationsIcon />,
    success: <CheckCircleIcon />,
    error: <CancelIcon />,
    warning: <WarningIcon />,
    info: <InfoIcon />,
    edit: <EditIcon />,
    delete: <DeleteIcon />,
    archive: <ArchiveIcon />,
    star: <StarIcon />,
    send: <SendIcon />,
  };

  return iconMap[type] || <NotificationsIcon />;
};

const getActivityType = (type) => {
  const typeMap = {
    application: 'success',
    job: 'info',
    interview: 'warning',
    message: 'info',
    document: 'default',
    schedule: 'warning',
    notification: 'info',
    success: 'success',
    error: 'error',
    warning: 'warning',
    info: 'info',
  };

  return typeMap[type] || 'default';
};

const formatTimestamp = (timestamp) => {
  try {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  } catch (error) {
    return 'Recently';
  }
};

// ============================================
// MAIN COMPONENT
// ============================================

const ActivityFeed = ({
  activities = [],
  title = 'Recent Activity',
  showTitle = true,
  showFilters = true,
  showActions = true,
  showTimeline = true,
  maxItems = 10,
  loading = false,
  emptyMessage = 'No activities yet',
  onLoadMore = null,
  onActivityClick = null,
  variant = 'default', // default, compact, detailed
  ...props
}) => {
  const theme = useTheme();
  const [filter, setFilter] = useState('all');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedActivity, setSelectedActivity] = useState(null);

  // Default activities if none provided
  const defaultActivities = [
    {
      id: 1,
      type: 'application',
      title: 'New Application Received',
      description: 'John Doe applied for Software Engineer position',
      user: { name: 'John Doe', avatar: null },
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      isNew: true,
      priority: 'high',
      action: { label: 'Review', onClick: () => console.log('Review') },
    },
    {
      id: 2,
      type: 'interview',
      title: 'Interview Scheduled',
      description: 'AI Interview scheduled with Sarah Smith for Product Manager',
      user: { name: 'Sarah Smith', avatar: null },
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      isNew: true,
      priority: 'medium',
    },
    {
      id: 3,
      type: 'job',
      title: 'Job Posted Successfully',
      description: 'Senior React Developer position is now live',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      isNew: false,
      priority: 'low',
    },
    {
      id: 4,
      type: 'message',
      title: 'New Message',
      description: 'Mike Johnson sent you a message',
      user: { name: 'Mike Johnson', avatar: null },
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      isNew: false,
      priority: 'medium',
    },
    {
      id: 5,
      type: 'success',
      title: 'Candidate Hired',
      description: 'Emily Brown accepted the offer for UI/UX Designer',
      user: { name: 'Emily Brown', avatar: null },
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
      isNew: false,
      priority: 'high',
    },
  ];

  const activityData = activities.length > 0 ? activities : defaultActivities;

  // Filter activities
  const filteredActivities = filter === 'all'
    ? activityData
    : activityData.filter(activity => activity.type === filter);

  const displayedActivities = filteredActivities.slice(0, maxItems);

  // Handle menu
  const handleMenuClick = (event, activity) => {
    setAnchorEl(event.currentTarget);
    setSelectedActivity(activity);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedActivity(null);
  };

  // Handle filter change
  const handleFilterChange = (event, newValue) => {
    setFilter(newValue);
  };

  // Render loading skeleton
  const renderSkeleton = () => (
    <List>
      {[1, 2, 3, 4, 5].map((index) => (
        <ListItem key={index}>
          <ListItemAvatar>
            <Skeleton variant="circular" width={40} height={40} />
          </ListItemAvatar>
          <ListItemText
            primary={<Skeleton variant="text" width="80%" />}
            secondary={<Skeleton variant="text" width="60%" />}
          />
        </ListItem>
      ))}
    </List>
  );

  // Render activity item
  const renderActivityItem = (activity, index) => {
    const hasConnector = showTimeline && index < displayedActivities.length - 1;

    return (
      <Box key={activity.id} sx={{ position: 'relative' }}>
        <ActivityItem
          isNew={activity.isNew}
          onClick={() => onActivityClick && onActivityClick(activity)}
          sx={{ cursor: onActivityClick ? 'pointer' : 'default' }}
        >
          {activity.isNew && <NewBadge />}

          {/* Avatar */}
          <ListItemAvatar>
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              badgeContent={
                activity.priority === 'high' ? (
                  <CircleIcon
                    sx={{
                      fontSize: 12,
                      color: 'error.main',
                      backgroundColor: 'white',
                      borderRadius: '50%',
                    }}
                  />
                ) : null
              }
            >
              {activity.user?.avatar ? (
                <Avatar src={activity.user.avatar} />
              ) : (
                <ActivityAvatar type={getActivityType(activity.type)}>
                  {getActivityIcon(activity.type)}
                </ActivityAvatar>
              )}
            </Badge>
          </ListItemAvatar>

          {/* Content */}
          <ListItemText
            primary={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, flex: 1 }}>
                  {activity.title}
                </Typography>
                
                {activity.priority === 'high' && (
                  <Chip
                    label="Urgent"
                    size="small"
                    color="error"
                    sx={{ height: 20, fontSize: '0.7rem' }}
                  />
                )}
              </Box>
            }
            secondary={
              <Stack spacing={0.5} sx={{ mt: 0.5 }}>
                <Typography variant="body2" color="text.secondary">
                  {activity.description}
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TimeIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
                  <Typography variant="caption" color="text.disabled">
                    {formatTimestamp(activity.timestamp)}
                  </Typography>
                  
                  {activity.user?.name && (
                    <>
                      <Typography variant="caption" color="text.disabled">•</Typography>
                      <Typography variant="caption" color="text.disabled">
                        {activity.user.name}
                      </Typography>
                    </>
                  )}
                </Box>

                {/* Action Button */}
                {activity.action && variant !== 'compact' && (
                  <Box sx={{ mt: 1 }}>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={(e) => {
                        e.stopPropagation();
                        activity.action.onClick();
                      }}
                    >
                      {activity.action.label}
                    </Button>
                  </Box>
                )}
              </Stack>
            }
          />

          {/* Menu */}
          {showActions && (
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                handleMenuClick(e, activity);
              }}
              sx={{ alignSelf: 'flex-start' }}
            >
              <MoreVertIcon fontSize="small" />
            </IconButton>
          )}
        </ActivityItem>

        {/* Timeline Connector */}
        {hasConnector && showTimeline && (
          <TimelineConnector />
        )}
      </Box>
    );
  };

  // Render empty state
  const renderEmptyState = () => (
    <Box
      sx={{
        textAlign: 'center',
        py: 8,
        px: 2,
      }}
    >
      <NotificationsIcon
        sx={{
          fontSize: 64,
          color: 'text.disabled',
          mb: 2,
        }}
      />
      <Typography variant="h6" color="text.secondary" gutterBottom>
        {emptyMessage}
      </Typography>
      <Typography variant="body2" color="text.disabled">
        Your recent activities will appear here
      </Typography>
    </Box>
  );

  return (
    <ActivityCard {...props}>
      <CardContent sx={{ p: 3 }}>
        {/* Header */}
        {showTitle && (
          <Box sx={{ mb: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                {title}
                <Chip
                  label={displayedActivities.filter(a => a.isNew).length}
                  size="small"
                  color="primary"
                  sx={{ ml: 1, fontWeight: 700 }}
                />
              </Typography>

              {showFilters && (
                <Tooltip title="Filter" arrow>
                  <IconButton size="small">
                    <FilterListIcon />
                  </IconButton>
                </Tooltip>
              )}
            </Stack>

            {/* Filter Tabs */}
            {showFilters && (
              <Tabs
                value={filter}
                onChange={handleFilterChange}
                variant="scrollable"
                scrollButtons="auto"
                sx={{
                  minHeight: 40,
                  '& .MuiTab-root': {
                    minHeight: 40,
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '0.875rem',
                  },
                }}
              >
                <Tab label="All" value="all" />
                <Tab label="Applications" value="application" />
                <Tab label="Interviews" value="interview" />
                <Tab label="Jobs" value="job" />
                <Tab label="Messages" value="message" />
              </Tabs>
            )}
          </Box>
        )}

        <Divider sx={{ mb: 2 }} />

        {/* Activity List */}
        {loading ? (
          renderSkeleton()
        ) : displayedActivities.length === 0 ? (
          renderEmptyState()
        ) : (
          <List sx={{ p: 0 }}>
            {displayedActivities.map((activity, index) =>
              renderActivityItem(activity, index)
            )}
          </List>
        )}

        {/* Load More */}
        {onLoadMore && filteredActivities.length > maxItems && (
          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Button
              variant="outlined"
              onClick={onLoadMore}
              fullWidth
            >
              Load More Activities
            </Button>
          </Box>
        )}

        {/* View All */}
        {displayedActivities.length > 0 && (
          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Button
              variant="text"
              color="primary"
              sx={{ fontWeight: 600 }}
            >
              View All Activities →
            </Button>
          </Box>
        )}
      </CardContent>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem onClick={handleMenuClose}>
          <StarIcon fontSize="small" sx={{ mr: 1 }} />
          Mark as Important
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <ArchiveIcon fontSize="small" sx={{ mr: 1 }} />
          Archive
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleMenuClose} sx={{ color: 'error.main' }}>
          <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
          Delete
        </MenuItem>
      </Menu>
    </ActivityCard>
  );
};

// ============================================
// PRESET VARIANTS
// ============================================

// Compact Activity Feed
export const CompactActivityFeed = ({ activities, ...props }) => {
  return (
    <ActivityFeed
      activities={activities}
      variant="compact"
      showTimeline={false}
      showActions={false}
      maxItems={5}
      {...props}
    />
  );
};

// Timeline Activity Feed
export const TimelineActivityFeed = ({ activities, ...props }) => {
  return (
    <ActivityFeed
      activities={activities}
      variant="detailed"
      showTimeline={true}
      showActions={true}
      {...props}
    />
  );
};

// Notification Feed
export const NotificationFeed = ({ notifications, ...props }) => {
  return (
    <ActivityFeed
      activities={notifications}
      title="Notifications"
      showFilters={false}
      showTimeline={false}
      maxItems={8}
      {...props}
    />
  );
};

export default ActivityFeed;