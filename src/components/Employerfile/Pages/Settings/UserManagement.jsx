import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  IconButton,
  Stack,
  Grid,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
  Divider,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  AlertTitle,
  Tooltip,
  CircularProgress,
  Breadcrumbs,
  Link,
  FormControl,
  InputLabel,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Switch,
  FormControlLabel,
  Tabs,
  Tab,
  Badge,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Checkbox,
  Card,
  CardContent,
  CardActions,
  ListItemButton,
  ToggleButton,
  ToggleButtonGroup,
  Snackbar,
  Radio,
  RadioGroup,
  FormLabel,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  FormGroup,
} from '@mui/material';
import { styled, alpha, keyframes } from '@mui/material/styles';
import {
  PersonAdd,
  MoreVert,
  Edit,
  Delete,
  Lock,
  LockOpen,
  Search,
  Refresh,
  Close,
  Save,
  Email,
  Phone,
  Business,
  CalendarToday,
  CheckCircle,
  Cancel,
  Shield,
  AdminPanelSettings,
  SupervisorAccount,
  Person,
  Group,
  Verified,
  Warning,
  Info,
  Send,
  Visibility,
  VpnKey,
  Settings,
  Assignment,
  PostAdd,
  RateReview,
  Assessment,
  FileDownload,
  FileUpload,
  LocationOn,
  Language,
  AccessTime,
  TrendingUp,
  TrendingDown,
  Star,
  StarBorder,
  Work,
  Event,
  GridView,
  FormatListBulleted,
  Clear,
  Check,
  People,
  Code,
} from '@mui/icons-material';
import { formatDistanceToNow, format } from 'date-fns';

// ============================================================================
// ANIMATIONS
// ============================================================================

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideInLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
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

// ============================================================================
// STYLED COMPONENTS
// ============================================================================

const PageContainer = styled(Box)(({ theme }) => ({
  background: '#f8f9fa',
  minHeight: '100vh',
  padding: theme.spacing(4, 0),
}));

const HeaderCard = styled(Paper)(({ theme }) => ({
  borderRadius: '20px',
  padding: theme.spacing(4),
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#fff',
  marginBottom: theme.spacing(4),
  animation: `${fadeIn} 0.6s ease-out`,
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '-50%',
    right: '-10%',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
    borderRadius: '50%',
  },
}));

const StyledCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  animation: `${fadeIn} 0.6s ease-out`,
  border: '1px solid #e5e7eb',
  transition: 'all 0.3s ease',
  background: '#fff',
  '&:hover': {
    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
  },
}));

const StatsCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: theme.spacing(3),
  border: '1px solid #e5e7eb',
  background: '#fff',
  transition: 'all 0.3s ease',
  animation: `${scaleIn} 0.5s ease-out`,
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
    borderColor: '#667eea',
  },
}));

const UserCard = styled(Card)(({ theme, featured }) => ({
  borderRadius: '16px',
  border: '2px solid',
  borderColor: featured ? '#667eea' : '#e5e7eb',
  background: featured ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.03) 0%, rgba(118, 75, 162, 0.03) 100%)' : '#fff',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-6px)',
    boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
    borderColor: '#667eea',
  },
}));

const IconBox = styled(Box)(({ bgcolor, size = 48 }) => ({
  width: size,
  height: size,
  borderRadius: '12px',
  background: bgcolor || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fff',
  boxShadow: `0 4px 12px ${alpha(bgcolor || '#667eea', 0.25)}`,
  transition: 'all 0.3s ease',
}));

const StatusChip = styled(Chip)(({ status }) => {
  const statusConfig = {
    active: { bg: '#10b981', color: '#fff' },
    inactive: { bg: '#6b7280', color: '#fff' },
    pending: { bg: '#f59e0b', color: '#fff' },
    suspended: { bg: '#ef4444', color: '#fff' },
  };
  const config = statusConfig[status] || statusConfig.inactive;
  return {
    background: config.bg,
    color: config.color,
    fontWeight: 600,
    fontSize: '0.75rem',
    height: '28px',
  };
});

const RoleChip = styled(Chip)(({ role }) => {
  const roleConfig = {
    admin: { bg: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', color: '#fff' },
    manager: { bg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', color: '#fff' },
    recruiter: { bg: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', color: '#fff' },
    interviewer: { bg: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)', color: '#fff' },
    viewer: { bg: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)', color: '#fff' },
  };
  const config = roleConfig[role] || roleConfig.viewer;
  return {
    background: config.bg,
    color: config.color,
    fontWeight: 600,
    height: '28px',
  };
});

const PrimaryButton = styled(Button)(({ theme }) => ({
  borderRadius: '12px',
  padding: '12px 32px',
  fontWeight: 600,
  textTransform: 'none',
  fontSize: '0.95rem',
  background: '#667eea',
  color: '#fff',
  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
  '&:hover': {
    background: '#5568d3',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
  },
}));

const SearchBar = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    background: '#fff',
    '&.Mui-focused fieldset': {
      borderColor: '#667eea',
      borderWidth: '2px',
    },
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  transition: 'all 0.3s ease',
  '&:hover': {
    background: '#f9fafb',
    transform: 'scale(1.002)',
  },
}));

const ViewToggleButton = styled(ToggleButton)(({ theme }) => ({
  borderRadius: '10px',
  border: '2px solid #e5e7eb',
  '&.Mui-selected': {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#fff',
    borderColor: '#667eea',
  },
}));

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const UserManagement = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [viewMode, setViewMode] = useState('table');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  
  const [inviteDialog, setInviteDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [bulkDeleteDialog, setBulkDeleteDialog] = useState(false);
  const [permissionsDialog, setPermissionsDialog] = useState(false);
  const [detailsDialog, setDetailsDialog] = useState(false);
  const [exportDialog, setExportDialog] = useState(false);
  
  const [selectedUser, setSelectedUser] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [activeStep, setActiveStep] = useState(0);

  const [newUser, setNewUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: '',
    department: '',
    location: '',
  });

  const [editPermissions, setEditPermissions] = useState({});

  const [users, setUsers] = useState([
    {
      id: 1,
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@company.com',
      phone: '+1 (555) 123-4567',
      avatar: 'JS',
      role: 'admin',
      department: 'Human Resources',
      location: 'New York, NY',
      status: 'active',
      lastActive: new Date(Date.now() - 1000 * 60 * 15),
      joinedDate: new Date('2023-01-15'),
      loginCount: 1247,
      jobsPosted: 45,
      interviewsConducted: 123,
      applicationsReviewed: 567,
      isFavorite: false,
      permissions: {
        postJobs: true,
        manageApplications: true,
        conductInterviews: true,
        viewAnalytics: true,
        manageUsers: true,
        manageSettings: true,
        exportData: true,
        accessAPI: true,
      },
    },
    {
      id: 2,
      firstName: 'Sarah',
      lastName: 'Williams',
      email: 'sarah.williams@company.com',
      phone: '+1 (555) 234-5678',
      avatar: 'SW',
      role: 'manager',
      department: 'Engineering',
      location: 'San Francisco, CA',
      status: 'active',
      lastActive: new Date(Date.now() - 1000 * 60 * 30),
      joinedDate: new Date('2023-02-20'),
      loginCount: 892,
      jobsPosted: 32,
      interviewsConducted: 89,
      applicationsReviewed: 234,
      isFavorite: true,
      permissions: {
        postJobs: true,
        manageApplications: true,
        conductInterviews: true,
        viewAnalytics: true,
        manageUsers: false,
        manageSettings: false,
        exportData: true,
        accessAPI: false,
      },
    },
    {
      id: 3,
      firstName: 'Michael',
      lastName: 'Chen',
      email: 'michael.chen@company.com',
      phone: '+1 (555) 345-6789',
      avatar: 'MC',
      role: 'recruiter',
      department: 'Human Resources',
      location: 'Austin, TX',
      status: 'active',
      lastActive: new Date(Date.now() - 1000 * 60 * 5),
      joinedDate: new Date('2023-03-10'),
      loginCount: 654,
      jobsPosted: 28,
      interviewsConducted: 0,
      applicationsReviewed: 445,
      isFavorite: false,
      permissions: {
        postJobs: true,
        manageApplications: true,
        conductInterviews: false,
        viewAnalytics: false,
        manageUsers: false,
        manageSettings: false,
        exportData: false,
        accessAPI: false,
      },
    },
    {
      id: 4,
      firstName: 'Emily',
      lastName: 'Davis',
      email: 'emily.davis@company.com',
      phone: '+1 (555) 456-7890',
      avatar: 'ED',
      role: 'interviewer',
      department: 'Product',
      location: 'Seattle, WA',
      status: 'active',
      lastActive: new Date(Date.now() - 1000 * 60 * 60 * 2),
      joinedDate: new Date('2023-04-05'),
      loginCount: 423,
      jobsPosted: 0,
      interviewsConducted: 156,
      applicationsReviewed: 67,
      isFavorite: true,
      permissions: {
        postJobs: false,
        manageApplications: false,
        conductInterviews: true,
        viewAnalytics: false,
        manageUsers: false,
        manageSettings: false,
        exportData: false,
        accessAPI: false,
      },
    },
    {
      id: 5,
      firstName: 'Robert',
      lastName: 'Taylor',
      email: 'robert.taylor@company.com',
      phone: '+1 (555) 567-8901',
      avatar: 'RT',
      role: 'recruiter',
      department: 'Human Resources',
      location: 'Boston, MA',
      status: 'inactive',
      lastActive: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
      joinedDate: new Date('2023-05-12'),
      loginCount: 289,
      jobsPosted: 15,
      interviewsConducted: 0,
      applicationsReviewed: 178,
      isFavorite: false,
      permissions: {
        postJobs: true,
        manageApplications: true,
        conductInterviews: false,
        viewAnalytics: false,
        manageUsers: false,
        manageSettings: false,
        exportData: false,
        accessAPI: false,
      },
    },
    {
      id: 6,
      firstName: 'Jennifer',
      lastName: 'Martinez',
      email: 'jennifer.martinez@company.com',
      phone: '+1 (555) 678-9012',
      avatar: 'JM',
      role: 'viewer',
      department: 'Marketing',
      location: 'Chicago, IL',
      status: 'pending',
      lastActive: null,
      joinedDate: new Date('2025-12-05'),
      loginCount: 0,
      jobsPosted: 0,
      interviewsConducted: 0,
      applicationsReviewed: 0,
      isFavorite: false,
      permissions: {
        postJobs: false,
        manageApplications: false,
        conductInterviews: false,
        viewAnalytics: true,
        manageUsers: false,
        manageSettings: false,
        exportData: false,
        accessAPI: false,
      },
    },
    {
      id: 7,
      firstName: 'David',
      lastName: 'Anderson',
      email: 'david.anderson@company.com',
      phone: '+1 (555) 789-0123',
      avatar: 'DA',
      role: 'manager',
      department: 'Sales',
      location: 'Miami, FL',
      status: 'active',
      lastActive: new Date(Date.now() - 1000 * 60 * 120),
      joinedDate: new Date('2023-06-20'),
      loginCount: 567,
      jobsPosted: 18,
      interviewsConducted: 45,
      applicationsReviewed: 123,
      isFavorite: false,
      permissions: {
        postJobs: true,
        manageApplications: true,
        conductInterviews: true,
        viewAnalytics: true,
        manageUsers: false,
        manageSettings: false,
        exportData: true,
        accessAPI: false,
      },
    },
    {
      id: 8,
      firstName: 'Lisa',
      lastName: 'Thompson',
      email: 'lisa.thompson@company.com',
      phone: '+1 (555) 890-1234',
      avatar: 'LT',
      role: 'interviewer',
      department: 'Design',
      location: 'Los Angeles, CA',
      status: 'active',
      lastActive: new Date(Date.now() - 1000 * 60 * 45),
      joinedDate: new Date('2023-07-15'),
      loginCount: 345,
      jobsPosted: 0,
      interviewsConducted: 98,
      applicationsReviewed: 34,
      isFavorite: true,
      permissions: {
        postJobs: false,
        manageApplications: false,
        conductInterviews: true,
        viewAnalytics: false,
        manageUsers: false,
        manageSettings: false,
        exportData: false,
        accessAPI: false,
      },
    },
  ]);

  const roles = [
    { value: 'admin', label: 'Admin', icon: <AdminPanelSettings />, color: '#ef4444' },
    { value: 'manager', label: 'Manager', icon: <SupervisorAccount />, color: '#f59e0b' },
    { value: 'recruiter', label: 'Recruiter', icon: <Person />, color: '#3b82f6' },
    { value: 'interviewer', label: 'Interviewer', icon: <Group />, color: '#8b5cf6' },
    { value: 'viewer', label: 'Viewer', icon: <Visibility />, color: '#6b7280' },
  ];

  const departments = [
    'Human Resources',
    'Engineering',
    'Product',
    'Design',
    'Marketing',
    'Sales',
    'Finance',
    'Operations',
  ];

  const locations = [
    'New York, NY',
    'San Francisco, CA',
    'Austin, TX',
    'Seattle, WA',
    'Boston, MA',
    'Chicago, IL',
    'Miami, FL',
    'Los Angeles, CA',
  ];

  useEffect(() => {
    setTimeout(() => setLoading(false), 800);
  }, []);

  useEffect(() => {
    if (selectedUser) {
      setEditPermissions(selectedUser.permissions);
    }
  }, [selectedUser]);

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleInviteUser = () => {
    const user = {
      id: users.length + 1,
      ...newUser,
      avatar: `${newUser.firstName[0]}${newUser.lastName[0]}`,
      status: 'pending',
      lastActive: null,
      joinedDate: new Date(),
      loginCount: 0,
      jobsPosted: 0,
      interviewsConducted: 0,
      applicationsReviewed: 0,
      isFavorite: false,
      permissions: getDefaultPermissions(newUser.role),
    };
    setUsers([...users, user]);
    setInviteDialog(false);
    setActiveStep(0);
    setNewUser({ firstName: '', lastName: '', email: '', phone: '', role: '', department: '', location: '' });
    showSnackbar(`Invitation sent to ${user.email}`, 'success');
  };

  const getDefaultPermissions = (role) => {
    const sets = {
      admin: { postJobs: true, manageApplications: true, conductInterviews: true, viewAnalytics: true, manageUsers: true, manageSettings: true, exportData: true, accessAPI: true },
      manager: { postJobs: true, manageApplications: true, conductInterviews: true, viewAnalytics: true, manageUsers: false, manageSettings: false, exportData: true, accessAPI: false },
      recruiter: { postJobs: true, manageApplications: true, conductInterviews: false, viewAnalytics: false, manageUsers: false, manageSettings: false, exportData: false, accessAPI: false },
      interviewer: { postJobs: false, manageApplications: false, conductInterviews: true, viewAnalytics: false, manageUsers: false, manageSettings: false, exportData: false, accessAPI: false },
      viewer: { postJobs: false, manageApplications: false, conductInterviews: false, viewAnalytics: true, manageUsers: false, manageSettings: false, exportData: false, accessAPI: false },
    };
    return sets[role] || sets.viewer;
  };

  const handleToggleStatus = (userId) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u));
    showSnackbar('User status updated', 'success');
  };

  const handleToggleFavorite = (userId) => {
    setUsers(users.map(u => u.id === userId ? { ...u, isFavorite: !u.isFavorite } : u));
  };

  const handleDeleteUser = () => {
    setUsers(users.filter(u => u.id !== selectedUser.id));
    setDeleteDialog(false);
    showSnackbar('User deleted successfully', 'success');
  };

  const handleBulkDelete = () => {
    setUsers(users.filter(u => !selectedUsers.includes(u.id)));
    setBulkDeleteDialog(false);
    showSnackbar(`${selectedUsers.length} user(s) deleted`, 'success');
    setSelectedUsers([]);
  };

  const handleSavePermissions = () => {
    setUsers(users.map(u => u.id === selectedUser.id ? { ...u, permissions: editPermissions } : u));
    setPermissionsDialog(false);
    showSnackbar('Permissions updated', 'success');
  };

  const filteredUsers = users.filter(u => {
    const search = u.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  u.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const role = selectedRole === 'all' || u.role === selectedRole;
    const dept = selectedDepartment === 'all' || u.department === selectedDepartment;
    const tab = activeTab === 0 || (activeTab === 1 && u.status === 'active') ||
                (activeTab === 2 && u.status === 'inactive') || (activeTab === 3 && u.status === 'pending');
    return search && role && dept && tab;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    const order = sortOrder === 'asc' ? 1 : -1;
    if (sortBy === 'name') return order * `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`);
    if (sortBy === 'email') return order * a.email.localeCompare(b.email);
    if (sortBy === 'role') return order * a.role.localeCompare(b.role);
    return 0;
  });

  const paginatedUsers = sortedUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const statusCounts = {
    all: users.length,
    active: users.filter(u => u.status === 'active').length,
    inactive: users.filter(u => u.status === 'inactive').length,
    pending: users.filter(u => u.status === 'pending').length,
  };

  const totalLogins = users.reduce((sum, u) => sum + u.loginCount, 0);
  const totalJobs = users.reduce((sum, u) => sum + u.jobsPosted, 0);
  const totalInterviews = users.reduce((sum, u) => sum + u.interviewsConducted, 0);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f8f9fa' }}>
        <Stack spacing={3} alignItems="center">
          <CircularProgress size={60} sx={{ color: '#667eea' }} />
          <Typography variant="h6" sx={{ color: '#374151', fontWeight: 600 }}>Loading Users...</Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <PageContainer>
      <Container maxWidth="xl">
        <Box sx={{ mb: 3, animation: `${slideInLeft} 0.5s ease-out` }}>
          <Breadcrumbs>
            <Link href="/dashboard" underline="hover" sx={{ color: '#6b7280' }}>Dashboard</Link>
            <Link href="/settings" underline="hover" sx={{ color: '#6b7280' }}>Settings</Link>
            <Typography sx={{ color: '#111827', fontWeight: 600 }}>User Management</Typography>
          </Breadcrumbs>
        </Box>

        <HeaderCard elevation={0}>
          <Grid container spacing={3} alignItems="center" sx={{ position: 'relative', zIndex: 1 }}>
            <Grid item xs={12} md={8}>
              <Stack spacing={2.5}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <IconBox bgcolor="rgba(255,255,255,0.2)" size={56}>
                    <Group sx={{ fontSize: 32 }} />
                  </IconBox>
                  <Box>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: 0.5 }}>User Management</Typography>
                    <Typography variant="body1" sx={{ opacity: 0.95 }}>Manage team members, roles, and permissions</Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={1.5} flexWrap="wrap">
                  <Chip icon={<CheckCircle sx={{ color: '#fff !important' }} />} label={`${statusCounts.active} Active`} sx={{ background: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }} />
                  <Chip icon={<TrendingUp sx={{ color: '#fff !important' }} />} label={`${totalLogins.toLocaleString()} Logins`} sx={{ background: 'rgba(255,255,255,0.25)', color: '#fff', fontWeight: 600 }} />
                </Stack>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <PrimaryButton fullWidth size="large" startIcon={<PersonAdd />} onClick={() => setInviteDialog(true)} sx={{ background: '#fff', color: '#667eea', '&:hover': { background: 'rgba(255,255,255,0.95)' } }}>
                Invite New User
              </PrimaryButton>
            </Grid>
          </Grid>
        </HeaderCard>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { icon: <CheckCircle />, color: '#10b981', value: statusCounts.active, label: 'Active Users' },
            { icon: <AccessTime />, color: '#f59e0b', value: statusCounts.pending, label: 'Pending' },
            { icon: <Work />, color: '#3b82f6', value: totalJobs, label: 'Jobs Posted' },
            { icon: <Event />, color: '#8b5cf6', value: totalInterviews, label: 'Interviews' },
          ].map((stat, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <StatsCard elevation={0}>
                <Stack spacing={2}>
                  <IconBox bgcolor={stat.color}>{stat.icon}</IconBox>
                  <Box>
                    <Typography variant="h3" sx={{ fontWeight: 700, color: '#111827' }}>{stat.value}</Typography>
                    <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                  </Box>
                </Stack>
              </StatsCard>
            </Grid>
          ))}
        </Grid>

        <StyledCard elevation={0}>
          <Stack spacing={3} sx={{ mb: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <SearchBar
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><Search /></InputAdornment>,
                }}
                sx={{ flex: 1 }}
              />
              <ToggleButtonGroup value={viewMode} exclusive onChange={(e, v) => v && setViewMode(v)}>
                <ViewToggleButton value="table"><FormatListBulleted /></ViewToggleButton>
                <ViewToggleButton value="cards"><GridView /></ViewToggleButton>
              </ToggleButtonGroup>
            </Stack>

            <Stack direction="row" spacing={2}>
              <FormControl sx={{ minWidth: 180 }}>
                <InputLabel>Role</InputLabel>
                <Select value={selectedRole} label="Role" onChange={(e) => setSelectedRole(e.target.value)}>
                  <MenuItem value="all">All Roles</MenuItem>
                  {roles.map(r => <MenuItem key={r.value} value={r.value}>{r.label}</MenuItem>)}
                </Select>
              </FormControl>
              <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Department</InputLabel>
                <Select value={selectedDepartment} label="Department" onChange={(e) => setSelectedDepartment(e.target.value)}>
                  <MenuItem value="all">All Departments</MenuItem>
                  {departments.map(d => <MenuItem key={d} value={d}>{d}</MenuItem>)}
                </Select>
              </FormControl>
            </Stack>

            <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)}>
              <Tab label={<Badge badgeContent={statusCounts.all} color="primary"><Typography sx={{ pr: 2 }}>All</Typography></Badge>} />
              <Tab label={<Badge badgeContent={statusCounts.active} color="success"><Typography sx={{ pr: 2 }}>Active</Typography></Badge>} />
              <Tab label={<Badge badgeContent={statusCounts.inactive} color="default"><Typography sx={{ pr: 2 }}>Inactive</Typography></Badge>} />
              <Tab label={<Badge badgeContent={statusCounts.pending} color="warning"><Typography sx={{ pr: 2 }}>Pending</Typography></Badge>} />
            </Tabs>
          </Stack>

          {viewMode === 'table' && (
            <>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell><Checkbox onChange={() => {}} /></TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>User</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Role</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Department</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Last Active</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {paginatedUsers.map(user => (
                      <StyledTableRow key={user.id}>
                        <TableCell><Checkbox /></TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar sx={{ bgcolor: roles.find(r => r.value === user.role)?.color, fontWeight: 700 }}>{user.avatar}</Avatar>
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>{user.firstName} {user.lastName}</Typography>
                              <Typography variant="caption" color="text.secondary">{user.email}</Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell><RoleChip label={user.role} role={user.role} size="small" /></TableCell>
                        <TableCell>{user.department}</TableCell>
                        <TableCell><StatusChip label={user.status} status={user.status} size="small" /></TableCell>
                        <TableCell>{user.lastActive ? formatDistanceToNow(user.lastActive, { addSuffix: true }) : 'Never'}</TableCell>
                        <TableCell align="right">
                          <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                            <Tooltip title="Favorite">
                              <IconButton size="small" onClick={() => handleToggleFavorite(user.id)}>
                                {user.isFavorite ? <Star sx={{ color: '#f59e0b' }} /> : <StarBorder />}
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Details">
                              <IconButton size="small" onClick={() => { setSelectedUser(user); setDetailsDialog(true); }}>
                                <Visibility />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title={user.status === 'active' ? 'Deactivate' : 'Activate'}>
                              <IconButton size="small" onClick={() => handleToggleStatus(user.id)}>
                                {user.status === 'active' ? <Lock /> : <LockOpen />}
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="More">
                              <IconButton size="small" onClick={(e) => { setAnchorEl(e.currentTarget); setSelectedUser(user); }}>
                                <MoreVert />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </TableCell>
                      </StyledTableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                component="div"
                count={filteredUsers.length}
                page={page}
                onPageChange={(e, p) => setPage(p)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value)); setPage(0); }}
                rowsPerPageOptions={[5, 10, 25, 50]}
              />
            </>
          )}

          {viewMode === 'cards' && (
            <>
              <Grid container spacing={3}>
                {paginatedUsers.map(user => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={user.id}>
                    <UserCard featured={user.isFavorite} elevation={0}>
                      <CardContent sx={{ p: 3 }}>
                        <Stack spacing={2}>
                          <Stack direction="row" justifyContent="space-between">
                            <Checkbox />
                            <IconButton size="small" onClick={() => handleToggleFavorite(user.id)}>
                              {user.isFavorite ? <Star sx={{ color: '#f59e0b' }} /> : <StarBorder />}
                            </IconButton>
                          </Stack>
                          <Stack spacing={1.5} alignItems="center">
                            <Avatar sx={{ width: 80, height: 80, bgcolor: roles.find(r => r.value === user.role)?.color, fontSize: '2rem', fontWeight: 700 }}>{user.avatar}</Avatar>
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="h6" sx={{ fontWeight: 700 }}>{user.firstName} {user.lastName}</Typography>
                              <Typography variant="caption" color="text.secondary">{user.email}</Typography>
                            </Box>
                          </Stack>
                          <Stack direction="row" spacing={1} justifyContent="center">
                            <RoleChip label={user.role} role={user.role} size="small" />
                            <StatusChip label={user.status} status={user.status} size="small" />
                          </Stack>
                          <Box sx={{ p: 1.5, borderRadius: '12px', background: '#f9fafb' }}>
                            <Grid container spacing={1.5}>
                              <Grid item xs={4}><Stack spacing={0.5} alignItems="center"><Typography variant="h6" sx={{ fontWeight: 700, color: '#667eea' }}>{user.jobsPosted}</Typography><Typography variant="caption">Jobs</Typography></Stack></Grid>
                              <Grid item xs={4}><Stack spacing={0.5} alignItems="center"><Typography variant="h6" sx={{ fontWeight: 700, color: '#10b981' }}>{user.interviewsConducted}</Typography><Typography variant="caption">Interviews</Typography></Stack></Grid>
                              <Grid item xs={4}><Stack spacing={0.5} alignItems="center"><Typography variant="h6" sx={{ fontWeight: 700, color: '#f59e0b' }}>{user.applicationsReviewed}</Typography><Typography variant="caption">Reviews</Typography></Stack></Grid>
                            </Grid>
                          </Box>
                        </Stack>
                      </CardContent>
                      <CardActions sx={{ p: 2, pt: 0 }}>
                        <Button fullWidth variant="outlined" onClick={() => { setSelectedUser(user); setDetailsDialog(true); }}>View Details</Button>
                      </CardActions>
                    </UserCard>
                  </Grid>
                ))}
              </Grid>
              <Stack direction="row" justifyContent="center" sx={{ mt: 4 }}>
                <TablePagination
                  component="div"
                  count={filteredUsers.length}
                  page={page}
                  onPageChange={(e, p) => setPage(p)}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value)); setPage(0); }}
                  rowsPerPageOptions={[8, 12, 24]}
                />
              </Stack>
            </>
          )}
        </StyledCard>

        {/* Invite Dialog */}
        <Dialog open={inviteDialog} onClose={() => setInviteDialog(false)} maxWidth="md" fullWidth>
          <DialogTitle>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" spacing={2} alignItems="center">
                <IconBox><PersonAdd /></IconBox>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>Invite New User</Typography>
              </Stack>
              <IconButton onClick={() => setInviteDialog(false)}><Close /></IconButton>
            </Stack>
          </DialogTitle>
          <DialogContent>
            <Stepper activeStep={activeStep} orientation="vertical">
              <Step>
                <StepLabel>Basic Info</StepLabel>
                <StepContent>
                  <Stack spacing={2} sx={{ mt: 2 }}>
                    <Grid container spacing={2}>
                      <Grid item xs={6}><TextField fullWidth label="First Name" value={newUser.firstName} onChange={(e) => setNewUser({ ...newUser, firstName: e.target.value })} /></Grid>
                      <Grid item xs={6}><TextField fullWidth label="Last Name" value={newUser.lastName} onChange={(e) => setNewUser({ ...newUser, lastName: e.target.value })} /></Grid>
                    </Grid>
                    <TextField fullWidth label="Email" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} InputProps={{ startAdornment: <InputAdornment position="start"><Email /></InputAdornment> }} />
                    <TextField fullWidth label="Phone" value={newUser.phone} onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })} InputProps={{ startAdornment: <InputAdornment position="start"><Phone /></InputAdornment> }} />
                    <Button variant="contained" onClick={() => setActiveStep(1)} disabled={!newUser.firstName || !newUser.email}>Continue</Button>
                  </Stack>
                </StepContent>
              </Step>
              <Step>
                <StepLabel>Role & Department</StepLabel>
                <StepContent>
                  <Stack spacing={2} sx={{ mt: 2 }}>
                    <FormControl fullWidth>
                      <InputLabel>Role</InputLabel>
                      <Select value={newUser.role} label="Role" onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}>
                        {roles.map(r => <MenuItem key={r.value} value={r.value}>{r.label}</MenuItem>)}
                      </Select>
                    </FormControl>
                    <FormControl fullWidth>
                      <InputLabel>Department</InputLabel>
                      <Select value={newUser.department} label="Department" onChange={(e) => setNewUser({ ...newUser, department: e.target.value })}>
                        {departments.map(d => <MenuItem key={d} value={d}>{d}</MenuItem>)}
                      </Select>
                    </FormControl>
                    <Stack direction="row" spacing={2}>
                      <Button onClick={() => setActiveStep(0)}>Back</Button>
                      <Button variant="contained" onClick={() => setActiveStep(2)} disabled={!newUser.role || !newUser.department}>Continue</Button>
                    </Stack>
                  </Stack>
                </StepContent>
              </Step>
              <Step>
                <StepLabel>Confirm</StepLabel>
                <StepContent>
                  <Alert severity="info" sx={{ mt: 2, mb: 2 }}>An invitation will be sent to {newUser.email}</Alert>
                  <Stack direction="row" spacing={2}>
                    <Button onClick={() => setActiveStep(1)}>Back</Button>
                    <PrimaryButton startIcon={<Send />} onClick={handleInviteUser}>Send Invitation</PrimaryButton>
                  </Stack>
                </StepContent>
              </Step>
            </Stepper>
          </DialogContent>
        </Dialog>

        {/* Details Dialog */}
        <Dialog open={detailsDialog} onClose={() => setDetailsDialog(false)} maxWidth="md" fullWidth>
          {selectedUser && (
            <>
              <DialogTitle>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar sx={{ width: 56, height: 56, bgcolor: roles.find(r => r.value === selectedUser.role)?.color, fontSize: '1.5rem', fontWeight: 700 }}>{selectedUser.avatar}</Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>{selectedUser.firstName} {selectedUser.lastName}</Typography>
                      <Typography variant="caption" color="text.secondary">{selectedUser.email}</Typography>
                    </Box>
                  </Stack>
                  <IconButton onClick={() => setDetailsDialog(false)}><Close /></IconButton>
                </Stack>
              </DialogTitle>
              <DialogContent>
                <Stack spacing={3} sx={{ pt: 2 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Box sx={{ p: 2, borderRadius: '12px', background: '#f9fafb' }}>
                        <Typography variant="caption" color="text.secondary">Role</Typography>
                        <RoleChip label={selectedUser.role} role={selectedUser.role} sx={{ mt: 1 }} />
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ p: 2, borderRadius: '12px', background: '#f9fafb' }}>
                        <Typography variant="caption" color="text.secondary">Status</Typography>
                        <StatusChip label={selectedUser.status} status={selectedUser.status} sx={{ mt: 1 }} />
                      </Box>
                    </Grid>
                  </Grid>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Activity</Typography>
                    <Grid container spacing={2}>
                      {[
                        { label: 'Logins', value: selectedUser.loginCount, color: '#667eea' },
                        { label: 'Jobs', value: selectedUser.jobsPosted, color: '#3b82f6' },
                        { label: 'Interviews', value: selectedUser.interviewsConducted, color: '#10b981' },
                        { label: 'Reviews', value: selectedUser.applicationsReviewed, color: '#f59e0b' },
                      ].map((stat, i) => (
                        <Grid item xs={3} key={i}>
                          <Box sx={{ p: 2, borderRadius: '12px', background: alpha(stat.color, 0.1), textAlign: 'center' }}>
                            <Typography variant="h4" sx={{ fontWeight: 700, color: stat.color }}>{stat.value}</Typography>
                            <Typography variant="caption">{stat.label}</Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Permissions</Typography>
                    <Grid container spacing={1}>
                      {Object.entries(selectedUser.permissions).map(([key, val]) => (
                        <Grid item xs={6} key={key}>
                          <Box sx={{ p: 1.5, borderRadius: '10px', background: val ? 'rgba(16, 185, 129, 0.1)' : 'rgba(107, 114, 128, 0.1)' }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="caption" sx={{ fontWeight: 500 }}>{key.replace(/([A-Z])/g, ' $1')}</Typography>
                              {val ? <CheckCircle sx={{ fontSize: 16, color: '#10b981' }} /> : <Cancel sx={{ fontSize: 16, color: '#6b7280' }} />}
                            </Stack>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                </Stack>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <Button onClick={() => setDetailsDialog(false)}>Close</Button>
                <Button variant="outlined" startIcon={<Edit />} onClick={() => { setDetailsDialog(false); setPermissionsDialog(true); }}>Edit</Button>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Permissions Dialog */}
        <Dialog open={permissionsDialog} onClose={() => setPermissionsDialog(false)} maxWidth="sm" fullWidth>
          {selectedUser && (
            <>
              <DialogTitle>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={2} alignItems="center">
                    <IconBox><Shield /></IconBox>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>Manage Permissions</Typography>
                  </Stack>
                  <IconButton onClick={() => setPermissionsDialog(false)}><Close /></IconButton>
                </Stack>
              </DialogTitle>
              <DialogContent>
                <List>
                  {Object.entries(editPermissions).map(([key, val]) => (
                    <ListItem key={key} sx={{ borderRadius: '12px', mb: 1, background: val ? 'rgba(102, 126, 234, 0.05)' : '#f9fafb' }}>
                      <ListItemIcon>{key === 'postJobs' ? <PostAdd /> : key === 'manageApplications' ? <Assignment /> : key === 'conductInterviews' ? <RateReview /> : key === 'viewAnalytics' ? <Assessment /> : key === 'manageUsers' ? <Group /> : key === 'manageSettings' ? <Settings /> : key === 'exportData' ? <FileDownload /> : <Code />}</ListItemIcon>
                      <ListItemText primary={key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())} />
                      <Switch checked={val} onChange={() => setEditPermissions({ ...editPermissions, [key]: !val })} />
                    </ListItem>
                  ))}
                </List>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <Button onClick={() => setPermissionsDialog(false)}>Cancel</Button>
                <PrimaryButton startIcon={<Save />} onClick={handleSavePermissions}>Save</PrimaryButton>
              </DialogActions>
            </>
          )}
        </Dialog>

        {/* Delete Dialog */}
        <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)} maxWidth="xs">
          <DialogContent sx={{ textAlign: 'center', py: 4 }}>
            <Warning sx={{ fontSize: 60, color: 'error.main', mb: 2 }} />
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Delete User?</Typography>
            <Typography variant="body2" color="text.secondary">This action cannot be undone.</Typography>
          </DialogContent>
          <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
            <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
            <Button variant="contained" color="error" startIcon={<Delete />} onClick={handleDeleteUser}>Delete</Button>
          </DialogActions>
        </Dialog>

        {/* Context Menu */}
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
          <MenuItem onClick={() => { setAnchorEl(null); setDetailsDialog(true); }}><ListItemIcon><Visibility fontSize="small" /></ListItemIcon><ListItemText>View Details</ListItemText></MenuItem>
          <MenuItem onClick={() => { setAnchorEl(null); setPermissionsDialog(true); }}><ListItemIcon><Shield fontSize="small" /></ListItemIcon><ListItemText>Permissions</ListItemText></MenuItem>
          <MenuItem onClick={() => { setAnchorEl(null); showSnackbar('Password reset email sent'); }}><ListItemIcon><VpnKey fontSize="small" /></ListItemIcon><ListItemText>Reset Password</ListItemText></MenuItem>
          <Divider />
          <MenuItem onClick={() => { setAnchorEl(null); setDeleteDialog(true); }} sx={{ color: 'error.main' }}><ListItemIcon><Delete fontSize="small" color="error" /></ListItemIcon><ListItemText>Delete</ListItemText></MenuItem>
        </Menu>

        <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
          <Alert severity={snackbar.severity} variant="filled" sx={{ borderRadius: '12px' }}>{snackbar.message}</Alert>
        </Snackbar>
      </Container>
    </PageContainer>
  );
};

export default UserManagement;