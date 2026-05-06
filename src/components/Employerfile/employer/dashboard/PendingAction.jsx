// ================================================================
// PENDING ACTIONS COMPONENT
// Employer Dashboard - Task Management & Pending Items
// Features: Priority tasks, Quick actions, Status tracking, Deadlines
// ================================================================

import React, { useState, useMemo } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  IconButton,
  Chip,
  Stack,
  Avatar,
  Badge,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  ListItemButton,
  Divider,
  Tooltip,
  LinearProgress,
  Alert,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  FormControl,
  InputLabel,
  Grid,
  Paper,
  Tabs,
  Tab,
  Collapse,
  Checkbox,
  FormControlLabel,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Person as PersonIcon,
  Work as WorkIcon,
  Email as EmailIcon,
  Event as EventIcon,
  Assignment as AssignmentIcon,
  Warning as WarningIcon,
  ErrorOutline as ErrorIcon,
  Info as InfoIcon,
  NotificationsActive as NotificationIcon,
  MoreVert as MoreVertIcon,
  Close as CloseIcon,
  KeyboardArrowDown as ArrowDownIcon,
  KeyboardArrowUp as ArrowUpIcon,
  Filter as FilterIcon,
  Sort as SortIcon,
  Refresh as RefreshIcon,
  Add as AddIcon,
  Done as DoneIcon,
  AccessTime as TimeIcon,
  Flag as FlagIcon,
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  Description as DescriptionIcon,
  AttachFile as AttachFileIcon,
  Comment as CommentIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Send as SendIcon,
  DoneAll as DoneAllIcon,
  PriorityHigh as PriorityHighIcon,
} from '@mui/icons-material';
import { createTheme, ThemeProvider, styled, alpha } from '@mui/material/styles';

// Professional Theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976D2',
      light: '#42A5F5',
      dark: '#1565C0',
    },
    secondary: {
      main: '#00897B',
      light: '#4DB6AC',
      dark: '#00695C',
    },
    success: {
      main: '#43A047',
      light: '#66BB6A',
      dark: '#2E7D32',
    },
    warning: {
      main: '#FB8C00',
      light: '#FFA726',
      dark: '#F57C00',
    },
    error: {
      main: '#E53935',
      light: '#EF5350',
      dark: '#C62828',
    },
    info: {
      main: '#039BE5',
      light: '#29B6F6',
      dark: '#0277BD',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

// Styled Components
const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  border: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
  },
}));

const PriorityBadge = styled(Badge)(({ priority, theme }) => ({
  '& .MuiBadge-badge': {
    backgroundColor:
      priority === 'urgent'
        ? theme.palette.error.main
        : priority === 'high'
        ? theme.palette.warning.main
        : priority === 'medium'
        ? theme.palette.info.main
        : theme.palette.success.main,
    color: 'white',
    fontWeight: 600,
    fontSize: '0.7rem',
    minWidth: 18,
    height: 18,
    padding: '0 4px',
  },
}));

const ActionItem = styled(ListItemButton)(({ theme, overdue }) => ({
  borderLeft: overdue ? `4px solid ${theme.palette.error.main}` : `4px solid transparent`,
  marginBottom: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: overdue ? alpha(theme.palette.error.main, 0.02) : 'transparent',
  '&:hover': {
    backgroundColor: overdue
      ? alpha(theme.palette.error.main, 0.08)
      : alpha(theme.palette.primary.main, 0.04),
  },
  transition: 'all 0.2s ease',
}));

// Mock Data
const initialPendingActions = [
  {
    id: 1,
    type: 'candidate_review',
    title: 'Review Application - Senior Developer',
    description: 'John Smith applied for Senior Developer position',
    candidateName: 'John Smith',
    jobTitle: 'Senior Developer',
    priority: 'urgent',
    dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    status: 'pending',
    category: 'Application Review',
    actionUrl: '/candidates/123',
    starred: true,
    unread: true,
  },
  {
    id: 2,
    type: 'interview_schedule',
    title: 'Schedule Interview - Product Manager',
    description: 'Sarah Johnson is waiting for interview schedule',
    candidateName: 'Sarah Johnson',
    jobTitle: 'Product Manager',
    priority: 'high',
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // Tomorrow
    status: 'pending',
    category: 'Interview Scheduling',
    actionUrl: '/interviews/schedule/456',
    starred: false,
    unread: true,
  },
  {
    id: 3,
    type: 'offer_approval',
    title: 'Approve Offer Letter - UX Designer',
    description: 'Offer letter for Emily Davis pending approval',
    candidateName: 'Emily Davis',
    jobTitle: 'UX Designer',
    priority: 'urgent',
    dueDate: new Date(Date.now() + 3 * 60 * 60 * 1000), // 3 hours from now
    status: 'pending',
    category: 'Offer Management',
    actionUrl: '/offers/789',
    starred: true,
    unread: true,
  },
  {
    id: 4,
    type: 'job_approval',
    title: 'Review Job Posting - Marketing Manager',
    description: 'New job posting requires your approval',
    jobTitle: 'Marketing Manager',
    priority: 'medium',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days
    status: 'pending',
    category: 'Job Posting',
    actionUrl: '/jobs/create/101',
    starred: false,
    unread: true,
  },
  {
    id: 5,
    type: 'feedback_request',
    title: 'Provide Interview Feedback',
    description: 'Interview feedback needed for Michael Brown',
    candidateName: 'Michael Brown',
    jobTitle: 'Data Analyst',
    priority: 'high',
    dueDate: new Date(Date.now() + 5 * 60 * 60 * 1000), // 5 hours
    status: 'pending',
    category: 'Interview Feedback',
    actionUrl: '/interviews/feedback/202',
    starred: false,
    unread: true,
  },
  {
    id: 6,
    type: 'document_review',
    title: 'Verify Background Check',
    description: 'Background check documents ready for review',
    candidateName: 'Lisa Anderson',
    jobTitle: 'HR Manager',
    priority: 'medium',
    dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days
    status: 'pending',
    category: 'Document Review',
    actionUrl: '/candidates/303/documents',
    starred: false,
    unread: true,
  },
  {
    id: 7,
    type: 'candidate_message',
    title: 'Respond to Candidate Query',
    description: 'Robert Wilson has asked about the interview process',
    candidateName: 'Robert Wilson',
    jobTitle: 'Software Engineer',
    priority: 'low',
    dueDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), // 6 days
    status: 'pending',
    category: 'Communication',
    actionUrl: '/messages/404',
    starred: false,
    unread: false,
  },
  {
    id: 8,
    type: 'interview_reminder',
    title: 'Upcoming Interview Today',
    description: 'Interview with Jessica Taylor at 3:00 PM',
    candidateName: 'Jessica Taylor',
    jobTitle: 'Frontend Developer',
    priority: 'urgent',
    dueDate: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours
    status: 'pending',
    category: 'Interview Reminder',
    actionUrl: '/interviews/505',
    starred: true,
    unread: true,
  },
];

const PendingActions = () => {
  const [actions, setActions] = useState(initialPendingActions);
  const [selectedTab, setSelectedTab] = useState(0);
  const [filterPriority, setFilterPriority] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');
  const [viewMode, setViewMode] = useState('list');
  const [showCompleted, setShowCompleted] = useState(false);
  const [actionMenuAnchor, setActionMenuAnchor] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null);
  const [completeDialogOpen, setCompleteDialogOpen] = useState(false);
  const [completionNotes, setCompletionNotes] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [expandedCards, setExpandedCards] = useState({});

  // Calculate statistics
  const stats = useMemo(() => {
    const totalPending = actions.filter(a => a.status === 'pending').length;
    const urgent = actions.filter(a => a.priority === 'urgent' && a.status === 'pending').length;
    const overdue = actions.filter(
      a => a.status === 'pending' && new Date(a.dueDate) < new Date()
    ).length;
    const dueToday = actions.filter(a => {
      const today = new Date();
      const dueDate = new Date(a.dueDate);
      return (
        a.status === 'pending' &&
        dueDate.toDateString() === today.toDateString()
      );
    }).length;
    const starred = actions.filter(a => a.starred && a.status === 'pending').length;
    
    return { totalPending, urgent, overdue, dueToday, starred };
  }, [actions]);

  // Filter and sort actions
  const filteredActions = useMemo(() => {
    let filtered = [...actions];

    // Filter by tab
    if (selectedTab === 1) {
      filtered = filtered.filter(a => a.priority === 'urgent');
    } else if (selectedTab === 2) {
      filtered = filtered.filter(a => new Date(a.dueDate) < new Date());
    } else if (selectedTab === 3) {
      filtered = filtered.filter(a => a.starred);
    }

    // Filter by status
    if (!showCompleted) {
      filtered = filtered.filter(a => a.status === 'pending');
    }

    // Filter by priority
    if (filterPriority !== 'all') {
      filtered = filtered.filter(a => a.priority === filterPriority);
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'dueDate') {
        return new Date(a.dueDate) - new Date(b.dueDate);
      } else if (sortBy === 'priority') {
        const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      } else if (sortBy === 'recent') {
        return b.id - a.id;
      }
      return 0;
    });

    return filtered;
  }, [actions, selectedTab, filterPriority, sortBy, showCompleted]);

  // Helper functions
  const isOverdue = (dueDate) => new Date(dueDate) < new Date();

  const formatDueDate = (dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diffTime = due - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));

    if (diffDays < 0) {
      return `${Math.abs(diffDays)} day${Math.abs(diffDays) !== 1 ? 's' : ''} overdue`;
    } else if (diffDays === 0) {
      if (diffHours < 0) {
        return `${Math.abs(diffHours)} hour${Math.abs(diffHours) !== 1 ? 's' : ''} overdue`;
      } else if (diffHours === 0) {
        return 'Due now';
      } else {
        return `Due in ${diffHours} hour${diffHours !== 1 ? 's' : ''}`;
      }
    } else if (diffDays === 1) {
      return 'Due tomorrow';
    } else {
      return `Due in ${diffDays} days`;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'error';
      case 'high':
        return 'warning';
      case 'medium':
        return 'info';
      case 'low':
        return 'success';
      default:
        return 'default';
    }
  };

  const getActionIcon = (type) => {
    switch (type) {
      case 'candidate_review':
        return <PersonIcon />;
      case 'interview_schedule':
        return <EventIcon />;
      case 'offer_approval':
        return <AssignmentIcon />;
      case 'job_approval':
        return <WorkIcon />;
      case 'feedback_request':
        return <CommentIcon />;
      case 'document_review':
        return <DescriptionIcon />;
      case 'candidate_message':
        return <EmailIcon />;
      case 'interview_reminder':
        return <NotificationIcon />;
      default:
        return <InfoIcon />;
    }
  };

  // Event handlers
  const handleActionMenuOpen = (event, action) => {
    setActionMenuAnchor(event.currentTarget);
    setSelectedAction(action);
  };

  const handleActionMenuClose = () => {
    setActionMenuAnchor(null);
    setSelectedAction(null);
  };

  const handleCompleteAction = (action) => {
    setSelectedAction(action);
    setCompleteDialogOpen(true);
    handleActionMenuClose();
  };

  const handleConfirmComplete = () => {
    if (selectedAction) {
      setActions(prev =>
        prev.map(a =>
          a.id === selectedAction.id
            ? { ...a, status: 'completed', completionNotes, completedAt: new Date() }
            : a
        )
      );
      setSnackbar({
        open: true,
        message: 'Action marked as completed',
        severity: 'success',
      });
    }
    setCompleteDialogOpen(false);
    setCompletionNotes('');
    setSelectedAction(null);
  };

  const handleStarAction = (actionId) => {
    setActions(prev =>
      prev.map(a => (a.id === actionId ? { ...a, starred: !a.starred } : a))
    );
  };

  const handleDeleteAction = (actionId) => {
    setActions(prev => prev.filter(a => a.id !== actionId));
    setSnackbar({
      open: true,
      message: 'Action deleted',
      severity: 'info',
    });
    handleActionMenuClose();
  };

  const handleSnoozeAction = (actionId, hours) => {
    setActions(prev =>
      prev.map(a => {
        if (a.id === actionId) {
          const newDueDate = new Date(a.dueDate);
          newDueDate.setHours(newDueDate.getHours() + hours);
          return { ...a, dueDate: newDueDate };
        }
        return a;
      })
    );
    setSnackbar({
      open: true,
      message: `Action snoozed for ${hours} hour${hours !== 1 ? 's' : ''}`,
      severity: 'info',
    });
    handleActionMenuClose();
  };

  const toggleCardExpanded = (actionId) => {
    setExpandedCards(prev => ({
      ...prev,
      [actionId]: !prev[actionId],
    }));
  };

  const handleMarkAsRead = (actionId) => {
    setActions(prev =>
      prev.map(a => (a.id === actionId ? { ...a, unread: false } : a))
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <Box>
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Box>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                Pending Actions
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {stats.totalPending} pending task{stats.totalPending !== 1 ? 's' : ''} requiring your attention
              </Typography>
            </Box>
            <Stack direction="row" spacing={1}>
              <Tooltip title="Refresh">
                <IconButton color="primary">
                  <RefreshIcon />
                </IconButton>
              </Tooltip>
              <Button variant="contained" startIcon={<AddIcon />}>
                Create Task
              </Button>
            </Stack>
          </Stack>

          {/* Statistics Cards */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={2.4}>
              <Paper
                sx={{
                  p: 2,
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                }}
              >
                <Typography variant="h4" fontWeight={700}>
                  {stats.totalPending}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Total Pending
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <Paper
                sx={{
                  p: 2,
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  color: 'white',
                }}
              >
                <Typography variant="h4" fontWeight={700}>
                  {stats.urgent}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Urgent
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <Paper
                sx={{
                  p: 2,
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                  color: 'white',
                }}
              >
                <Typography variant="h4" fontWeight={700}>
                  {stats.overdue}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Overdue
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <Paper
                sx={{
                  p: 2,
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
                  color: 'white',
                }}
              >
                <Typography variant="h4" fontWeight={700}>
                  {stats.dueToday}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Due Today
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <Paper
                sx={{
                  p: 2,
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                  color: '#333',
                }}
              >
                <Typography variant="h4" fontWeight={700}>
                  {stats.starred}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Starred
                </Typography>
              </Paper>
            </Grid>
          </Grid>

          {/* Tabs */}
          <Tabs
            value={selectedTab}
            onChange={(e, newValue) => setSelectedTab(newValue)}
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label="All Actions" />
            <Tab
              label={
                <Badge badgeContent={stats.urgent} color="error">
                  Urgent
                </Badge>
              }
            />
            <Tab
              label={
                <Badge badgeContent={stats.overdue} color="error">
                  Overdue
                </Badge>
              }
            />
            <Tab
              label={
                <Badge badgeContent={stats.starred} color="primary">
                  Starred
                </Badge>
              }
            />
          </Tabs>
        </Box>

        {/* Filters and Controls */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ mb: 3 }}
          alignItems={{ xs: 'stretch', sm: 'center' }}
        >
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Priority</InputLabel>
            <Select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              label="Priority"
            >
              <MenuItem value="all">All Priorities</MenuItem>
              <MenuItem value="urgent">Urgent</MenuItem>
              <MenuItem value="high">High</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="low">Low</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Sort By</InputLabel>
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              label="Sort By"
            >
              <MenuItem value="dueDate">Due Date</MenuItem>
              <MenuItem value="priority">Priority</MenuItem>
              <MenuItem value="recent">Most Recent</MenuItem>
            </Select>
          </FormControl>

          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(e, newMode) => newMode && setViewMode(newMode)}
            size="small"
          >
            <ToggleButton value="list">
              <Tooltip title="List View">
                <Box>List</Box>
              </Tooltip>
            </ToggleButton>
            <ToggleButton value="grid">
              <Tooltip title="Grid View">
                <Box>Grid</Box>
              </Tooltip>
            </ToggleButton>
          </ToggleButtonGroup>

          <FormControlLabel
            control={
              <Checkbox
                checked={showCompleted}
                onChange={(e) => setShowCompleted(e.target.checked)}
              />
            }
            label="Show Completed"
          />

          <Box sx={{ flexGrow: 1 }} />

          <Typography variant="body2" color="text.secondary">
            {filteredActions.length} action{filteredActions.length !== 1 ? 's' : ''}
          </Typography>
        </Stack>

        {/* Actions List/Grid */}
        {filteredActions.length === 0 ? (
          <Paper sx={{ p: 6, textAlign: 'center' }}>
            <CheckCircleIcon sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No Pending Actions
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Great job! You're all caught up.
            </Typography>
          </Paper>
        ) : viewMode === 'list' ? (
          <List>
            {filteredActions.map((action) => {
              const overdue = isOverdue(action.dueDate);
              const isExpanded = expandedCards[action.id];

              return (
                <ActionItem
                  key={action.id}
                  overdue={overdue}
                  sx={{
                    backgroundColor: action.unread
                      ? alpha(theme.palette.primary.main, 0.02)
                      : 'transparent',
                  }}
                >
                  <ListItemAvatar>
                    <PriorityBadge
                      badgeContent={action.priority.charAt(0).toUpperCase()}
                      priority={action.priority}
                    >
                      <Avatar
                        sx={{
                          bgcolor: `${getPriorityColor(action.priority)}.main`,
                          width: 48,
                          height: 48,
                        }}
                      >
                        {getActionIcon(action.type)}
                      </Avatar>
                    </PriorityBadge>
                  </ListItemAvatar>

                  <ListItemText
                    primary={
                      <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap">
                        <Typography
                          variant="subtitle1"
                          fontWeight={action.unread ? 600 : 400}
                          sx={{ flex: 1 }}
                        >
                          {action.title}
                        </Typography>
                        {action.unread && (
                          <Chip label="NEW" size="small" color="primary" sx={{ height: 20 }} />
                        )}
                        <Chip
                          label={action.category}
                          size="small"
                          variant="outlined"
                          sx={{ height: 20 }}
                        />
                      </Stack>
                    }
                    secondary={
                      <Box sx={{ mt: 1 }}>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          {action.description}
                        </Typography>
                        <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 1 }}>
                          <Chip
                            icon={<TimeIcon />}
                            label={formatDueDate(action.dueDate)}
                            size="small"
                            color={overdue ? 'error' : 'default'}
                            sx={{ fontWeight: 600 }}
                          />
                          {action.candidateName && (
                            <Chip
                              icon={<PersonIcon />}
                              label={action.candidateName}
                              size="small"
                              variant="outlined"
                            />
                          )}
                          {action.jobTitle && (
                            <Chip
                              icon={<WorkIcon />}
                              label={action.jobTitle}
                              size="small"
                              variant="outlined"
                            />
                          )}
                        </Stack>

                        <Collapse in={isExpanded}>
                          <Box sx={{ mt: 2, pl: 2, borderLeft: 2, borderColor: 'divider' }}>
                            <Typography variant="body2" color="text.secondary" gutterBottom>
                              <strong>Action URL:</strong> {action.actionUrl}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" gutterBottom>
                              <strong>Due Date:</strong>{' '}
                              {new Date(action.dueDate).toLocaleString()}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              <strong>Status:</strong>{' '}
                              <Chip
                                label={action.status}
                                size="small"
                                color={action.status === 'completed' ? 'success' : 'warning'}
                              />
                            </Typography>
                          </Box>
                        </Collapse>
                      </Box>
                    }
                  />

                  <Stack direction="column" spacing={1} alignItems="flex-end">
                    <Stack direction="row" spacing={0.5}>
                      <Tooltip title={action.starred ? 'Unstar' : 'Star'}>
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStarAction(action.id);
                          }}
                        >
                          {action.starred ? (
                            <StarIcon sx={{ color: 'warning.main' }} />
                          ) : (
                            <StarBorderIcon />
                          )}
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="More actions">
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleActionMenuOpen(e, action);
                          }}
                        >
                          <MoreVertIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={isExpanded ? 'Show less' : 'Show more'}>
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCardExpanded(action.id);
                          }}
                        >
                          {isExpanded ? <ArrowUpIcon /> : <ArrowDownIcon />}
                        </IconButton>
                      </Tooltip>
                    </Stack>
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<DoneIcon />}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCompleteAction(action);
                      }}
                    >
                      Complete
                    </Button>
                  </Stack>
                </ActionItem>
              );
            })}
          </List>
        ) : (
          <Grid container spacing={2}>
            {filteredActions.map((action) => {
              const overdue = isOverdue(action.dueDate);

              return (
                <Grid item xs={12} sm={6} md={4} key={action.id}>
                  <StyledCard>
                    <CardHeader
                      avatar={
                        <PriorityBadge
                          badgeContent={action.priority.charAt(0).toUpperCase()}
                          priority={action.priority}
                        >
                          <Avatar
                            sx={{
                              bgcolor: `${getPriorityColor(action.priority)}.main`,
                            }}
                          >
                            {getActionIcon(action.type)}
                          </Avatar>
                        </PriorityBadge>
                      }
                      action={
                        <IconButton
                          onClick={(e) => handleActionMenuOpen(e, action)}
                        >
                          <MoreVertIcon />
                        </IconButton>
                      }
                      title={
                        <Typography variant="subtitle1" fontWeight={600}>
                          {action.title}
                        </Typography>
                      }
                      subheader={
                        <Chip
                          label={action.category}
                          size="small"
                          variant="outlined"
                          sx={{ mt: 0.5 }}
                        />
                      }
                    />
                    <CardContent>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {action.description}
                      </Typography>

                      <Stack spacing={1}>
                        <Chip
                          icon={<TimeIcon />}
                          label={formatDueDate(action.dueDate)}
                          size="small"
                          color={overdue ? 'error' : 'default'}
                          sx={{ fontWeight: 600 }}
                        />
                        {action.candidateName && (
                          <Chip
                            icon={<PersonIcon />}
                            label={action.candidateName}
                            size="small"
                            variant="outlined"
                          />
                        )}
                        {action.jobTitle && (
                          <Chip
                            icon={<WorkIcon />}
                            label={action.jobTitle}
                            size="small"
                            variant="outlined"
                          />
                        )}
                      </Stack>
                    </CardContent>
                    <Divider />
                    <CardActions>
                      <Button
                        size="small"
                        variant="contained"
                        fullWidth
                        startIcon={<DoneIcon />}
                        onClick={() => handleCompleteAction(action)}
                      >
                        Complete
                      </Button>
                      <Tooltip title={action.starred ? 'Unstar' : 'Star'}>
                        <IconButton
                          size="small"
                          onClick={() => handleStarAction(action.id)}
                        >
                          {action.starred ? (
                            <StarIcon sx={{ color: 'warning.main' }} />
                          ) : (
                            <StarBorderIcon />
                          )}
                        </IconButton>
                      </Tooltip>
                    </CardActions>
                  </StyledCard>
                </Grid>
              );
            })}
          </Grid>
        )}

        {/* Action Menu */}
        <Menu
          anchorEl={actionMenuAnchor}
          open={Boolean(actionMenuAnchor)}
          onClose={handleActionMenuClose}
        >
          <MenuItem
            onClick={() => {
              handleMarkAsRead(selectedAction?.id);
              handleActionMenuClose();
            }}
          >
            <ListItemIcon>
              <DoneAllIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Mark as Read</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleCompleteAction(selectedAction)}>
            <ListItemIcon>
              <CheckCircleIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Complete</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleSnoozeAction(selectedAction?.id, 1)}>
            <ListItemIcon>
              <ScheduleIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Snooze 1 hour</ListItemText>
          </MenuItem>
          <MenuItem onClick={() => handleSnoozeAction(selectedAction?.id, 24)}>
            <ListItemIcon>
              <ScheduleIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>Snooze 1 day</ListItemText>
          </MenuItem>
          <Divider />
          <MenuItem
            onClick={() => {
              handleDeleteAction(selectedAction?.id);
            }}
            sx={{ color: 'error.main' }}
          >
            <ListItemIcon>
              <DeleteIcon fontSize="small" color="error" />
            </ListItemIcon>
            <ListItemText>Delete</ListItemText>
          </MenuItem>
        </Menu>

        {/* Complete Action Dialog */}
        <Dialog
          open={completeDialogOpen}
          onClose={() => setCompleteDialogOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            <Stack direction="row" alignItems="center" spacing={1}>
              <CheckCircleIcon color="success" />
              <Typography variant="h6">Complete Action</Typography>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Are you sure you want to mark this action as completed?
            </Typography>
            <Typography variant="subtitle2" gutterBottom>
              {selectedAction?.title}
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Completion Notes (Optional)"
              value={completionNotes}
              onChange={(e) => setCompletionNotes(e.target.value)}
              sx={{ mt: 2 }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCompleteDialogOpen(false)}>Cancel</Button>
            <Button
              variant="contained"
              color="success"
              onClick={handleConfirmComplete}
              startIcon={<CheckCircleIcon />}
            >
              Mark as Complete
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.severity}
            variant="filled"
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
};

export default PendingActions;