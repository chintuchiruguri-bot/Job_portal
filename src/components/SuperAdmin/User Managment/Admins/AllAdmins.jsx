/**
 * ============================================================
 * 👨‍💼 ALL ADMINS - SUPER ADMIN PAGE
 * ============================================================
 * Comprehensive admin user management:
 * - All admin accounts overview
 * - Role and permission management
 * - Active session tracking
 * - Admin activity monitoring
 * - Bulk operations
 * - Advanced filtering and search
 * - Multiple view modes (Table, Grid)
 * - Dark glassmorphism theme
 * ============================================================
 */

import React, { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Chip,
  Avatar,
  Badge,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  List,
  ListItem,
  ListItemText,
  Alert,
  Collapse,
  ToggleButton,
  ToggleButtonGroup,
  Menu,
  Snackbar,
  Tabs,
  Tab,
  LinearProgress,
  AvatarGroup,
} from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Visibility as ViewIcon,
  GetApp as ExportIcon,
  Refresh as RefreshIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  ViewModule as GridViewIcon,
  TableChart as TableViewIcon,
  Download as DownloadIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Block as BlockIcon,
  CheckCircle as CheckCircleIcon,
  AdminPanelSettings as AdminIcon,
  Shield as ShieldIcon,
  VpnKey as KeyIcon,
  AccessTime as AccessTimeIcon,
  Computer as ComputerIcon,
  Security as SecurityIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Groups as GroupsIcon,
  Verified as VerifiedIcon,
  PersonOff as PersonOffIcon,
  PersonAdd as PersonAddIcon,
  History as HistoryIcon,
  PhonelinkLock as TwoFAIcon,
  Circle as CircleIcon,
  FiberManualRecord as DotIcon,
  Analytics as AnalyticsIcon,
  Business as BusinessIcon,
  Payment as PaymentIcon,
  VideoCall as VideoCallIcon,
} from '@mui/icons-material';

// ============================================================
// STYLED COMPONENTS (Dark Glassmorphism Theme)
// ============================================================

const PageContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  background: 'transparent',
}));

const StatsCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    border: '1px solid rgba(102, 126, 234, 0.3)',
  },
}));

const FilterPanel = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(2),
  marginBottom: theme.spacing(3),
}));

const DataCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  background: 'transparent',
  '& .MuiTableCell-root': {
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#fff',
  },
  '& .MuiTableRow-root:hover': {
    background: 'rgba(102, 126, 234, 0.1)',
  },
}));

const GridCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
  backdropFilter: 'blur(10px)',
  borderRadius: 16,
  border: '1px solid rgba(255, 255, 255, 0.1)',
  padding: theme.spacing(2),
  height: '100%',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    border: '1px solid rgba(102, 126, 234, 0.3)',
  },
}));

const RoleBadge = styled(Chip)(({ role }) => {
  const roleColors = {
    super_admin: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
    platform_admin: { bg: 'rgba(139, 92, 246, 0.2)', border: '#8b5cf6', text: '#8b5cf6' },
    user_manager: { bg: 'rgba(59, 130, 246, 0.2)', border: '#3b82f6', text: '#3b82f6' },
    payment_manager: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    content_moderator: { bg: 'rgba(251, 191, 36, 0.2)', border: '#fbbf24', text: '#fbbf24' },
    support_admin: { bg: 'rgba(156, 163, 175, 0.2)', border: '#9ca3af', text: '#9ca3af' },
  };

  const colors = roleColors[role] || roleColors.support_admin;

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const StatusBadge = styled(Chip)(({ status }) => {
  const statusColors = {
    active: { bg: 'rgba(34, 197, 94, 0.2)', border: '#22c55e', text: '#22c55e' },
    inactive: { bg: 'rgba(156, 163, 175, 0.2)', border: '#9ca3af', text: '#9ca3af' },
    suspended: { bg: 'rgba(239, 68, 68, 0.2)', border: '#ef4444', text: '#ef4444' },
  };

  const colors = statusColors[status] || statusColors.inactive;

  return {
    background: colors.bg,
    border: `1px solid ${colors.border}`,
    color: colors.text,
    fontWeight: 600,
    fontSize: '0.75rem',
  };
});

const SearchField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    color: '#fff',
    '& fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#667eea',
    },
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(255, 255, 255, 0.7)',
  },
}));

const StyledSelect = styled(Select)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  color: '#fff',
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: '#667eea',
  },
  '& .MuiSvgIcon-root': {
    color: '#fff',
  },
}));

const ActionButton = styled(IconButton)(({ theme }) => ({
  color: 'rgba(255, 255, 255, 0.7)',
  transition: 'all 0.2s ease',
  '&:hover': {
    color: '#667eea',
    background: 'rgba(102, 126, 234, 0.1)',
  },
}));

const InfoCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: 12,
  border: '1px solid rgba(255, 255, 255, 0.1)',
}));

const OnlineIndicator = styled(Box)(({ online }) => ({
  width: 12,
  height: 12,
  borderRadius: '50%',
  background: online ? '#22c55e' : '#6b7280',
  border: `2px solid ${online ? '#4ade80' : '#9ca3af'}`,
  boxShadow: online ? '0 0 8px rgba(34, 197, 94, 0.6)' : 'none',
  animation: online ? 'pulse 2s infinite' : 'none',
  '@keyframes pulse': {
    '0%, 100%': { opacity: 1 },
    '50%': { opacity: 0.5 },
  },
}));

// ============================================================
// ADMIN ROLES & PERMISSIONS
// ============================================================

const adminRoles = {
  super_admin: {
    label: 'Super Admin',
    icon: ShieldIcon,
    color: '#ef4444',
    level: 5,
    description: 'Full system access and control',
  },
  platform_admin: {
    label: 'Platform Admin',
    icon: AdminIcon,
    color: '#8b5cf6',
    level: 4,
    description: 'Manage platform settings and users',
  },
  user_manager: {
    label: 'User Manager',
    icon: GroupsIcon,
    color: '#3b82f6',
    level: 3,
    description: 'Manage jobseekers and employers',
  },
  payment_manager: {
    label: 'Payment Manager',
    icon: SettingsIcon,
    color: '#22c55e',
    level: 3,
    description: 'Manage payments and subscriptions',
  },
  content_moderator: {
    label: 'Content Moderator',
    icon: VerifiedIcon,
    color: '#fbbf24',
    level: 2,
    description: 'Review and moderate content',
  },
  support_admin: {
    label: 'Support Admin',
    icon: PersonIcon,
    color: '#9ca3af',
    level: 1,
    description: 'Provide user support',
  },
};

const permissionCategories = {
  dashboard: { label: 'Dashboard', icon: AnalyticsIcon },
  users: { label: 'User Management', icon: GroupsIcon },
  companies: { label: 'Company Management', icon: BusinessIcon },
  payments: { label: 'Payment Control', icon: PaymentIcon },
  ai_interviews: { label: 'AI Interviews', icon: VideoCallIcon },
  settings: { label: 'Platform Settings', icon: SettingsIcon },
  security: { label: 'Security & Compliance', icon: SecurityIcon },
};

// ============================================================
// MOCK DATA - ALL ADMINS
// ============================================================

const mockAdmins = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@portal.com',
    phone: '+91 98765 43210',
    avatar: null,
    role: 'super_admin',
    department: 'Management',
    status: 'active',
    isOnline: true,
    lastActive: '2024-01-23 10:30 AM',
    createdDate: '2023-01-15',
    createdBy: 'System',
    loginCount: 1247,
    twoFactorEnabled: true,
    currentSession: true,
    ipAddress: '192.168.1.100',
    location: { city: 'Mumbai', state: 'Maharashtra', country: 'India' },
    permissions: ['all'],
    activityCount: 3542,
    lastLogin: '2024-01-23 08:00 AM',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    email: 'priya.sharma@portal.com',
    phone: '+91 87654 32109',
    avatar: null,
    role: 'platform_admin',
    department: 'Operations',
    status: 'active',
    isOnline: true,
    lastActive: '2024-01-23 10:15 AM',
    createdDate: '2023-02-20',
    createdBy: 'Rajesh Kumar',
    loginCount: 892,
    twoFactorEnabled: true,
    currentSession: true,
    ipAddress: '192.168.1.101',
    location: { city: 'Bangalore', state: 'Karnataka', country: 'India' },
    permissions: ['dashboard', 'users', 'companies', 'settings'],
    activityCount: 2156,
    lastLogin: '2024-01-23 07:30 AM',
  },
  {
    id: 3,
    name: 'Amit Patel',
    email: 'amit.patel@portal.com',
    phone: '+91 76543 21098',
    avatar: null,
    role: 'user_manager',
    department: 'HR',
    status: 'active',
    isOnline: false,
    lastActive: '2024-01-22 06:45 PM',
    createdDate: '2023-03-10',
    createdBy: 'Rajesh Kumar',
    loginCount: 654,
    twoFactorEnabled: false,
    currentSession: false,
    ipAddress: '192.168.1.102',
    location: { city: 'Pune', state: 'Maharashtra', country: 'India' },
    permissions: ['users', 'dashboard'],
    activityCount: 1823,
    lastLogin: '2024-01-22 09:00 AM',
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    email: 'sneha.reddy@portal.com',
    phone: '+91 65432 10987',
    avatar: null,
    role: 'payment_manager',
    department: 'Finance',
    status: 'active',
    isOnline: true,
    lastActive: '2024-01-23 09:50 AM',
    createdDate: '2023-04-05',
    createdBy: 'Priya Sharma',
    loginCount: 543,
    twoFactorEnabled: true,
    currentSession: true,
    ipAddress: '192.168.1.103',
    location: { city: 'Hyderabad', state: 'Telangana', country: 'India' },
    permissions: ['payments', 'dashboard'],
    activityCount: 1567,
    lastLogin: '2024-01-23 08:30 AM',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    email: 'vikram.singh@portal.com',
    phone: '+91 54321 09876',
    avatar: null,
    role: 'content_moderator',
    department: 'Content',
    status: 'active',
    isOnline: false,
    lastActive: '2024-01-23 07:00 AM',
    createdDate: '2023-05-12',
    createdBy: 'Rajesh Kumar',
    loginCount: 432,
    twoFactorEnabled: false,
    currentSession: false,
    ipAddress: '192.168.1.104',
    location: { city: 'Delhi', state: 'Delhi', country: 'India' },
    permissions: ['users', 'companies'],
    activityCount: 987,
    lastLogin: '2024-01-23 06:00 AM',
  },
  {
    id: 6,
    name: 'Anjali Gupta',
    email: 'anjali.gupta@portal.com',
    phone: '+91 43210 98765',
    avatar: null,
    role: 'support_admin',
    department: 'Support',
    status: 'active',
    isOnline: true,
    lastActive: '2024-01-23 10:20 AM',
    createdDate: '2023-06-18',
    createdBy: 'Priya Sharma',
    loginCount: 324,
    twoFactorEnabled: false,
    currentSession: true,
    ipAddress: '192.168.1.105',
    location: { city: 'Chennai', state: 'Tamil Nadu', country: 'India' },
    permissions: ['users', 'dashboard'],
    activityCount: 756,
    lastLogin: '2024-01-23 08:00 AM',
  },
  {
    id: 7,
    name: 'Rahul Verma',
    email: 'rahul.verma@portal.com',
    phone: '+91 32109 87654',
    avatar: null,
    role: 'user_manager',
    department: 'HR',
    status: 'inactive',
    isOnline: false,
    lastActive: '2024-01-15 05:30 PM',
    createdDate: '2023-07-22',
    createdBy: 'Rajesh Kumar',
    loginCount: 198,
    twoFactorEnabled: false,
    currentSession: false,
    ipAddress: '192.168.1.106',
    location: { city: 'Kolkata', state: 'West Bengal', country: 'India' },
    permissions: ['users'],
    activityCount: 445,
    lastLogin: '2024-01-15 09:00 AM',
  },
  {
    id: 8,
    name: 'Kavita Mehta',
    email: 'kavita.mehta@portal.com',
    phone: '+91 21098 76543',
    avatar: null,
    role: 'platform_admin',
    department: 'Operations',
    status: 'suspended',
    isOnline: false,
    lastActive: '2024-01-10 03:20 PM',
    createdDate: '2023-08-30',
    createdBy: 'Rajesh Kumar',
    loginCount: 156,
    twoFactorEnabled: true,
    currentSession: false,
    ipAddress: '192.168.1.107',
    location: { city: 'Jaipur', state: 'Rajasthan', country: 'India' },
    permissions: ['dashboard', 'users'],
    activityCount: 312,
    lastLogin: '2024-01-10 10:00 AM',
  },
  {
    id: 9,
    name: 'Arjun Nair',
    email: 'arjun.nair@portal.com',
    phone: '+91 10987 65432',
    avatar: null,
    role: 'payment_manager',
    department: 'Finance',
    status: 'active',
    isOnline: false,
    lastActive: '2024-01-22 08:15 PM',
    createdDate: '2023-09-14',
    createdBy: 'Priya Sharma',
    loginCount: 267,
    twoFactorEnabled: true,
    currentSession: false,
    ipAddress: '192.168.1.108',
    location: { city: 'Kochi', state: 'Kerala', country: 'India' },
    permissions: ['payments', 'dashboard'],
    activityCount: 689,
    lastLogin: '2024-01-22 09:00 AM',
  },
  {
    id: 10,
    name: 'Neha Joshi',
    email: 'neha.joshi@portal.com',
    phone: '+91 09876 54321',
    avatar: null,
    role: 'content_moderator',
    department: 'Content',
    status: 'active',
    isOnline: true,
    lastActive: '2024-01-23 10:25 AM',
    createdDate: '2023-10-08',
    createdBy: 'Rajesh Kumar',
    loginCount: 189,
    twoFactorEnabled: false,
    currentSession: true,
    ipAddress: '192.168.1.109',
    location: { city: 'Ahmedabad', state: 'Gujarat', country: 'India' },
    permissions: ['users', 'companies'],
    activityCount: 423,
    lastLogin: '2024-01-23 07:00 AM',
  },
];

// Calculate statistics
const calculateStats = (admins) => {
  const total = admins.length;
  const active = admins.filter(a => a.status === 'active').length;
  const inactive = admins.filter(a => a.status === 'inactive').length;
  const superAdmins = admins.filter(a => a.role === 'super_admin').length;
  const onlineNow = admins.filter(a => a.isOnline).length;
  const thisMonth = admins.filter(a => {
    const created = new Date(a.createdDate);
    const now = new Date();
    return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear();
  }).length;

  return { total, active, inactive, superAdmins, onlineNow, thisMonth };
};

// ============================================================
// ADMIN DETAILS DIALOG
// ============================================================

const AdminDetailsDialog = ({ open, onClose, admin }) => {
  const [tabValue, setTabValue] = useState(0);

  if (!admin) return null;

  const roleInfo = adminRoles[admin.role];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 3,
        },
      }}
    >
      <DialogTitle sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)', pb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              badgeContent={<OnlineIndicator online={admin.isOnline} />}
            >
              <Avatar sx={{ bgcolor: roleInfo.color, width: 56, height: 56 }}>
                {admin.name.charAt(0)}
              </Avatar>
            </Badge>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                {admin.name}
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                {roleInfo.label}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <RoleBadge label={roleInfo.label} role={admin.role} size="small" />
            <StatusBadge label={admin.status.toUpperCase()} status={admin.status} size="small" />
            {admin.twoFactorEnabled && (
              <Chip
                icon={<TwoFAIcon sx={{ fontSize: 16 }} />}
                label="2FA"
                size="small"
                sx={{
                  bgcolor: 'rgba(34, 197, 94, 0.2)',
                  color: '#22c55e',
                  border: '1px solid #22c55e',
                }}
              />
            )}
            <IconButton onClick={onClose} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          sx={{
            mb: 3,
            '& .MuiTab-root': { color: 'rgba(255,255,255,0.7)', minHeight: 48 },
            '& .Mui-selected': { color: '#667eea' },
            '& .MuiTabs-indicator': { backgroundColor: '#667eea' },
          }}
        >
          <Tab label="Overview" />
          <Tab label="Permissions" />
          <Tab label="Activity" />
          <Tab label="Sessions" />
        </Tabs>

        {/* Tab 1: Overview */}
        {tabValue === 0 && (
          <Box>
            <InfoCard sx={{ mb: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Email Address
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <EmailIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.6)' }} />
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {admin.email}
                    </Typography>
                  </Box>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Phone Number
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <PhoneIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.6)' }} />
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {admin.phone}
                    </Typography>
                  </Box>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Location
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationIcon sx={{ fontSize: 18, color: 'rgba(255,255,255,0.6)' }} />
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {admin.location.city}, {admin.location.state}
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Department
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                    {admin.department}
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Created By
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff', mb: 2 }}>
                    {admin.createdBy}
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Created Date
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {new Date(admin.createdDate).toLocaleDateString()}
                  </Typography>
                </Grid>
              </Grid>
            </InfoCard>

            {/* Statistics */}
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
              Activity Statistics
            </Typography>
            <InfoCard>
              <Grid container spacing={2}>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1 }}>
                    <Typography variant="h4" sx={{ color: '#667eea', fontWeight: 700 }}>
                      {admin.loginCount}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Total Logins
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1 }}>
                    <Typography variant="h4" sx={{ color: '#764ba2', fontWeight: 700 }}>
                      {admin.activityCount}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Actions
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1 }}>
                    <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                      {admin.permissions.length === 1 && admin.permissions[0] === 'all' ? 'All' : admin.permissions.length}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Permissions
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Box sx={{ textAlign: 'center', p: 1 }}>
                    <Typography variant="h4" sx={{ color: admin.isOnline ? '#4ade80' : '#9ca3af', fontWeight: 700 }}>
                      {admin.isOnline ? 'Online' : 'Offline'}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                      Status
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </InfoCard>
          </Box>
        )}

        {/* Tab 2: Permissions */}
        {tabValue === 1 && (
          <Box>
            <Alert
              severity="info"
              sx={{
                mb: 3,
                bgcolor: 'rgba(59, 130, 246, 0.1)',
                color: '#3b82f6',
                border: '1px solid #3b82f6',
                '& .MuiAlert-icon': { color: '#3b82f6' },
              }}
            >
              <strong>{roleInfo.label}</strong> - {roleInfo.description}
            </Alert>

            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
              Granted Permissions
            </Typography>

            {admin.permissions[0] === 'all' ? (
              <InfoCard>
                <Box sx={{ textAlign: 'center', py: 3 }}>
                  <ShieldIcon sx={{ fontSize: 48, color: '#ef4444', mb: 2 }} />
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, mb: 1 }}>
                    Full System Access
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    This admin has access to all platform features and settings
                  </Typography>
                </Box>
              </InfoCard>
            ) : (
              <Grid container spacing={2}>
                {admin.permissions.map((perm) => {
                  const category = permissionCategories[perm];
                  if (!category) return null;
                  const Icon = category.icon;
                  return (
                    <Grid item xs={12} sm={6} md={4} key={perm}>
                      <InfoCard>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 40, height: 40 }}>
                            <Icon sx={{ color: '#667eea', fontSize: 20 }} />
                          </Avatar>
                          <Box>
                            <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                              {category.label}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                              Full Access
                            </Typography>
                          </Box>
                        </Box>
                      </InfoCard>
                    </Grid>
                  );
                })}
              </Grid>
            )}
          </Box>
        )}

        {/* Tab 3: Activity */}
        {tabValue === 2 && (
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
              Recent Activity
            </Typography>
            <InfoCard>
              <List>
                <ListItem>
                  <DotIcon sx={{ fontSize: 12, color: '#667eea', mr: 2 }} />
                  <ListItemText
                    primary={<Typography sx={{ color: '#fff', fontSize: '0.9rem' }}>Last Login</Typography>}
                    secondary={<Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>{admin.lastLogin}</Typography>}
                  />
                </ListItem>
                <ListItem>
                  <DotIcon sx={{ fontSize: 12, color: '#764ba2', mr: 2 }} />
                  <ListItemText
                    primary={<Typography sx={{ color: '#fff', fontSize: '0.9rem' }}>Last Active</Typography>}
                    secondary={<Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>{admin.lastActive}</Typography>}
                  />
                </ListItem>
                <ListItem>
                  <DotIcon sx={{ fontSize: 12, color: '#22c55e', mr: 2 }} />
                  <ListItemText
                    primary={<Typography sx={{ color: '#fff', fontSize: '0.9rem' }}>Account Created</Typography>}
                    secondary={<Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>{new Date(admin.createdDate).toLocaleDateString()}</Typography>}
                  />
                </ListItem>
              </List>
            </InfoCard>
          </Box>
        )}

        {/* Tab 4: Sessions */}
        {tabValue === 3 && (
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, color: '#fff' }}>
              Session Information
            </Typography>
            <InfoCard sx={{ mb: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Current Session
                  </Typography>
                  <Typography variant="body2" sx={{ color: admin.currentSession ? '#22c55e' : '#9ca3af', fontWeight: 600, mb: 2 }}>
                    {admin.currentSession ? 'Active' : 'No Active Session'}
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    IP Address
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {admin.ipAddress}
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Two-Factor Authentication
                  </Typography>
                  <Typography variant="body2" sx={{ color: admin.twoFactorEnabled ? '#22c55e' : '#fbbf24', fontWeight: 600, mb: 2 }}>
                    {admin.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                  </Typography>

                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600, display: 'block', mb: 0.5 }}>
                    Total Sessions
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#fff' }}>
                    {admin.loginCount} logins
                  </Typography>
                </Grid>
              </Grid>
            </InfoCard>

            {!admin.twoFactorEnabled && (
              <Alert
                severity="warning"
                sx={{
                  bgcolor: 'rgba(251, 191, 36, 0.1)',
                  color: '#fbbf24',
                  border: '1px solid #fbbf24',
                  '& .MuiAlert-icon': { color: '#fbbf24' },
                }}
              >
                Two-factor authentication is not enabled for this admin. Consider enabling it for better security.
              </Alert>
            )}
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', p: 2 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Close
        </Button>
        <Button
          variant="contained"
          startIcon={<EditIcon />}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
          }}
        >
          Edit Admin
        </Button>
      </DialogActions>
    </Dialog>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

const AllAdmins = () => {
  // State Management
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selected, setSelected] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Filter States
  const [filters, setFilters] = useState({
    role: [],
    status: [],
    department: [],
    twoFactor: 'all',
    online: 'all',
  });

  const stats = calculateStats(mockAdmins);

  // Filtering & Search Logic
  const filteredAdmins = useMemo(() => {
    return mockAdmins.filter(admin => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        admin.name.toLowerCase().includes(searchLower) ||
        admin.email.toLowerCase().includes(searchLower) ||
        admin.phone.includes(searchQuery) ||
        admin.department.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      if (filters.role.length > 0 && !filters.role.includes(admin.role)) {
        return false;
      }

      if (filters.status.length > 0 && !filters.status.includes(admin.status)) {
        return false;
      }

      if (filters.department.length > 0 && !filters.department.includes(admin.department)) {
        return false;
      }

      if (filters.twoFactor !== 'all') {
        if (filters.twoFactor === 'enabled' && !admin.twoFactorEnabled) return false;
        if (filters.twoFactor === 'disabled' && admin.twoFactorEnabled) return false;
      }

      if (filters.online !== 'all') {
        if (filters.online === 'yes' && !admin.isOnline) return false;
        if (filters.online === 'no' && admin.isOnline) return false;
      }

      return true;
    });
  }, [mockAdmins, searchQuery, filters]);

  // Pagination
  const paginatedAdmins = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredAdmins.slice(start, start + rowsPerPage);
  }, [filteredAdmins, page, rowsPerPage]);

  // Handlers
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelected(paginatedAdmins.map(a => a.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleViewDetails = (admin) => {
    setSelectedAdmin(admin);
    setDetailsDialogOpen(true);
  };

  const handleExport = (format) => {
    console.log(`Exporting ${selected.length > 0 ? selected.length : filteredAdmins.length} admins to ${format}`);
    setSnackbar({
      open: true,
      message: `📥 Exporting to ${format.toUpperCase()}...`,
      severity: 'info'
    });
    setAnchorEl(null);
  };

  // Get unique departments
  const uniqueDepartments = [...new Set(mockAdmins.map(a => a.department))];

  // ============================================================
  // RENDER STATISTICS CARDS
  // ============================================================
  const renderStatsCards = () => (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Total Admins
                </Typography>
                <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
                  {stats.total}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(102, 126, 234, 0.2)', width: 56, height: 56 }}>
                <AdminIcon sx={{ color: '#667eea', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Active
                </Typography>
                <Typography variant="h4" sx={{ color: '#22c55e', fontWeight: 700 }}>
                  {stats.active}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(34, 197, 94, 0.2)', width: 56, height: 56 }}>
                <CheckCircleIcon sx={{ color: '#22c55e', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Inactive
                </Typography>
                <Typography variant="h4" sx={{ color: '#9ca3af', fontWeight: 700 }}>
                  {stats.inactive}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(156, 163, 175, 0.2)', width: 56, height: 56 }}>
                <PersonOffIcon sx={{ color: '#9ca3af', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Super Admins
                </Typography>
                <Typography variant="h4" sx={{ color: '#ef4444', fontWeight: 700 }}>
                  {stats.superAdmins}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(239, 68, 68, 0.2)', width: 56, height: 56 }}>
                <ShieldIcon sx={{ color: '#ef4444', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  Online Now
                </Typography>
                <Typography variant="h4" sx={{ color: '#4ade80', fontWeight: 700 }}>
                  {stats.onlineNow}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(74, 222, 128, 0.2)', width: 56, height: 56 }}>
                <CircleIcon sx={{ color: '#4ade80', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>

      <Grid item xs={12} sm={6} md={4} lg={2}>
        <StatsCard>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                  This Month
                </Typography>
                <Typography variant="h4" sx={{ color: '#764ba2', fontWeight: 700 }}>
                  {stats.thisMonth}
                </Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(118, 75, 162, 0.2)', width: 56, height: 56 }}>
                <PersonAddIcon sx={{ color: '#764ba2', fontSize: 28 }} />
              </Avatar>
            </Box>
          </CardContent>
        </StatsCard>
      </Grid>
    </Grid>
  );

  // ============================================================
  // RENDER FILTER PANEL
  // ============================================================
  const renderFilterPanel = () => (
    <FilterPanel>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 1 }}>
          <FilterIcon /> Filters
        </Typography>
        <IconButton size="small" onClick={() => setFilterOpen(!filterOpen)} sx={{ color: '#fff' }}>
          <ExpandMoreIcon sx={{ transform: filterOpen ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />
        </IconButton>
      </Box>

      <Collapse in={filterOpen}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Role</InputLabel>
              <StyledSelect
                multiple
                value={filters.role}
                onChange={(e) => setFilters({ ...filters, role: e.target.value })}
                label="Role"
                renderValue={(selected) => `${selected.length} selected`}
              >
                {Object.keys(adminRoles).map((role) => (
                  <MenuItem key={role} value={role} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.role.includes(role)} />
                    <ListItemText primary={adminRoles[role].label} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Status</InputLabel>
              <StyledSelect
                multiple
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                label="Status"
                renderValue={(selected) => `${selected.length} selected`}
              >
                <MenuItem value="active" sx={{ color: '#fff' }}>
                  <Checkbox checked={filters.status.includes('active')} />
                  <ListItemText primary="Active" />
                </MenuItem>
                <MenuItem value="inactive" sx={{ color: '#fff' }}>
                  <Checkbox checked={filters.status.includes('inactive')} />
                  <ListItemText primary="Inactive" />
                </MenuItem>
                <MenuItem value="suspended" sx={{ color: '#fff' }}>
                  <Checkbox checked={filters.status.includes('suspended')} />
                  <ListItemText primary="Suspended" />
                </MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Department</InputLabel>
              <StyledSelect
                multiple
                value={filters.department}
                onChange={(e) => setFilters({ ...filters, department: e.target.value })}
                label="Department"
                renderValue={(selected) => `${selected.length} selected`}
              >
                {uniqueDepartments.map((dept) => (
                  <MenuItem key={dept} value={dept} sx={{ color: '#fff' }}>
                    <Checkbox checked={filters.department.includes(dept)} />
                    <ListItemText primary={dept} />
                  </MenuItem>
                ))}
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>2FA</InputLabel>
              <StyledSelect
                value={filters.twoFactor}
                onChange={(e) => setFilters({ ...filters, twoFactor: e.target.value })}
                label="2FA"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="enabled" sx={{ color: '#fff' }}>Enabled</MenuItem>
                <MenuItem value="disabled" sx={{ color: '#fff' }}>Disabled</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <FormControl fullWidth size="small">
              <InputLabel sx={{ color: 'rgba(255,255,255,0.7)' }}>Online</InputLabel>
              <StyledSelect
                value={filters.online}
                onChange={(e) => setFilters({ ...filters, online: e.target.value })}
                label="Online"
              >
                <MenuItem value="all" sx={{ color: '#fff' }}>All</MenuItem>
                <MenuItem value="yes" sx={{ color: '#fff' }}>Online</MenuItem>
                <MenuItem value="no" sx={{ color: '#fff' }}>Offline</MenuItem>
              </StyledSelect>
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                size="small"
                onClick={() => setFilters({
                  role: [],
                  status: [],
                  department: [],
                  twoFactor: 'all',
                  online: 'all',
                })}
                sx={{
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  '&:hover': { borderColor: '#667eea', background: 'rgba(102,126,234,0.1)' },
                }}
              >
                Clear All
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Collapse>
    </FilterPanel>
  );

  // ============================================================
  // RENDER TOOLBAR
  // ============================================================
  const renderToolbar = () => (
    <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
        <SearchField
          placeholder="Search by name, email, phone, department..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ minWidth: 300 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
              </InputAdornment>
            ),
          }}
        />

        {selected.length > 0 && (
          <Chip
            label={`${selected.length} selected`}
            onDelete={() => setSelected([])}
            sx={{
              background: 'rgba(102, 126, 234, 0.2)',
              color: '#667eea',
              border: '1px solid #667eea',
            }}
          />
        )}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={(e, newView) => newView && setViewMode(newView)}
          size="small"
          sx={{
            '& .MuiToggleButton-root': {
              color: 'rgba(255,255,255,0.7)',
              border: '1px solid rgba(255,255,255,0.2)',
              '&.Mui-selected': {
                background: 'rgba(102, 126, 234, 0.2)',
                color: '#667eea',
                border: '1px solid #667eea',
              },
            },
          }}
        >
          <ToggleButton value="table"><TableViewIcon /></ToggleButton>
          <ToggleButton value="grid"><GridViewIcon /></ToggleButton>
        </ToggleButtonGroup>

        <Tooltip title="Refresh">
          <ActionButton><RefreshIcon /></ActionButton>
        </Tooltip>

        <Tooltip title="Export">
          <ActionButton onClick={(e) => setAnchorEl(e.currentTarget)}>
            <ExportIcon />
          </ActionButton>
        </Tooltip>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          PaperProps={{
            sx: {
              background: 'linear-gradient(135deg, rgba(30, 30, 46, 0.98) 0%, rgba(26, 26, 38, 0.95) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            },
          }}
        >
          <MenuItem onClick={() => handleExport('excel')} sx={{ color: '#fff' }}>
            <DownloadIcon sx={{ mr: 1 }} /> Export to Excel
          </MenuItem>
          <MenuItem onClick={() => handleExport('csv')} sx={{ color: '#fff' }}>
            <DownloadIcon sx={{ mr: 1 }} /> Export to CSV
          </MenuItem>
          <MenuItem onClick={() => handleExport('pdf')} sx={{ color: '#fff' }}>
            <DownloadIcon sx={{ mr: 1 }} /> Export to PDF
          </MenuItem>
        </Menu>

        <Button
          variant="contained"
          startIcon={<FilterIcon />}
          onClick={() => setFilterOpen(!filterOpen)}
          sx={{
            background: filterOpen ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'rgba(255,255,255,0.1)',
            '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
          }}
        >
          Filters
        </Button>
      </Box>
    </Box>
  );

  // ============================================================
  // RENDER TABLE VIEW
  // ============================================================
  const renderTableView = () => (
    <DataCard>
      <StyledTableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox
                  checked={selected.length === paginatedAdmins.length && paginatedAdmins.length > 0}
                  indeterminate={selected.length > 0 && selected.length < paginatedAdmins.length}
                  onChange={handleSelectAll}
                  sx={{ color: 'rgba(255,255,255,0.7)' }}
                />
              </TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Admin</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Role</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Department</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>2FA</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Last Active</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedAdmins.map((admin) => {
              const roleInfo = adminRoles[admin.role];
              return (
                <TableRow key={admin.id} hover>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selected.includes(admin.id)}
                      onChange={() => handleSelectOne(admin.id)}
                      sx={{ color: 'rgba(255,255,255,0.7)' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Badge
                        overlap="circular"
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        badgeContent={<OnlineIndicator online={admin.isOnline} />}
                      >
                        <Avatar sx={{ bgcolor: roleInfo.color }}>
                          {admin.name.charAt(0)}
                        </Avatar>
                      </Badge>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>
                          {admin.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                          ID: {admin.id}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" sx={{ color: '#fff', display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                        <EmailIcon sx={{ fontSize: 14 }} /> {admin.email}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <PhoneIcon sx={{ fontSize: 12 }} /> {admin.phone}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <RoleBadge label={roleInfo.label} role={admin.role} size="small" />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {admin.department}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <StatusBadge label={admin.status.toUpperCase()} status={admin.status} size="small" />
                  </TableCell>
                  <TableCell>
                    {admin.twoFactorEnabled ? (
                      <Chip
                        icon={<TwoFAIcon sx={{ fontSize: 14 }} />}
                        label="Enabled"
                        size="small"
                        sx={{
                          bgcolor: 'rgba(34, 197, 94, 0.2)',
                          color: '#22c55e',
                          border: '1px solid #22c55e',
                          fontSize: '0.7rem',
                        }}
                      />
                    ) : (
                      <Chip
                        label="Disabled"
                        size="small"
                        sx={{
                          bgcolor: 'rgba(156, 163, 175, 0.2)',
                          color: '#9ca3af',
                          border: '1px solid #9ca3af',
                          fontSize: '0.7rem',
                        }}
                      />
                    )}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#fff' }}>
                      {admin.lastActive}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Tooltip title="View Details">
                      <ActionButton size="small" onClick={() => handleViewDetails(admin)}>
                        <ViewIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </StyledTableContainer>
      <TablePagination
        component="div"
        count={filteredAdmins.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
        sx={{ color: '#fff', borderTop: '1px solid rgba(255,255,255,0.1)' }}
      />
    </DataCard>
  );

  // ============================================================
  // RENDER GRID VIEW
  // ============================================================
  const renderGridView = () => (
    <>
      <Grid container spacing={3}>
        {paginatedAdmins.map((admin) => {
          const roleInfo = adminRoles[admin.role];
          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={admin.id}>
              <GridCard>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                  <Checkbox
                    checked={selected.includes(admin.id)}
                    onChange={() => handleSelectOne(admin.id)}
                    sx={{ color: 'rgba(255,255,255,0.7)', p: 0 }}
                  />
                  <RoleBadge label={roleInfo.label.split(' ')[0]} role={admin.role} size="small" />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                  <Badge
                    overlap="circular"
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    badgeContent={<OnlineIndicator online={admin.isOnline} />}
                  >
                    <Avatar sx={{ width: 80, height: 80, bgcolor: roleInfo.color, mb: 1.5 }}>
                      <roleInfo.icon sx={{ fontSize: 40 }} />
                    </Avatar>
                  </Badge>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600, textAlign: 'center' }}>
                    {admin.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center', mb: 1 }}>
                    {roleInfo.label}
                  </Typography>
                  <StatusBadge label={admin.status.toUpperCase()} status={admin.status} size="small" />
                </Box>

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

                <Box sx={{ mb: 2 }}>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                    <EmailIcon sx={{ fontSize: 12 }} /> {admin.email}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                    <PhoneIcon sx={{ fontSize: 12 }} /> {admin.phone}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <LocationIcon sx={{ fontSize: 12 }} /> {admin.location.city}
                  </Typography>
                </Box>

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      Department
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#fff', fontWeight: 600 }}>
                      {admin.department}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                      2FA
                    </Typography>
                    <Typography variant="body2" sx={{ color: admin.twoFactorEnabled ? '#22c55e' : '#fbbf24', fontWeight: 600 }}>
                      {admin.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                    </Typography>
                  </Box>
                </Box>

                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<ViewIcon />}
                  onClick={() => handleViewDetails(admin)}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    '&:hover': { background: 'linear-gradient(135deg, #5568d3 0%, #63407a 100%)' },
                  }}
                >
                  View Details
                </Button>
              </GridCard>
            </Grid>
          );
        })}
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
        <TablePagination
          component="div"
          count={filteredAdmins.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          sx={{ color: '#fff' }}
        />
      </Box>
    </>
  );

  // ============================================================
  // MAIN RENDER
  // ============================================================
  return (
    <PageContainer>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>
          All Admins
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          Manage all administrator accounts and permissions
        </Typography>
      </Box>

      {/* Statistics Cards */}
      {renderStatsCards()}

      {/* Filter Panel */}
      {renderFilterPanel()}

      {/* Toolbar */}
      {renderToolbar()}

      {/* Data Display */}
      {viewMode === 'table' && renderTableView()}
      {viewMode === 'grid' && renderGridView()}

      {/* Admin Details Dialog */}
      <AdminDetailsDialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        admin={selectedAdmin}
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          sx={{
            borderRadius: 3,
            background: theme => ({
              success: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
              error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              warning: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)',
              info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            })[snackbar.severity],
            color: '#fff',
            fontWeight: 700,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            '& .MuiAlert-icon': { color: '#fff' },
            '& .MuiAlert-action': { color: '#fff' },
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default AllAdmins;