// ================================================================
// INTERVIEW CARD COMPONENT
// Beautiful interview card display with all details
// Features: Status badges, Actions, Interviewers, Mode, Priority
// ================================================================

import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Box,
  Typography,
  Button,
  IconButton,
  Avatar,
  Stack,
  Chip,
  Divider,
  AvatarGroup,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Badge,
  LinearProgress,
} from '@mui/material';
import {
  CalendarToday as CalendarIcon,
  AccessTime as TimeIcon,
  LocationOn as LocationIcon,
  VideoCall as VideoIcon,
  Phone as PhoneIcon,
  Business as CompanyIcon,
  Work as JobIcon,
  MoreVert as MoreIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Event as EventIcon,
  Notifications as NotificationIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  Share as ShareIcon,
  GetApp as DownloadIcon,
  Timer as DurationIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  Schedule as ScheduleIcon,
  Person as PersonIcon,
  Group as GroupIcon,
  Bookmark as BookmarkIcon,
  BookmarkBorder as BookmarkBorderIcon,
  Launch as LaunchIcon,
  OpenInNew as OpenIcon,
} from '@mui/icons-material';
import { createTheme, ThemeProvider, styled, alpha, keyframes } from '@mui/material/styles';

// Professional Theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
      light: '#8c9eff',
      dark: '#5568d3',
    },
    secondary: {
      main: '#764ba2',
    },
    success: {
      main: '#10b981',
    },
    warning: {
      main: '#f59e0b',
    },
    error: {
      main: '#ef4444',
    },
    info: {
      main: '#3b82f6',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

// Styled Components
const StyledCard = styled(Card)(({ theme, priority }) => {
  const getBorderColor = () => {
    switch (priority) {
      case 'high':
        return theme.palette.error.main;
      case 'medium':
        return theme.palette.warning.main;
      case 'low':
        return theme.palette.info.main;
      default:
        return alpha(theme.palette.divider, 0.1);
    }
  };

  return {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: 16,
    border: `2px solid ${getBorderColor()}`,
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    animation: `${fadeIn} 0.4s ease-out`,
    position: 'relative',
    overflow: 'hidden',
    '&:hover': {
      transform: 'translateY(-8px)',
      boxShadow: `0 12px 40px ${alpha(getBorderColor(), 0.3)}`,
    },
  };
});

const HeaderGradient = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  padding: theme.spacing(2),
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 30% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
  },
}));

const StatusBadge = styled(Chip)(({ theme, status }) => {
  const getColor = () => {
    switch (status) {
      case 'upcoming':
      case 'scheduled':
        return { bg: '#dbeafe', color: '#1e40af', border: '#93c5fd' };
      case 'completed':
        return { bg: '#dcfce7', color: '#166534', border: '#86efac' };
      case 'cancelled':
        return { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' };
      case 'rescheduled':
        return { bg: '#fef3c7', color: '#92400e', border: '#fcd34d' };
      default:
        return { bg: '#f3f4f6', color: '#374151', border: '#d1d5db' };
    }
  };

  const colors = getColor();

  return {
    backgroundColor: colors.bg,
    color: colors.color,
    border: `1.5px solid ${colors.border}`,
    fontWeight: 700,
    fontSize: '0.75rem',
    height: 28,
  };
});

const PriorityDot = styled(Box)(({ theme, priority }) => {
  const getColor = () => {
    switch (priority) {
      case 'high':
        return theme.palette.error.main;
      case 'medium':
        return theme.palette.warning.main;
      case 'low':
        return theme.palette.info.main;
      default:
        return theme.palette.grey[400];
    }
  };

  return {
    width: 12,
    height: 12,
    borderRadius: '50%',
    backgroundColor: getColor(),
    border: '2px solid white',
    boxShadow: `0 2px 4px ${alpha(getColor(), 0.4)}`,
  };
});

const InterviewCard = ({
  interview = {},
  onJoin,
  onReschedule,
  onCancel,
  onDelete,
  onViewDetails,
  compact = false,
}) => {
  // Default interview data
  const defaultInterview = {
    id: 1,
    company: 'Tech Innovations Inc.',
    companyLogo: null,
    position: 'Senior Full-Stack Developer',
    candidate: 'John Smith',
    date: '2024-11-20',
    time: '10:00 AM',
    duration: 60,
    mode: 'Online',
    platform: 'Google Meet',
    meetingLink: 'https://meet.google.com/abc-defg-hij',
    location: '',
    status: 'upcoming',
    round: 'Technical Round',
    interviewers: [
      { id: 1, name: 'Sarah Johnson', role: 'Tech Lead', avatar: null },
      { id: 2, name: 'Mike Chen', role: 'Senior Engineer', avatar: null },
    ],
    priority: 'high',
    reminderSet: true,
    tags: ['Remote', 'Full-time', 'Urgent'],
    score: null,
    feedback: '',
    ...interview,
  };

  const data = defaultInterview;

  // State
  const [moreMenuAnchor, setMoreMenuAnchor] = useState(null);
  const [starred, setStarred] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  // Handlers
  const handleOpenMoreMenu = (event) => {
    event.stopPropagation();
    setMoreMenuAnchor(event.currentTarget);
  };

  const handleCloseMoreMenu = () => {
    setMoreMenuAnchor(null);
  };

  const handleJoin = () => {
    if (onJoin) {
      onJoin(data.id, data.meetingLink);
    } else if (data.meetingLink) {
      window.open(data.meetingLink, '_blank');
    }
  };

  const handleReschedule = () => {
    if (onReschedule) onReschedule(data.id);
    handleCloseMoreMenu();
  };

  const handleCancel = () => {
    if (onCancel) onCancel(data.id);
    handleCloseMoreMenu();
  };

  const handleDelete = () => {
    if (onDelete) onDelete(data.id);
    handleCloseMoreMenu();
  };

  const handleViewDetails = () => {
    if (onViewDetails) onViewDetails(data.id);
  };

  const handleStarToggle = (e) => {
    e.stopPropagation();
    setStarred(!starred);
  };

  const handleBookmarkToggle = (e) => {
    e.stopPropagation();
    setBookmarked(!bookmarked);
  };

  const getModeIcon = () => {
    switch (data.mode.toLowerCase()) {
      case 'online':
        return <VideoIcon />;
      case 'phone':
        return <PhoneIcon />;
      case 'in-person':
        return <LocationIcon />;
      default:
        return <VideoIcon />;
    }
  };

  const getModeColor = () => {
    switch (data.mode.toLowerCase()) {
      case 'online':
        return '#3b82f6';
      case 'phone':
        return '#10b981';
      case 'in-person':
        return '#f59e0b';
      default:
        return '#6b7280';
    }
  };

  const getTimeUntil = () => {
    const interviewDate = new Date(`${data.date} ${data.time}`);
    const now = new Date();
    const diff = interviewDate - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return `in ${days} day${days !== 1 ? 's' : ''}`;
    if (hours > 0) return `in ${hours} hour${hours !== 1 ? 's' : ''}`;
    return 'starting soon';
  };

  return (
    <ThemeProvider theme={theme}>
      <StyledCard priority={data.priority}>
        {/* Header with Gradient */}
        <HeaderGradient>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ position: 'relative', zIndex: 1 }}>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1 }}>
              <Avatar
                src={data.companyLogo}
                sx={{
                  width: 56,
                  height: 56,
                  border: '3px solid white',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                }}
              >
                {data.company.charAt(0)}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6" fontWeight={700} sx={{ color: 'white', mb: 0.5 }}>
                  {data.company}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                  {data.position}
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={0.5}>
              <Tooltip title={starred ? 'Starred' : 'Star'}>
                <IconButton size="small" onClick={handleStarToggle} sx={{ color: 'white' }}>
                  {starred ? <StarIcon /> : <StarBorderIcon />}
                </IconButton>
              </Tooltip>
              <Tooltip title="More Options">
                <IconButton size="small" onClick={handleOpenMoreMenu} sx={{ color: 'white' }}>
                  <MoreIcon />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>

          {/* Priority Indicator */}
          {data.priority && (
            <Box
              sx={{
                position: 'absolute',
                top: 16,
                right: 16,
                zIndex: 1,
              }}
            >
              <Tooltip title={`${data.priority.charAt(0).toUpperCase() + data.priority.slice(1)} Priority`}>
                <Badge
                  overlap="circular"
                  anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                  badgeContent={<PriorityDot priority={data.priority} />}
                />
              </Tooltip>
            </Box>
          )}
        </HeaderGradient>

        {/* Content */}
        <CardContent sx={{ flexGrow: 1, p: 3 }}>
          {/* Status & Round */}
          <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
            <StatusBadge label={data.status.charAt(0).toUpperCase() + data.status.slice(1)} status={data.status} />
            {data.round && (
              <Chip
                label={data.round}
                size="small"
                sx={{
                  bgcolor: alpha(theme.palette.secondary.main, 0.1),
                  color: 'secondary.main',
                  fontWeight: 600,
                  height: 28,
                }}
              />
            )}
          </Stack>

          {/* Candidate Info */}
          {data.candidate && (
            <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <PersonIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
              <Typography variant="body2" fontWeight={600}>
                {data.candidate}
              </Typography>
            </Box>
          )}

          {/* Date & Time */}
          <Stack spacing={1.5} sx={{ mb: 2 }}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <CalendarIcon sx={{ fontSize: 18, color: 'primary.main' }} />
              <Typography variant="body2" fontWeight={600}>
                {new Date(data.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </Typography>
            </Stack>
            <Stack direction="row" alignItems="center" spacing={1}>
              <TimeIcon sx={{ fontSize: 18, color: 'info.main' }} />
              <Typography variant="body2" fontWeight={600}>
                {data.time}
              </Typography>
              {data.status === 'upcoming' && (
                <Chip
                  label={getTimeUntil()}
                  size="small"
                  sx={{
                    height: 24,
                    fontSize: '0.7rem',
                    bgcolor: alpha(theme.palette.success.main, 0.1),
                    color: 'success.main',
                    fontWeight: 700,
                  }}
                />
              )}
            </Stack>
            <Stack direction="row" alignItems="center" spacing={1}>
              <DurationIcon sx={{ fontSize: 18, color: 'warning.main' }} />
              <Typography variant="body2" fontWeight={600}>
                {data.duration} minutes
              </Typography>
            </Stack>
          </Stack>

          {/* Mode & Platform */}
          <Box sx={{ mb: 2 }}>
            <Chip
              icon={getModeIcon()}
              label={data.mode === 'Online' ? `${data.mode} - ${data.platform}` : data.mode}
              sx={{
                bgcolor: alpha(getModeColor(), 0.1),
                color: getModeColor(),
                fontWeight: 600,
                border: `1.5px solid ${alpha(getModeColor(), 0.3)}`,
              }}
            />
          </Box>

          {/* Interviewers */}
          {data.interviewers && data.interviewers.length > 0 && (
            <Box sx={{ mb: 2 }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                <GroupIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                <Typography variant="caption" color="text.secondary" fontWeight={600}>
                  Interviewers:
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <AvatarGroup max={3} sx={{ '& .MuiAvatar-root': { width: 32, height: 32, fontSize: '0.875rem' } }}>
                  {data.interviewers.map((interviewer) => (
                    <Tooltip key={interviewer.id} title={`${interviewer.name} - ${interviewer.role}`}>
                      <Avatar src={interviewer.avatar} alt={interviewer.name}>
                        {interviewer.name.charAt(0)}
                      </Avatar>
                    </Tooltip>
                  ))}
                </AvatarGroup>
                <Typography variant="caption" color="text.secondary">
                  {data.interviewers.map(i => i.name).join(', ')}
                </Typography>
              </Stack>
            </Box>
          )}

          {/* Tags */}
          {data.tags && data.tags.length > 0 && (
            <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
              {data.tags.map((tag, index) => (
                <Chip
                  key={index}
                  label={tag}
                  size="small"
                  sx={{
                    height: 24,
                    fontSize: '0.7rem',
                    bgcolor: alpha(theme.palette.primary.main, 0.08),
                    color: 'primary.dark',
                  }}
                />
              ))}
            </Stack>
          )}

          {/* Score (for completed) */}
          {data.status === 'completed' && data.score !== null && (
            <Box sx={{ mt: 2 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                <Typography variant="caption" fontWeight={600}>
                  Interview Score
                </Typography>
                <Typography variant="body2" fontWeight={700} sx={{ color: 'primary.main' }}>
                  {data.score}/10
                </Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={(data.score / 10) * 100}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  bgcolor: alpha(theme.palette.divider, 0.1),
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 4,
                    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                  },
                }}
              />
            </Box>
          )}
        </CardContent>

        <Divider />

        {/* Actions */}
        <CardActions sx={{ p: 2, justifyContent: 'space-between' }}>
          {data.status === 'upcoming' || data.status === 'scheduled' ? (
            <>
              <Button
                variant="contained"
                startIcon={data.mode === 'Online' ? <VideoIcon /> : <LocationIcon />}
                onClick={handleJoin}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  fontWeight: 700,
                  flex: 1,
                }}
              >
                {data.mode === 'Online' ? 'Join Meeting' : 'View Location'}
              </Button>
              <IconButton onClick={handleViewDetails} color="primary">
                <OpenIcon />
              </IconButton>
            </>
          ) : data.status === 'completed' ? (
            <>
              <Button
                variant="outlined"
                startIcon={<TrendingUpIcon />}
                onClick={handleViewDetails}
                sx={{ flex: 1, fontWeight: 600 }}
              >
                View Feedback
              </Button>
            </>
          ) : (
            <Button
              variant="outlined"
              startIcon={<EventIcon />}
              onClick={handleViewDetails}
              fullWidth
              sx={{ fontWeight: 600 }}
            >
              View Details
            </Button>
          )}
        </CardActions>

        {/* More Menu */}
        <Menu
          anchorEl={moreMenuAnchor}
          open={Boolean(moreMenuAnchor)}
          onClose={handleCloseMoreMenu}
        >
          <MenuItem onClick={handleViewDetails}>
            <ListItemIcon>
              <OpenIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>View Details</ListItemText>
          </MenuItem>
          {(data.status === 'upcoming' || data.status === 'scheduled') && (
            <>
              <MenuItem onClick={handleReschedule}>
                <ListItemIcon>
                  <ScheduleIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Reschedule</ListItemText>
              </MenuItem>
              <MenuItem onClick={handleCancel}>
                <ListItemIcon>
                  <CancelIcon fontSize="small" color="error" />
                </ListItemIcon>
                <ListItemText>Cancel Interview</ListItemText>
              </MenuItem>
            </>
          )}
          <MenuItem onClick={handleBookmarkToggle}>
            <ListItemIcon>
              {bookmarked ? <BookmarkIcon fontSize="small" /> : <BookmarkBorderIcon fontSize="small" />}
            </ListItemIcon>
            <ListItemText>{bookmarked ? 'Remove Bookmark' : 'Bookmark'}</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem>
            <ListItemIcon>
              <ShareIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Share</ListItemText>
          </MenuItem>
          <MenuItem>
            <ListItemIcon>
              <DownloadIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Download Details</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleDelete}>
            <ListItemIcon>
              <DeleteIcon fontSize="small" color="error" />
            </ListItemIcon>
            <ListItemText>Delete</ListItemText>
          </MenuItem>
        </Menu>

        {/* Reminder Badge */}
        {data.reminderSet && (
          <Box
            sx={{
              position: 'absolute',
              bottom: 16,
              right: 16,
            }}
          >
            <Tooltip title="Reminder Set">
              <NotificationIcon sx={{ color: 'warning.main', fontSize: 20 }} />
            </Tooltip>
          </Box>
        )}
      </StyledCard>
    </ThemeProvider>
  );
};

export default InterviewCard;